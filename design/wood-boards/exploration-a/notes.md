# Wood-board exploration A

Assigned subset: boards 1–4 of the ten-board comparison. Local design assets only; no production/UI implementation, dependencies, services, browser, Git, or other role paths touched.

Fixed geometry: 512 × 512 viewBox; top face x16/y16, 480 × 480; lip at most y504. No decorative frame, coordinates, logos or marks. Every `body()` returns self-contained inner SVG with an `a<number>face` clip. Final body deliberately contains no grid. QA render overlays the identical charcoal `#3E3A31` grid on each board: exactly nine lines in each direction at 64…448, step 48; 81 intersections. Grid width is 2.2 viewBox units in these temporary previews.

Material style: four flat warm shades per board, substantial filled grain ribbons, no strokes/noise/gradients/gloss. Wood surface colors are material shades rather than the ten-tone icon palette. Broad ribbons are chiefly 14–30 units wide at the 512 intended size. They remain visible at 256 without becoming a dense network of hairlines. The game grid is a functional geometry overlay and is added by the parent.

## Retained iterations

1. `iterations/01`: initial four constructions. Inspected `preview.png` at 512 per board and `preview-256.png` at 256 per board. Grain was legible but too emphatic, particularly the dark right laminate; maple corners also read softer than needed.
2. `iterations/02`: softened dark grain on all four; made maple corners and lip shallower; tightened ash and laminate corners; reduced honey lip and removed a redundant lower-right grain ribbon. Inspected both sizes. Grid stayed clear, and the laminate no longer read as a dark side-panel. Honey's slanted arc construction still read more like decorative ribbons than a cathedral cut; laminate still used an unnecessary fifth material shade.
3. `iterations/03`: narrowed/relaxed the lower maple ribbon, slimmed the right ash ribbon, redrew honey as nested asymmetric cathedral arches, relaxed the laminate center ribbon and brought the laminate to four material shades. Inspected complete 512 and 256 renders. The four constructions remain distinguishable; charcoal intersections remain clear on all material zones. Final root module and previews are exact copies of this iteration.

## Candidate differences

1. Flowing maple — pale golden maple, horizontal long grain, rounded 14-unit corners, shallow 6-unit lip.
2. Quarter-sawn ash — cooler warm ivory face, nearly straight vertical grain, crisp 8-unit corner radius, 8-unit lip.
3. Honey cathedral — strongest honey face, broad arched grain, 12-unit corners, minimal 5-unit lip. Its visible arch pattern is the most expressive option.
4. Laminated ash — three wide joined strips with flowing vertical grain and tonal construction differences, 10-unit corners, 8-unit lip. No seam strokes or decorative edge band.

Direct validation: each body uses exactly four flat fill colors; fixed top geometry and unique clip prefixes present; no `stroke`, `line`, `text` or gradient in final body. Parent is responsible for the assembled set's fresh final visual review, including selected stones and the production-width grid; these assets have only local author inspection so far. No owner aesthetic selection implied.
