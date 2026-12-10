# Round stone exploration B · candidates 5–7

Design-only work. No application source, services, browser, Git, credentials, other role files, or laptop writes were used. The brief's exact three-tone instruction overrides the standing five-tone game-art and two-tone glyph defaults.

## Candidates

- **5 · Flat lens:** wide, shallow ellipse; 80×60-unit footprint; visible lower edge with the calmest overall height.
- **6 · Soft bevel:** near-circular low dome; 74×76-unit footprint; continuous soft contour and a sweeping upper-left lighting step.
- **7 · Round cushion:** broader round body with gently fuller shoulders; 80×72-unit footprint; strongest lower-right volume.

All share one upper-left lighting hierarchy, broad filled surfaces, matched black/ivory geometry, and no gradients, outlines, transparency within the stone, markings, chips, seam holes, pips or facial details. The outside is transparent. Geometry uses a 96×96 viewBox. Surface depths are roughly 10–12 units at the lower edge, scaled to 5–6px at a 48px viewport; thin lines and rings are absent.

## Drawing iterations

1. `iterations/01-stones.mjs` / `01-preview.png`: complete initial pair set; inspected actual PNG. All three colors and edge depth read at 48/24px, but silhouette proportions were too similar.
2. `iterations/02-stones.mjs` / `02-preview.png`: flattened 5, regularized the round dome of 6, broadened 7 and increased its lower/right depth. Inspected actual PNG at both sizes. Profiles separated; 7 needed smoother shoulders and 6's cap needed a calmer lighting boundary.
3. `iterations/03-stones.mjs` / `03-preview.png`: gave 5 a slightly broader lower surface, softened 6's highlight curve, and rebuilt 7's shoulder/face curves as a fuller cushion. Inspected actual PNG. Retained as final `stones.mjs`; final `preview.png` was rendered and separately opened.

## Verification

SVG paint inspection: exactly the supplied three fills per stone; no stroke, gradient or opacity attributes. Per-invocation b5/b6/b7-prefixed clip IDs are unique, including when multiple matching pairs share a sheet.

Raster alpha bounds at 96px: 5 = x8–87/y18–77; 6 = x11–84/y10–85; 7 = x8–87/y12–83. All within 8–88.

All three exact palette tones survive antialiasing at 24px. Fully opaque exact-color pixels (hi/mid/lo): black 5=59/85/21, 6=84/103/20, 7=93/79/36; ivory 5=60/83/21, 6=83/103/20, 7=93/76/36. Matching silhouettes are visually coherent on the light and navy sheet areas.

Final sheet includes enlarged geometry plus true 48px and 24px SVG viewports. Final parent-level independent visual review remains with the coordinating agent; no further agents were spawned in this scoped exploration.
