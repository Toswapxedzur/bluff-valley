# Slate panel study

Independent parent-authored A proposal. `render.mjs` generates `dark.svg/png`, `light.svg/png` and `pair.svg/png` using the existing Sharp dependency. No browser, game runtime or texture inputs.

The board is a single rounded surface with a restrained cast shadow. Dark theme uses the existing dark accent #7D91AC above #172334; light theme uses existing control fill #BFCBDA below #E7EDF6. Grids use #24354C and #59697E respectively. Both are darker than their local board surfaces; grid polarity follows local contrast, rather than mechanically inverting by theme name. Stone8 geometry and exact three-tone palettes are unchanged. A small cast shadow supports the ivory silhouette against pale slate.

`board()` accepts independent integer columns/rows >=2 and a drawing size, calculating even intersection spacing and proportional line/stone sizes. Visible studies use9/13/19 lines per axis, not cell counts. These are design drawings, not implemented game rules or interaction.

The first9×9 render was inspected, followed by a same-footprint9/13/19 density study. At420px the19×19 stones are small; a future interaction design must allow a larger board or zoom where needed, rather than treating every density as an equally usable touch target.

Sources: `src/app.css` palette; approved `design/round-stones/assets/08-black.svg` and `08-ivory.svg`. SVG clip IDs are namespaced for each stone and board.
