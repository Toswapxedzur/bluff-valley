# C · Suspended slate

Artwork proposal only. One smooth, shallow slab floats on a dispersed downward shadow. Its continuous face carries the grid directly; no rim, inset frame, grain, texture, decorative border, coordinates, or interface panels. Dark mode's face is lighter than its surroundings; light mode's face is darker. The 7/640 depth expresses construction rather than adding a surrounding frame.

- `paired-preview.svg/png`: final paired 9×9 boards, no labels; `paired-preview-700.png` checks a 276px face per theme.
- `dark.svg/png`, `light.svg/png`: normalized comparison tiles, 600×600; face 480×480 at (60,72), label at (40,40), and parent's common seven-stone comparison pattern. Independent five-stone composition remains in `paired-preview`.
- `dark-9.svg/png`, `light-9.svg/png`: transparent standalone board art; `*-context` include the theme background.
- `scaling-preview.svg/png`: 5×5, 13×13 and 19×19 in both themes at 345px face size.
- `render.mjs`: editable generator; uses existing Sharp. Run `node design/floating-boards/exploration-c/render.mjs` from the checkout root.
- `checks.json`: deterministic line-count checks for N=2/5/9/13/19/27, both themes.
- `iteration-01.svg/png` and `iteration-02.svg/png`: retained earlier review stages.

## Construction and color

Face width 552 on a 640 viewBox; corner radius17; grid inset32; N equally spaced lines per axis; pitch `(552−64)/(N−1)`. Stone8 artwork's external visible diameter is about0.855 pitch. Stroke scales with pitch, clamped to1.7–3.2 artwork units, so dense boards retain open cells. At345px face size the19×19 pitch is17px and actual stone diameter is14.6px; a bigger canvas or zoom is preferable for play. Arbitrary N is a geometry capability, not a claim that arbitrarily dense positions remain playable in a fixed space.

Dark mode uses #172334 ground, #67788F face (about38% #7D91AC +62% #59697E), #24354C grid and #324A66 underside. Light mode uses #E7EDF6 ground, #59697E face, #BFCBDA grid, #324A66 underside. Surfaces stay in the Bluff Valley blue-gray family. Shading uses broad flat regions; the only soft effect is the slab shadow.

The exact approved08 stone shape, three-region paths and warm palettes are read unchanged from `design/round-stones/assets/08-{black,ivory}.svg` for both final themes. An earlier cool adaptation is retained only in rejected iteration02. No outline or extra fourth tone is added.

## Iteration findings

1. Initial pair: #7D91AC pale face, original warm stones,12-unit slab. Actual render inspected: clear grid and black pieces; ivory bottom edge only2.17:1 against pale face, and the thick underside felt more physical than floating.
2. Refined pair: lowered pale face to #74869E, proposed cool ivory,7-unit depth. Actual render inspected at full and half scale: stronger ivory silhouette and compact construction. Parent review rejected the cool/blue ivory because the warm approved family is binding. The contrast problem is addressed through the board face in the final pass.
3. Final pass: restored exact warm ivory and lowered dark-theme face to #67788F; darkened its grid to #24354C. Original ivory lower tone now has3.03:1 contrast against that face, black darkest region3.86:1. Light theme retains original black darkest region3.10:1 and ivory lowest tone3.77:1. These ratios describe flat fill pairs, not a blanket accessibility claim for every curved shading point. Grid stroke now follows pitch rather than remaining3.2units at every N; occupied sample intersections are deduplicated for very small N. Actual normalized600, half-size pair and5/13/19 renders inspected: grid and stone separation remain visible;19×19 at345px face is dense, so retain zoom/larger sizing. N=2/5/9/13/19/27 line counts checked. Parent performs independent review; no subagents, app edits, services, browser, Git, or other exploration reads were used here.

Selection remains open; no owner approval or integration is inferred.
