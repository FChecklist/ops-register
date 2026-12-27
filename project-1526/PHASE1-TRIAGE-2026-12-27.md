# Phase 1 triage, 27 Dec 2026 (REG-S0605, REG-S0996, REG-S1006, REG-S1020, REG-S1168, AUD-PRJ-01)

One reader, one session, read-only. Nothing was merged, closed, deleted, deployed or written to a live system. These notes are not the two independent audits that a tracker point needs, so no tracker status is changed here. P1-AUD-GAP and P1-MINOR-ALL are recorded in the private audit folder (2026-12-27), not in this repository.

## 1. Moneypenny open pull requests and branches (REG-S0605, REG-S0996)

Read at moneypenny master 9eea17b. PR 17 and PR 1 are closed as superseded; PRs 24, 25 and 26 are merged. "Contained" means the branch has no commit that its base lacks. Every close or delete below is a recommendation for the owner.

| Item | State seen | Recommendation | Reason |
|---|---|---|---|
| PR 2, `claude/intelligent-thompson-tynizi` (1274cee) | open draft, conflicts, 7 ahead, 52 behind | Close; keep the branch until one change is re-raised | Its 0.6.0 go-live preparation is overtaken by later releases on master. It holds one code change not found on master (note in the private audit folder), plus its tests |
| PR 3, `cloud/payee-f1-f2-2026-11-25` (3431581) | open, conflicts, stacked on PR 2, 27 ahead of master, 79 behind | Close; keep the branch as reference | Payee registry; the 25 Nov checklist records a failed audit at an earlier head (87fb705). The payee layer is still a planned item, to be rebuilt on current master |
| PR 6, `p1/mark-139-2026-11-25` (68a5071) | open, conflicts, 1 ahead, 79 behind | Close and redo on master | The owner's mark rule still applies: master has the mark in invoice output only, not in the admin page |
| moneypenny-chat PR 1, `cloud/chat-c1-c3-2026-11-25` (b0d886f) | open, mergeable, 34 commits, 124 files, version 0.4.6 | Keep open; do not merge yet | It is the only copy of chat v2 (PR 2 was merged into this branch, main lacks it). The PR shows no audit comment or review; two independent audit PASSes on the head are needed first |
| `cloud/payee-fixes-7-2026-11-25`, `local/payee-f10-f13-2026-11-25` | contained in the PR 3 branch | Delete | Nothing unique |
| `claude/sharp-johnson-b2a62v`, `fix/p04-fx-refresh-wiring-2026-12-12` | heads of closed PR 1 and PR 17 | Delete | Closed as superseded |
| `docs/suite-rules-v1-1-2026-11-20` | no PR, 1 commit | Compare, then delete | master has its own `docs/SUITE_RULES.md`; the two differ (31 and 38 non-blank lines) |
| `docs/testing-history-2026-12-17`, `docs/testing-history-ci-fix`, `fix/payfix1-cron-notice`, `p1/quote-follow-ups-2026-12-27`, `p1/version-json-2026-12-27` | heads of merged PRs 19, 21, 20, 26, 25 | Delete | Merged |
| `claude/game-pay-chain-085185`, `docs/reconcile-2026-12-07`, `docs/status-2026-12-12-1520gmt`, `feat/currency-inr-usd-2026-12-06`, `feat/mnp-w2-payer-wording`, `feat/price-block-fx-2026-11-27`, `fix/decision-invoice-gst-2026-12-23`, `mnp-currency-fix-051`, `mnp-paid-path`, `mnp-refund-off-054`, `mnp-returned-credit-365`, `mnp-startcur-055`, `mnp-usd-rail-052`, `mnp-wording-053`, `p1/runbook-facts-2026-12-26`, `test/skip-claude-worktrees` | contained in master | Delete | Nothing unique |
| moneypenny-chat `cloud/chat-fixes-7-2026-11-25` | contained in the PR 1 branch | Delete | Nothing unique |

## 2. Moneypenny Chat v1: the true order (REG-S1006)

Records read: `moneypenny-chat/LOG.md` on marketing-ledger main and on branch `p1/moneypenny-chat-journey`, `moneypenny-chat/STATE.md` at 0cec061, the audit outputs under `api-spend/outputs/`, the two comments on marketing-ledger PR 1, and `CHANGELOG.md` on that branch. There are two separate builds, which is why the records looked contradictory. Times are UTC unless marked.

