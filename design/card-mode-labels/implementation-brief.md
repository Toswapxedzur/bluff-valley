# Implement three new card modes as six separate categories

Recipient: **Bluff Valley — Execution**, thread `01a24a47-cbbd-73a3-9363-dcdeeeda5529`.
Owner authorization: December12,2026, after reviewing the three label designs: “tell implementer to implement. We add the three game mode. First under three separate category. So we have now six category”. Exact authorization and asset revision are in `approval-20261212.json`.

## Required outcome and ownership

Implement **Landlord, Guandan and Omaha** as three additional, separate top-level lobby categories. Initial category order:

1. Hold’em
2. Big Two
3. Blackjack
4. Landlord
5. Guandan
6. Omaha

This owner decision supersedes the earlier suggestion to group the additions under broad Poker/Climbing families for this release. Keep the familiar existing three categories and behavior. Omaha must have its own category even if its internals reuse the poker engine. The initial Omaha game is **four-card Pot-Limit Omaha**, displayed as “Omaha”; explain the betting structure in the rule summary.

Execution owns all application/rules/bot/database/test changes, integration and local deployment in its own checkout. Design1 provides approved artwork and this brief; it does not implement or deploy the game. No Gin Rummy, Spades, chess, archived casino modes, broad family-navigation redesign, or blanket expansion of every previously proposed rule toggle is included in this authorization. Carry over useful existing table settings and expose game-appropriate essentials first.

## Source authority and inputs

- Design source checkout: `/Users/john.zhu.alt1/Desktop/programme/web/casin/bluff-valley-design-1`.
- Artwork branch: `codex/bluff-valley-design-1`, asset revision **812726b5c79b9b2a81918e34f5584aa9da0cffb4**, pushed and checked before this handoff.
- Approved proposed trio: `design/card-mode-labels/assets/{landlord,guandan,omaha}-{dark,light}.svg`. Names and semantic choices: auction gavel / two partnerships / four individual chips.
- Actual previews: `labels.png`, `lobby-preview.png`; exact asset hashes: `checks.json`. Generator/source ownership: `build.mjs`, `proposal.json`, and the corresponding exploration modules.
- Fresh artwork review: `.agent-sessions/design-1/card-mode-labels/review.md` in Design1. The disconnected Omaha chip-spot finding was corrected and rechecked in both themes at128/48/32px.
- Stored joker design: `design/joker-cards/{black,red}-{small,big}.svg`; `selected-v8.json` pins the artwork from31c18f6. JK appears on both sizes. Preserve current normal-card typography and the correct small/full template selection across the three display sizes. Keep its existing source attribution/license.
- Required context: `/Users/john.zhu.alt1/Desktop/agentic/AGENTS.md`, `MINI2-WORKFLOW.md`, and Execution's own scope/current state. Before browser work, read `memory/agent-no-desktop-focus-loops.md` and `tooling/patchright/package-info.md` under agentic and acknowledge their requirements. Existing main account/profile, no tab groups, preserve peer pages/jobs, close only owned temporary tabs, never change Wi-Fi. Continue the required live laptop-storage check before any laptop writes.

Execution's December9 current record says the five archived games were removed and the supported set is Hold’em, Big Two and Blackjack. That is a recorded local baseline, not a fresh runtime observation. Inspect/reconcile the current owning source and local service before modifying them. Preserve inherited dirty work; do not merge/cherry-pick/reset the whole designer tree or bulk-stage inherited application changes. Transfer/integrate the named design assets deliberately and verify their hashes.

## Initial rules and creation settings

**Landlord / 斗地主**

- Standard three-player game: one landlord versus a two-player partnership, one52-card deck plus a red and black joker. Seventeen cards per player plus three landlord cards; auction determines the landlord.
- Implement a clearly named standard bidding/combination preset, including singles/pairs/triples, attachments, sequences, bombs, rocket, pass/reset behavior and the appropriate team win condition.
- Expose table name, base stake, funding/buy-in where applicable, fixed three seats, bot fill and the normal timing policy. A readable rule summary must identify bidding, spring treatment and multiplier/settlement limits. Regional variants can follow later.
- Reference: https://www.pagat.com/climbing/doudizhu.html . Select and document the exact preset; do not combine contradictory regional attachment rules.

**Guandan / 掼蛋**

- Standard four-player fixed partnerships, opposite seats paired; two full decks including four jokers,108physical cards. Preserve each physical card's unique identity despite duplicate rank/suit/artwork.
- Implement partnership shedding, level-card/wildcard behavior, ordinary combinations and bomb ordering, player completion and partner lead transfer, level progression, tribute/anti-tribute, and an explicit match-end rule.
- Keep the first-release rules in one coherent documented preset. Table name, stake/funding, fixed four seats, bot fill and timing are the essential creation controls. A quick-match preset or extra tribute switches are follow-up choices rather than arbitrary partially working toggles.
- Reference: https://www.pagat.com/climbing/guan_dan.html . Choose the referenced rules consistently, including the selected finish-at-A convention.

