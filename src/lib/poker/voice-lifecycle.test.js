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
  poker.call = { callId: 'call', state: 'active' };
  const joining = voice.join('conversation'); calls.hangup(); resolve(m.stream); await joining;
  assert.equal(poker.call, null); assert.equal(voice.active, false);
  assert.equal(m.track.readyState, 'ended'); assert.equal(joins(frames).length, 0);
});

test('a dropped direct call clears call UI and releases media', async () => {
  const m = media(), { voice, poker } = setup(() => Promise.resolve(m.stream));
  poker.call = { callId: 'call', state: 'active' }; await voice.join('conversation'); poker.ws.onclose();
  assert.equal(poker.call, null); assert.equal(voice.active, false); assert.equal(m.track.readyState, 'ended');
});

test('a revoked session cannot rejoin voice or keep its microphone stream', async () => {
  const m = media(), { voice, poker, frames } = setup(() => Promise.resolve(m.stream));
  poker._watching.add('table'); await voice.join('table'); poker.ws.onclose(); frames.length = 0;
  poker._onMessage(encode(S2C.HELLO_OK, { user: null }));
  assert.equal(voice.active, false); assert.equal(m.track.readyState, 'ended'); assert.equal(joins(frames).length, 0);
});
