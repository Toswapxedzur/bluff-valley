# Procedural wood studies 8–10

Final editable module: `materials.mjs`. `MATERIALS` contains 8 Amber cathedral (seed 81371), 9 Caramel ribbon (94213), and 10 Walnut flame (107819). Each `generate(size = 1024)` returns deterministic packed RGB data, width, height and channels. No image inputs, AI, browser, service, new dependencies or unseeded randomness were used.

The generator models the longitudinal exposed face of a trunk. A center drifting slowly down the board and a continuously increasing depth create open nested growth contours rather than end-grain target rings. Coordinate-warped coherent value noise disrupts the growth phase. Seeded variable widths and strengths form narrow latewood layers; growth-aligned noise creates elongated fibres, short vessels, and fine pores. Broad low-frequency variation changes the warm body tone without gloss or lighting overlays. Colour interpolates through warm brown shadow, amber/caramel midtone, and restrained honey highlights. Charcoal is never in generated material pixels.

## Retained iterations, rendered and inspected

- v1: initial open cathedral / diagonal ribbon / broad right-hand cathedral. Inspected `iterations/v1/preview.png` at 512 board and 256 thumbnail sizes. The repeated dark layers were too even and graphic; fine fibres were excessively straight.
- v2: irregular ring spacing, ring width, per-layer strength and stronger body variation; fibres and pores follow the growth phase. Inspected `iterations/v2/preview.png` and the full 1024px amber texture. Open arches and pores were clearer, but the third material was too similar to the first.
- v3: seasonal variation, sparse earlywood threads and tiny vessels; the walnut face gains a denser narrower cathedral, opposite lean and deeper body colour. Inspected `iterations/v3/preview.png` at 512 and 256. All grids remain readable; the three branches differ in grain geometry and warmth. The final contact sheet is copied to `preview.png`.

The QA renderer adds exactly nine horizontal and nine vertical charcoal lines to each study. Those lines occur only in board/thumbnail PNGs and the preview; the 1024px named material PNGs and module output are texture only. No stones, labels, borders, board bevels or text are baked into textures.

Final checks: repeated 256px generation produced byte-identical SHA-256 digests for all three seeds; each returned 196608 bytes and 3 channels. Actual RGB extrema were 8: [117,64,26]–[197,136,70], 9: [112,60,24]–[194,131,65], and 10: [112,60,24]–[179,117,58]. Kernel computation takes approximately two seconds for all three 1024px materials plus local PNG/contact sheet output on Mini2. The kernels use only JS built-ins; the renderer uses existing Sharp 0.35.5.

Re-render: `node design/procedural-boards/exploration-c/render.mjs 3` from the checkout. Passing 1 or 2 loads the matching retained historical kernel. Only direct self-review was performed here; no additional agent was spawned under the scoped assignment.

Filing note:full-resolution material/board/thumbnail iteration PNGs are retained under .agent-sessions/design-1/procedural-boards/bitmap-iterations/ with original-path/hash manifest bitmap-archive.json. Compact contact previews and editable kernels remain here;render.mjs can recreate full bitmap outputs.
