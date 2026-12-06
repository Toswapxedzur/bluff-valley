# Scoped proposal packages

`table-glyphs-proposal-20261206.patch` contains only Design 1's text-to-glyph prototype deltas, layered on the inherited Mini2 source snapshot. It includes two independently originated glyph candidates, shared buttons, preserved original hover/focus labels and accessibility names, normal table/voice/chat wiring, and a local comparison route at `/design/table-glyphs`.

The owner requested shared table controls first: Stand, Sit out/Sit back, Rebuy, bots, voice and chat. Multicolor is permitted for these glyphs, overriding the older two-tone restriction for this proposal. The owner has not selected a candidate or approved integration/restoring archived modes. Keep bot stake values visible. Existing focus, translations and touch labels remain.

This branch preserves extensive inherited dirty work. The patch was built from three captured pre-task files plus ten task-owned new files and verified to reconstruct the proposal byte-for-byte in an isolated temporary tree. This package commit is not a deployable source baseline. Do not bulk-stage the working tree or apply over a divergent file without inspecting its source.

Runtime: Design 1's local MySQL 3311; app loopback 4111. Exact checks, screenshots, baseline hashes and current state are under `.agent-sessions/design-1/glyph-pass/`. Build passed. Hover, keyboard focus, Escape, disabled-button labels, translated states and 390px layout checked. Live local Hold'em exercised seat pause/resume, Rebuy modal, chat Send, Add Standard bot and Stand. Voice membership/mute was exercised only in the local simulation; no microphone permission requested. Independent final review resolved light-theme and active-voice contrast findings. No production data or deployment touched.