1. 19 Nov, first build (on main). API-runner audits r1 to r4 and r6 to r17 carry a FAIL first line; r5 was cancelled. The main-branch LOG stops at r9.
2. r17 and r18 ran on ede6874. Their first lines say FAIL, but their bodies conclude no Blocker or High stands (r18 writes "Corrected Verdict: PASS"). The branch LOG counts them as two PASSes under the rule then in force. r19 and r20 (20 Nov, about 03:07) also head FAIL.
3. 20 Nov, a second build (journey recording, consent) on the PR branch. Rounds 1 to 4: each found a High. Round 5: two PASS on 7cc3d33. A change to the delete path followed: round 6 (852efef) two FAIL; round 7 (c06aa55) one FAIL, one PASS; round 8 (409609f) two PASS at about 12:40.
4. 0cec061 (12:49) differs from 409609f in documents and a comment only. Two "AUDIT: PASS" comments on PR 1 name 0cec061 (17:20 and 17:25).
5. About 23:50 IST (18:20 UTC) on 20 Nov the Worker was deployed from 0cec061, dark: not embedded on any site, AI layer off. ea248a66 records it.
6. PR 1 (head 7f4d5cb) is still open, so the deployed build's records and later code are not on marketing-ledger main. The live Worker was not re-checked today.

v2 date (24 or 25 Nov): the first commit on the chat repository's PR 1 is 24 Nov 21:10 UTC, which is 25 Nov 02:40 IST. Both dates are right in their own clock.

## 3. MASTER-PLAN-100 against the older plans (REG-S1020)

Older documents in marketing-ledger: `boss/PLAN-games-payments-2026-11-27.md`, `plans/MONEYPENNY-GOLIVE-CHECKLIST-2026-11-19.md`, `boss/PLAN-veridian-to-cloudflare-2026-11-27.md`, `boss/PLAN-projexa-api-split-2026-11-27.md`, `boss/WORKLIST-13-SEGMENTS.md`. All are dated before the master plan (2 Dec). Proposed rule: NOW.md, GATES.md and the Phase 1 tracker say what is true now; MASTER-PLAN-100 stays the plan; the older files are design detail and are not task lists.

| Subject | Older plan says | MASTER-PLAN-100 says | Reconciled reading |
|---|---|---|---|
| Games payment path | Console is the only door; games hold no gateway keys, wallet or ledger; remove old pay code after 14 stable days | A8, G2m: console payment screen, products charge Moneypenny credits | Agree. The master plan omits the game-to-console contract and the old-code removal; keep them from the 27 Nov plan |
| Moneypenny go-live | Per-product spend keys, buy key and daily limit, retry job, reconcile job, canary with stop rules, adviser answer | G1m (follow-ups), G4 (invoicing gate) | The master plan is much thinner. The checklist's safety steps and stop rules should stay as acceptance conditions. Each step's present state was not re-verified |
| Hidden games | WORKLIST section K (27 Nov): owner decided to show three games and hide three | A10: decide release or keep hidden (owner) | A10 is out of date; the decision exists |
| DPDP hosting | Owner chose a move to Cloudflare D1 (WORKLIST V0 to V10) | No move listed; section C keeps the DPDP app and monitors | Conflict by omission. Owner to say whether the move is deferred; do not start it from the old list |
| PROJEXA API split | Split from compliance-tracker; least priority | D3 depends on the existing data service; no split | Treat the split as deferred |
| Chat | One engine, three options (Help, Current Issue, Suggest Improvement), e-mail recorded for replies | F1 to F3: verify, embed, smoke | Agree; the three-option rule is missing from the master plan |
| Scope | Also Lal Kitab, Partner Circle, IT Services, infrastructure, Veda Advisors, marketing engine, SEO work, the 139 mark, language choice | Games, Townhall, Veridian, PROJEXA, Rajat Sir, chat, credits, API hub, smoke, audits, records | The older worklist covers more. These are outside the 100% definition unless the owner adds them |

