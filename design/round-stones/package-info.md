# Round game stones — ten candidate pairs

Owner requested ten round game-stone designs, each black and white using the existing warm charcoal/light-yellow palette and exactly three colours per stone. Owner preferred number8 (crescent dome);selected-8.json pins the pair and source revision. The other options remain comparison history. This is artwork only; no src/, services, game rules, implementation or deployment changes.

## Deliverables

- ten-stones.png/svg:numbered1–10 sheet;each option contains matching black/ivory geometry.
- assets/:twenty transparent standalone96×96SVGs,01-black.svg through10-ivory.svg.
- size-check.png/svg:48/24px in dark/light contexts.
- render.mjs:assembles the three independently originated exploration modules, namespaces clip IDs, exports art, renders sheets and validates palette/geometry/small tone visibility. Run node design/round-stones/render.mjs from the checkout root. Uses existing Sharp;no installation.
- checks.json:twenty assets use exactly the three allowed fills,no gradient/translucent shading,nonempty in-bounds silhouette,matching pair geometry,and all three exact tones retain at least8 opaque pixels at24px.
- exploration-a/:1 balanced dome,2 low lens,3 full dome,4 deep belly;editable three-pass studies and own audit/preview/notes.
- exploration-b/:5 flat lens,6 soft bevel,7 round cushion;editable three-pass studies,preview and notes.
- exploration-c/:8 crescent dome,9 swept crown,10 raised lens;editable three-pass studies,standalone art,checks,preview and notes.

Palette in upper-left light/mid/lower-right shadow order:black #6E685B/#3E3A31/#1C1A15;ivory #FBF8EF/#F1E9D3/#E1D3AD. Three broad curved regions,never gradients,no markings/outlines/tiny cuts. Shape volume varies through roundness,flattening,dome,depth and highlight sweep. Footprints fit8..88 on96grid;48px primary with24px checks. Owner’s three-colour request overrides the older two-tone small-glyph rule for this stone task.

Final independent stone_final_review inspected both actual final PNGs and SVG geometry:ten judgeable smooth round candidates,matching pairs,all three tones visible at small sizes,no clipping/seams/outlines/stray detail. Variation is sufficient within this fixed direction;selection is aesthetic. Parent also inspected source-matching combined outputs. No remaining supported defects. Iteration notes belong to their respective original design paths;no owner selection is inferred.

selected-8.json records the owner’s preferred crescent-dome pair at source655d9d2;no integration was performed.
