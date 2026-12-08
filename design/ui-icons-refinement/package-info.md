# Warm UI icons — current79-entry proposal

Owner selected the original warm ivory/yellow/charcoal direction and requested flawed-icon repairs plus matching controls throughout the local game. Proposal/preview only; integration is not approved. Every icon remains bright in dark mode and dark in light mode, including filled/hovered buttons. Original L5/D5 palette; upper-left diagonal two-tone shading; substantial distance-readable silhouettes. Review numbers/labels are not part of the UI artwork.

| Files | Contents |
| --- | --- |
| reference-icons.mjs | Frozen original icon-source snapshot; numbered1–27 reference |
| icons.mjs | Revised originals and additions34–40; owner hole/handset/chip/arrow/question-mark corrections |
| table-additions.mjs | Controls28–33 and preserved metaphor alternatives |
| remaining.mjs | Table/Casino41–48; Clear, Skip, Spin, Hit, Blackjack Stand, waitlist join/leave, Invite |
| core-actions.mjs | Gameplay49–53; Double, Surrender, Send, Bet/Ante, Replay |
| utilities.mjs | Social/utilities54–79; accept/decline, friend/group actions, search/edit/save/delete, upload/download/close, profile/stats/attachment/claim/menu, new table/quick play/join/watch/register/loading/reset/filter |
| build-preview.mjs | Validates aliases and generates79-entry src/lib/ui-icons.js; no outline fallback |
| render-all.mjs | Generates preview-all.svg/png, unified numbered1–79 sheet |
| render-core-actions.mjs | Renders core-actions into role rest-pass/core-art |
| render-remaining.mjs | Table/Casino dark/light and compact-size renders |
| render.mjs | Historical before/after and new-icon review sheets |
| preview-core-actions.png | Final core gameplay artwork, iteration3 |
| preview-utilities.png | Final26 utility entries, iteration4 including Attachment clip fix |
| preview-remaining.png | Final41–48 dark/light and18/22px |
| preview-originals.png / preview-additions.png | Earlier owner correction sheets |
| table-additions-drafts/ | Editable development iterations and alternatives |

Run generators from checkout root: `node design/ui-icons-refinement/build-preview.mjs`, then `node design/ui-icons-refinement/render-all.mjs`. Generated runtime source travels in `patches/warm-icons-complete-20261208.patch`; preserve inherited dirty source. Shared committed src/lib/ui-icon-palette.css enforces theme polarity; both SVG wrappers namespace clip/mask IDs. Distinct Send/Play, Replay/History, Bet/All-in. Button fills supply contrast without inverting icons.

Current package36files exactly reconstructs the captured-baseline proposal. Actual app screenshots,79-raster coverage,186 icon-reference checks, build, fresh independent reviews and cleanup: `.agent-sessions/design-1/rest-pass/`. Earlier warm page packages and line proposals remain historical, not cumulative.

`utility-rework-20261208/` holds the design-only repair proposal for72 New table,70 Claim and62 Save: single connected pedestal, solid gift body and closed thick Save perimeter. Before/after dark/light80/22/28px sheets, standalone SVGs and geometry checks. Runtime assets remain at the approved79-entry base until implementer integration.
