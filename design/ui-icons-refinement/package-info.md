# Warm UI icon review — December 7, 2026

Owner requested revisions to the numbered original icon set and matching additions. Proposal only: artwork review is now wired into the local game preview; game handlers remain unchanged. Integration is not approved. Previous line-glyph gameplay prototypes remain a separate proposal; this review does not approve integration.

- `reference-icons.mjs`: exact snapshot of the existing original icon source at the start of this pass. Keeps the reference fixed and rendering independent of later changes to the dirty inherited source.
- `icons.mjs`: 12 revised originals, preserving their original numbers/keys, plus seven new actions numbered34–40.
- `table-additions.mjs`: six new controls numbered28–33; contains editable development iterations and alternative metaphors.
- `render.mjs`: generates before/after and new-icon numbered sheets, including18/24px and light-theme samples. Run `node design/ui-icons-refinement/render.mjs v5` from the checkout root. Output: `.agent-sessions/design-1/icon-reference/refinement/`.
- `render-all.mjs` → `preview-all.svg` / `preview-all.png`: unified40-icon numbered table, using revised originals and all new additions. Run `node design/ui-icons-refinement/render-all.mjs`.
- `preview-originals.png` / `preview-additions.png`: final numbered review sheets.
- `table-additions-drafts/`: editable SVG/renderer and PNG evidence for three refinement iterations and open-metaphor exploration.

Palette: original warm ivory/yellow and charcoal families; no green was added from the informal “jade” description. Main thickness unit12 on96grid, intended UI sizes18/24px. Each part uses two discrete tones, with broad shading for physical chip faces/sides. Numbers and labels belong to the review sheets only.

Owner feedback applied: fewer tiny details; distance-readable silhouettes; plain mute mark; wider sun-ray spacing; no microphone-slash notch; phone ends inward; remove message-tail cutout while retaining its dots; larger trophy/medal openings; distinct keyhole; clean friend modifiers; recognizable physical chips and proportionate arrows. Approved originals remain unchanged.

New metaphor tradeoffs remain owner-reviewable: mug means taking a break, return arrow means returning to play, equals means matching a bet. Original action text remains necessary for tooltips/accessibility when integrated. Sit-out/sit-back pause/play alternatives are preserved in table-additions.mjs.

Latest owner corrections applied:2/9solid unperforated mute slashes,10thicker handset connector,11thinner connector,40constant14-unit question-mark width (including dot),38one standard shallow casino chip matching27/31.28was explicitly accepted and remains unchanged. Latest detailed render versionv5; unified table regenerated.

Page preview: `build-preview.mjs` generates all48reviewed glyphs into src/lib/ui-icons.js. Local Icon/TableGlyph wrappers namespace every clip/mask ID; table actions alias to the new names, unsupported actions retain earlier line glyphs. Replay uses proper Play/Pause symbols. Scoped source delta is patches/warm-icons-page-preview-20261207.patch against this chat’s captured pre-page-preview source (not a complete game release). Actual screenshots/build/review/cleanup are in .agent-sessions/design-1/icon-page-preview/.

Owner theme correction: every UI glyph is bright in dark mode and dark in light mode, including filled/hovered controls. Shared src/lib/ui-icon-palette.css enforces the palette on each SVG; contrasting button fills avoid reversing it. Both icon wrappers import it. Final browser evidence: icon-theme-preview/{dark,light}.png. The full page-preview source package now contains9files and replaces its prior revision against the same baseline.

Completion: remaining.mjs adds41–48Clear,Skip,Spin,Hit,Blackjack Stand,Join waitlist,Leave waitlist,Invite. Skip/Invite reuse existing matching symbols. render-remaining.mjs renders them in both themes at80/22/18px; preview-remaining.png is final. render-all.mjs now generates all48numbered icons. Three development renders/snapshots are under icon-completion/.

build-preview.mjs validates every one of the35existing table-control names and emits shared TABLE_ICON_ALIASES. TableGlyph no longer imports or falls back to old line artwork. ReplayBar centers all glyphs using flex; Play/Pause is40×36with28pxSVG, and uses theme-control fill for contrast. The design page includes the actual ReplayBar with a four-step local visual harness. Handlers on real game/replay components remain unchanged; banked Play now selects the Play glyph instead of Sit back. Final page PNGs/validation/review are in .agent-sessions/design-1/icon-completion/.
