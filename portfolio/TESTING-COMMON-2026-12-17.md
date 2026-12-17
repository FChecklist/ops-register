# Common testing update, last 60 days (18 Oct to 17 Dec 2026)

Collation of every test, audit and live check that the registry or GitHub Actions records for the window 18 Oct 2026 to 17 Dec 2026. Prepared on 17 Dec 2026 at the owner's request, from the registry, GitHub Actions run lists, saved audit reports and repo test records. No code was changed and no test was re-run by this collation. Every value is either copied from a named source or written as `unverified`.

Companion: the per-repository slice of this note is `docs/TESTING-HISTORY.md` in each product repo (listed in section 17). Structured rows for the same runs are in `tests.csv` (rows added 17 Dec 2026, `report_file` = this note).

## 1. Scope and method

- **Window.** 18 Oct 2026 to 17 Dec 2026. Registry dates are used as written. GitHub run times are UTC and were filtered by their UTC date; no IST conversion was applied. A run after 18:30 UTC on 17 Dec is 18 Dec IST and falls outside the window here.
- **Registry sources read.**
  - `tests.csv`: 110 rows in window. The earliest row is dated 20 Nov 2026, so the register holds no test rows for 18 Oct to 19 Nov. The effective registry window is 20 Nov to 17 Dec.
  - `audits.csv`: 324 rows in window, earliest 20 Nov 2026.
  - `releases.csv`: read for context only; release rows are not test rows and are not counted here.
- **GitHub sources.** `gh run list` for every repository named in `PROJECTS.json` (59 repository names), with `--limit 1000`. Runs are counted per repository and per workflow. Job-level detail was read only for the owner-named failing runs and the latest run of each key workflow.
  - Cap: `compliance-tracker` returned the full 1000 runs, and its oldest fetched run is 30 Oct 2026. Runs from 18 to 29 Oct 2026 for that repo were not fetched, so its in-window counts are a lower bound.
  - Transient failures: two repos (`corporate-console`, `vastu-draw`) failed on first fetch with a network error and were re-fetched successfully.
