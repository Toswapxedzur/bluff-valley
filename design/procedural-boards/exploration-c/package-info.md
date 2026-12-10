# exploration-c

Procedural wood art exploration owned by Design 1's assigned worker; materials 8–10.

- `materials.mjs` — final pure deterministic seeded RGB kernels, exported through `MATERIALS`.
- `render.mjs` — local Sharp renderer; accepts iteration 1, 2 or 3 (default 3), writes textures and QA views into `iterations/vN/`.
- `preview.png` — final comparable 512px board and 256px thumbnail views, with temporary charcoal 9×9 QA line grid.
- `notes.md` — algorithm, seeds, actual visual inspections, iteration decisions, runtime and contract checks.
- `iterations/` — three retained editable kernel/render snapshots and rendered PNG evidence.

Runtime dependencies: Node.js 22 and the checkout's already installed Sharp 0.35.5. No installs or external textures. Generated material output contains no grid or decoration.

Filing note:full-resolution material/board/thumbnail iteration PNGs are retained under .agent-sessions/design-1/procedural-boards/bitmap-iterations/ with original-path/hash manifest bitmap-archive.json. Compact contact previews and editable kernels remain here;render.mjs can recreate full bitmap outputs.
