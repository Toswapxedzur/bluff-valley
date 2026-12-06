import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { C2S, S2C, encode, decode } from './protocol.js';
import { tuneOpusSdp, RECOVERY_WAIT_MS, MAX_RECOVERY_ATTEMPTS, DISCONNECT_GRACE_MS } from './voice-tune.js';

// Exercise the real controller classes without DOM/audio hardware. $state is
// identity here: browser acceptance separately covers Svelte reactivity/WebRTC.
function setup(getUserMedia) {
  const frames = [], timers = new Map(); let timer = 0;
  class Socket { static OPEN = 1; readyState = 0; send(raw) { frames.push(JSON.parse(raw)); } }
  const context = vm.createContext({ browser: true, $state: value => value,
    navigator: { mediaDevices: { getUserMedia } }, window: { isSecureContext: true },
    location: { protocol: 'http:', host: 'localhost' }, WebSocket: Socket,
    play() {}, loop() {}, C2S, S2C, encode, decode,
    tuneOpusSdp, RECOVERY_WAIT_MS, MAX_RECOVERY_ATTEMPTS, DISCONNECT_GRACE_MS,
    setTimeout(fn, ms) { const id = ++timer; timers.set(id, { fn, ms }); return id; },
    clearTimeout(id) { timers.delete(id); }, console });
  for (const [file, name] of [['client.svelte.js', 'poker'], ['voice.svelte.js', 'voice'], ['call.svelte.js', 'calls']]) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      .replace(/^import .*;\n/gm, '').replace(/\bexport (?=(?:const|function|class)\b)/g, '');
    vm.runInContext(source + `\nglobalThis.test_${name} = ${name};`, context, { filename: file });
  }
  const poker = context.test_poker, voice = context.test_voice, calls = context.test_calls;
  poker.me = { id: 'a' }; poker.connect(); poker.ws.readyState = 1; poker.ws.onopen();
  frames.length = 0;
  return { poker, voice, calls, frames, timers };
}

function media() {
  const track = { enabled: true, readyState: 'live', stop() { this.readyState = 'ended'; } };
  return { track, stream: { getTracks: () => [track], getAudioTracks: () => [track] } };
}
const joins = frames => frames.filter(frame => frame.t === C2S.VOICE_JOIN);

test('leaving during permission setup stops the late stream; duplicate Join opens no second stream', async () => {
  let resolve, requests = 0;
  const pending = new Promise(r => { resolve = r; }), m = media();
  const { voice, frames } = setup(() => { requests++; return pending; });
  const first = voice.join('table'); await voice.join('table');
  assert.equal(requests, 1);
  voice.leave(); resolve(m.stream); await first;
  assert.equal(voice.active, false);
  assert.equal(m.track.readyState, 'ended');
  assert.equal(joins(frames).length, 0);
});

test('a canceled request cannot overwrite a later room or its stream', async () => {
  let resolve, count = 0; const old = media(), current = media();
  const pending = new Promise(r => { resolve = r; });
  const { voice, frames } = setup(() => ++count === 1 ? pending : Promise.resolve(current.stream));
  const first = voice.join('old'); voice.leave(); await voice.join('new'); resolve(old.stream); await first;
  assert.equal(voice.active, true); assert.equal(voice._tableId, 'new');
  assert.equal(old.track.readyState, 'ended'); assert.equal(current.track.readyState, 'live');
  assert.deepEqual(joins(frames).map(frame => frame.tableId), ['new']); voice.leave();
});

test('microphone denial reports an actionable error and a retry can join', async () => {
  const m = media(); let denied = true;
  const { voice, frames } = setup(() => denied ? Promise.reject({ name: 'NotAllowedError' }) : Promise.resolve(m.stream));
  await voice.join('table'); assert.equal(voice.active, false); assert.match(voice.error, /Microphone blocked/);
  denied = false; await voice.join('table');
  assert.equal(voice.error, null); assert.equal(voice.active, true); assert.equal(joins(frames).length, 1); voice.leave();
});

