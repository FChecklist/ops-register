# Open pull request inventory, 2 January 2027

Snapshot of every open pull request of the FChecklist account, read from GitHub on 2 Jan 2027. Nothing was merged, closed or changed in any product. Each PR is in one class only. A verdict applies only to the exact head shown; a new commit (including a conflict resolution) voids it. "Clean" means GitHub reports no conflict with the PR's own base branch; for a stacked PR that is the parent PR's branch, not the trunk. Every release still needs the owner's yes. Titles of private repositories are not given.

## Counts

| Class | PRs |
|---|---|
| Independent audit PASS on the exact current head | 54 |
| Audit FAIL or on hold | 20 |
| Not audited (current head) | 86 |
| Superseded or obsolete | 88 |
| Records or documents only | 78 |
| **Total** | **326** |

## Audited PASS, by product

Report paths are given once in the key below.

### DPDP

| PR | Head | What | Report | Into its base | Depends on / conditions |
|---|---|---|---|---|---|
| veridian-dpdp 125 | `6cff2d3` | firm that set a client up can give jobs | DPD | clean | Applying database change 0813 needs the owner yes, before or with the app release. |
| veridian-dpdp 119 | `bd6ee44` | invitation e-mail audit fixes | P30 s.28 | clean | Base branch is the already released PR 117 branch: CONFLICTS with main. Retarget, resolve, new audit. Sending stays off. |

### Games (Housie, Bingo, Lucky Draw, console, home, core)

| PR | Head | What | Report | Into its base | Depends on / conditions |
|---|---|---|---|---|---|
| corporate-tambola 123 | `5c171a4` | reopened draft keeps answers | BLK; P30 s.5 | clean | Merge first of the Housie stack. |
| corporate-tambola 128 | `ad1f58f` | organiser faults step 12 | PHN | clean | After 123. Conflicts with master (zsw.js) once it reaches master; resolving moves the head. |
| corporate-tambola 129 | `2d440b3` | mobile-number field | PHN | clean | After 123 and 128. Already holds master. |
| corporate-tambola 130 | `7a271cd` | remove an untrue sentence | REF | clean | Independent. |
| corporate-tambola 125 | `77c96bb` | consent and bot-check fixes | P30 s.7 | clean | Independent. PR text wrongly claims a dark-mode change. |
| corporate-tambola 124 | `d63cee4` | deletion certificate | P30 s.18 | **conflicts** | CONFLICTS with master: resolve, new audit. |
| corporate-bingo 84 | `6bc466b` | remove an untrue sentence | REF | clean | Independent. |
| corporate-bingo 80 | `75c2038` | consent and dark-mode fixes | P30 s.9 | clean | Independent. |
| corporate-bingo 81 | `f15c2cd` | ID wording | P30 s.21 | clean | Independent. |
| corporate-bingo 72 | `4c93eb4` | repo notes theme line | REF (re-audit) | **conflicts** | CONFLICTS with master now. Notes only. |
| corporate-bingo 79 | `f6fdd4a` | deletion certificate | P30 s.19 | **conflicts** | CONFLICTS with master: resolve, new audit. |
| corporate-bingo 82 | `2a51527` | organiser faults step 12 | PHN | **conflicts** | CONFLICTS with master: resolve, new audit. |
| corporate-bingo 83 | `6f7f4a6` | mobile-number field | PHN | clean | After 82. |
| corporate-luckydraw 63 | `1974d8b` | consent and dark-mode fixes | P30 s.12 | clean | Independent. |
| corporate-luckydraw 61 | `abb452e` | deletion certificate | P30 s.20 | **conflicts** | CONFLICTS with its base: resolve, new audit. |
| corporate-console 82 | `daf587d` | version tests only | P30 s.31 | clean | Merge before 83. |
| corporate-console 83 | `8ae960a` | Housie name in game manifest | REF | clean | After 82 (retarget). |
| corporate-home 63 | `2132193` | page policy and bot-check script | P30 s.16 | clean | Optional outside-links check fails. |
| corporate-home 65 | `e3715f1` | Housie name in push title | REF | clean | Optional outside-links check fails. |
| corporate-home 66 | `2863d56` | privacy sentence | REF (privacy section) | clean | Owner must see the wording first. |
| corporate-game-core 8 | `9fa293d` | minor audit points | SML | clean | Independent. |

