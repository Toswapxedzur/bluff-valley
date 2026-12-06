// Run with the shared Patchright Page-code tool after installing voice-fixture.js
// in two owned main-profile bv-voice-{a,b}.localhost tabs and joining one room.
// Never launches a browser/profile or accesses a physical microphone.
async (page) => {
  const owned = page.context().pages().filter(p => /^http:\/\/bv-voice-[ab]\.localhost:4110\/table\//.test(p.url()));
  const a = owned.find(p => p.url().includes('bv-voice-a.'));
  const b = owned.find(p => p.url().includes('bv-voice-b.'));
  const check = (condition, text) => { if (!condition) throw Error(text); };
  check(owned.length === 2 && a && b, 'requires exactly the two owned voice fixture tabs');
  const state = p => p.evaluate(() => ({ active: window.__voice.active, muted: window.__voice.muted,
    peers: Object.values(window.__voice.peers).map(p => p.state), sockets: window.__blvVoiceFixture.sockets.length,
    tracks: window.__voice._localStream?.getAudioTracks().map(t => ({ enabled: t.enabled, state: t.readyState })) }), undefined, undefined, false);
  const measure = p => p.evaluate(async () => {
    const pc = [...window.__voice._pcs.values()][0], c = window.__blvVoiceFixture.contexts.at(-1);
    const stream = new MediaStream(pc.getReceivers().map(r => r.track).filter(t => t.kind === 'audio'));
    const source = c.createMediaStreamSource(stream), analyser = c.createAnalyser(), silence = c.createGain();
    silence.gain.value = 0; source.connect(analyser).connect(silence).connect(c.destination);
    await new Promise(r => setTimeout(r, 600));
    const samples = new Float32Array(analyser.fftSize); analyser.getFloatTimeDomainData(samples);
    const rms = Math.sqrt(samples.reduce((n, x) => n + x * x, 0) / samples.length);
    source.disconnect(); analyser.disconnect(); silence.disconnect();
    const inbound = [...(await pc.getStats()).values()].find(r => r.type === 'inbound-rtp' && r.kind === 'audio');
    return { state: pc.connectionState, rms, bytes: inbound?.bytesReceived, samples: inbound?.totalSamplesReceived };
  }, undefined, undefined, false);
  const baseline = [await measure(a), await measure(b)];
  check(baseline.every(s => s.state === 'connected' && s.rms > 0.02 && s.samples > 0), 'two-way decoded tone must be present');
  await a.getByRole('button', { name: 'Mute', exact: true }).click();
  const muted = await measure(b);
  check((await state(a)).muted && muted.rms < 0.001, 'mute must silence the remote decoded audio');
  await a.getByRole('button', { name: 'Unmute', exact: true }).click();
  const unmuted = await measure(b); check(unmuted.rms > 0.02, 'unmute must restore the remote tone');
  await a.getByRole('button', { name: 'Mute', exact: true }).click();
  const sockets = (await state(a)).sockets;
  await a.evaluate(() => window.__blvVoiceFixture.sockets.at(-1).close(), undefined, undefined, false);
  const until = Date.now() + 15000;
  let recovered = false;
  while (Date.now() < until) {
    const sa = await state(a), sb = await state(b);
    if (sa.sockets > sockets && sa.peers[0] === 'connected' && sb.peers[0] === 'connected') { recovered = true; break; }
    await new Promise(r => setTimeout(r, 200));
  }
  check(recovered, 'signaling reconnect must restore both voice participants');
  const rejoined = await state(a), mutedAfterReconnect = await measure(b);
  check(rejoined.muted && rejoined.tracks.every(t => !t.enabled) && mutedAfterReconnect.rms < 0.001, 'reconnect preserves mute');
  await a.getByRole('button', { name: 'Unmute', exact: true }).click();
  const afterReconnect = [await measure(a), await measure(b)];
  check(afterReconnect.every(s => s.rms > 0.02), 'reconnect restores two-way audio');
  await a.getByRole('button', { name: 'Leave voice', exact: true }).click();
  await b.locator('.voice-bar .peer').waitFor({ state: 'detached' });
  const left = await a.evaluate(() => ({ active: window.__voice.active,
    liveTracks: window.__blvVoiceFixture.streams.flatMap(s => s.getTracks()).filter(t => t.readyState === 'live').length,
    audioElements: document.querySelectorAll('audio[data-voice-peer]').length }), undefined, undefined, false);
  check(!left.active && left.liveTracks === 0 && left.audioElements === 0, 'leave releases media and peer elements');
  await b.getByRole('button', { name: 'Leave voice', exact: true }).click();
  return { passed: true, baseline, muted, unmuted, rejoined, mutedAfterReconnect, afterReconnect, left,
    scope: 'real main-profile WebRTC with synthetic tones; local direct ICE path, physical microphone/speakers and TURN not covered' };
}
