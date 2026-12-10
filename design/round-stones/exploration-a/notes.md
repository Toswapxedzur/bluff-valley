# Round game stones · exploration A · candidates 1–4

Design-only exploration on Mini2, 2026-12-10. Scope: this folder only; no application source, browser, services, dependency installation, Git, other role records or laptop writes. Final direction remains an owner choice. No further agents were spawned; parent receives the actual final preview for the independent completion review.

## Fixed brief and scale

Each candidate is one matching black/ivory pair, 96×96 coordinates, transparent outside a smooth round or gently elliptical unified silhouette within 8..88. Exactly three flat colors per stone: black #6E685B/#3E3A31/#1C1A15 and ivory #FBF8EF/#F1E9D3/#E1D3AD. Broad curved upper-left lighting, no gradients, outlines, translucent paint, markings, holes, pips or tiny details. Three-tone task instruction overrides the older small-glyph two-tone rule.

Target display box 48px (piece width about 40px); checked at 24px (piece width about 20px), also shown at 96px for construction. Broad bands vary with the convex surface rather than forming a decorative outline. Typical broad surface-shading unit is 12–20 units on the 96 grid; light and shadow areas remain filled blocks at 24px. No physical seam or separate rim is drawn.

## Options

1. **Balanced dome** — 80×76 footprint, moderate cap and body. Familiar almost-round lens.
2. **Low lens** — 80×62 footprint, gently flattened top, broad shallow body. Lowest profile.
3. **Full dome** — 78×78 circular footprint, large wrapping upper-left highlight. Fullest spherical impression.
4. **Deep belly** — 80×74 footprint, strongest lower-right shadow mass, compact top cap. More substantial body than 1 or 2.

## Three inspected drawing iterations

- **Iteration 1** (`iteration-1.mjs`, PNG and SVG): complete four-pair first exploration. Render inspected with `view_image` on navy and light backgrounds at 96/48/24px. Profiles were distinct, but 1 and 3 had weak ivory shadows at 24px; 4's lower band felt more like a cylinder rim than a convex lens.
- **Iteration 2** (`iteration-2.mjs`, PNG and SVG): broadened lower-right shadow masses in all four, curved the body transitions, adjusted highlights. Render inspected at all three sizes. All tones separated more clearly; 3's tall ellipse seemed less naturally Go-like than a round dome.
- **Iteration 3** (`iteration-3.mjs`, PNG and SVG): changed 3 to a circular footprint and widened its curved cap; rounded 1's cap transition; deepened 4's footprint and broadened its cap. Actual render inspected at all three sizes. Kept the low lens 2 from iteration 2 rather than introducing arbitrary changes. This is the final `stones.mjs`/`preview.png` version.

## Validation

`node design/round-stones/exploration-a/audit.mjs` passes: all eight SVGs contain precisely their three allowed fill values; no gradient, opacity, stroke or filter; all alpha bounds inside 8..88; all three exact opaque tones remain present at 96/48/24. At 24px each color occupies at least 24 fully opaque pixels across every stone. Antialiased boundary pixels are normal renderer coverage, not additional SVG paint colors. `audit.json` retains counts and bounds. IDs are candidate-prefixed and palette-qualified, so black/ivory pairs do not collide.

`render.mjs` uses existing project Sharp only. Final module is pure JavaScript without imports, filesystem access or rendering side effects; exports `STONES` with `{number,key,label,body(palette)}`. Final preview arranges the four black/ivory pairs side-by-side, with 48px and 24px context checks below.
