# Wooden9×9 boards — ten proposals

Owner requested ten wooden board versions with charcoal grid after preferring roundstone8. Stated playing-grid interpretation:nine lines in each direction,81intersections. These are design assets only;no app source,game behavior,services or deployment changes. No board selected yet.

## Deliverables

- ten-boards.png/svg:all ten numbered empty boards at equal scale.
- with-stone-8.png/svg:same boards with approved/preferred stone8 samples placed on intersections. Illustrative arrangement only.
- assets/:01.svg/png through10.svg/png,standalone512×512woodenboards with exact sharedgrid.
- render.mjs:combines the three independent wood-body modules,namespaces IDs,adds common grid,exports assets and renders both sheets. Also verifies9h+9v lines and all81rendered intersections perboard. Run node design/wood-boards/render.mjs from checkoutroot. Uses existingSharp;no installs.
- checks.json:number/key/label/exportpath,gridcoordinatecontract and810verified rendered charcoalintersections across all10.
- exploration-a/:1flowingmaple,2quarter-sawnash,3honeycathedral,4laminatedash. Four lightwood studies with three meaningful inspected512/256iterations and notes.
- exploration-b/:5uprightbamboo,6diagonallaminate,7broadedgegrain. Three construction/material studies with inspectediterations and notes.
- exploration-c/:8flowingmaple,9quarter-sawnhoney,10cathedralash. Three woodgrain studies with inspectediterations and notes.

## Geometry and style

Canvas512×512;topface16/16/480/480,with optional physicalbottomlip toy504. Gridcoordinates64–448 inclusive,step48;charcoal#3E3A31,uniform3.2-unitstroke,roundcaps. Exactly18 gridlines and81intersections,no coordinate labels,decorativeframes,logos or extra marks. Wood uses fourflat warm materialtones perproposal,calm stylized grain,subtle physicaledges;no gradients or gloss. The previous exactthree-tone requirement belongs to the stones. Gridandscale are constant so grain,construction,tone andedge differences can be compared fairly.

Stone8 is the selectedcrescent-dome geometry from ../round-stones/exploration-c/stones.mjs;black/ivory palettes remain its exactthree tones. Contextsamples use56-unitSVGboxes centred on fixed intersections,with no game/session/data operations.

Fresh independent wood_board_review inspected both actual combined PNGs and all tenSVGgrids:9horizontal/9vertical uniformly48spaced,woodvariants distinguishable,gridsreadable,stone8legibleonintersections,no visibleclipping/seams/artifacts/irrelevantdecoration. No actionablefindings. Parent inspected both renders and verified exactcharcoalpixels at all810 intersections. Physicalwood names describe visualstudies,not authenticatedtimberspecifications.