### TownHall and Voter List

| PR | Head | What | Report | Into its base | Depends on / conditions |
|---|---|---|---|---|---|
| voter-list 52 | `3680acf` | P0 usability | P30 s.2 | clean | Owner decisions T1 and T2 in that report; no recorded answer found by the 31 Dec audit. |
| voter-list 53 | `ba2b8ba` | P1 usability | P30 s.22; BLK | clean | After 52. |
| voter-list 54 | `e1c69aa` | TH-12 and TH-22 | P30 s.32; BLK | clean | After 53. |
| voter-list 55 | `b7e36d2` | mobile-number field | PHN | clean | After 54. |
| voter-list 57 | `4769913` | privacy sentence | REF (re-audit of privacy sentence) | clean | After 55. Release together with 56. Owner must see the wording. Base has moved one commit. |
| voter-list 56 | `6f6c1c4` | cancelled-payment sentence | REF | clean | Independent to merge; release with 57. |
| townhall-records 69 | `1259783` | meeting set-up fixes | P30 s.25; BLK | clean | Merge first of the app stack. Then 58 conflicts in start.js. |
| townhall-records 70 | `b60ba91` | mobile-number field | PHN | clean | After 69. |
| townhall-records 72 | `bf9d13b` | privacy sentence | REF (re-audit of privacy sentence) | clean | After 70, release with it. Owner must see the wording. Base has moved one commit. |
| townhall-records 71 | `e74c083` | cancelled-payment sentence, app line | REF | clean | Do not deploy the website from this base branch (use 73 for the live website). |
| townhall-records 63 | `1dfce2c` | app Terms sentence | REF | clean | CHANGELOG conflicts after the others: delta check. |
| townhall-records 58 | `91255dc` | app price table | REF | clean | Price change: deploy app, website price and payment price records together. Conflicts once 69 or 70 is in. |
| townhall-records 74 | `d603b70` | passcode try counting | THR (re-audit at d603b70) | clean | One lock-out item stays open (owner decision). |
| townhall-records 75 | `9cef02b` | check-in code try counting | THR | clean | Merges cleanly with 74. |
| townhall-records 73 | `64ec005` | cancelled-payment sentence, live website | REF (re-audit) | clean | Website line fix/townhall-085. Needs a new website version number and the owner yes. |

### Rajat Sir

| PR | Head | What | Report | Into its base | Depends on / conditions |
|---|---|---|---|---|---|
| rajatsir-site 58 | `ef219c5` | booking and college usability 1.7.12 | P30 s.14; BLK | clean | Merge first. One privacy sentence for the owner. |
| rajatsir-site 59 | `5a3f879` | mobile-number field | PHN | clean | After 58. |
| rajatsir-site 60 | `c36e56a` | privacy sentence | REF (privacy section) | clean | After 59. Owner must see the wording. Base has moved one commit. |
| rajatsir-site 61 | `94be207` | small audit fixes | THR | clean | Independent. |

### Vastu Draw and Sumeet Vastu

| PR | Head | What | Report | Into its base | Depends on / conditions |
|---|---|---|---|---|---|
| vastu-draw 88 | `47a9873` | minor audit findings | SML | clean | Release with a version bump. |
| vastu-draw 84 | `aa92913` | My clients, resize, Back | PHN | **conflicts** | CONFLICTS with main (1.6.0): resolve, new audit. Release also needs a privacy sentence the owner approves. |
| sumeet-vastu 25 | `0d3ca0e` | licence file and locked install | SML | clean | Independent. |

### PROJEXA

