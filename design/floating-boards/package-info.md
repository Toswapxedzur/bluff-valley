# Floating grid board proposals

Owner request, December10: abandon the wooden-board direction and propose a scalable floating grid panel in Bluff Valley's own palette. Surface and grid contrast must adapt to the theme, keeping the black/ivory pieces legible. This is a design proposal for a possible shared game-board family; no new game rules or runtime integration are included.

- `exploration-a/`: parent-authored soft slate panel, approved stone8 palettes unchanged, proportional grid and restrained shadows.
- `exploration-b/`: independent balanced-slate exploration; see its source/notes.
- `exploration-c/`: independent firmer board and opposite grid-polarity exploration; see its source/notes.
- `comparison.svg/png`: normalized three-column A/B/C comparison, dark above/light below. Same480-unit board face, seven-stone pattern and600-unit scene per tile. Individual treatment choices remain visible.
- `grid-sizes.svg/png`: A's9/13/19-line study at the same420-unit board footprint in both themes.
- `render.mjs`: grid-size renderer and comparison assembler. Run `node design/floating-boards/render.mjs --comparison` after generating all three explorations. Uses existing Sharp; no installs or browser services required.
- `provenance.json`: SHA256 receipt for final sheets, exact approved stone inputs and the palette source read for this proposal.
- `stone-shadow/`: later owner-requested clean-edge stone revision with soft cast shadows, shown on C's board. This supersedes the stone treatment in the initial comparison, without selecting a board variant.

Palette authority is this checkout's `src/app.css`; exact approved stone sources are `design/round-stones/assets/08-black.svg` and `08-ivory.svg`. Fixed stone geometry and three-tone shading are maintained. Any derived surface colors are documented by the corresponding exploration.

Grid size labels count intersections/lines per direction, following the earlier board-study convention. Rectangular columns/rows and arbitrary render widths can be drawn by A's generator. This does not establish that every density is usable at every viewport: larger grids need adequate board area or a future zoom interaction.

The earlier wood proposals remain historical design evidence in `design/wood-boards/` and `design/procedural-boards/`; they are superseded by the owner's explicit change of direction.

Review evidence is in `.agent-sessions/design-1/floating-boards/review.md`.
