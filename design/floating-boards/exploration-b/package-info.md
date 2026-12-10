# Exploration B — Slate field

Independent floating-grid artwork proposal. Sources and exports stay in this folder.

- `render.mjs`: deterministic SVG construction and PNG export using existing project sharp; reads approved stone8 sources only.
- `measure.mjs`, `checks.json`: palette contrast, source hashes, line counts and raster-intersection audit.
- `notes.md`: palette derivation, actual render review, visibility tradeoffs and scope/provenance.
- `dark.svg` / `dark.png`, `light.svg` / `light.png`: normalized600×600 comparison tiles; face480 square at(60,72), shared seven-stone position.
- `paired-9x9.svg` / `.png`: independent paired dark/light final study at1440×780.
- `adaptation-13-19.svg` / `.png`: final13×13 and19×19 examples in both themes at1120×1080.
- `dark-9x9`, `dark-13x13`, `dark-19x19`, `light-9x9`, `light-13x13`, `light-19x19` (`.svg` and `.png`): individual640×640 final study boards.
- `iteration-1`, `iteration-2`, `iteration-3` (`.svg` and `.png`): retained drawing studies; iteration3 is final.

Reproduce from project root: `node design/floating-boards/exploration-b/render.mjs`, then `node design/floating-boards/exploration-b/measure.mjs`.
