# Wood constructions 5–7

Design-only material exploration matching the selected flat three-tone charcoal/ivory game stones. These are unselected alternatives, not owner preferences or integrated game assets.

## Geometry and rendering contract

- `boards.mjs` exports `BOARDS = [{ number, key, label, body() }]` for boards 5–7.
- Each body is self-contained inner SVG using unique `b5`, `b6`, `b7` clip IDs. No game grid, stones, text, logos, decorative border, outline, gradient or raster texture appears in these bodies.
- Coordinates use a 512 × 512 viewBox. Every top face bounds x16, y16, width480, height480. The physical shallow underside extends to y504; it is an 8-unit slab edge, not a decorative frame.
- Large material panels and broad filled grain use three surface shades plus one underside shade. New warm wood hues follow the explicit task exception; preview stones and charcoal grid use the established game palette.
- Dominant grain widths are roughly 20–26 SVG units in v3 (10–13 px when shown at 256), with low material contrast. Material panels are substantially broader. Grain uses filled paths rather than black seam strokes.
- Temporary preview grid has exactly nine horizontal and nine vertical 3-unit charcoal lines, positions 64 through 448 in 48-unit steps: 81 intersections. Sample stones are illustrative swatches only and are not part of the board contract.

## Editable drawing iterations

1. **v1**: Straight bamboo laminations; three broad diagonal veneer bands and chamfered silhouette; straight edge-grain study with rounded profile. Inspected both 512 and 256 previews. Grid and stones were readable, but straight hardwood grain was too close to bamboo and some bamboo intervals were too regular.
2. **v2**: Widened bamboo panels, introduced sparse changes along its long grain, used more pronounced rounded edge-grain profile and curved grain, and trialled broad diagonal veneer accents. Inspected both sizes. Curved hardwood grain separated board 7 from bamboo; the diagonal accents needed a simpler distribution.
3. **v3 / final**: Irregular broad bamboo panels and 20-unit tapered grain; simplified veneer accent positions; added a broad pale grain return in the hardwood center to avoid a blank center flanked by two similar curves. Inspected both sizes. Charcoal grid stays visually dominant, pale stones separate from all three warm surfaces, and the constructions remain visibly distinct. All useful editable drafts and rendered previews retained.

## Candidate differences

- **5 Upright bamboo**: unequal, straight lamination widths; restrained near-parallel angular grain; softly rounded shallow slab.
- **6 Diagonal laminate**: oblique broad material joins and sparse oblique filled grain; chamfered slab corners. Material transitions cannot be confused with horizontal/vertical playing lines.
- **7 Broad edge grain**: three broad wood panels, curved lengthwise grain return and softer corners; fuller rounded slab appearance without an outer frame.

No browser, services, source integration, dependency installation, Git or other-agent files changed. Final independent comparison/review belongs to the parent's assembled ten-board sheet; this worker performed rendered checks and retains the evidence.
