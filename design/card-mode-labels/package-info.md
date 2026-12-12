# Card-game label proposals

Owner request, December12: design labels for Landlord, Guandan and Omaha. Interpreted as the existing lobby's game-selection pictogram plus name. This is artwork/design only; no mode registration, runtime integration or new game behavior.

- `build.mjs`: assembles the proposed set from the independent candidate modules, exports six theme-specific96×96SVGs and rendered comparison sheets. Uses existing Sharp; run `node design/card-mode-labels/build.mjs`.
- `labels.svg/png`: proposed three labels, dark/light, shown at128/48/32px.
- `lobby-preview.svg/png`: six-mode context with original Hold'em, Big Two and Blackjack artwork alongside the three proposed labels. Guandan has the example selected surface. Existing reference assets remain unchanged.
- `alternatives.svg/png`: nine independently originated candidates arranged in A/B/C rows, retained for meaningful owner choices.
- `assets/`: theme-specific proposed standalone SVGs. Game names are accessible titles and external labels, not painted letters inside symbols.
- `proposal.json`: source paths/hashes, symbol interpretations and final sheet hashes. Author's proposed combination, not owner selection.
- `approval-20261212.json`: later owner authorization to implement the latest trio and three additional separate categories, yielding six. This supersedes the original proposal's unapproved status for that integration scope.
- `implementation-brief.md`: canonical Execution handoff, with rule baselines, source assets, integration/acceptance boundaries and honest dispatch status. Approval/file availability is distinct from a sent chat message or completed implementation.
- `checks.json`: direct final SVG/palette/alpha-boundary checks.
- `exploration-a/`: cap, link and four-chip object studies.
- `exploration-b/`: independent auction gavel, interlinked partnership, four-source pot studies.
- `exploration-c/`: independent role/team relationship and pair-selector studies.

The proposed combination uses B's Landlord gavel (bidding), C's Guandan two partnerships (fixed2v2), and A's four individual Omaha chips (four private options; physically distinct from Hold'em's chip stacks). The names carry the unambiguous game identity. Omaha's chip count is a mnemonic, not an instruction that chips/cards are played four-at-a-time. Its symbol stays betting-structure neutral because Omaha can have different betting structures.

Fixed style:96-unit geometry, exact ten warm chess tones, no visual lettering/numbers/card/suit shapes, no decorative outlines or gradients, upper-left stepped lighting. New icons use bright dominant bodies on dark UI and dark bodies on light UI. Intended lobby size48px;32px samples check compact use. Broad stems and masses target roughly10–15sourceunits where construction permits; internal player gaps/face marks remain purposeful and readable. Omaha's actual chip edges/spots are smaller physical details, inspected at48/32px; no smoothing or decorative stroke was added.

No icon is assumed to be a universally established symbol for the game. Alternative metaphors remain visible in alternatives.png. Selected game artwork/patterns are references, not permission to revive removed casino modes or replace existing icons.

Final review record: `.agent-sessions/design-1/card-mode-labels/review.md`. The initial review found disconnected top/side markings on Omaha's chips. Shared angular intervals now generate both faces of each spot, with a small internal overlap at the join. All sheets/assets were regenerated; the reviewer re-opened the actual outputs and passed the corrected128/48/32px set in both themes, with no remaining actionable findings.
