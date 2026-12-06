# Scoped development patches

`table-options-20261206.patch` contains the verified New table game selector, buy-in limits, Hold'em ante/clock options, server/replay wiring, integer validation, localization/tests, and portable real-MySQL smoke repairs.

Its base is the inherited Mini2 source snapshot at `../.agent-sessions/bluff-valley-setup/source-snapshot.tar.gz` (relative to the project root), original HEAD `67ca4e5b1ca487cd90d7224144df47fe9af967fe`. SHA256: `8ac0c1b7c0f298bc31de0157c8fd3c8cf26bf02516fa86c086e95e6af718159c`. The patch passed `git apply --check` against that snapshot and reproduced all 13 changed files byte-for-byte.

The patch is already applied in the Mini2 execution checkout. It is a reviewable change package, not a standalone release against original HEAD: inherited changes overlap several hunks, and some edited source files were untracked. Do not bulk-stage that inherited tree or deploy this package without a deliberately reviewed source baseline.

Validation: baseline 469 passes / 4 optional checkpoint skips; focused option/replay/localization suite 20 passes; rules/concurrency/vacate suite 38 passes; build and isolated MySQL HTTP smoke pass. Main-profile Chrome verified all three currently offered game choices, invalid ranges, custom Hold'em play with a Standard bot, Stand, and desktop/390px layouts. The recorded ante-2/15-second hand conserved chips, and leaving restored the local fixture's full balance with zero escrow.

Local detailed evidence and per-role runtime recipe are under `.agent-sessions/execution/`. No production data, deployment or aesthetic redesign is included.