| PR | Head | What | Report | Into its base | Depends on / conditions |
|---|---|---|---|---|---|
| projexa 537 | `3da615c` | minor audit fixes | PJ7 | clean | Merging to main deploys production. Follow the release order in the report (database changes). |
| projexa 538 | `2e5b32c` | organisation access and roles | PJ8 | clean | Contains 537. Database change 0033 is already applied (releases.csv). |
| projexa 539 | `684181f` | profile permissions, invitations | PJ8 (addendum) | clean | Needs database change 0034 and a further owner action (private note). Optional offline e2e did not finish. |

### Others

| PR | Head | What | Report | Into its base | Depends on / conditions |
|---|---|---|---|---|---|
| itservices-site 35 | `155dc4d` | cancelled-payment sentence | REF (re-audit) | clean | Before deploy: check the effective date; the reminder sentence in section 2.5 has no backing code. |
| itservices-site 37 | `c9e5e60` | close dead credit rows | SML | clean | Independent. |
| moneypenny 41 | `4b32c47` | payment rail swap test | DCO | clean | Independent, test only. |
| moneypenny 43 | `b64a5b4` | late-payment wording on timed-out orders | SML | clean | Independent. |
| scheduler 3 | `7d5c577` | reconcile timer | P30 s.13 | clean | No GitHub check ran; deploy and secret are separate owner steps. |
| rulecheck-harness 22 | `afe9fc6` | test harness | HRN | clean | Draft, stacked on 21, which is not audited. |

Report key:

- P30: `audit-reports/2026-12-30/AUDIT-NEWWORK-P0-PRS-117-52-58-2026-12-30.md`
- BLK: `audit-reports/2026-12-31/AUDIT-BLOCKING-PRS-2026-12-31.md`
- PHN: `audit-reports/2026-12-31/AUDIT-PHONE-FIELD-AND-STEP-PRS-2026-12-31.md (second pass)`
- RE6: `audit-reports/2026-12-31/REAUDIT-SIX-PRS-AFTER-605-2026-12-31.md`
- REF: `audit-reports/2026-12-31/AUDIT-PRS-REFUND-AND-OLD-2026-12-31.md`
- SML: `audit-reports/2026-12-31/AUDIT-SMALL-PRS-FIVE-2026-12-31.md`
- THR: `audit-reports/2026-12-31/AUDIT-TOWNHALL-74-RAJATSIR-61-2026-12-31.md`
- DCO: `audit-reports/2026-12-31/AUDIT-DEAD-CHECKOUT-REMOVAL-2026-12-31.md`
- PJ7: `audit-reports/2026-12-31/AUDIT-PROJEXA-PR537-2026-12-31.md`
- PJ8: `audit-reports/2026-12-31/AUDIT-PROJEXA-PR538-2026-12-31.md`
- DPD: `audit-reports/2026-12-31/AUDIT-PRS-DPDP-123-129-2026-12-31.md`
- HRN: `audit-reports/PHASE1-WAVE2-2026-12-23/harness/harness-22-audit.md`

The 31 Dec reports REF, SML, THR, DCO, PJ7, PJ8 were written by sessions other than the builders; THR, SML, DCO, PJ7 and PJ8 reach master through the integration PR that carries this file.

## Audit FAIL or on hold (20)

| Repository | PRs | Why |
|---|---|---|
| Corporate-Games | 1 | Marked work in progress, do not merge or deploy. |
| compliance-tracker | 1681 | Database change not applied; waits for owner confirmation. |
| compliance-tracker | 1808 | Do not merge until the owner says go live. |
| corporate-console | 81 | FAIL (P30 s.26): required checks red. |
| projexa | 500 | Tests; marked do not merge without the owner. |
| townhall-records | 40 | Marked HELD by the owner decision of 24 Dec. |
| townhall-records | 61 | FAIL (REF): not on the live website line and shows prices the app does not charge. |
| veridian-ai-os | 4, 6, 16, 17, 21 | Latest AUDIT comment on the PR is FAIL. |
| veridian-scripts | 8, 72, 190, 204, 357, 416, 435, 446 | Latest AUDIT comment on the PR is FAIL. |