The older files were read at marketing-ledger main; the two Cloudflare and PROJEXA studies were read for their summaries and main faults, not line by line.

## 4. PROJEXA main CI (AUD-PRJ-01)

Head c416736 (PR 528 merge), CI run 52142542053: **concluded FAILURE**. The required `Build` job failed: the Turbopack build reports 28 errors, "Module not found" for the `next/font/google` internal font module. `Lint`, `Type Check`, `Test`, `Secret Scanning`, migration guard, bundle scan, offline e2e and wire conformance succeeded; `Perf budget` was skipped. `Build` succeeded on the two previous pushes (2e33fd3, 9e062a6), and the Vercel status on c416736 reads "Deployment has completed", so a passing font download problem is possible but not proven. The job was not re-run. Main is not green until it is.

## 5. Proof matrix: product x environment x journey x device x market x state (REG-S1168)

Dimensions: 15 products; environments live and replica; journeys visit, sign-in, create, pay, use, result, invoice, support; devices phone and desktop; markets IN, US, UAE, BD; states free, paid, expired, refund, wrong code, offline. That is 11,520 cells. A cell is **proven** only when it is listed below as market:state with an evidence tag. **Every market and state not listed in a table cell is NOT PROVEN, and "-" means all 24 are not proven.** From existing records only; nothing was walked today. Proven here means a recorded pass for that journey, not the owner's Proven of the master plan, and it applies only to the build that was tested.

### live

| Product | Device | visit | sign-in | create | pay | use | result | invoice | support |
|---|---|---|---|---|---|---|---|---|---|
| Home | phone | - | - | - | - | - | - | - | - |
| Home | desktop | - | - | - | - | - | - | - | - |
| Console | phone | - | - | - | - | - | - | - | - |
| Console | desktop | - | IN:free [L3] | - | - | - | - | - | - |
| Housie | phone | IN:free [L1] | - | - | - | - | - | - | - |
| Housie | desktop | - | - | IN:free [L3] | - | IN:free [L3] | IN:free [L3] | - | - |
| Bingo | phone | IN:free [L1] | - | - | - | - | - | - | - |
| Bingo | desktop | - | - | - | - | - | - | - | - |
| Lucky Draw | phone | IN:free [L1] | - | - | - | - | - | - | - |
| Lucky Draw | desktop | - | - | - | - | - | - | - | - |
| IT Services | phone | - | - | - | - | - | - | - | - |
| IT Services | desktop | - | - | - | - | - | - | - | - |
| Moneypenny | phone | - | - | - | - | - | - | - | - |
| Moneypenny | desktop | - | - | - | - | - | - | - | - |
| Townhall | phone | - | - | - | - | - | - | - | - |
| Townhall | desktop | - | - | - | - | - | - | - | - |
| Voter List | phone | - | - | - | - | - | - | - | - |
| Voter List | desktop | - | - | - | - | - | - | - | - |
| Attendance | phone | - | - | - | - | - | - | - | - |
| Attendance | desktop | - | - | - | - | - | - | - | - |
| Rajat Sir | phone | - | - | - | - | - | - | - | - |
| Rajat Sir | desktop | - | - | - | - | - | - | - | - |
| DPDP | phone | IN:free [L1] | - | - | - | - | - | - | - |
| DPDP | desktop | - | - | - | - | - | - | - | - |
| PROJEXA | phone | - | - | - | - | - | - | - | - |
| PROJEXA | desktop | - | - | IN:offline [L6] | - | IN:offline [L6] | - | - | - |
| Vastu Draw | phone | IN:free [L2] | - | - | - | IN:free [L4] | IN:free [L4] | - | - |
| Vastu Draw | desktop | - | - | - | - | IN:free [L4] | IN:free [L4] | - | - |
| Sumeet Vastu | phone | - | - | - | - | IN:free [L5] | - | - | - |
| Sumeet Vastu | desktop | - | - | - | - | - | - | - | - |

### replica

