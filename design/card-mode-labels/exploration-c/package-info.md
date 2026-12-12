# Exploration C — relationships and exact selection

Independent proposal only. All files belong to this bounded set; no app assets or implementation changed.

- `candidates.mjs`: exports `CANDIDATES`, with `key`, external `label`, `meaning`, and `body(theme='dark')` returning 96-grid SVG contents. `dark` selects warm whites; `light` selects charcoals.
- `render.mjs`: existing Sharp renderer; run `node design/card-mode-labels/exploration-c/render.mjs`.
- `preview.png`: actual 96 / 48 / 32 px on navy and light, at native pixel scale.
- Six `<key>-<theme>.svg` files: 96 px review assets.

## Design and actual-size review

**Landlord:** one large bust opposite two smaller equal busts. The unequal roles make the one-versus-two structure visible; the paired opposition remains spatially separated. This is a game relationship label rather than an illustration of bidding or combinations. At 48 px the individual heads and shoulders read directly; at 32 px the three role masses remain distinct. Potential interpretation: leader and followers rather than opponents. The external name supplies the game identity.

**Guandan:** two shared-shoulder partnerships in staggered ascending formation. Each partnership has two substantial heads and one connected body; the two groups have a broad gap. At 48 and 32 px both pairs remain countable. The offset hints at climbing without a crown or staircase ornament. Potential interpretation: generic paired teams; level/wildcard rules are intentionally not encoded.

**Omaha:** a hinged, broad two-jaw grabber selecting a pair. The negative interior is wide and functional, with no thin interior slits. A first rectangular caliper draft read as a cart; local refinement replaced its horizontal roof with a hinged arch and broad curving jaws. At 48 and 32 px the two selected spheres and open jaws remain visible. Potential interpretation: a clasp or robotic claw; this is an invented identity focused on exact-two selection, not a full rules diagram.

Visual unit: roughly 12 units on the 96 grid for primary masses; smaller heads are 16–20 units across and the necks are physical joins, not decorative lines. Intended display is 48 px, with 32 px checked as a stricter fallback. Only the owner's ten warm tones appear inside symbols. Upper-left lighting uses broad hard-edged diagonal bands; no gradients, strokes, card shapes, suits, letters, numbers, decorative borders, or exterior dark rim. Pair/group palette differences stay within the theme's dominant family.

Source references: `design/game-icons/icons.js`, actual `design/game-icons/sheet.png`, shared `memory/icon-design-rules.md`, and `memory/ui-design-preferences.md`. This subfolder does not modify the original icon system. No browser, service, installation, Git action, production state, or laptop write was used.
