// Page-scoped synthetic audio for existing-main-profile voice acceptance.
// Install with Page.addInitScript only in owned bv-voice-{a,b}.localhost tabs.
// No microphone permission, real room capture, new browser profile or audible output.
(() => {
  if (!['bv-voice-a.localhost', 'bv-voice-b.localhost'].includes(location.hostname)) return;
  const h = window.__blvVoiceFixture = { streams: [], contexts: [], sockets: [], mode: 'normal', requests: 0, resolve: null };
  const NativeSocket = window.WebSocket;
  window.WebSocket = class extends NativeSocket {
    constructor(...args) { super(...args); if (new URL(String(args[0]), location.href).pathname === '/ws') h.sockets.push(this); }
  };
  navigator.mediaDevices.getUserMedia = async () => {
    h.requests++;
    if (h.mode === 'denied') throw new DOMException('Synthetic denied microphone', 'NotAllowedError');
    const context = new AudioContext(), output = context.createMediaStreamDestination();
    const tone = context.createOscillator(), gain = context.createGain();
    tone.frequency.value = location.hostname.includes('-a.') ? 440 : 660;
    gain.gain.value = 0.1; tone.connect(gain).connect(output); tone.start();
    h.contexts.push(context); h.streams.push(output.stream);
    await context.resume();
    if (h.mode === 'deferred') return new Promise(resolve => { h.resolve = () => resolve(output.stream); });
    return output.stream;
  };
  new MutationObserver(() => {
    for (const el of document.querySelectorAll('audio[data-voice-peer]')) el.muted = true;
  }).observe(document, { childList: true, subtree: true });
})();