## Superseded or obsolete (88)

| Repository | PRs | Why |
|---|---|---|
| claude-control | 91, 114, 242 | Repository is archived. |
| compliance-tracker | 2187, 2198, 2202, 2204, 2205, 2206, 2214, 2231, 2241 | DPDP work in the old repository; DPDP is now built and released from veridian-dpdp. |
| compliance-tracker | 2219 | DPDP work in the old repository; also has an AUDIT: FAIL comment on this head. |
| compliance-tracker | 2233, 2234 | Replaced by PR 2235 (comment on each PR). |
| compliance-tracker | 2235 | DPDP work in the old repository; audit B of 11 Dec was FAIL. |
| corporate-luck-by-chance | 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 15, 16, 17, 19, 20 | Owner order 23 Dec 2026: no more work on this game (tracker park reason). Some hold an older PASS comment; that does not make them releasable. |
| corporate-snakes-and-ladders | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 20, 21 | Owner order 23 Dec 2026: no more work on this game (tracker park reason). Some hold an older PASS comment; that does not make them releasable. |
| corporate-tambola | 71, 74 | audits.csv: superseded by PR 78. |
| corporate-tic-tac-toe | 1, 2, 3, 4, 5, 8, 9, 10, 12, 13 | Owner order 23 Dec 2026: no more work on this game (tracker park reason). Some hold an older PASS comment; that does not make them releasable. |
| itservices-site | 2 | Version history on 0.2.0; the live line is 0.3.1.5. |
| itservices-site | 4 | 139 mark is already on the default branch. |
| ops-register | 3, 159, 235 | Content is already on master (most or all added lines present). |
| ops-register | 9, 15, 41 | Targets the old main branch, not the register branch. |
| ops-register | 360 | Dated plan for 24 Dec 2026; passed. |
| partner-circle | 3 | 139 mark is already on the default branch. |
| projexa | 506 | Has two PASS comments on this head, but it is 0.2.3, the live app is 0.4.1, and it conflicts. |
| rajatsir-site | 24, 29, 36 | Release numbers (1.4.6, 1.5.1, 1.7.4) are below the live 1.7.10. Check for any unshipped fix before closing. |
| rajatsir-site | 35 | PR 59 description: replaced by its any-country number rule (true once 59 is merged). |
| townhall-records | 1 | Voter List now lives in its own repository. |
| townhall-records | 5 | Old home page, deployed at the time; the website has had later releases. |
| veridian-dpdp | 3 | 139 mark is already on main. |
| veridian-dpdp | 6, 14, 82 | Old resync or release branches; the live app is 0.10.0. |
| veridian-dpdp | 11 | Says payment is not yet available; payment has since opened (tracker park reason). |
| veridian-dpdp | 111 | Title says superseded, do not apply. |
| voter-list | 8 | 139 mark is already on the default branch; conflicts. |

## Records or documents only (78)

| Repository | PRs | Why |
|---|---|---|
| api-hub | 4 | Documents or records only; no audit of the current head found. |
| compliance-tracker | 2039, 2216, 2228 | Documents or records only; no audit of the current head found. |
| corporate-console | 74, 84 | Documents or records only; no audit of the current head found. |
| corporate-game-core | 7 | Documents or records only; no audit of the current head found. |
| corporate-home | 58, 67 | Documents or records only; no audit of the current head found. |
| corporate-luckydraw | 31, 54 | Documents or records only; no audit of the current head found. |
| corporate-tambola | 65, 75, 76, 116 | Documents or records only; no audit of the current head found. |
| itservices-site | 34, 36 | Documents or records only; no audit of the current head found. |
| lucifer-site | 4 | Documents or records only; no audit of the current head found. |
| marketing-ledger | 21, 24, 34, 57, 60, 75, 79, 80 | Documents or records only; no audit of the current head found. |
| moneypenny | 42 | Documents or records only; no audit of the current head found. |
| ops-register | 5, 7, 31, 38, 39, 40, 42, 44, 65, 198, 206, 207, 208, 212, 586, 587, 588, 589, 590, 591, 592, 593, 594 | Register records, plans, playbooks or audit notes not yet merged. |
| ops-register | 596, 597 | Holds release records that are NOT yet on master (596: CHG-DPDP-20261230-001; 597: games releases of 30 Dec). Conflicts. Keep. |
| ops-register | 622, 623, 624, 625, 626, 627, 628, 629, 630, 631, 632, 633 | Included in the 2 Jan integration PR; close after that is merged. |
| projexa | 524 | Documents or records only; no audit of the current head found. |
| rajatsir-site | 14, 51 | Documents or records only; no audit of the current head found. |
| townhall-records | 36, 57 | Documents or records only; no audit of the current head found. |
| vastu-draw | 80, 82 | Documents or records only; no audit of the current head found. |
| veda-advisors | 15, 18, 20 | Documents or records only; no audit of the current head found. |
| veridian-dpdp | 5, 80, 109, 128 | Documents or records only; no audit of the current head found. |