| Product | Device | visit | sign-in | create | pay | use | result | invoice | support |
|---|---|---|---|---|---|---|---|---|---|
| Home | phone | IN:free; US:free [R1] | - | - | - | - | - | - | - |
| Home | desktop | IN:free; US:free [R1] | - | - | - | - | - | - | - |
| Console | phone | IN:free; US:free [R1] | - | - | - | - | - | - | - |
| Console | desktop | IN:free; US:free [R1] | IN:free; US:free [R2] | - | - | - | - | - | - |
| Housie | phone | IN:free; US:free [R1] | - | - | - | IN:free [R5] | - | - | - |
| Housie | desktop | IN:free; US:free [R1] | - | IN:free,paid; US:paid [R3] | IN:paid; US:paid [R4] | IN:free [R5] | - | - | - |
| Bingo | phone | IN:free; US:free [R1] | - | - | - | IN:free [R5] | - | - | - |
| Bingo | desktop | IN:free; US:free [R1] | - | IN:free,paid; US:paid [R3] | - | IN:free [R5] | - | - | - |
| Lucky Draw | phone | IN:free; US:free [R1] | - | - | - | - | - | - | - |
| Lucky Draw | desktop | IN:free; US:free [R1] | - | IN:free,paid; US:paid [R3] | - | - | - | - | - |
| IT Services | phone | IN:free; US:free [R1] | - | - | - | - | - | - | - |
| IT Services | desktop | IN:free; US:free [R1] | - | - | - | - | - | - | - |
| Moneypenny | phone | - | - | - | - | - | - | - | - |
| Moneypenny | desktop | - | - | - | - | - | - | - | - |
| Townhall | phone | - | - | - | - | - | - | - | - |
| Townhall | desktop | - | - | - | - | - | - | - | - |
| Voter List | phone | - | - | - | - | - | - | - | - |
| Voter List | desktop | - | - | - | - | - | - | - | - |
| Attendance | phone | - | - | - | - | - | - | - | - |
| Attendance | desktop | - | - | - | - | - | - | - | - |
| Rajat Sir | phone | - | - | - | - | - | - | - | - |
| Rajat Sir | desktop | - | - | - | - | - | - | - | - |
| DPDP | phone | - | - | - | - | - | - | - | - |
| DPDP | desktop | - | - | - | - | - | - | - | - |
| PROJEXA | phone | - | - | - | - | - | - | - | - |
| PROJEXA | desktop | - | - | - | - | - | - | - | - |
| Vastu Draw | phone | - | - | - | - | - | - | - | - |
| Vastu Draw | desktop | - | - | - | - | - | - | - | - |
| Sumeet Vastu | phone | - | - | - | - | - | - | - | - |
| Sumeet Vastu | desktop | - | - | - | - | - | - | - | - |

Evidence tags:
- R1 to R5: `UAT-1M-2026-12-07` (replica, fake data, builds of 7 Dec; phone = OnePlus for IN page visits, emulated 360 px otherwise). R1 page loads (some page-rule checks failed, see its summary); R2 `journey-steps` sign-in step; R3 create steps (IN free from the J4 setup games, "paid" = a paid-size game not yet paid; Bingo's IN 100 and 1,000 games were blocked, its 10,000 passed); R4 J2 pay journeys with a stand-in gateway (Bingo and Lucky Draw pay journeys failed or were blocked); R5 J4 player join (Lucky Draw failed).
- L1: `tests.csv` 25 Dec, OnePlus home or page visit (sign-in not tested; one page-rule check failed on each game).
- L2: `tests.csv` 25 Dec, 375 px page load. L3: `TEST-HOUSIE-4MODES-2026-12-04.csv` and `tests.csv` 5 Dec, 10-player free games run from the owner's signed-in desktop console; the players were scripts, so no phone cell counts. L4: `audit-reports/2026-12-09/vdrw-0.13.1-tests.md` (per-check output not saved). L5: `tests.csv` 27 Dec, emulated phone. L6: a 13 Oct session log held outside this repository (offline BOQ writes on the live site, driven by page script, not typed by a person).
- Market for live runs is taken as IN from where the tester was; the records do not name a market.

Not counted: HTTP-only smoke checks, unit, CI and logic runs, and the 5 Dec Rs 1 live payment with its invoice (real and passed, but no device is recorded; with a device it would prove IT Services and Moneypenny, live, IN, paid, for pay and invoice). The smoke matrix's role dimension (organizer, host, player, owner) is not in this table.

Proven cells: 57 of 11,520.
