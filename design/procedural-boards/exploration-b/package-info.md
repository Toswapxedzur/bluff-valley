# Exploration B

Owned procedural wood exploration for variants 5–7. All artifacts in this folder are project design candidates; no product source or browser state is changed.

- `materials.mjs`: final deterministic pure-JS material kernels, usable without dependencies.
- `render.mjs`: local PNG/QA renderer using the project's existing Sharp dependency.
- `finalpreview.png`: final 5/6/7 comparison at 512 board size with temporary charcoal grid and texture-only 256 thumbnails.
- `notes.md`: algorithm, seeds, iteration findings and contract/determinism evidence.
- `iteration-1/`, `iteration-2/`, `iteration-3/`: retained editable kernel snapshots and actual inspected outputs. Iteration 3 is final.

No external input images, AI image generation, network services, package installations, source integration or Git operations were used.

Filing note:full-resolution material/board/thumbnail iteration PNGs are retained under .agent-sessions/design-1/procedural-boards/bitmap-iterations/ with original-path/hash manifest bitmap-archive.json. Compact contact previews and editable kernels remain here;render.mjs can recreate full bitmap outputs.
