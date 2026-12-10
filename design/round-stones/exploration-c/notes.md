# Round-stone exploration C — candidates 8–10

Scope: design artwork only. No application files, services, browser, Git, account data, or other role files changed. Palette follows the owner's explicit three-tone instruction, overriding the older bicoloral UI glyph rule. Upper-left lighting; 96-unit grid; transparent outside each stone; intended display 48px with 24px inspection. Broad surface shading has no stroke-based visual-weight unit; useful spans are roughly 12–40 units.

## Drawing iterations

- **Iteration 1:** complete editable SVG definitions and dark/light sheets inspected at 96, 48 and 24px. All tones present, but 8 and 9 had overly similar crescent divisions, reducing the usefulness of the comparison.
- **Iteration 2:** widened 8's left crescent and replaced 9's crescent with an upper swept crown; adjusted 10's cap. Render inspected. The 8/9 distinction improved, while 9/10 still shared too much of the same upper cap silhouette.
- **Iteration 3 / final:** broadened 10's light face into a substantial rounded sweep and lowered its silhouette slightly; curved 8's shadow boundary upward and softened its crescent tip. Render inspected at the same scales and backgrounds. The candidates now differ by a left crescent (8), diagonal crown (9), and broad raised lens (10). All three solid tones remain visible at 24px in both families.

Final is the third iteration. No owner selection is implied. These are comparable candidates for the parent's ten-option sheet. Parent owns independent final rendered review; none is claimed in this branch.

## Files and validation

`stones.mjs` exports the requested `STONES` array and `body(palette)` functions. Clip IDs are prefixed by candidate number and increment per call, so repeated instances in an assembled SVG remain self-contained. Each pair shares geometry. `preview.png` includes all three pairs on dark navy and light surfaces, plus actual 48px and 24px instances. The standalone SVGs have no scene background.

`node design/round-stones/exploration-c/check.mjs` renders both palettes at 96/48/24, checks three allowed solid fills, rejects gradients/strokes/opacity/filters, measures transparent bounds, and confirms a useful population of exact-tone interior pixels at every size. `validation.json` retains the measured counts and bounds.
