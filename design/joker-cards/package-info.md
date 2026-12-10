# Black/red joker designs — December10,2026

Design-only proposal. Owner requested a small and full-size card for each joker:small has JK together diagonally;full now has JK with the jester (owner correction after the initial JOK request). Confirmed JK is a tight upright diagonal group, not opposite corners. Black and red use the existing deck inks#0a1428/#c81e2a.60×78 canvas and existing rounded card silhouette. No runtime or implementation changes.

## Current deliverables

- black-small.svg/red-small.svg:black/red JK cards. Both letters use the existing36-unit rank scale and1.3 stroke;upper J at5/5, lower K centred on the normal suit anchor40.8/57.92.
- black-big.svg/red-big.svg:full JK with source jester. J/K use18-unit rank scale/stroke0.8;4-unit upper-left inset. J is at4/4 and K at4/24. The earlier O was removed at the owner’s request;both letters retain the normal rank scale and weight. Illustration uses the normal court box19.5/6/35/66, with its natural wider/shorter aspect preserved.
- jester-black.svg/jester-red.svg:figure-only SVG crops of reference jokers2/3, excluding original Joker labels. Source SVGs remain unchanged in ../joker-reference/. Hat curves and all bells retained.
- preview-v8.png:current four-card enlarged/actual-size sheet, including42/82/108px samples.
- normal-comparison-v8.png:current unchanged normal Jacks against jokers at equal scale within each row.
- draw.mjs:editable composer;compare-normal.mjs:reference comparison renderer;check-lettering.mjs:normal/joker J painted-bounds comparison. Run each with node from checkout root;draw/compare accept version8. Detailed SVG sheets and earlier editable drafts are in .agent-sessions/design-1/joker-cards/.
- lettering-check.json:painted J bounds match current normal glyphs within0.1 design unit at10× raster measurement;nominal scale,weight and insets match. checks.json records intended-size content checks.
- preview-v1…v6.png and normal-comparison-v6.png:retained compact iteration evidence. v1 first placement;v2 tighter JK/larger source figure;v3 balanced diagonal;v4 restored hat curves after independent review;v5 matched normal36/18 sizes and weight;v6 matched O painted cap height;v7 centred lower K on the normal suit position. v1–v4 had smaller/lighter lettering and are superseded. Source snapshot filenames under role evidence preserve each meaningful draft.

## Source and review

Chris Aguilar Vector Playing Cards3.0, copyright2011/2019, LGPL3.0. Original:https://totalnonsense.com/open-source-vector-playing-cards/. Exact source mirror/revision/hashes and edition are in ../joker-reference/source.json;source-provided license notice retained as LICENSE-source.txt. J/K glyphs come from the existing deck-parts.js;O and card composition are new. Jesters are cropped original illustrations, not redrawn.

Independent joker_visual_review inspected reference images and actual final renders. v3 finding:crop detached upper bells;fixed/rechecked in v4. After owner questioned font size, v7 was compared against actual normal counterparts and reviewed again:equal apparent J size/weight,proportionate O,reasonable spacing at42/82/108px,no clipping/collisions/old labels. Wider source jester occupies less vertical height than a court figure in the same box;this is preserved aspect ratio,not a layout defect. No remaining supported issues. Owner subsequently said “store it”:v8 is the selected/stored artwork, recorded with pinned revision and file hashes in selected-v8.json. Implementer owns application changes/testing/local deployment;no integration was performed here.

Latest v8 is a local design repair:full JOK became JK,with K moved into the old O position. Small cards and all typography/artwork sizing remain at v7. Direct render inspection and normal-letter bounds check passed. Earlier v7 independent review remains in the iteration history;no new independent-review claim is made for this small text edit.

selected-v8.json pins the stored December10 version at31c18f6 with SHA256s for four SVG cards and both previews.