## Not audited (86)

| Repository | PRs | Why |
|---|---|---|
| api-hub | 1 | No audit of the current head found. |
| attendance | 21 | No audit of the current head found. |
| compliance-tracker | 1610, 1629, 1694, 1695, 2048, 2124, 2157, 2185, 2188, 2215, 2218, 2230, 2237, 2238 | No audit of the current head found. |
| compliance-tracker | 2226 | Needs two audits by its own text; none found. |
| corporate-bingo | 34, 78 | No audit of the current head found. |
| corporate-console | 80 | No audit of the current head found. |
| corporate-games-site | 2 | No audit of the current head found. |
| corporate-home | 47 | No audit of the current head found. |
| corporate-luckydraw | 30, 60, 70 | No audit of the current head found. |
| corporate-push | 1 | Audit comments are on older heads (latest there: FAIL). |
| corporate-tambola | 63, 70, 122, 133 | No audit of the current head found. |
| daily-marketing-activities | 5 | No audit of the current head found. |
| games-t99-cloud | 1 | No audit of the current head found. |
| itservices-site | 3, 14, 16, 17, 28 | No audit of the current head found. |
| jyotish-engine | 1, 4 | Audit PASS comments are on an older head. |
| jyotish-engine | 2, 3, 11 | No audit of the current head found. |
| jyotish-engine | 5 | Older head had one PASS and one FAIL comment. |
| marketing-ledger | 1 | Audit PASS comments are on an older head. |
| meeting | 1 | No audit of the current head found. |
| mom-app | 2 | No audit of the current head found. |
| moneypenny | 2 | Audit comments are on an older head. |
| moneypenny | 3, 6 | No audit of the current head found. |
| moneypenny-chat | 1 | No audit of the current head found. |
| monopoly | 2 | No audit of the current head found. |
| partner-circle | 1 | Audit comments are on an older head. |
| projexa | 249, 251, 324, 469, 502 | No audit of the current head found. |
| proof-forge | 2 | No audit of the current head found. |
| rajatsir-site | 56 | No audit of the current head found. |
| rulecheck-harness | 20, 21 | No audit of the current head found. |
| startup-coach-site | 2 | No audit of the current head found. |
| townhall-records | 27, 32, 66, 76 | No audit of the current head found. |
| veda-advisors | 2, 3, 4, 6, 8, 12, 16, 17, 21 | No audit of the current head found. |
| veridian-ai-os | 5, 14 | No audit of the current head found. |
| veridian-bridge | 1 | No audit of the current head found. |
| veridian-dpdp | 112, 114 | No audit of the current head found. |
| veridian-dpdp | 115 | A PASS is only reported (tests.csv row in unmerged PR 596); no report file found. Database change 0809 not applied. Merges cleanly. |
| veridian-scripts | 213 | No audit of the current head found. |
| veridian-ui-kit | 28 | No audit of the current head found. |
| voter-list | 37, 49, 50 | No audit of the current head found. |
