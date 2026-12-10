# Clean stone edges and cast shadows

Owner correction, December10: the stone has an unwanted thin rim; also give it a shadow. Local artwork repair only. The earlier selected stone8 assets and A/B/C comparison remain intact as historical inputs. This directory contains the revised proposal on C's board; the owner has not thereby selected C or approved a new game.

- `render.mjs`: SVG source generator, using existing Sharp only. Run `node design/floating-boards/stone-shadow/render.mjs`.
- `black-face.svg/png`, `ivory-face.svg/png`:96-unit cleaned three-tone faces without cast shadows.
- `black-shadow.svg/png`, `ivory-shadow.svg/png`:128-unit padded standalone specimens with shadow.
- `preview.svg/png`: paired dark/light floating9×9 boards with the revised stones.
- `detail.svg/png`: enlarged black/ivory specimens over each theme's board/grid.
- `edge-check.svg/png`: original versus corrected faces, without shadows, for contour inspection.
- `receipt.json`: original source hashes, shape, exact palettes, shadow parameters and final PNG hashes.

The original darkest full-silhouette base was visible beneath antialiased lighter fills. The corrected face paints a middle-tone field, the complementary lower shade and the unchanged highlight first; an identity sRGB compositing filter makes these one painted layer before the outer clip is applied once. This removes the dark upper fringe without adding a stroke or changing the silhouette. Explicit sRGB avoids the small palette drift caused by a default linearRGB filter.

The soft shadow is a separate filter on the finished silhouette:0horizontal/5downward offset,3-unit blur, #101925 at36%opacity, in96-unit source coordinates. The generous filter area and padded standalone canvas keep it unclipped. Face shading still uses exactly the original three flat fills per stone.

Direct checks: both colors have maximum1RGB-channel difference among fully opaque face pixels versus the original (antialias rounding at internal transitions);4405black/4410ivory opaque pixels are exact matches. All padded shadow-canvas edge alpha values are0. Actual enlarged detail and paired board PNGs were inspected. Focused independent review found no actionable visual findings; see `.agent-sessions/design-1/floating-boards/stone-shadow-review.md`. Final sRGB correction was checked directly after the review's initial draft inspection; no geometry/layout changed.
