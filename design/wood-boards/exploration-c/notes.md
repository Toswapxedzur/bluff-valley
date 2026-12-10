# Exploration C — wooden boards 8–10

Design-only alternatives for the selected flat charcoal/ivory stones. No source integration, installation, service or browser activity. Authoritative handoff source is `boards.mjs`; no cross-host copy is required by this bounded task.

All three use a 512×512 viewBox, top face x16/y16/480×480, 8-unit physical bottom lip ending at y504, four opaque flat warm wood shades, filled grain curves and no decorative outline. Their material colors deliberately sit outside the exact icon palette as permitted by the board brief. The renderer's temporary charcoal grid is 9 lines in each direction, at 64…448 in steps of 48. It is absent from `body()`.

- **8 — Flowing maple:** broad vertical wandering grain, asymmetric spacing, rounded 20-unit corners. Quietest organic movement.
- **9 — Quarter-sawn honey:** straighter vertical growth bands and four sparse cross-grain rays, firmer 10-unit corners. Most restrained and regular grain.
- **10 — Cathedral ash:** broad, irregular nested growth arches, 15-unit corners. Strongest wood character; its larger pattern is deliberately more apparent than 8/9, while the grid remains clearly dominant.

These are distinct grain/profile options, not color swaps. No preference is attributed to the owner.

## Retained editable iterations

Each iteration contains an editable module, individual QA SVG/PNG renders, and comparison PNGs at 512 and 256 per board. Actual PNGs were opened and inspected at both sizes.

1. `iterations/01`: complete initial drafts. Flowing bands were too bold, rays too frequent, and cathedral arches too mechanically regular. The grid was readable but grain competed more than intended.
2. `iterations/02`: lower material contrast, fewer and shorter rays, outer cathedral pattern extended beyond the face and asymmetric inner arch geometry. The overall wood field became calmer; pale bands and regular arch steps still attracted unnecessary attention at 256.
3. `iterations/03`: further reduced grain contrast, gentler flowing curvature, shorter organic ray shapes, less regular cathedral nesting. Retained as final. Grid remains clear at 256 and grain remains visibly wooden at 512.

## Checks and review

Direct module checks confirmed exactly four hex colors per body, exact top-face geometry, unique c8/c9/c10 clips, no grid strokes/lines, gradients, images or filters. Final PNGs opened at 512 and 256. Final `boards.mjs` matches iteration 03. Parent requested to independently inspect actual final PNGs as part of complete-set review; do not represent author inspection as independent review.

Run `node design/wood-boards/exploration-c/render.mjs` from checkout root to reproduce final QA renders. Pass `01`, `02`, or `03` to reproduce an iteration. Uses the existing checkout Sharp dependency; no installation.