**Omaha**

- Initial preset: four private cards, standard52-card deck, exactly two private plus exactly three shared cards for showdown, normal high-hand rankings, pot-limit betting. Two-to-six seats initially is a proposed practical cap; use a documented valid cap consistent with the deck/runtime.
- Preserve normal streets, blinds, legal raises, short-stack/all-in handling, side pots and ties. Maximum raise is the pot after including the call; do not reuse no-limit maximum-raise behavior.
- Carry over table name, stakes, buy-in range, seats and appropriate existing timing controls. Carry over straddle/run-it-twice only if their Omaha rules and settlement are fully supported and tested. Pot-limit is part of this initial named preset, not a switch that silently changes it into another betting structure.
- Reference: https://www.pokerstars.com/poker/games/omaha/ .

## Settlement and defaults to finish during implementation

These designs are ready to start implementation; the conversation did **not** freeze every regional rule or a chip-conversion formula for Landlord/Guandan. Before a mode is accepted locally, Execution must record its exact rule preset and settlement/funding behavior, expose a concise summary before joining, and verify it with worked examples.

Use conservative, explicitly documented defaults compatible with the current play-chip/escrow model. In particular, define Landlord's base unit, bid/multiplier/spring treatment and maximum covered loss; define how Guandan's level progression relates to chip settlement and the match boundary. Do not silently convert levels to chips, allow unfunded/unbounded multiplier liabilities, mint chips or debit unrelated balances. If a material product decision cannot be resolved from conventional rules and the existing owner instructions, ask that focused question while independent rules/UI work continues. Do not postpone the entire implementation for routine engineering choices.

Financial/scoring rules remain fixed for a running match. Apply changes at the next appropriate game/match boundary with affected players informed; an inter-hand gap is not automatically the end of a Guandan match. Preserve disconnect/leave/refund semantics and handle incomplete matches explicitly.

## Labels, usability and bots

- Integrate the six theme-specific new SVGs in the existing icon-over-name lobby pattern; names “Landlord”, “Guandan”, “Omaha”. Use the appropriate English/Chinese translations throughout lobby, table creation, table headers, history and replay.
- New icon bodies are bright on dark UI and dark on light UI, including selected/hovered states. Maintain existing compact controls and the borderless palette. Keep card/suit/letter additions out of these pictograms.
- Use compact hover/focus detail panels where explanation is useful: title, one-line description and relevant player/team/rule metadata. Names/rule differences needed before joining remain readable. Preserve keyboard and touch access, and avoid duplicate native titles/tooltips.
- Existing table management, bot add/remove/funding, voice/chat, presence and spectator permissions should work in all three modes where appropriate.
- Bots must make legal, credible moves using only their own cards and public information. Partners must not share hidden hands or peek through full server state. Preserve the owner's entertainment/fairness goal; new-mode bot quality needs validation, not a claim based solely on legality.
- Record the actual mode/rule preset/configuration needed for deterministic replay and privacy-safe history. New keys must not re-enable deleted archived modes or alter immutable old financial/history data.

## Acceptance and local delivery

Execution should implement, review and test the actual rule engines, settlement, bots and UI, then deploy to its **existing Mini2 LOCAL server** (port4110; verify the live service/owner URL rather than assuming an old PID/tunnel). Production deployment is not authorized by this handoff.

Minimum evidence:

- Exactly six supported categories in lobby and appropriate creation flows; fixed player/team requirements enforced server-side; existing three games unchanged.
- Landlord: all-pass auction, landlord cards, legal/illegal combinations, bombs/rocket/spring, partner victory and maximum-loss/zero-sum settlement examples.
- Guandan: all108unique physical cards, duplicate ranks/suits, joker/wildcard combinations, bomb precedence, tribute/anti-tribute, finish/lead transfer, progression and match termination/settlement.
- Omaha: exact-two/exact-three evaluation, normal streets, pot-sized maximum raises with calls included, all-ins/side pots/ties, and supported optional rules.
- Bots obey private-information boundaries and valid actions; complete games/matches with replay, disconnect/leave/refund and chip-conservation checks.
- Both themes, English/Chinese, compact and narrow layouts, icon labels/hover/focus/touch. Actual playable states, not just waiting screens.
- Record before/after integrity for existing accounts, balances, escrow and history; use owned isolated fixtures and clean up only those fixtures. Run appropriate project checks/build and independent completion review.

Return the actual local URL, screenshots of the six-category lobby and representative gameplay for each new mode, exact rule/settlement defaults, validation results, integration revision and any specific remaining limitation. No routine acknowledgement is needed; report useful incorporation/progress/results.

## Dispatch status

**Prepared, not sent as a chat message.** December12 tool discovery exposed no inter-chat sender. A current CUA attempt returned “Computer Use is not allowed to use the app 'com.openai.codex' for safety reasons.” That refusal was preserved; no alternate UI/CLI/API route was used to bypass it. This file's availability and Git delivery do not mean Execution has been notified or started the work.