- **Audit report sources.** `C:\ct\audit-reports-p05`, `C:\ct\audit-reports-p07`, `C:\ct\audit-reports-p09`, `C:\ct\audit-reports-sumv`, `C:\ct\audit-reports-vd52` (68 files), and the registry folders `audit-reports/2026-12-13` and `audit-reports/2026-12-17`. The verdict in section 16 is the first PASS or FAIL word found in each file. Where no verdict line was found, the file is listed as `NO VERDICT LINE`; the file itself should be read before relying on it.
- **Layer labels.** Each registry row keeps its own `kind` text. In this note the layers are: unit (unit or node/bun test runs), integration (API, suite, relay, wiring), e2e (Playwright or the CI e2e job), browser/UI (UI pages in a browser), API (endpoint tests), security (CodeQL, secret scan, key scan), performance (budget or load), audit (independent auditor reports), live smoke (read-only checks against a live address). Where a layer is not recorded, it is marked `unverified`.
- **Flaky and reruns.** Flaky results are flagged only where the registry says so, or where a CI run is red and later green on the same code. GitHub re-run history is not exposed in `gh run list`, so reruns are not separately counted.
- **Not read.** Files cited by registry rows under `C:\ct\marketing-ledger\`, `C:\dev\s-c2\`, side-session notes and `projects/` notes were not opened. Their rows are recorded as cited, not verified.

## 2. Totals per product (window 18 Oct to 17 Dec 2026)

Counts come from the generated tables in this section. The P08 CI count includes `compliance-tracker` only for the runs it returned (1000 runs, cap reached, runs from 18 to 29 Oct not fetched), so the P08 CI figures are a lower bound. "CI runs" are all GitHub Actions runs in window for the product's repositories, on any branch. "Audit rows" are rows in `audits.csv` in window, mapped to a product by item name.

| Product | Registry test rows | of which live checks | Registry rows with FAIL in result | CI runs in window (all branches) | CI success | CI failure | CI cancelled or skipped | Audit rows (audits.csv) | Audit PASS | Audit FAIL |
|---|---|---|---|---|---|---|---|---|---|---|
| P01 | 3 | 0 | 1 | 1572 | 1131 | 378 | 63 | 1 | 0 | 1 |
| P03 | 3 | 0 | 2 | 16 | 16 | 0 | 0 | 0 | 0 | 0 |
| P04 | 7 | 3 | 2 | 177 | 157 | 20 | 0 | 31 | 24 | 7 |
| P05 | 36 | 9 | 4 | 1056 | 507 | 512 | 37 | 141 | 102 | 36 |
| P06 | 1 | 0 | 1 | 593 | 418 | 175 | 0 | 87 | 63 | 23 |
| P07 | 9 | 3 | 2 | 236 | 128 | 53 | 55 | 10 | 7 | 2 |
| P08 | 12 | 0 | 9 | 1309 | 707 | 485 | 117 | 4 | 4 | 0 |
| P09 | 9 | 1 | 1 | 38 | 29 | 9 | 0 | 35 | 25 | 8 |
| P10 | 26 | 6 | 5 | 674 | 623 | 51 | 0 | 15 | 5 | 3 |
| P11 | 4 | 0 | 0 | 124 | 123 | 1 | 0 | 0 | 0 | 0 |
| P13 | 0 | 0 | 0 | 31 | 26 | 5 | 0 | 0 | 0 | 0 |
| Other (proof-forge, monopoly, mom-app, veda-advisors, others) | 0 | 0 | 0 | 316 | 280 | 36 | 0 | 0 | 0 | 0 |
| UNMAPPED registry rows | 0 | | | | | | | | | |

## 3. P01 Daily marketing, marketing ledger, scheduler, ledger reports

- **Registry.** Daily marketing sender: 99 pass (0.4.0, c8db87b, 28 Nov), 86 pass (19e612a, 28 Nov), and 69 pass with two mutation checks (b4196c9, 27 Nov, auditor verdict FAIL on other Medium findings). Source: `tests.csv` rows 4 to 6.
- **CI, marketing-ledger.** 792 runs in window (592 success, 137 failure, 63 cancelled). Latest red runs on `main`:
  - `health-check` failed on 17 Dec 2026 at 15:00 UTC (SHA 65519a1f1) at step "Check sites".
  - `part1-probe` failed on 17 Dec 2026 at 08:40 UTC (SHA 646aa1682) at step "Run actions/upload-artifact@v4".
  - `watchdog-2030-ist` failed 27 of 29 runs in window.
- **CI, scheduler.** "Websites are up" failed 192 of 214 runs in window. Latest red run 17 Dec 2026 15:59 UTC (SHA d40940a8b), step "Check every website". "Payments ledger check" passed 215 of 216.
- **CI, ledger-reports.** 120 of 120 runs passed (report and backup jobs).
- **Gaps.** The `daily-marketing-activities` repo has no runs in window. No live-page test of the sender is recorded in window.

**Registry rows in window (`tests.csv`, generated from the register):**

### P01 registry rows (3)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 4 | 2026-11-28 | unit | daily marketing activities - 99 pass 0 fail | pass | c8db87b (ma... | C:\ct\marketing-ledger\boss\BUILD-dma-sender-0.4.0-2026-11-28.md |
| 5 | 2026-11-28 | unit | daily marketing activities - 86 pass 0 fail | pass | 19e612a | C:\ct\marketing-ledger\boss\BUILD-dma-sender-2026-11-28.md |
| 6 | 2026-11-27 | unit + mutation (auditor) | daily marketing activities - 69 pass 0 fail; 2 mutations turned 10 and 2 tests red the... | pass (audit verdict FAIL for other Medium findings) | b4196c9 | C:\ct\marketing-ledger\boss\AUDIT-dma-1-2026-11-27.md |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P01 | ledger-reports | Ledger report | 60 | 60 | 0 | 0 | 2026-10-18 / 2026-12-17 |
| P01 | ledger-reports | Ledger backup | 60 | 60 | 0 | 0 | 2026-10-18 / 2026-12-17 |
| P01 | marketing-ledger | api-runner | 450 | 381 | 16 | 53 | 2026-11-19 / 2026-11-26 |
| P01 | marketing-ledger | api-agent | 115 | 106 | 0 | 9 | 2026-11-24 / 2026-11-25 |
| P01 | marketing-ledger | p1-autoreview | 91 | 36 | 55 | 0 | 2026-11-21 / 2026-12-17 |
| P01 | marketing-ledger | health-check | 67 | 35 | 32 | 0 | 2026-11-19 / 2026-12-17 |
| P01 | marketing-ledger | part1-probe | 31 | 24 | 7 | 0 | 2026-11-19 / 2026-12-17 |
| P01 | marketing-ledger | watchdog-2030-ist | 29 | 2 | 27 | 0 | 2026-11-19 / 2026-12-16 |
| P01 | marketing-ledger | moneypenny-chat-eval | 7 | 6 | 0 | 1 | 2026-11-19 / 2026-11-19 |
| P01 | marketing-ledger | idiot-proof | 2 | 2 | 0 | 0 | 2026-11-19 / 2026-11-22 |
| P01 | scheduler | Game housekeeping ticks | 221 | 173 | 48 | 0 | 2026-10-18 / 2026-12-17 |
| P01 | scheduler | Payments ledger check | 216 | 215 | 1 | 0 | 2026-10-18 / 2026-12-17 |
| P01 | scheduler | Websites are up | 214 | 22 | 192 | 0 | 2026-10-18 / 2026-12-17 |
| P01 | scheduler | Keep the schedules alive | 9 | 9 | 0 | 0 | 2026-10-19 / 2026-12-14 |

## 4. P03 Partner Circle and API Hub

- **Registry.** Partner Circle unit tests: 154 of 154 pass (repo runner, 10 Dec 2026, commit 80168fc; `tests.csv` row 39). API Hub: 483 run; 478 pass and 5 fail on 10 Dec (ca44a48, manifest drift against the live Moneypenny route; row 40). Re-run 11 Dec (9a5bdd6, `games-ai-gateway` checkout): 483 of 483 pass (row 42). The 11 Dec API Hub PR was merged per the registry row.
- **CI.** `partner-circle`: 16 runs in window, all passed; latest 25 Nov 2026 (SHA 4f43d19b3). `api-hub`: no Actions runs in window.
- **Gaps.** Partner Circle is not deployed. No live smoke check is recorded.

**Registry rows in window (`tests.csv`, generated from the register):**

### P03 registry rows (3)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 39 | 2026-12-10 | unit (node --test, repo runner) | partner-circle (repo PR-free check) - 154 | PASS (154 of 154; earlier bun test failures were the wrong runner) | 80168fc | audit-reports/2026-12-10/steps/P3-partner-circle-api-hub-100.csv |
| 40 | 2026-12-10 | unit (npm test, repo script) | api-hub - 483 (478 pass, 5 fail) | FAIL 5: manifest drift vs live moneypenny ab16b62 (route GET /v1/game_pay/quote has no card; owner decision) | ca44a48 | audit-reports/2026-12-10/steps/P3-partner-circle-api-hub-100.csv |
| 42 | 2026-12-11 | unit (npm test, GATEWAY_DIR=gam... | api-hub - 483 | PASS 483 of 483 (branch fix/mnp-quote-route-card; PR FChecklist/api-hub#3 merged 11 Dec 2026 02:44 UTC (Git... | 9a5bdd6 | audit-reports/2026-12-10/steps/P3-partner-circle-api-hub-100.csv |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P03 | partner-circle | CI | 16 | 16 | 0 | 0 | 2026-11-25 / 2026-11-25 |

## 5. P04 Moneypenny credits, IT Services, Razorpay (payment chain)

- **Registry.** Moneypenny 304 of 304 (27 Nov, cd3218b); auditor falsifiability run with 323 tests (20 Nov, ea2469c); unit 408 of 408 on a test-only branch (10 Dec, 297ab2a, PR 16 not merged); FX runtime and wiring checks (12 Dec, 6e49c4841, CI run 48975125031). Source: `tests.csv` rows 9, 10, 41, 85.
- **Live checks.** Four checks after the dark deploy (5 Dec, `tests.csv` row 27); five checks after the go-live steps (5 Dec, row 28).
- **Real money.** One live payment test of Rs 1 with the owner, 5 Dec 2026, which captured the payment and produced one IT Services invoice (row 29). It is the only real-money test recorded in the window. The registry notes two fixes were needed before the pass. The payment reference is in the source row, not copied here.
- **CI.** `moneypenny` "tests": 175 runs in window (155 success, 20 failure). Latest success on 12 Dec 2026 (SHA 256b26b18). The two 12 Dec failures (SHA e38a50211 and a0ac6dadd) carry commit titles about the exchange-rate refresh, which the registry marks "not deployed" (v0.5.6). The failing job was not read.
- **Gaps.** No repeat real-money test. The registry lists payment switches as all OFF in `checklists/CL-MONEYPENNY-PAYMENTS.csv`, which conflicts with the VERSIONS.csv "live end to end" wording (see `checklists/DISCREPANCIES.md`). `itservices-site` has two runs in window (25 Nov, temporary check, deleted after use).

**Registry rows in window (`tests.csv`, generated from the register):**

### P04 registry rows (7)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 9 | 2026-11-27 | real (CI npm test) | moneypenny credits - 304/304 per builder, consistent with CI | pass | cd3218b | C:\ct\marketing-ledger\boss\AUDIT-moneypenny-pr7-a1-2026-11-27.md |
| 10 | 2026-11-20 | unit + falsifiability (auditor) | moneypenny credits - 323 tests, single-change mutations then restore | pass | ea2469c | C:\ct\marketing-ledger\boss\AUDIT-gamepay-A-2026-11-20.md |
| 27 | 2026-12-05 | live smoke after dark deploy | moneypenny (credits worker) - 4 | PASS: /health db true, rail ok false (dark), IT Services ping ok, credit-order without key 401 | 7936165+511... | NOW.md 07:50 tick |
| 28 | 2026-12-05 | live checks after go-live steps... | moneypenny (credits worker) - 5 | PASS: /health ok true, db true, rail ok true; IT Services ping ok; credit-order without key 401; outbox-run... | ead9d52 (Wo... | NOW.md 09:05 |
| 29 | 2026-12-05 | owner Rs 1 live test (order TES... | moneypenny + itservices - 1 | PASS after 2 fixes: Rs 1 captured; game_pay paid; ONE invoice ITS/IN/2026-27/000001 (Rs 1); credit_outbox s... | mnp ead9d52... | NOW.md 10:00 |
| 41 | 2026-12-10 | unit (bun run test, branch test... | moneypenny - 408 | PASS 408 of 408 (PR FChecklist/moneypenny#16, test-only, not merged) | 297ab2a | audit-reports/2026-12-10/steps/P4-moneypenny-itservices-razorpay-10... |
| 85 | 2026-12-12 | runtime FX refresh and cron job... | moneypenny (P04) - 5 runtime + 4 wiring | PASS (CI run 48975125031; FX-R3 both providers fail: nothing stored, alert queued; FX-R4 failed refresh log... | 6e49c4841 | projects/P04/CURRENT_STATUS.md |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P04 | itservices-site | pt27 linux check (temporary, deleted after use) | 2 | 2 | 0 | 0 | 2026-11-25 / 2026-11-25 |
| P04 | moneypenny | tests | 175 | 155 | 20 | 0 | 2026-11-17 / 2026-12-12 |

## 6. P05 Games: Home, Console, Housie, Bingo, Lucky Draw, hidden games

- **Housie live play tests (5 Dec 2026, live 1.17.3, commit 3a9d3d0).** Four game modes with 10 phones each and false-claim probes. Final rows: G1 auto start (PASS, row 24), G4 manual start (PASS, row 25), G3 manual start with host calls (PASS on the final row 32: 10 of 10 joined and ended, 0 failed, 57,412 calls). Row 26 recorded a finding F13 ("Next number" button sticks until reload) as RUNNING; row 32 supersedes it. Whether F13 was fixed is `unverified`.
- **CI, corporate-tambola (Housie).** 273 runs in window (127 success, 145 failure, 1 cancelled). Latest success 17 Dec 2026 13:59 UTC (SHA 0a209fc29). PR 69 (`fix/housie-write-caps-d2`): each-file CI pass and typecheck gate pass on 95af067a0 (17 Dec 2026, runs 49963225498). Typecheck: 0 production errors; 432 known debt errors in test and tools code (recorded in row 105).
- **CI, corporate-console.** `report-tick` failed 145 of 145 runs in window; latest red 17 Dec 2026 15:29 UTC (SHA b62f5a25b), step "Call the console". `tests` passed 48 of 57 runs; latest success 12 Dec 2026 (SHA d064d1b2c).
- **CI, corporate-home.** CI: 18 success, 37 failure, 30 cancelled in window. Latest red 12 Dec 2026 17:21 UTC (SHA 079d6eedc), steps "outside links answer" and "break it" tests. Live-links test: `tests/live-links.mjs`.
- **CI, corporate-luckydraw.** CI: 57 success, 78 failure in window. Latest success 13 Dec 2026 11:31 UTC (SHA 5c9341741). `suite` 6 of 6 passed.
- **CI, corporate-bingo.** "tests": 39 success, 72 failure in window. Latest success 14 Dec 2026 04:11 UTC (SHA ee2f83db2). Registry: "winner-cap" 9 of 9 pass with 3 mutation checks, and a load-timeout run that the registry flags as flaky (row 18); PR 14 unit 11 of 11 with 4 real mutants caught (rows 21 to 23).
- **CI, hidden games.** `corporate-luck-by-chance` 7 of 7, `corporate-snakes-and-ladders` 5 of 5, `corporate-tic-tac-toe` 4 of 4, `corporate-push` 3 of 3 (all in window, all success). `games-testing` `suite-smoke-shard` failed 18 of 26 runs (latest red 20 Nov 2026, SHA 203dcd8f4, job "aggregate").
- **CI, games-t99-cloud.** 186 "t99 cloud sampling" runs: 179 success, 2 failure, 5 cancelled.
- **Not executed tests.** `tests.csv` rows 2 and 3 are a paper-model walk ("100000000 synthetic cases", 0 PASS cases, weights are assumptions). They are not test runs and are not counted as passes.
- **Gaps.** No real-device phone test for Housie is recorded in the registry. Journey coverage for the "P05 Games step" rows (86 to 89) is recorded as "not separately evidenced" in the source note.
- **Owner open.** D6 (Housie vote cap decision) and T1 to T5 in section 16 for the Townhall and Vastu items are not P05. Housie owner decisions are listed in `portfolio/OWNER-CHASE-LIST-2026-12-17.md`.

**Registry rows in window (`tests.csv`, generated from the register):**

### P05 registry rows (36)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 2 | 2026-11-28 | smoke (paper model, not play test) | housie.corporatetambola.com - 100000000 synthetic cases walked of 8424953856000 possible | 0 PASS cases; 51.5% weighted GAP; weights are assumptions | n/a (no cod... | C:\ct\marketing-ledger\plans\games-gap\SMOKE-RESULTS.md |
| 3 | 2026-11-28 | smoke (paper model, not play test) | bingo.corporatetambola.com - 100000000 synthetic cases walked of 9016178688000 possible | 0 PASS cases; 83.8% weighted GAP; weights are assumptions | n/a (no cod... | C:\ct\marketing-ledger\plans\games-gap\SMOKE-RESULTS.md |
| 7 | 2026-11-27 | real (CI each-file) | housie.corporatetambola.com - files=288 pass=4463 fail=3 | fail (round 4) | 245337d | C:\ct\marketing-ledger\boss\AUDIT-tambola-43-round4-2026-11-27.md |
| 8 | 2026-11-27 | real (CI each-file) | housie.corporatetambola.com - PASS, counts unverified | pass (round 5) | 69050c9 | C:\ct\marketing-ledger\boss\AUDIT-tambola-43-round5-2026-11-27.md |
| 11 | 2026-11-27 | unit (auditor run, one file) | snakes (hidden game) - pay-via-console.test.ts 17 pass 0 fail; mutation gave 16 ... | pass | 4703850 | C:\ct\marketing-ledger\boss\AUDIT-snakes-20-2026-11-27.md |
| 12 | 2026-11-27 | real (builder re-run, read by a... | bingo.corporatetambola.com - three previously red files 3/0 each round; full 163-file ... | pass (round 3) | 69299ed | C:\ct\marketing-ledger\boss\AUDIT-bingo-13-round3-2026-11-27.md |
| 13 | 2026-11-28 | unit (builder, one file) | housie.corporatetambola.com (PR 44, housie-ga... - packages/beacon/test/claim-window-option.test.ts 8 pass 0... | pass | ac8f624 | C:\ct\marketing-ledger\plans\games-gap\CHANGE-DOCUMENT.md |
| 14 | 2026-11-28 | unit (builder, one file) | housie.corporatetambola.com (PR 44, housie-ga... - apps/edge/test/claim-window-option.test.ts 2 pass 0 fail;... | pass | ac8f624 | C:\ct\marketing-ledger\plans\games-gap\CHANGE-DOCUMENT.md |
| 15 | 2026-11-28 | unit (builder, one file) | housie.corporatetambola.com (PR 44, housie-ga... - apps/web/test/claim-window-wording.test.ts 3 pass 0 fail | pass | ac8f624 | C:\ct\marketing-ledger\plans\games-gap\CHANGE-DOCUMENT.md |
| 16 | 2026-11-28 | regression (builder, per file) | housie.corporatetambola.com (PR 44, housie-ga... - real-housie 9/0, claim-window 10/0, phone-runtime 52/0, c... | pass | ac8f624 | C:\ct\marketing-ledger\plans\games-gap\CHANGE-DOCUMENT.md |
| 17 | 2026-11-28 | unit (builder, one file) | corporate-bingo (PR 14, bingo-gaps-1) - packages/beacon/test/winner-cap.test.ts 9 pass 0 fail; 3 ... | pass | c155c5e | C:\ct\marketing-ledger\plans\games-gap\CHANGE-DOCUMENT.md |
| 18 | 2026-11-28 | regression (builder, per file) | corporate-bingo (PR 14, bingo-gaps-1) - houses 45/0, param-config 194/0 (one load-timeout run, th... | pass | c155c5e | C:\ct\marketing-ledger\plans\games-gap\CHANGE-DOCUMENT.md |
| 19 | 2026-11-28 | unit+regression (partner laptop... | housie.corporatetambola.com (PR 44, auditor) - 3 new files 8+2+3 pass; worker.test 111/0; pages.test 143... | pass | ac8f624 | C:\ct\marketing-ledger\boss\AUDIT-housie-pr44-2026-11-28.md |
| 20 | 2026-11-28 | mutation checks (5 caught, 1 not) | housie.corporatetambola.com (PR 44, auditor) - game.ts, prize-engine.ts, worker.ts window->1, validate b... | pass with finding | ac8f624 | C:\ct\marketing-ledger\boss\AUDIT-housie-pr44-2026-11-28.md |
| 21 | 2026-11-28 | unit: winner-cap + version tests | bingo.corporatetambola.com - 11 | 11 pass 0 fail | c155c5e | C:\ct\marketing-ledger\boss\AUDIT-bingo-pr14-2026-11-28.md |
| 22 | 2026-11-28 | unit regression: config houses ... | bingo.corporatetambola.com - 96 | 95 pass; 1 houses timeout from low RAM then 45/45 pass alone with --timeout 60000 | c155c5e | C:\ct\marketing-ledger\boss\AUDIT-bingo-pr14-2026-11-28.md |
| 23 | 2026-11-28 | mutation checks M1 cap ignored ... | bingo.corporatetambola.com - 5 | all 4 real mutants caught then reverted | c155c5e | C:\ct\marketing-ledger\boss\AUDIT-bingo-pr14-2026-11-28.md |
| 24 | 2026-12-05 | live: G1 auto start + auto call... | housie.corporatetambola.com - 10 | PASS: ended at 73, 5xx 0/11,483 calls, 6 false claims -> 0 winner rows, claim pause shown on all 10 phones,... | 3a9d3d0 (li... | TEST-HOUSIE-4MODES-2026-12-04.csv rows 56-63; NOW.md 06:35 |
| 25 | 2026-12-05 | live: G4 manual start + auto ca... | housie.corporatetambola.com - 10 | PASS: ended at 80, 5xx 0/12,590 calls, 6 false claims -> 0 winner rows, 131 pause episodes, no names | 3a9d3d0 (li... | TEST-HOUSIE-4MODES-2026-12-04.csv rows 158-160; NOW.md 07:45 |
| 26 | 2026-12-05 | live: G3 manual start + host ca... | housie.corporatetambola.com - 10 | RUNNING; finding F13: Next number button sticks on "On its way..." until reload | 3a9d3d0 (li... | NOW.md 07:52 onward |
| 30 | 2026-12-05 | live checks after deploy | console 0.4.6 - 4 | PASS: version.json 0.4.6 cdb136b; / 200; /pay/<48> payee page 200; /pay/quote without page origin refused (... | cdb136b | NOW.md 10:40 |
| 31 | 2026-12-05 | live checks after deploy | home 2.6.3 - 6 | PASS: version.json 2.6.3 bbdc210; /, /pricing, /privacy, /games, /terms 200 with the 139 mark, no "not open... | bbdc210 | NOW.md 10:40 |
| 32 | 2026-12-05 | live: G3 manual start + host ca... | housie.corporatetambola.com - 10 | PASS: 10/10 joined and ended, 0 failed, 0 errors / 57,412 calls; all 5 prizes after 73 numbers (host Next p... | 3a9d3d0 (li... | NOW.md 10:55 |
| 43 | 2026-12-11 | CI (GitHub Actions run 48852636... | housie.corporatetambola.com - 2 jobs; test counts not available for this head | PASS: each-file PASS, typecheck PASS. Partner test counts not run for this head (partner stalled) | 55383294081... | https://github.com/FChecklist/corporate-tambola/actions/runs/488526... |
| 44 | 2026-12-11 | CI tests.yml (each-file tests +... | bingo.corporatetambola.com - unverified | PASS (run 48857809974: each-file success, typecheck success) | af6aa47fea9... | https://github.com/FChecklist/corporate-bingo/actions/runs/48857809974 |
| 72 | 2026-12-12 | CI and light tests on release head | home 2.6.6 - 3 | PASS: required CI job success (run 48945971297); audit A (changed lines) PASS; audit B PASS; terms-2-3-sent... | 7e873b1 | projects/P05/ and side-session notes p05-home-266-reports-7e873b1.md |
| 75 | 2026-12-12 | CI and live checks | console 0.4.17 - 4 | PASS: CI bun test --isolate success; live version 0.4.17; /terms and /privacy 302 to home; /, /games/, /sig... | d8abc5f | shared notes (console audits) |
| 78 | 2026-12-12 | live check (record only) | luckydraw 1.6.7 - 2 | PASS: live version.json 1.6.7 commit 960acd4b5fa9; /terms reachable. FAIL-NOTE: clause 2.3 differs from liv... | 960acd4b5fa9 | P05 session notes (this PR) |
| 84 | 2026-12-12 | live checks after deploy | luckydraw 1.6.8 - 6 | PASS: version.json 1.6.8; /terms cancel once and stopped sentence once; /, /refund-policy, /terms 200; /j/ ... | 123df21 | projects/P05 notes |
| 86 | 2026-12-12 | CI evidence | P05 Games step 76 - 1 | YES (Home 7e873b1, Lucky Draw 123df21, Bingo af6aa47, Housie 0b00424: typecheck and build jobs success). Co... | run 4894597... | projects/P05/GROUP_C_EVIDENCE.md |
| 87 | 2026-12-12 | CI evidence | P05 Games step 46 - 1 | YES for the CI jobs typecheck and each-file on 123df21 (success). Journey coverage not separately evidenced... | run 4896551... | projects/P05/GROUP_C_EVIDENCE.md |
| 88 | 2026-12-12 | CI evidence | P05 Games step 29 - 1 | YES for CI jobs typecheck and each-file on af6aa47 (success). Journey coverage not separately evidenced. | run 4885780... | projects/P05/GROUP_C_EVIDENCE.md |
| 89 | 2026-12-12 | CI evidence | P05 Games step 38 - 1 | YES for CI job 'tests' on 0b00424 (success); typecheck and each-file success. Journey coverage not separate... | run 4885933... | projects/P05/GROUP_C_EVIDENCE.md |
| 104 | 2026-12-17 | CI each-file (full apps/edge su... | corporate-tambola PR 69 (fix/housie-write-cap... - unverified | PASS | 95af067a07b... | https://github.com/FChecklist/corporate-tambola/actions/runs/499632... |
| 105 | 2026-12-17 | CI typecheck (production gate) | corporate-tambola PR 69 (fix/housie-write-cap... - 0 production errors (432 test/tools errors, known debt) | PASS | 95af067a07b... | https://github.com/FChecklist/corporate-tambola/actions/runs/499632... |
| 106 | 2026-12-17 | unit (local bun, 4 files) | corporate-tambola PR 69 (fix/housie-write-cap... - 21 pass in keys, claims-late-repeat, claim-window, write-... | PASS | 95af067a07b... | local run only; no report file |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P05 | corporate-bingo | tests | 111 | 39 | 72 | 0 | 2026-12-08 / 2026-12-14 |
| P05 | corporate-bingo | suite | 2 | 2 | 0 | 0 | 2026-11-02 / 2026-11-02 |
| P05 | corporate-bingo | capacity-sim | 1 | 1 | 0 | 0 | 2026-12-11 / 2026-12-11 |
| P05 | corporate-console | report-tick | 145 | 0 | 145 | 0 | 2026-10-31 / 2026-12-17 |
| P05 | corporate-console | tests | 57 | 48 | 9 | 0 | 2026-11-27 / 2026-12-12 |
| P05 | corporate-home | CI | 85 | 18 | 37 | 30 | 2026-11-20 / 2026-12-12 |
| P05 | corporate-home | home-smoke | 8 | 2 | 6 | 0 | 2026-11-20 / 2026-11-20 |
| P05 | corporate-luck-by-chance | suite | 7 | 7 | 0 | 0 | 2026-11-02 / 2026-11-25 |
| P05 | corporate-luckydraw | ci | 135 | 57 | 78 | 0 | 2026-11-20 / 2026-12-13 |
| P05 | corporate-luckydraw | suite | 6 | 6 | 0 | 0 | 2026-11-02 / 2026-11-02 |
| P05 | corporate-push | test | 3 | 3 | 0 | 0 | 2026-11-22 / 2026-11-25 |
| P05 | corporate-snakes-and-ladders | suite | 5 | 5 | 0 | 0 | 2026-11-02 / 2026-11-25 |
| P05 | corporate-tambola | tests | 267 | 121 | 145 | 1 | 2026-11-16 / 2026-12-17 |
| P05 | corporate-tambola | suite | 6 | 6 | 0 | 0 | 2026-11-02 / 2026-11-02 |
| P05 | corporate-tic-tac-toe | suite | 4 | 4 | 0 | 0 | 2026-11-02 / 2026-11-03 |
| P05 | games-t99-cloud | t99 cloud sampling | 186 | 179 | 2 | 5 | 2026-11-08 / 2026-11-17 |
| P05 | games-t99-cloud | t99 sites (home + console) | 2 | 2 | 0 | 0 | 2026-11-09 / 2026-11-09 |
| P05 | games-testing | suite-smoke-shard | 26 | 7 | 18 | 1 | 2026-11-17 / 2026-11-20 |

## 7. P06 Townhall Records (site, voter list, attendance, meetings, elections)

- **Registry.** Townhall site 0.8.0 full suite: 1360 of 1360 pass after the verifier bundle rebuild at 0865fb28 (17 Dec 2026, PR 33). The base run before the rebuild was 1359 pass and 1 fail (stale verifier bundle). Source: `tests.csv` row 103 and `C:/ct/p06-test2.log` (scratch log, not in the registry).
- **CI, townhall-records.** "test": 303 runs in window (146 success, 157 failure). Latest success 17 Dec 2026 06:07 UTC (SHA 5d9571047). "build-verifier": 55 of 55 success. The latest failing runs of 17 Dec (SHA b8fe2d1c4, run 49974868654) carry the commit title "full suite 1360/1360", so the failure cause is `unverified` until the job log is read.
- **CI, voter-list.** "tests": 125 success, 16 failure in window. Latest success 4 Dec 2026 (SHA 2614edcf6).
- **CI, attendance.** "ci": 92 success, 2 failure in window (both 30 Nov 2026, SHA a5f98fb80). Latest success 4 Dec 2026 (SHA d6c8cff13).
- **Audit history.** Townhall audits in `audits.csv`: 87 rows in window (63 PASS, 23 FAIL, 1 other), 28 Nov to 2 Dec 2026.
- **Gaps.** Meetings and elections are not live, so no live test exists for them. The registry records a key rotation as an owner step (A1) before a payments test; see section 16.

**Registry rows in window (`tests.csv`, generated from the register):**

### P06 registry rows (1)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 103 | 2026-12-17 | unit (bun full suite) | townhall-records site 0.8.0 full suite (base ... - 1360 | PASS 1360 and 0 fail after verifier bundle rebuild (base run was 1359 pass / 1 fail: stale verifier bundle) | 0865fb28eb6... | C:/ct/p06-test2.log (fix branch fix/p06-verifier-bundle-rebuild-202... |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P06 | attendance | ci | 94 | 92 | 2 | 0 | 2026-11-29 / 2026-12-04 |
| P06 | townhall-records | test | 303 | 146 | 157 | 0 | 2026-12-12 / 2026-12-17 |
| P06 | townhall-records | build-verifier | 55 | 55 | 0 | 0 | 2026-12-13 / 2026-12-14 |
| P06 | voter-list | tests | 141 | 125 | 16 | 0 | 2026-11-17 / 2026-12-04 |

## 8. P07 DPDP (dpdp.veridian-aios.com and the veridian-dpdp repo)

- **Registry.** Unit, typecheck, lint, build and e2e on the dpdp-app repo PR 8 and PR 14:
  - 941 pass with 1 fail first, then 941 pass after the fix (12 Dec 2026, SHA ec57a1f25 then 0c0b0aa59; runs 48933563046, 48933690755).
  - 942 pass on 5fbc0a5 (12 Dec 2026, run 48934501526).
  - 963 pass on 253d237 (12 Dec 2026, run 48949159802).
  - 1312 pass on e1d1f38 (17 Dec 2026, CI Linux, bun 1.4.5). The registry records a local Windows run with 10 fail and 6 errors that is "identical on 59c3fa9" and attributed to the environment; this is not reproduced on CI.
- **Live checks.** Version 0.2.7 (12 Dec, `tests.csv` row 58), 0.2.8 (row 74), 0.2.9 (row 83) on the live site with health and page checks passing.
- **CI, veridian-dpdp.** "dpdp-app": 125 success, 53 failure, 55 cancelled in window. Latest success 17 Dec 2026 05:00 UTC (SHA 1e1381ccc). The 0.2.10 version bump (SHA 91691d9cd, 17 Dec 2026) failed in CI (run 49977242137).
- **DPDP live smoke on compliance-tracker main (owner-named).** The workflow "DPDP live smoke" in `FChecklist/compliance-tracker` ran 60 times in window and failed 60 of 60. The latest run, 17 Dec 2026 11:40 UTC (SHA 26a54815a, run 50044470837), failed at "node dpdp-app/scripts/live-smoke.mjs (dpdp.veridian-aios.com, the signed-in app host)". "DPDP site health" failed 42 of 138 runs; latest red 17 Dec 2026 12:52 UTC (run 50057237655).
- **Gaps.** The DPDP worker's fallback mail address and the personal-contact item are owner steps (A5 and D4 in section 16). The DPDP 0.2.3 source is recorded as missing in the registry inventory (`portfolio/PORTFOLIO_INVENTORY.md`).

**Registry rows in window (`tests.csv`, generated from the register):**

### P07 registry rows (9)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 50 | 2026-12-12 | CI unit (bun test) first run wi... | dpdp-app (veridian-dpdp PR 8, stacked on PR 7) - 941 run, 1 fail (sender pin, fixed in 0c0b0aa) | FAIL (1 pin test; fixed next commit) | ec57a1f25 | https://github.com/FChecklist/veridian-dpdp/actions/runs/48933563046 |
| 51 | 2026-12-12 | CI unit + typecheck + lint + bu... | dpdp-app (veridian-dpdp PR 8, stacked on PR 7) - 941 pass / 0 fail / 61 files; e2e job success | PASS | 0c0b0aa59 | https://github.com/FChecklist/veridian-dpdp/actions/runs/4893369075... |
| 57 | 2026-12-12 | CI unit + typecheck + lint + bu... | dpdp-app (veridian-dpdp PR 8, head 5fbc0a5) - 942 pass / 0 fail / 61 files | PASS | 5fbc0a5e5f4... | https://github.com/FChecklist/veridian-dpdp/actions/runs/48934501526 |
| 58 | 2026-12-12 | live check | dpdp.veridian-aios.com (live after deploy) - version 0.2.7; health ok; / /terms/ /privacy/ /sitemap.xm... | PASS | 5fbc0a5e5f4... | deploy run https://github.com/FChecklist/veridian-dpdp/actions/runs... |
| 73 | 2026-12-12 | CI unit + typecheck + lint + bu... | dpdp-app (veridian-dpdp PR 14, head 253d237) - 963 pass / 0 fail / 62 files | PASS | 253d237 | https://github.com/FChecklist/veridian-dpdp/actions/runs/48949159802 |
| 74 | 2026-12-12 | live check | dpdp.veridian-aios.com (live after 0.2.8 deploy) - version 0.2.8; health ok; / /pricing/ /terms/ /privacy/ /... | PASS | 253d237 | deploy run https://github.com/FChecklist/veridian-dpdp/actions/runs... |
| 82 | 2026-12-12 | CI unit + typecheck + lint + bu... | dpdp-app (veridian-dpdp PR 19, head 6ce8d4b) - success (run 48969242836) | PASS | 6ce8d4b | https://github.com/FChecklist/veridian-dpdp/actions/runs/48969242836 |
| 83 | 2026-12-12 | live check | dpdp.veridian-aios.com (live after 0.2.9 deploy) - version 0.2.9; health ok; / /pricing/ /terms/ /privacy/ /... | PASS | 6ce8d4b | https://github.com/FChecklist/veridian-dpdp/actions/runs/48970283311 |
| 107 | 2026-12-17 | unit + build (CI) | veridian-dpdp 0.2.10 bump head - 1312 | PASS 1312 and 0 fail on CI Linux (bun 1.4.5); local Windows run 10 fail 6 errors identical on 59c3fa9 cause... | e1d1f3811f2... | C:/ct/audit-reports-p07/AUDIT-B-DELTA-2026-12-17-e1d1f38.md |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P07 | veridian-dpdp | dpdp-app | 233 | 125 | 53 | 55 | 2026-11-03 / 2026-12-17 |
| P07 | veridian-dpdp | dpdp-app deploy (Cloudflare Pages only) | 3 | 3 | 0 | 0 | 2026-12-12 / 2026-12-12 |

## 9. P08 Projexa and the CMPL compliance-tracker (projexa-api, R-items)

- **Registry.** Projexa full suite: 8018 pass, 0 fail, on CI run 48940953310 (532f31c9, 12 Dec 2026; `tests.csv` rows 68 and 91). Compliance-tracker unit (CI run 48779948299, 26a54815, 11 Dec 2026): R-A4 3 pass, R-A6 5 pass, R-C03 2 pass, R-63 2 pass inside the Unit Tests job of 20777 tests (rows 69, 92 to 94). Projexa-API edge parity: 3996 pass, 0 fail (11 Dec 2026, eaa47b8e4, audit Q5 FAIL accepted and listed; row 46).
- **Conflict.** A partner-laptop run on 12 Dec 2026 recorded "firm-client-portal 1 fail (R-63)" on 26a54815a (row 53), while CI on the same SHA on 11 Dec recorded both R-63 tests passing (row 69). Both are kept; the partner-laptop log path `C:\dev\s-c2\p08\test-ct.log` was not opened here.
- **CI, projexa.** 241 CI runs in window (110 success, 72 failure, 59 cancelled, plus 59 "Claude Nightly Maintenance" runs, all failure, and 9 "Claude Code" runs, all cancelled or skipped). Latest success 17 Dec 2026 09:15 UTC (SHA aa479f8e1, run 50018457842).
- **Owner-named failure: Offline e2e.** The CI run for SHA 2ebb12215 (17 Dec 2026 08:06 UTC, run 50006794722, commit title "R-98 revision sends the BOQ's current lines (#523)") failed at job "Offline e2e (local-first)", step "Static files on a separate static host (AUDIT-100 B60, NEXT_PUBLIC_PX_STATIC_BASE on, a second production build)". The other 8 jobs in that run passed.
- **CI, compliance-tracker (CMPL).** "Sentinel Governance Checks" 102 of 102 success. "CI" 64 success, 29 failure, 9 cancelled. "Uptime alarm" 119 success, 31 failure (of 150). "PROJEXA prepare monitor" 132 success, 16 failure (of 148). "Domain Ownership Drift Check" 0 success, 150 failure. Latest runs on 26a54815a (17 Dec 2026): Domain Ownership Drift Check (16:55 UTC, run 50106976864) failed; PROJEXA prepare monitor (15:59 UTC, run 50095257250) passed; Uptime alarm (15:30 UTC, run 50089096236) failed.
- **Gaps.** The Projexa Vercel project is still paused (owner step A6); no live smoke of the released build is recorded. Real-database runs (D5) are not done. Recall-order item R-C16 is open (D2).

**Registry rows in window (`tests.csv`, generated from the register):**

### P08 registry rows (12)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 45 | 2026-12-11 | CI + audits | projexa - 9 CI jobs; 2 audits | PASS | bd654f66 | Projexa CI on bd654f66 all green (Lint, Migration guard, Offline e2... |
| 46 | 2026-12-11 | parity test | projexa-api edge (compliance-tracker) - 3996 pass / 0 fail | PASS for parity; audit Q5 FAIL accepted (v1 route gap, listed) | eaa47b8e4 | S-C2 notes folder: side-session-notes/local_053044b8-0313-401d-8fd0... |
| 52 | 2026-12-12 | unit (bun test, 2 files) | projexa-r48-r62 (work-progress photos; curren... - 8 tests: 6 pass, 2 fail | FAIL: photos route 2 fail (R-48); currency file pass | f6a35976 | C:\dev\s-c2\p08\test-px.log (partner laptop) |
| 53 | 2026-12-12 | unit (bun test, 4 files) | compliance-tracker-p08 (R-63, R-A4, R-A6, R-C03) - 12 tests: 11 pass, 1 fail | FAIL: firm-client-portal 1 fail (R-63); scope 3 pass; dependency-pins 5 pass; documents 2 pass | 26a54815a | C:\dev\s-c2\p08\test-ct.log (partner laptop) |
| 67 | 2026-12-12 | deploy record (not a test) | projexa main redeploy after PR 517 (P08) - 1 | READY: dpl_C4c2YWdv4eryfQCc8mHcCo7nATwu; rollback dpl_8BF1BqrGLSCngHG5ExWyJiPB1Fui (previous production) | 62d803c6 | https://vercel.com/veridian-ai-os/projexa/C4c2YWdv4eryfQCc8mHcCo7nATwu |
| 68 | 2026-12-12 | unit: work-progress/photos/rout... | projexa (P08 R-48 photos route) - 8018 | PASS: CI run 48940953310 job Test 150525534438 success; 8018 pass 0 fail; all 5 POST photos tests pass. R-4... | 532f31c9 (P... | https://github.com/FChecklist/projexa/actions/runs/48940953310 |
| 69 | 2026-12-11 | unit: firm-client-portal-servic... | compliance-tracker (P08 R-63 firm-client-portal) - 20777 | PASS: CI run 48779948299 job Unit Tests 149965460157 success; both R-63 tests pass. R-63 VERIFIED on CI (pa... | 26a54815 | https://github.com/FChecklist/compliance-tracker/actions/runs/48779... |
| 91 | 2026-12-12 | unit: src/lib/currency-fallback... | projexa (P08 R-62 currency fallback) - 8018 | PASS: CI run 48940953310 Test job 150525534438 includes CURRENCY_FALLBACK_LABEL (R-62) passes; suite 8018 p... | 532f31c9 (m... | https://github.com/FChecklist/projexa/actions/runs/48940953310 |
| 92 | 2026-12-11 | unit: src/app/api/v1/projexa/sc... | compliance-tracker (P08 R-A4 tenant isolation) - 20777 | PASS: CI run 48779948299 Unit Tests job 149965460157; group src/app/api/v1/projexa/scope/route.test.ts show... | 26a54815 | https://github.com/FChecklist/compliance-tracker/actions/runs/48779... |
| 93 | 2026-12-11 | unit: src/lib/dependency-pins.t... | compliance-tracker (P08 R-A6 nanoid pin) - 20777 | PASS: CI run 48779948299 Unit Tests job 149965460157; group src/lib/dependency-pins.test.ts 5 pass, 0 fail ... | 26a54815 | https://github.com/FChecklist/compliance-tracker/actions/runs/48779... |
| 94 | 2026-12-11 | unit: src/app/api/v1/documents/... | compliance-tracker (P08 R-C03 documents) - 20777 | PASS: CI run 48779948299 Unit Tests job 149965460157; group src/app/api/v1/documents/route.test.ts 2 pass, ... | 26a54815 | https://github.com/FChecklist/compliance-tracker/actions/runs/48779... |
| 102 | 2026-12-16 | unit + CI | projexa (PRJX) PR 492 audit A final-2 (head c... - 193 | PASS per old session report (193 unit); CI at last check: Lint, Type Check, Migration guard, Test, Browser ... | c0357064053... | unverified (report file not found in registry) |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P08 | compliance-tracker | Domain Ownership Drift Check | 150 | 0 | 150 | 0 | 2026-10-30 / 2026-12-17 |
| P08 | compliance-tracker | Uptime alarm | 150 | 119 | 31 | 0 | 2026-10-30 / 2026-12-17 |
| P08 | compliance-tracker | PROJEXA prepare monitor | 148 | 132 | 16 | 0 | 2026-10-30 / 2026-12-17 |
| P08 | compliance-tracker | DPDP site health | 138 | 96 | 42 | 0 | 2026-10-30 / 2026-12-17 |
| P08 | compliance-tracker | CI | 102 | 64 | 29 | 9 | 2026-10-30 / 2026-12-17 |
| P08 | compliance-tracker | Sentinel Governance Checks | 102 | 102 | 0 | 0 | 2026-10-30 / 2026-12-17 |
| P08 | compliance-tracker | dpdp-app | 81 | 63 | 15 | 3 | 2026-11-02 / 2026-12-11 |
| P08 | compliance-tracker | DPDP live smoke | 60 | 0 | 60 | 0 | 2026-10-30 / 2026-12-17 |
| P08 | compliance-tracker | Claude Code | 21 | 0 | 0 | 21 | 2026-10-30 / 2026-12-11 |
| P08 | compliance-tracker | Dependabot Updates | 18 | 7 | 11 | 0 | 2026-10-30 / 2026-12-11 |
| P08 | compliance-tracker | Deploy (prebuilt) | 15 | 0 | 0 | 15 | 2026-11-02 / 2026-12-11 |
| P08 | compliance-tracker | dpdp-app deploy (Cloudflare Pages only) | 12 | 12 | 0 | 0 | 2026-11-02 / 2026-12-04 |
| P08 | compliance-tracker | dpdp-first-visit-shots | 2 | 2 | 0 | 0 | 2026-11-02 / 2026-11-02 |
| P08 | compliance-tracker | AI Prompt Evals | 1 | 0 | 0 | 1 | 2026-12-09 / 2026-12-09 |
| P08 | projexa | CI | 241 | 110 | 72 | 59 | 2026-10-19 / 2026-12-17 |
| P08 | projexa | Claude Nightly Maintenance | 59 | 0 | 59 | 0 | 2026-10-18 / 2026-12-17 |
| P08 | projexa | Claude Code | 9 | 0 | 0 | 9 | 2026-11-07 / 2026-12-11 |

## 10. P09 Rajat Sir startup coach (rajatsir-site, startup.rajatsir.com)

- **Registry.** Version 1.4.0 CI (eb90385, 12 Dec 2026, run 48941967787). 1.4.1 CI (bfca2fb, run 48946573039). 1.4.2 CI (131dd62, run 48952891287, includes 3 new tests). 1.4.3 unit and dist tests: 202 of 202 on 68269be8d (15 Dec 2026; run recorded on laptop before deploy, log `unrecorded`). Live verify of 1.4.3 (15 Dec 2026): version.json 1.4.3, page checks 200, checkout returns 410 and a bad bot token returns 403. Source: `tests.csv` rows 63, 71, 77, 100, 101.
- **PR 21 and PR 22 (17 Dec 2026).** Tested tree 9400b19: 205 pass, 0 fail (row 108). PR 22 head 5e1d511: 213 pass, 0 fail, including 8 in `tests/host-redirect.test.ts` (row 110). CI `p09-build` success on e26e439 (run 49977821900) and on 5e1d511 (run 49980635360) (rows 109, 111).
- **CI, rajatsir-site.** `p09-build`: 38 runs in window (29 success, 9 failure). Latest success 17 Dec 2026 05:04 UTC (SHA 5e1d51131). Failures are on 14 Dec 2026 (for example SHA 9f9fa48a7, run 49328832830).
- **Audit history.** 35 rows in window in `audits.csv` mapped to P09 (25 PASS, 8 FAIL, 2 other). Saved audit files for PR 21 and PR 22 (`C:\ct\audit-reports-p09`) are listed in section 16.
- **Gaps.** `startup-coach-site` has no runs in window. One real free booking and one mail test are owner steps (T1 and A3, section 16). The Resend sender for rajatsir.com is not verified.

**Registry rows in window (`tests.csv`, generated from the register):**

### P09 registry rows (9)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 63 | 2026-12-12 | ci | RajatSir 1.4.0 CI (build, typecheck, tests) - 1 | PASS: install, typecheck, production build with site key, tests: all steps success (exact counts not in CI ... | eb90385 | https://github.com/FChecklist/rajatsir-site/actions/runs/48941967787 |
| 71 | 2026-12-12 | ci | RajatSir 1.4.1 CI (typecheck, build, tests) - 1 | PASS: all steps success on CI run 48946573039 | bfca2fb | https://github.com/FChecklist/rajatsir-site/actions/runs/48946573039 |
| 77 | 2026-12-12 | ci | RajatSir 1.4.2 CI (typecheck, build, tests) - 1 | PASS: all steps success on CI run 48952891287 (includes 3 new S19 tests) | 131dd62 | https://github.com/FChecklist/rajatsir-site/actions/runs/48952891287 |
| 100 | 2026-12-15 | unit + dist tests (bun) | startup.rajatsir.com 1.4.3 merged master - 202 | PASS 202 and 0 fail | 68269be8d6b... | unrecorded (run on laptop before deploy) |
| 101 | 2026-12-15 | live probe | startup.rajatsir.com 1.4.3 live verify (read-... - 8 | PASS: version.json 1.4.3; /, /privacy, /terms, /pricing, /offline 200; checkout 410; bad bot token 403; own... | 68269be8d6b... | unrecorded |
| 108 | 2026-12-17 | unit and integration (bun test ... | startup.rajatsir.com PR 21 (tested tree 9400b... - 205 pass, 0 fail, 3179 expect calls | PASS | 9400b194021... | local run; output not saved to a file |
| 109 | 2026-12-17 | CI p09-build (typecheck, build,... | startup.rajatsir.com PR 21 head - success | PASS | e26e4393b4d... | https://github.com/FChecklist/rajatsir-site/actions/runs/49977821900 |
| 110 | 2026-12-17 | unit and integration (bun test ... | startup.rajatsir.com PR 22 head - 213 pass, 0 fail | PASS | 5e1d51131a5... | local run; tests/host-redirect.test.ts 8 pass |
| 111 | 2026-12-17 | CI p09-build | startup.rajatsir.com PR 22 head - success | PASS | 5e1d51131a5... | https://github.com/FChecklist/rajatsir-site/actions/runs/49980635360 |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P09 | rajatsir-site | p09-build | 38 | 29 | 9 | 0 | 2026-12-12 / 2026-12-17 |

## 11. P10 Vastu Draw (vastu-draw.pages.dev, sync relay)

- **Registry.**
  - Unit: 32 of 32 (reader, engine, merge) at 2cce009 (8 Dec 2026, row 33).
  - Sync: two browser sessions 26 of 26 and compare laptop and phone 35 of 35 on 2cce009 (8 Dec 2026, rows 35 and 36). The registry links `audit-reports/2026-12-09/vdrw-0.13.1-tests.md`, which was not opened here. Whether the phone run used a real phone is `unverified`.
  - 34 of 34 node tests at fde640bc8 (10 Dec 2026, row 37).
  - Live read-only checks at 1.0.2 through 1.0.8 (12 and 13 Dec 2026, rows 47, 55, 60, 65, 90, 99): every check passed; the number of checks per version is 4 to 11.
  - Relay: 41 of 42 probe checks pass (audit RELAY-A13, row not registered; `C:\ct\audit-reports-vd52\auditRELAY-A13-2c784f5.md`). The one failure is M-1 in that audit.
  - 1.1.0 on 2c24b6e (17 Dec 2026): node 101 of 101 locally (row 112); Playwright e2e 222 per the PM report, but a local listing shows 207 test cases, so 222 is recorded as a count conflict (row 113).
- **Owner-named failure, a687abf (17 Dec 2026).** Branch `v1.1.1`, commit "fix(VDRW): 1.1.1 minor follow-ups (not a release; needs two audits)". The `test` workflow failed (run 50055919598, job "test", step "Unit tests", 12:45 UTC). The `e2e` workflow on the same SHA passed (run 50055919687). On `main` at the same SHA, `test` and `e2e` both passed (runs 50055852314 and 50055852332). The cause of the failure is `unverified`; the job log was not read.
- **CI, vastu-draw.** `test`: 400 runs in window (395 success, 5 failure). `e2e`: 274 runs (228 success, 46 failure). Latest run in window: success on branch `feat/astro-layer-1.2.0` (SHA aa611f517, 17 Dec 2026 16:40 UTC, runs 50103815758 for `test` and 50103815770 for `e2e`). Commit title: "feat(VDRW): 1.2.0 Astro layer (layer 2), off by default". The registry has no row for 1.2.0; its test counts are `unverified` in the registry.
- **Audit history.** `audits.csv`: 15 rows mapped to P10 in window (5 PASS, 3 FAIL, 7 other). Saved audit files in `C:\ct\audit-reports-vd52` (31 files; most have no verdict line; see section 16).
- **Gaps.** A real-device test on a 360 px phone and a 1366x768 laptop (T2) is an owner step. Two-device sync and 7-day deletion (T3) are owner steps after the relay is deployed. The Vastu domain expert review (D7) is open.

**Registry rows in window (`tests.csv`, generated from the register):**

### P10 registry rows (26)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 33 | 2026-12-08 | unit (reader, engine, merge) | vastu-draw.pages.dev - 32 | PASS 32 / FAIL 0 | 2cce009bad6e | audit-reports/2026-12-09/vdrw-0.13.1-tests.md |
| 34 | 2026-12-08 | ten steps laptop and phone | vastu-draw.pages.dev - 1 | PASS (live) | 2cce009bad6e | audit-reports/2026-12-09/vdrw-0.13.1-tests.md |
| 35 | 2026-12-08 | sync two browser sessions | vastu-draw.pages.dev - 26 | PASS 26 / FAIL 0 (live) | 2cce009bad6e | audit-reports/2026-12-09/vdrw-0.13.1-tests.md |
| 36 | 2026-12-08 | compare laptop and phone | vastu-draw.pages.dev - 35 | PASS 35 / FAIL 0 (live) | 2cce009bad6e | audit-reports/2026-12-09/vdrw-0.13.1-tests.md |
| 37 | 2026-12-10 | unit (node --test, commercial p... | vastu-draw.pages.dev - 34 (32 + 2 new) | PASS | fde640bc8 | audit-reports/2026-12-10/2026-12-10-vdrw-node-tests.txt (32 of 32 a... |
| 47 | 2026-12-12 | live read-only | VDRW-live-check - 9 | PASS (live 1.0.2; privacy and terms 200; no noindex; no phone number on privacy page) | b5bfa95 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 48 | 2026-12-12 | unit | VDRW-PR8-palette-test - 3 | PASS (CI SUCCESS; read-only audits PASS; not run locally) | 07c469a | audit-reports/2026-12-12/vdrw-live-check.txt |
| 49 | 2026-12-12 | CI and read-only audit | VDRW-PR14-docs - 2 | PASS (CI SUCCESS; two read-only audits PASS; docs only) | 85f578c | audit-reports/2026-12-12/vdrw-live-check.txt |
| 54 | 2026-12-12 | audit (read-only) | VDRW-1.0.3-audits - 2 | PASS (two independent audits on the exact commit; first audit false FAIL from truncated output, re-read in ... | 9d158d8 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 55 | 2026-12-12 | live read-only | VDRW-1.0.3-live-check - 5 | PASS: version.json 1.0.3; / 200; /privacy 200 (redirect from /privacy.html); /terms 200; live privacy page ... | 9d158d8 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 56 | 2026-12-12 | script | VDRW-1.0.3-check-version - 1 | PASS: check_version.py OK 1.0.3 | 9d158d8 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 59 | 2026-12-12 | audit (read-only) | VDRW-1.0.4-audits - 2 | PASS (two independent audits on the exact commit) | 311d800 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 60 | 2026-12-12 | live read-only | VDRW-1.0.4-live-check - 4 | PASS: version.json 1.0.4; / 200; /privacy 200; /terms 200 (follow redirects) | 311d800 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 61 | 2026-12-12 | script | VDRW-1.0.4-check-version - 1 | PASS: check_version.py OK 1.0.4 | 311d800 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 64 | 2026-12-12 | audit (read-only) | VDRW-1.0.5-audits - 2 | PASS (two independent audits on 17ca8e0) | 17ca8e0 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 65 | 2026-12-12 | live read-only | VDRW-1.0.5-live-check - 4 | PASS: version.json 1.0.5; / 200; /privacy 200; /terms 200 (follow redirects) | 17ca8e0 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 66 | 2026-12-12 | script | VDRW-1.0.5-check-version - 1 | PASS: check_version.py OK 1.0.5 | 17ca8e0 | audit-reports/2026-12-12/vdrw-live-check.txt |
| 90 | 2026-12-12 | smoke probe | VDRW live 1.0.7 smoke probe (read-only GET) - 11 | PASS 11 of 11 (home | deploy ee44... | version.json 1.0.7 |
| 95 | 2026-12-13 | CI e2e (Playwright) | VDRW 063 ten steps at 1366x700 - 1 | PASS on CI for this head (e2e check success); test added: e2e/ten-steps.spec.js (test.use viewport) | 970aff835cc... | https://github.com/FChecklist/vastu-draw/pull/48 |
| 96 | 2026-12-13 | CI e2e (Playwright) | VDRW 064 arrows, R, Ctrl+Z on unlocked plan - 1 | PASS on CI for this head (e2e check success); new test in e2e/locked-keys.spec.js | 970aff835cc... | https://github.com/FChecklist/vastu-draw/pull/48 |
| 97 | 2026-12-13 | CI e2e (Playwright) | VDRW 065 Delete ignored with Sync box open - 1 | PASS on CI for this head (e2e check success); new test in e2e/compare-keys.spec.js (control first) | 970aff835cc... | https://github.com/FChecklist/vastu-draw/pull/48 |
| 98 | 2026-12-13 | node --test unit | VDRW 083 relay erases room 7 days after last ... - 2 | PASS on CI for this head (test success); relay-wipe.test.js uses the real sync-relay/worker.js with a fake ... | 970aff835cc... | https://github.com/FChecklist/vastu-draw/pull/48 |
| 99 | 2026-12-13 | live probe | VDRW 1.0.8 live verify (read-only) - 11 | PASS 11 of 11 (version.json 1.0.8, home shows v1.0.8, privacy, terms, robots, sitemap, LICENSES, notices li... | 3acfc722aed... | audit-reports/2026-12-13/vdrw-live-probe-after-1.0.8.txt |
| 112 | 2026-12-17 | node --test unit | vastu-draw 1.1.0 (PR 52 head 2c24b6e) - 101 | PASS 101 of 101 (local run at this head; CI test jobs 49998756786, 49998762455 success) | 2c24b6ed942... | n/a (CI logs) |
| 113 | 2026-12-17 | Playwright e2e (chromium) | vastu-draw 1.1.0 (PR 52 head 2c24b6e) - 222 | PASS in CI e2e jobs 49998756721, 49998762381 (count 222 per PM report; local suite listing shows 207 test c... | 2c24b6ed942... | n/a (CI logs) |
| 114 | 2026-12-17 | live read-back and check_live.py | vastu-draw.pages.dev 1.1.0 - 0 | PASS as reported by the PM session: /version.json 1.1.0; check_live.py OK; models/det.onnx and models/dict.... | 3b915033e08... | n/a |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P10 | vastu-draw | test | 400 | 395 | 5 | 0 | 2026-12-10 / 2026-12-17 |
| P10 | vastu-draw | e2e | 274 | 228 | 46 | 0 | 2026-12-12 / 2026-12-17 |

## 12. P11 Jyotish and Lal Kitab Horary (jyotish-engine, jyotish-code)

- **Registry.** Four CI rows (rows 38, 79 to 81). Engine tests passed on the clean-machine run (e9a8bb5ec, 10 Dec 2026, run 48563945759) and on branch fix/p11-nak-path-2026-12-12 at 26ad09e (runs 48964387189 and 48964382707). Per-test counts are not retrievable from `gh` logs and are recorded as `unverified`.
- **CI, jyotish-engine.** 124 runs in window: 123 success, 1 failure (15 Nov 2026, SHA d1ae6be86, "Nakshatra module"). Latest success 13 Dec 2026 14:15 UTC (SHA 35f2e843c, run 49120285104).
- **Gaps.** Not live. The repository is public after the owner's privacy decision of 10 Dec 2026; the history was not rewritten. `jyotish-code` has no runs in window.

**Registry rows in window (`tests.csv`, generated from the register):**

### P11 registry rows (4)

| Reg row | Date | Kind | Item and what | Count and result | Commit | Source |
|---|---|---|---|---|---|---|
| 38 | 2026-12-10 | CI clean-machine run (tests/run... | jyotish-engine (LALKTB) - not retrievable by gh log | PASS (CI step success, run 48563945759) | e9a8bb5ec | audit-reports/2026-12-10/ (per-test lines not retrievable) |
| 79 | 2026-12-12 | CI engine-tests on branch fix/p... | jyotish-engine (LALKTB) - not retrievable from gh (2 runs) | PASS (both runs success: 48964387189, 48964382707) | 26ad09e98 | projects/P11/CURRENT_STATUS.md |
| 80 | 2026-12-12 | CI engine-tests on first fix co... | jyotish-engine (LALKTB) - not retrievable from gh (2 runs) | PASS (runs 48964014896, 48963990991) | 5f23fc5e1 | projects/P11/CURRENT_STATUS.md |
| 81 | 2026-12-12 | CI engine-tests on PR FChecklis... | jyotish-engine (LALKTB) - not retrievable from gh (2 runs) | PASS (runs 48967320943, 48967302960) | 0eeed7e63 | projects/P11/CURRENT_STATUS.md |

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P11 | jyotish-engine | engine-tests | 124 | 123 | 1 | 0 | 2026-11-14 / 2026-12-13 |

## 13. P13 Sumeet Vastu (sumeet-vastu, preview only)

- **CI, sumeet-vastu.** 31 runs in window, all on 17 Dec 2026 (26 success, 5 failure), on branch `feat/owner-spec-req10-17`, plus one success on `main` (SHA 118f1657f, 16:38 UTC, run 50103434965).
- **Owner-named failure, fixed.** The failing runs were on SHA 6eaab9a31 (run 50020584234), d33bba97b (run 50072100067) and 95784caf2 (runs 50088868942 and 50088880431). The failing job on 95784caf2 is "test", step "Run npm run e2e". The fix commit e1e7b7907, titled "test(SUMV): 0.2.12 CI fix: audit-a7 start over waits for its completion", passed (runs 50102786896 and 50102796211, 16:35 UTC). The commit title describes a wait-for-completion fix, which matches the owner's "timing" description; the job log was not read.
- **Registry.** No row in `tests.csv` for P13 before this collation. Rows added for the 17 Dec CI runs (section 18).
- **Audit history.** 22 files in `C:\ct\audit-reports-sumv` (17 audit A and B rounds from 3b91503 to 95784ca, plus 3 e2e outputs). Verdicts as recorded in section 16; the most recent round B9 on 95784ca records PASS with four new Minor findings.
- **Gaps.** Real phone test with the owner's three plans (T4) and the 20 to 30 benchmark plans (T5) are owner steps. Preview only: no production promotion and no custom domain.

**Registry rows in window (`tests.csv`, generated from the register):**

No registry rows for P13 in window (tests.csv).

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| P13 | sumeet-vastu | test | 31 | 26 | 5 | 0 | 2026-12-17 / 2026-12-17 |

## 14. Other repositories with runs in window

- `proof-forge` `verify-live`: 198 of 198 success (live verification). `ci`: 7 of 7 success.
- `monopoly` `tests`: 34 of 34 success. `simulation`: 25 success, 9 failure (17 to 19 Nov 2026).
- `mom-app` `tests`: 4 of 4 success (17 to 25 Nov 2026).
- `veda-advisors`: "Dependabot Updates" 9 success, 27 failure (dependency update jobs, not tests); "CodeQL Security Scan" 3 of 3 success (19 Oct to 2 Nov 2026). This is the only security scanning run recorded for any repo in window.
- `claude-control`: 0 runs in window (338 runs total, oldest 16 Jul 2026).

**Registry rows in window (`tests.csv`, generated from the register):**

Registry rows for Other products exist in tests.csv (filter by item); this note does not break them out.

**CI runs in window (GitHub Actions, generated from `gh run list`; counts are runs, not test cases):**

| Product | Repo | Workflow | In-window runs | success | failure | cancelled/skipped | Oldest / newest run in window |
|---|---|---|---|---|---|---|---|
| Other | mom-app | tests | 4 | 4 | 0 | 0 | 2026-11-17 / 2026-11-25 |
| Other | monopoly | tests | 34 | 34 | 0 | 0 | 2026-11-17 / 2026-11-25 |
| Other | monopoly | simulation | 34 | 25 | 9 | 0 | 2026-11-17 / 2026-11-19 |
| Other | proof-forge | verify-live | 198 | 198 | 0 | 0 | 2026-10-18 / 2026-12-17 |
| Other | proof-forge | ci | 7 | 7 | 0 | 0 | 2026-11-07 / 2026-11-25 |
| Other | veda-advisors | Dependabot Updates | 36 | 9 | 27 | 0 | 2026-10-19 / 2026-12-14 |
| Other | veda-advisors | CodeQL Security Scan | 3 | 3 | 0 | 0 | 2026-10-19 / 2026-11-02 |

## 15. Known failures, flaky results and unresolved CI failures

**Owner-named (verified against Actions data in this collation):**

| Item | Where | Date (UTC) | Result | Status |
|---|---|---|---|---|
| vastu-draw test on a687abf76 | branch v1.1.1, run 50055919598 | 17 Dec 2026 12:45 | failure at "Unit tests" | open; cause unverified; same SHA on main passed |
| projexa CI "Offline e2e" | SHA 2ebb12215, run 50006794722 | 17 Dec 2026 08:06 | failure at "Static files on a separate static host" | open; latest CI on main passed 17 Dec 09:15 (aa479f8e1) |
| marketing-ledger health-check | SHA 65519a1f1, run 50082555588 | 17 Dec 2026 15:00 | failure at "Check sites" | open |
| marketing-ledger part1-probe | SHA 646aa1682, run 50012508926 | 17 Dec 2026 08:40 | failure at "Run actions/upload-artifact@v4" | open |
| DPDP live smoke on compliance-tracker main | SHA 26a54815a, run 50044470837 | 17 Dec 2026 11:40 | failure at "live-smoke.mjs" against dpdp.veridian-aios.com; 60 of 60 runs failed in window | open |
| sumeet-vastu CI e2e | SHA 95784caf2, run 50088880431 | 17 Dec 2026 15:29 | failure at "Run npm run e2e" | fixed in e1e7b7907 (runs 50102786896, 50102796211, both success 16:35 UTC) |

**Recurring red workflows found in the same collation (not named by the owner):**

- `scheduler` "Websites are up": 192 of 214 runs failed. Latest red 17 Dec 2026 15:59 UTC (d40940a8b) at "Check every website".
- `compliance-tracker` "Domain Ownership Drift Check": 150 of 150 runs failed (latest 17 Dec 16:55 UTC).
- `compliance-tracker` "Uptime alarm": 31 of 150 failed; "DPDP site health": 42 of 138 failed.
- `corporate-console` "report-tick": 145 of 145 failed (latest 17 Dec 2026 15:29 UTC, b62f5a25b, step "Call the console").
- `projexa` "Claude Nightly Maintenance": 59 of 59 failed (latest 17 Dec 2026 01:31 UTC, 01f043af2).
- `marketing-ledger` "watchdog-2030-ist": 27 of 29 failed (latest 16 Dec 2026, 96cf2d688).
- `corporate-tambola` "tests": 145 of 267 failed (latest run of workflow `tests` in window: success, 17 Dec 2026 13:59 UTC, SHA 0a209fc29).
- `corporate-bingo` "tests": 72 of 111 failed. `corporate-luckydraw` "ci": 78 of 135 failed. `corporate-home` "CI": 37 of 85 failed (latest red 12 Dec 2026, 079d6eedc).
- `townhall-records` "test": 157 of 303 failed (latest success 17 Dec 06:07 UTC). `veridian-dpdp` "dpdp-app": 53 failed, 55 cancelled.
- `vastu-draw` "e2e": 46 of 274 failed; `test`: 5 of 400 failed (in addition to a687abf).

**Flaky results recorded in the registry:**

- Bingo: one run with a load timeout, then two clean runs (`tests.csv` row 18); one houses timeout from low RAM, then 45 of 45 alone with a longer timeout (row 22).
- Housie PR 44 mutation check: 1 of 6 mutations not caught (row 20), recorded as "pass with finding".
- DPDP PR 8: 1 failing pin test on the first run, fixed in the next commit (rows 50 and 51).

The GitHub "tests" failure counts above are counts of red runs, not of red test cases. Test-case counts for these runs are `unverified`.

## 16. Independent audit verdict history

**From `audits.csv` (324 rows in window), by product:** see the totals table in section 2.

**From saved audit report files (68 files), verdict as the first PASS or FAIL word found in each file.** Date is the first `2026-12-` date found in the file, otherwise `unverified`. Read each file before relying on a verdict.

| Product | Folder / file | Auditor id (from name) | Head SHA (from name) | Verdict (first PASS or FAIL word) | Date |
|---|---|---|---|---|---|
| P05 | audit-reports-p05/auditA3-52eec17.md | auditA3 | head 52eec17 | PASS | unverified |
| P05 | audit-reports-p05/auditA4-0a209fc.md | auditA4 | head 0a209fc | PASS | unverified |
| P05 | audit-reports-p05/auditB3-52eec17.md | auditB3 | head 52eec17 | FAIL | unverified |
| P05 | audit-reports-p05/auditB4-0a209fc.md | auditB4 | head 0a209fc | PASS | 2026-12-17 |
| P05 | audit-reports-p05/auditP05A1-739d69e.md | auditP05 | head 739d69e | FAIL | unverified |
| P05 | audit-reports-p05/auditP05A2-19b99fb.md | auditP05 | head 19b99fb | FAIL | 2026-12-17 |
| P05 | audit-reports-p05/auditP05B1-739d69e.md | auditP05 | head 739d69e | FAIL | unverified |
| P05 | audit-reports-p05/auditP05B2-19b99fb.md | auditP05 | head 19b99fb | FAIL | unverified |
| P07 | audit-reports-p07/AUDIT-A-DELTA-2026-12-17-e1d1f38.md | AUDIT | head e1d1f38 | PASS | 2026-12-17 |
| P07 | audit-reports-p07/AUDIT-B-DELTA-2026-12-17-e1d1f38.md | AUDIT | head e1d1f38 | FAIL | 2026-12-17 |
| P07 | audit-reports-p07/AUDIT-B2-DELTA-2026-12-17-e1d1f38.md | AUDIT | head e1d1f38 | PASS | 2026-12-17 |
| P09 | audit-reports-p09/audit-A-9400b19.md | audit | head 9400b19 | FAIL | 2026-12-17 |
| P09 | audit-reports-p09/audit-A2-e26e439.md | audit | head e26e439 | PASS | 2026-12-17 |
| P09 | audit-reports-p09/audit-A3-5e1d511.md | audit | head 5e1d511 | PASS | unverified |
| P09 | audit-reports-p09/audit-B-9400b19.md | audit | head 9400b19 | FAIL | unverified |
| P09 | audit-reports-p09/audit-B2-e26e439.md | audit | head e26e439 | PASS | unverified |
| P09 | audit-reports-p09/audit-B3-5e1d511.md | audit | head 5e1d511 | PASS | unverified |
| P13 | audit-reports-sumv/auditA1-b880f62.md | auditA1 | head b880f62 | FAIL | unverified |
| P13 | audit-reports-sumv/auditA2-6eaab9a.md | auditA2 | head 6eaab9a | FAIL | unverified |
| P13 | audit-reports-sumv/auditA3-167ea54.md | auditA3 | head 167ea54 | FAIL | unverified |
| P13 | audit-reports-sumv/auditA4-b548edb.md | auditA4 | head b548edb | FAIL | unverified |
| P13 | audit-reports-sumv/auditA5-ba8f988.md | auditA5 | head ba8f988 | PASS | unverified |
| P13 | audit-reports-sumv/auditA6-9cf5339.md | auditA6 | head 9cf5339 | FAIL | unverified |
| P13 | audit-reports-sumv/auditA8-d33bba9.md | auditA8 | head d33bba9 | FAIL | unverified |
| P13 | audit-reports-sumv/auditA8-e2e-raw.txt | auditA8 | head unverified | NO VERDICT LINE | unverified |
| P13 | audit-reports-sumv/auditA8-e2e-run2.txt | auditA8 | head unverified | NO VERDICT LINE | unverified |
| P13 | audit-reports-sumv/auditA9-95784ca.md | auditA9 | head 95784ca | PASS | unverified |
| P13 | audit-reports-sumv/auditA9-e2e-95784ca.txt | auditA9 | head 95784ca | NO VERDICT LINE | unverified |
| P13 | audit-reports-sumv/auditB1-b880f62.md | auditB1 | head b880f62 | FAIL | 2026-12-17 |
| P13 | audit-reports-sumv/auditB2-6eaab9a.md | auditB2 | head 6eaab9a | FAIL | 2026-12-17 |
| P13 | audit-reports-sumv/auditB3-167ea54.md | auditB3 | head 167ea54 | FAIL | 2026-12-17 |
| P13 | audit-reports-sumv/auditB4-b548edb.md | auditB4 | head b548edb | FAIL | 2026-12-17 |
| P13 | audit-reports-sumv/auditB5-ba8f988.md | auditB5 | head ba8f988 | FAIL | 2026-12-17 |
| P13 | audit-reports-sumv/auditB6-9cf5339.md | auditB6 | head 9cf5339 | FAIL | unverified |
| P13 | audit-reports-sumv/auditB7-4d464c4.md | auditB7 | head 4d464c4 | FAIL | unverified |
| P13 | audit-reports-sumv/auditB8-d33bba9.md | auditB8 | head d33bba9 | FAIL | unverified |
| P13 | audit-reports-sumv/auditB9-95784ca.md | auditB9 | head 95784ca | PASS | unverified |
| P10 | audit-reports-vd52/auditA-2c45512.md | auditA | head 2c45512 | FAIL | unverified |
| P10 | audit-reports-vd52/auditA2-0e384d6d.md | auditA2 | head 0e384d6d | NO VERDICT LINE | unverified |
| P10 | audit-reports-vd52/auditA4-53c104e.md | auditA4 | head 53c104e | NO VERDICT LINE | unverified |
| P10 | audit-reports-vd52/auditA5-1c71522.md | auditA5 | head 1c71522 | FAIL | unverified |
| P10 | audit-reports-vd52/auditA6-87c3dc5.md | auditA6 | head 87c3dc5 | FAIL | unverified |
| P10 | audit-reports-vd52/auditA7-2c24b6e.md | auditA7 | head 2c24b6e | PASS | unverified |
| P10 | audit-reports-vd52/auditA8-d803efc.md | auditA8 | head d803efc | PASS | unverified |
| P10 | audit-reports-vd52/auditB-2c45512.md | auditB | head 2c45512 | PASS | 2026-12-14 |
| P10 | audit-reports-vd52/auditB2-0e384d6d.md | auditB2 | head 0e384d6d | FAIL | unverified |
| P10 | audit-reports-vd52/auditB4-53c104e.md | auditB4 | head 53c104e | FAIL | 2026-12-17 |
| P10 | audit-reports-vd52/auditB5-1c71522.md | auditB5 | head 1c71522 | PASS | unverified |
| P10 | audit-reports-vd52/auditB6-87c3dc5.md | auditB6 | head 87c3dc5 | PASS | unverified |
| P10 | audit-reports-vd52/auditB7-2c24b6e.md | auditB7 | head 2c24b6e | PASS | unverified |
| P10 | audit-reports-vd52/auditB8-d803efc.md | auditB8 | head d803efc | PASS | unverified |
| P10 | audit-reports-vd52/auditR10-b96f948.md | auditR10 | head b96f948 | FAIL | unverified |
| P10 | audit-reports-vd52/auditR11-8f5b09b.md | auditR11 | head 8f5b09b | NO VERDICT LINE | unverified |
| P10 | audit-reports-vd52/auditR12-8f5b09b.md | auditR12 | head 8f5b09b | FAIL | unverified |
| P10 | audit-reports-vd52/auditR6-ec13853.md | auditR6 | head ec13853 | FAIL | unverified |
| P10 | audit-reports-vd52/auditR7-0eee106.md | auditR7 | head 0eee106 | FAIL | unverified |
| P10 | audit-reports-vd52/auditR8-0eee106.md | auditR8 | head 0eee106 | FAIL | unverified |
| P10 | audit-reports-vd52/auditR9-b96f948.md | auditR9 | head b96f948 | FAIL | unverified |
| P10 | audit-reports-vd52/auditRELAY-A13-2c784f5.md | auditRELAY | head 2c784f5 | FAIL | unverified |
| P10 | audit-reports-vd52/auditRELAY-A14-cff110c.md | auditRELAY | head cff110c | FAIL | unverified |
| P10 | audit-reports-vd52/auditRELAY-A15-ec233a8.md | auditRELAY | head ec233a8 | PASS | unverified |
| P10 | audit-reports-vd52/auditRELAY-B13-2c784f5.md | auditRELAY | head 2c784f5 | FAIL | unverified |
| P10 | audit-reports-vd52/auditRELAY-B14-cff110c.md | auditRELAY | head cff110c | FAIL | unverified |
| P10 | audit-reports-vd52/auditRELAY-B15-ec233a8.md | auditRELAY | head ec233a8 | PASS | unverified |
| P10 | audit-reports-vd52/auditVD-A10-aa611f5.md | auditVD | head aa611f5 | NO VERDICT LINE | 2026-12-17 |
| P10 | audit-reports-vd52/auditVD-A9-25ec5c5.md | auditVD | head 25ec5c5 | FAIL | 2026-12-17 |
| P10 | audit-reports-vd52/auditVD-B10-aa611f5.md | auditVD | head aa611f5 | NO VERDICT LINE | unverified |
| P10 | audit-reports-vd52/auditVD-B9-25ec5c5.md | auditVD | head 25ec5c5 | FAIL | unverified |

## 17. Per-repository documentation

Each repository with a test history has a `docs/TESTING-HISTORY.md` (or updates an existing one) in its own docs-only pull request. The pull requests are listed in `C:\ct\testing-collation-report-2026-12-17.md`.

## 18. Structured rows added to tests.csv

Rows added to `tests.csv` by this collation: 33 rows, at csv lines 115 to 147. They cover the latest in-window run of each key workflow (27 rows), the owner-named failures and the e1e7b79 fix (4 rows), and one window summary of the DPDP live smoke (1 row). Test counts are `unverified` because `gh run list` gives run status, not test counts. Every row uses a full commit SHA from GitHub, the run URL in the source column, and `unverified` where the test count is not in the source.

## 19. Owner test steps still open

From `portfolio/OWNER-CHASE-LIST-2026-12-17.md` (status at 17 Dec 2026). These are the only tests a person must run.

- **T1** One real free booking and one mail test at startup.rajatsir.com (P09). OPEN.
- **T2** Vastu Draw on a 360 px phone and a 1366x768 laptop, compass at the main door (P10). OPEN.
- **T3** Two-device sync test and 7-day deletion test after the relay is deployed (P10). OPEN.
- **T4** Sumeet Vastu with three of the owner's own plans on a phone (P13, preview). OPEN.
- **T5** 20 to 30 test floor plans (10 or more CAD PDFs) for the plan-reading benchmark (P13). OPEN.
- **M1** Real-money tests: Rs 2,399 pack and US$34, cancel-to-credit, credit reuse (commercial line). OPEN.
- **M2 to M7** Legal wording, payee sentence, retention periods, per-product pricing, payee rule and go-live per product. OPEN.

Also open and blocking tests: A1 Townhall payment key rotation (audit-reports/2026-12-17/TOWNHALL-KEY-ROTATION-OWNER-STEP-2026-12-17.md); A2 GitHub secret for compliance-tracker (blocks PR 2230 R-40); A6 unpause the Projexa Vercel project.

## 20. Gaps: what was never tested in this window

- Real-device phone tests: no device log is linked for any product except the Vastu Draw "laptop and phone" rows, which link an audit file that was not opened here. T2, T4 and T5 are open.
- Real-money payment tests: one Rs 1 live test (Moneypenny and IT Services, 5 Dec 2026). M1 is open.
- Two-device sync: Vastu Draw sync rows are recorded; the real two-device run after the relay deploy (T3) is open.
- Security tests: no SAST, DAST or pen-test record exists in the registry for any product. CodeQL ran only on veda-advisors (3 runs).
- Performance and load tests: only the Bingo load-timeout row and a Housie load run are recorded; no budget or p95 measurement exists in the registry.
- Live uptime for the compliance-tracker and scheduler monitors is red most of the window, so the uptime record is not reliable as evidence of uptime.
- Projexa with the real compliance database (D5) and the Projexa Vercel release (A6) are not tested.

## 21. Sources cited but not opened

- `C:\ct\marketing-ledger\plans\games-gap\` (SMOKE-RESULTS.md, CHANGE-DOCUMENT.md) and `C:\ct\marketing-ledger\boss\` (AUDIT-*.md, BUILD-*.md): rows 2, 3, 4 to 20, 21 to 23 cite these. Not opened.
- `C:\dev\s-c2\p08\` (test-px.log, test-ct.log), partner laptop: rows 52 and 53. Not opened.
- `C:/ct/p06-test2.log`: row 103. Not opened.
- `audit-reports/2026-12-09/vdrw-0.13.1-tests.md`, `audit-reports/2026-12-10/*`, `audit-reports/2026-12-12/vdrw-live-check.txt`: rows 33 to 37, 47 to 66. Not opened.
- Side-session notes folders (`side-session-notes/`) and `projects/P05/GROUP_C_EVIDENCE.md`: rows 72, 84 to 89. Not opened.

Items marked `unverified` in the tables are those where the count, date, SHA or result is not in a source read by this collation.
