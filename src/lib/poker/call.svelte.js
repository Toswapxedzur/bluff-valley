// Out-of-game friend voice calls (Phase E). This is a thin CALL-LIFECYCLE layer
// (ring / accept / decline / hang-up) on top of the existing table-voice mesh:
// once a call goes 'active', both peers join the DM conversation's voice room
// (`voice.join(room)`) and the WebRTC mesh in voice.svelte.js carries the audio.
//
// Call state itself lives on the poker store ($state) so any component can read
// it: `poker.incomingCall` (someone ringing me) and `poker.call` (my current
// outgoing/active call). This controller owns the transitions + voice join/leave.

import { browser } from "$app/environment";
import { poker } from "./client.svelte.js";
import { voice } from "./voice.svelte.js";

const ENDED_MSG = {
  declined: "Call declined",
  busy: "They're on another call",
  unavailable: "They're offline right now",
  ended: "Call ended",
};

class Calls {
  _pendingInvite = null;
  _cancelledCallId = null;
  _inviteTimer = null;
  _expiredInvites = new Set();

  _clearInvite() {
    clearTimeout(this._inviteTimer);
    this._inviteTimer = null;
    this._pendingInvite = null;
  }

  constructor() {
    if (browser) poker.setCallHandlers({ state: (m) => this._onState(m), disconnected: () => {
      this._clearInvite();
      if (poker.call || poker.incomingCall) this._teardown();
    }, error: (m) => {
      if (m.requestType === "call.invite" && this._pendingInvite && (!m.requestId || m.requestId === this._pendingInvite.requestId)) {
        this._clearInvite(); this._teardown();
      }
    } });
  }

  // Convenience reads for the UI.
  get muted() { return voice.muted; }
  get peers() { return voice.peers; }

  // Start calling a friend (out of game).
  start(userId, name) {
    if (poker.call || poker.incomingCall || this._pendingInvite) return;
    const requestId = `${Date.now()}-${Math.random()}`;
    this._pendingInvite = { userId, requestId, cancelled: false };
    this._inviteTimer = setTimeout(() => {
      this._expiredInvites.add(requestId);
      this._clearInvite(); this._teardown();
      poker.toast = { level: "error", text: "Call request timed out. Try again." };
    }, 10000);
    poker.call = { callId: null, state: "calling", peer: { userId, name: name || "Player" }, outgoing: true };
    poker.startCall(userId, requestId);
  }

  accept() {
    const inc = poker.incomingCall;
    if (!inc) return;
    poker.call = { callId: inc.callId, state: "connecting", peer: { userId: inc.fromUserId, name: inc.fromName } };
    poker.incomingCall = null;
    poker.acceptCall(inc.callId);
  }

  decline() {
    const inc = poker.incomingCall;
    if (!inc) return;
    poker.declineCall(inc.callId);
    poker.incomingCall = null;
  }

  hangup() {
    if (this._pendingInvite) this._pendingInvite.cancelled = true;
    if (poker.call?.callId) {
      this._cancelledCallId = poker.call.callId;
      poker.endCall(poker.call.callId);
    }
    this._teardown();
  }

  toggleMute() { voice.toggleMute(); }

  // ---- server-driven ----

  _onState(msg) {
    const { callId, state, peer, room } = msg;
    if (state === "ringing") {
      // Server acknowledged our outgoing invite is now ringing at them.
      if (this._expiredInvites.delete(msg.requestId)) {
        this._cancelledCallId = callId; poker.endCall(callId); poker._stopRing(); return;
      }
      if (poker.call?.callId === callId) return;
      const invite = this._pendingInvite;
      if (invite && (invite.userId !== peer?.userId || (msg.requestId && invite.requestId !== msg.requestId))) { poker._stopRing(); return; }
      this._clearInvite();
      if (!invite || invite.cancelled || poker.call?.state !== "calling") {
        if (invite?.cancelled) { this._cancelledCallId = callId; poker.endCall(callId); }
        poker._stopRing(); return;
      }
      poker.call = { callId, state: "ringing", peer, outgoing: true };
      return;
    }
    if (state === "active") {
      // Late acknowledgements must never undo a local hang-up or open its mic.
      if (poker.call?.callId !== callId) {
        if (callId === this._cancelledCallId) poker.endCall(callId);
        if (poker.incomingCall?.callId === callId) poker.incomingCall = null;
        poker._stopRing(); return; // another tab may have accepted; do not end its call
      }
      if (poker.call.state === "active") return;
      poker.call = { callId, state: "active", peer, room };
      poker.incomingCall = null;
      voice.join(room); // media plane: existing mesh over the DM's voice room
      return;
    }
    // ended | declined | busy | unavailable
    this._expiredInvites.delete(msg.requestId);
    const pendingReply = this._pendingInvite?.userId === peer?.userId && (!msg.requestId || msg.requestId === this._pendingInvite.requestId) && (state === "busy" || state === "unavailable");
    if (poker.call?.callId !== callId && poker.incomingCall?.callId !== callId && !pendingReply) return;
    this._clearInvite();
    this._teardown();
    poker.toast = { level: "info", text: ENDED_MSG[state] || "Call ended" };
  }

  _teardown() {
    poker._stopRing();
    voice.leaveRoom(poker.call?.room); // also cancels unresolved permission for this call
    poker.call = null;
    poker.incomingCall = null;
  }
}

export const calls = new Calls();
