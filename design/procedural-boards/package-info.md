# Procedural dark wood boards — ten variants

Owner requested richer dark amber/walnut wood like the supplied reference and then explicitly required PROCEDURAL generation. This is the current dark-material proposal;earlier pale SVG studies remain in ../wood-boards/. An initial image-generated preview was rejected and is not an input or asset in this folder. These boards use seeded mathematical pixels only. Design-only work,no app source/services/game behavior/integration/deployment changed.

## Current assets

- ten-boards.png:ten numbered dark wooden boards.
- with-stone-8.png:same candidates with the selected charcoal/ivory stone8,centred on fixed intersections.
- textures/01…10.png:1024×1024RGB material outputs from pure JS kernels,no photographed/sampled/AI textures.
- boards/01…10.png:512×512transparent board renders. Matching.svg files retain exact vector grid and link to ../textures/NN.png;keep folders together.
- render.mjs:generates textures,vector board assets and contact sheets using existing Sharp. Run node design/procedural-boards/render.mjs from checkoutroot. No installs.
- checks.json:seeds,material hashes,byte-for-byte same-seed test,9horizontal/9vertical counts and all81exactcharcoalintersections perboard.
- provenance.json:kernel source hashes and explicit zero wood-image inputs.
- exploration-a/:materials1–4,raw generator,three parameterized and inspected previewpasses,and full firstmaterial close-up.
- exploration-b/:materials5–7,three editable kernel iterations,contact previews and notes.
- exploration-c/:materials8–10,three editable kernel iterations,contact previews and notes.

Full-resolution intermediate bitmap drafts are retained under .agent-sessions/design-1/procedural-boards/bitmap-iterations/;bitmap-archive.json maps exact paths/hashes. Compact previews and editable source remain versioned. They can be regenerated without image services.

## Method and fixed grid

Integer hashes generate coherent lattice noise. Anisotropic domain warp,elliptical/trunk-cut growth fields,irregular early/latewood bands,fine fibres,vessels and pores form the material. Seeds and mathematical parameters determine every pixel. Warmbrown/amber colour triplets are continuously interpolated;the earlier3flat-tone restriction is for stones,not the wood material. Parent and two independent kernel studies produced the10 candidates;each retained3meaningful inspected drawing passes.

Each board has nine lines in each direction=81intersections. Coordinates64–448,step48 on512canvas. Dark charcoal#1C1A15,stroke4 chosen for readability on richer grain. Topface16/16/480/480,subtle physicalbottomlip toy504;all grids use identical geometry. No coordinates,logos,hoshi or decorativeframe. Stone8 keeps its exact three-tone palettes and geometry.

## Validation and review

Same-seed duplicate raw RGB calls match exactly. Ten finalmaterial raw/PNG SHA256s recorded;all810rendered grid intersections match the exact charcoal RGBA. Fresh procedural_board_review inspected both actual final sheets and kernel/grid sources:no actionablefindings;warm darker flowinggrain,cleargrids,legiblestonesonintersections,no clipping/seams/straydetails. Source contains no photo/AItextureinputs. Stronger figuring8–10 is an aesthetic alternative. Owner selection pending.
