# Exploration B — physical metaphors

Design-only proposal, not an implementation or an owner-approved direction. Module: `candidates.js`, exporting `CANDIDATES`; each `body(theme = 'dark')` returns markup inside a 96 × 96 SVG, without an outer SVG. `dark` means bright dominant symbols for dark UI; `light` means dark dominant symbols for light UI.

- **Landlord:** a substantial auction gavel. References the bidding phase that chooses the solo landlord. Strong silhouette, but does not directly show the one-versus-two relationship.
- **Guandan:** two physically interlocked links. References partnership and shared progression. Clear paired construction, but needs the visible game label to distinguish it from a generic connection action; it does not encode four seats.
- **Omaha:** a pot under four source beads, with the inner pair closer to the pot. References four private choices, two used, and pot-limit betting. This is the most interpretive symbol; it intentionally does not attempt to encode the three board cards or teach the rules. A visible Omaha label is necessary.

The set uses the exact ten warm chess tones, hard diagonal upper-left lighting, broad filled parts, and no decorative outlines, card shapes, suits, letters, or numbers within symbols. Main visual unit is 12 SVG units; gavel handle 15, base 14, link bars 12, beads diameter 16, and pot handles 19 high. Intended icon sizes: 48 px for mode selection and 32 px for compact mode labels; 96 px is the drawing/reference size. The pot opening and chain holes are functional object features. No narrow decorative cavities are added.

## Iteration checks

1. `iteration-1.png/svg`: initial gavel, two-family links, and pot. Actual 96/48/32 px render inspected. Shadow-family base/link and outer Omaha beads were too muted in dark UI, with the reverse issue on light UI.
2. `iteration-2.png/svg`: widened gavel handle/base, changed main silhouettes into the theme's dominant family, enlarged all four beads, and lowered the middle pair. Actual 96/48/32 px render inspected. The small silhouettes retained their identities. Handle interiors still contained avoidable tiny steps.
3. `sheet.png/svg`: replaced pot handle interiors with broad solid ears and reduced the opening slightly. A brief deeper bead placement read as eyes, so the better second-round placement was retained. Final 96/48/32 px render inspected in both themes. Gavel and chain are the strongest semantic readings; Omaha is a labeled invented metaphor.

SVG contours use native vector antialiasing without an added dark stroke or shadow. Text and sheet backgrounds are presentation context outside the symbols and do not introduce new icon colors. Parent review remains independent; no sibling candidate work was inspected. No installs, app changes, services, browsers, Git actions, or recursive delegation were used.

Re-render with `node design/card-mode-labels/exploration-b/render.mjs`; `1` or `2` renders the retained exploration revisions. Existing project Sharp is used.