test('socket recovery rejoins table voice once, after its watch acknowledgement, preserving mute', async () => {
  const m = media(), { voice, poker, frames } = setup(() => Promise.resolve(m.stream));
  poker._watching.add('table'); await voice.join('table'); voice.toggleMute(); frames.length = 0;
  let closed = 0; voice._meta.set('b', { timer: null }); voice._pcs.set('b', { close() { closed++; } });
  poker.ws.onclose();
  assert.equal(closed, 1); assert.equal(voice.active, true); assert.equal(m.track.enabled, false);
  poker._onMessage(encode(S2C.HELLO_OK, { user: { id: 'a' } }));
  assert.equal(joins(frames).length, 0, 'hello alone does not authorize the new socket to watch a table');
  poker.ws = { readyState: 1, send(raw) { frames.push(JSON.parse(raw)); } }; poker.connected = true;
  poker._onMessage(encode(S2C.TABLE_STATE, { tableId: 'table', table: { seats: [] } }));
  poker._onMessage(encode(S2C.TABLE_STATE, { tableId: 'table', table: { seats: [] } }));
  assert.equal(joins(frames).length, 1); assert.equal(voice.muted, true); assert.equal(m.track.enabled, false);
  voice.leave(); assert.equal(m.track.readyState, 'ended');
});

test('joining while the transport is down waits for a restored table subscription', async () => {
  const m = media(), { voice, poker, frames } = setup(() => Promise.resolve(m.stream));
  poker._watching.add('table'); poker.ws.onclose(); await voice.join('table');
  poker.ws.readyState = 1; poker.ws.onopen(); frames.length = 0;
  poker._onMessage(encode(S2C.TABLE_STATE, { tableId: 'table', table: { seats: [] } }));
  assert.equal(joins(frames).length, 1); voice.leave();
});

test('hanging up during call permission setup cancels the late microphone stream', async () => {
  const m = media(); let resolve;
  const pending = new Promise(r => { resolve = r; });
  const { voice, poker, calls, frames } = setup(() => pending);
  poker.call = { callId: 'call', state: 'active', room: 'conversation' };
  const joining = voice.join('conversation'); calls.hangup(); resolve(m.stream); await joining;
  assert.equal(poker.call, null); assert.equal(voice.active, false);
  assert.equal(m.track.readyState, 'ended'); assert.equal(joins(frames).length, 0);
});

test('a dropped direct call clears call UI and releases media', async () => {
  const m = media(), { voice, poker } = setup(() => Promise.resolve(m.stream));
  poker.call = { callId: 'call', state: 'active', room: 'conversation' }; await voice.join('conversation'); poker.ws.onclose();
  assert.equal(poker.call, null); assert.equal(voice.active, false); assert.equal(m.track.readyState, 'ended');
});

test('a revoked session cannot rejoin voice or keep its microphone stream', async () => {
  const m = media(), { voice, poker, frames } = setup(() => Promise.resolve(m.stream));
  poker._watching.add('table'); await voice.join('table'); poker.ws.onclose(); frames.length = 0;
  poker._onMessage(encode(S2C.HELLO_OK, { user: null }));
  assert.equal(voice.active, false); assert.equal(m.track.readyState, 'ended'); assert.equal(joins(frames).length, 0);
});

test('accepting a direct call switches away from table media before joining the private room', async () => {
  const table = media(), dm = media(); let requests = 0;
  const { voice, poker, calls, frames } = setup(() => Promise.resolve(++requests === 1 ? table.stream : dm.stream));
  await voice.join('table');
  poker.incomingCall = { callId: 'call', fromUserId: 'b' }; calls.accept();
  calls._onState({ callId: 'call', state: 'active', peer: { userId: 'b' }, room: 'dm' });
  await new Promise(setImmediate);
  assert.equal(table.track.readyState, 'ended');
  assert.equal(voice._tableId, 'dm');
  assert.deepEqual(joins(frames).map(f => f.tableId), ['table', 'dm']); voice.leave();
});

test('hangup before invite acknowledgement cannot revive the call or microphone', async () => {
  let requests = 0;
  const { poker, calls, frames } = setup(() => { requests++; return Promise.resolve(media().stream); });
  calls.start('b', 'Beta'); calls.hangup();
  poker._onMessage(encode(S2C.CALL_STATE, { callId: 'late', state: 'ringing', peer: { userId: 'b' } }));
  poker._onMessage(encode(S2C.CALL_STATE, { callId: 'late', state: 'active', peer: { userId: 'b' }, room: 'dm' }));
  await Promise.resolve();
  assert.equal(poker.call, null);
  assert.equal(requests, 0);
  assert.ok(frames.some(f => f.t === C2S.CALL_END && f.callId === 'late'));
});

