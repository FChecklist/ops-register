# UAT CHANGE CHECKLIST (partner laptop replica = UAT). Owner order, 6 Dec 2026.
Flow (owner's words, paraphrased faithfully): apply ALL fixes first in the UAT version on the partner laptop, test it, release it in UAT for commercial release; ONLY THEN deploy the same changes to the real (live) sites. This list is what gets deployed. Gate file: COMMERCIAL-RELEASE-GATE-2026-12-06.md.
Rules: every change keeps the normal flow (build, 2 independent audits on the exact head, deploy with rollback id recorded). No real payment is made by an AI; G1-G3, G7 are the owner's live step (UAT uses the local Razorpay stand-in and test data). UAT fakes are listed honestly in C:\work\g3\replica\README.md.
Columns: id | repo | change | branch/head | in UAT? | UAT test result | audits A/B | live deploy | live deploy id | rollback id

| id | repo | change | branch / head | in UAT | UAT test | audits A / B | live | live id / rollback |
|---|---|---|---|---|---|---|---|---|
| U01 | console | 0.4.12 game-first Create, My games/Home/Billing, copy payment link (with 0.4.11 Pay fix) | release/0.4.12 e8bd4dd5bd1a | YES (synced 6 Dec) | group A 11/12; R12 FAIL (bug U02) | PASS / PASS | LIVE | 8a5b4cf6 / 0b7e2328 |
| U02 | console | 0.4.13 hotfix: "nullnullnull" on My games (and any same null-append pattern) | release/0.4.13 (building) | NO | - | - / - | NOT YET (hold until UAT released) | - |
| U03 | home | 2.6.5 "Open Console" label (+ README version line) | home-2.6.5-open-console 056f714ee484 | NO | - | A running / B FAIL step 2 (README) | NOT YET (hold until UAT released) | - |
| U04 | console/moneypenny | credit currency rule: a US$ credit must not cover an INR game; pay page "Paid - already paid for" while game stays unpaid (possible money bug) | to be traced | NO | R26 | - | NOT YET | - |
| U05 | console/housie | Billing shows INR 0 for games paid through the console (amount 0 in the game's books) and credit balance display (INR 4,154 for US$145 credit): explain or fix | to be traced | NO | oddities.mjs | - | NOT YET | - |
| U06 | housie | "Published and paid" on an unpaid game opened without the organizer key | to be traced | NO | - | - | NOT YET | - |
| U07 | luckydraw | 1.6.6: razorpay hosts out of the generated CSP; partner-terms line 51 refund wording (owner: HELD until he says go) | not started | NO | - | - | HELD | - |
| U08 | bingo | next audited release: fix 20:00 IST release-time placeholder in version.json | not started | NO | - | - | NOT YET | - |

## UAT release rule ("released for commercial release in UAT")
UAT is released when, on the UAT replica with all changes above applied: (1) every case in replica-tests\TEST-CASES-replica-2026-12-06.csv (48) PASSES in two full runs in a row, or each FAIL is a documented fake limit with the owner's acceptance; (2) zero open serious bugs (G5); (3) the money rules hold in UAT: same-currency credit, INR and US$ amounts only from the pack table, no GST on US$; (4) every UAT change above has audits A and B PASS on its exact head; (5) this table is complete. Then, and only then, deploy the changes to live in this order, each with rollback id recorded, live checks and append-only records: U02, U04-U06 fixes, U03, then U08; U07 on the owner's go. After deploy, re-sync UAT to live and re-run the suite.

## Log
- 2026-12-06: checklist created. Live deploys of U02 and U03 are ON HOLD until UAT is released (supersedes the earlier "deploy if both pass" for Home 2.6.5).
- 2026-12-06 ~14:20 IST: U02 console 0.4.13 head d8cf75be21fe15d88aed1785c4e1b03a8ce57e3c (PR 25): audit A PASS (console-0413-A.md), audit B PASS (console-0413-B.md). Live deploy HELD until UAT released. Plan: club 0.4.13 + 0.4.14 into ONE live deploy (0.4.14 stacks on PR 25) to save a cycle.
- 2026-12-06: U03 Home 2.6.5 head 896ba8853ceec3236c37a28699a91f12a22f3560 (PR 19): audit A PASS (056f714, home-265-A.md), audit B2 PASS (home-265-B2.md). Live deploy HELD until UAT released.
- 2026-12-06: money trace (money-oddities-trace.md): F1 serious (Moneypenny 0.5.1 fix + console wording, building), F2 and F3 display (console 0.4.14), F4 backlog (needs owner okay to expose unpaid flag or neutral status).
- Backlog (audit A on 0.4.13, not blockers): malformed server rows can still print undefined/NaN/Invalid Date on console screens (missing cap, billing date/payer, credit fields, pay-link amount); harden in a later release.
