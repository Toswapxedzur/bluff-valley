# Exploration A package

Design-only wooden board alternatives 1–4 for Bluff Valley. Owned path: this folder only.

- `boards.mjs`: pure final `BOARDS` module; each item exports `number`, `key`, `label`, `body()`. SVG bodies omit the game grid.
- `preview.png`, `preview.svg`: final four-board comparison at 512 per board, temporary identical 9 × 9 line grid.
- `preview-256.png`: final four-board comparison at 256 per board.
- `notes.md`: geometry, material constraints, inspected iteration findings and review handoff.
- `make-iterations.mjs`: writes a standalone editable iteration module; run with phase 1, 2 or 3.
- `render.mjs`: renders an existing iteration module using the checkout's installed Sharp. Run `node design/wood-boards/exploration-a/render.mjs 3` from checkout root. No install needed.
- `iterations/`: three retained editable drawing iterations and rendered QA evidence.

No services, browser state, source integration or publication. All files are Mini2-local task artifacts.