test('room cleanup cancels pending permission without stopping another room', async () => {
  let resolve; const m = media();
  const { voice, frames } = setup(() => new Promise(r => { resolve = r; }));
  const joining = voice.join('old'); voice.leaveRoom('other');
  assert.equal(voice._joining, true);
  voice.leaveRoom('old'); resolve(m.stream); await joining;
  assert.equal(m.track.readyState, 'ended'); assert.equal(joins(frames).length, 0);
});

test('identity loss cancels pending permission before a late stream resolves', async () => {
  let resolve; const m = media();
  const { voice, poker, frames } = setup(() => new Promise(r => { resolve = r; }));
  const joining = voice.join('table'); poker.ws.onclose();
  poker._onMessage(encode(S2C.HELLO_OK, { user: null }));
  resolve(m.stream); await joining;
  assert.equal(voice.active, false); assert.equal(m.track.readyState, 'ended');
  assert.equal(joins(frames).length, 0);
});

test('disconnect stops the ringtone and clears the incoming prompt', () => {
  const { poker } = setup(() => Promise.resolve(media().stream)); let stopped = 0;
  poker.incomingCall = { callId: 'call' }; poker._ring = { stop() { stopped++; } };
  poker.ws.onclose();
  assert.equal(poker.incomingCall, null); assert.equal(stopped, 1);
});

test('a passive sibling tab neither joins nor ends a call initiated or accepted elsewhere', async () => {
  let requests = 0;
  const { poker, calls, frames } = setup(() => { requests++; return Promise.resolve(media().stream); });
  calls._onState({ callId: 'other-tab', state: 'ringing', peer: { userId: 'b' } });
  poker.incomingCall = { callId: 'other-tab' };
  calls._onState({ callId: 'other-tab', state: 'active', peer: { userId: 'b' }, room: 'dm' });
  await new Promise(setImmediate);
  assert.equal(poker.call, null); assert.equal(poker.incomingCall, null); assert.equal(requests, 0);
  assert.equal(frames.filter(f => f.t === C2S.CALL_END).length, 0);
});

test('an old ended acknowledgement cannot tear down a newer pending call', () => {
  const { poker, calls } = setup(() => Promise.resolve(media().stream));
  calls.start('b', 'Beta');
  calls._onState({ callId: 'old', state: 'ended', peer: { userId: 'b' } });
  assert.equal(poker.call.state, 'calling');
  calls._onState({ callId: 'new', state: 'busy', peer: { userId: 'b' } });
  assert.equal(poker.call, null);
});

test('a rejected invite releases the request so another friend can be called', () => {
  const { poker, calls, frames } = setup(() => Promise.resolve(media().stream));
  calls.start('b', 'Beta');
  poker._onMessage(encode(S2C.ERROR, { requestType: C2S.CALL_INVITE, msg: 'You can only call friends.' }));
  calls.hangup(); calls.start('c', 'Gamma');
  assert.equal(poker.call.peer.userId, 'c');
  assert.equal(frames.filter(f => f.t === C2S.CALL_INVITE).length, 2);
});

test('unacknowledged invites expire and transport loss permits retry', () => {
  const { poker, calls, timers } = setup(() => Promise.resolve(media().stream));
  calls.start('b', 'Beta'); calls.hangup();
  timers.get(calls._inviteTimer).fn();
  calls.start('c', 'Gamma'); assert.equal(poker.call.peer.userId, 'c');
  poker.ws.onclose();
  calls.start('d', 'Delta'); assert.equal(poker.call.peer.userId, 'd');
});

test('a late acknowledgement after timeout ends the orphan without harming a newer invite', () => {
  const { poker, calls, frames, timers } = setup(() => Promise.resolve(media().stream));
  calls.start('b', 'Beta'); const requestId = calls._pendingInvite.requestId;
  timers.get(calls._inviteTimer).fn(); calls.start('c', 'Gamma');
  calls._onState({ callId: 'expired', requestId, state: 'ringing', peer: { userId: 'b' } });
  calls._onState({ callId: 'expired', requestId, state: 'active', peer: { userId: 'b' }, room: 'old-dm' });
  assert.equal(poker.call.peer.userId, 'c');
  assert.ok(frames.some(f => f.t === C2S.CALL_END && f.callId === 'expired'));
  assert.equal(joins(frames).length, 0);
});
