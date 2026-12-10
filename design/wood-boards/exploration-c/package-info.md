# Exploration C contents

- `boards.mjs` — final editable BOARDS export, options 8–10, self-contained grid-free SVG bodies.
- `render.mjs` — local QA renderer using existing Sharp; adds the common temporary 9×9-line charcoal grid.
- `8-flowing-maple.svg/png`, `9-quarter-sawn-honey.svg/png`, `10-cathedral-ash.svg/png` — individual 512×512 QA output, with grid.
- `preview.png` — side-by-side final comparison, 512 pixels per board (1536×512).
- `preview-256.png` — side-by-side size check, 256 pixels per board (768×256).
- `notes.md` — brief, design differences, findings from three inspected iterations and validation status.
- `iterations/01`, `iterations/02`, `iterations/03` — complete editable module and matching individual/comparison QA renders for each meaningful drawing iteration.

This folder is a design artifact only. The grid in the rendered SVG/PNG files is for comparison, not part of the body export. No live game source or state was changed.
