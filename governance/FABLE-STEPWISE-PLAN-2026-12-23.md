# Stepwise completion plan: FChecklist portfolio (23 Dec 2026)

PLAN ONLY. Written read-only. Nothing was committed, branched, merged, deployed, written to a database, e-mailed or paid. No secret values are in this file.

Sources read for this plan:
- Audit packet and ChatGPT reply (scratchpad, 23 Dec 2026).
- `governance/UX-STANDARD-2026-12-23.md` on branch `ux/owner-standard-2026-12-23` (registry PR 346, open).
- `governance/BILLING-SPLIT-PLAN-2026-12-23.md` on branch `plan/billing-split-2026-12-23` (registry PR 348, open).
- `project-1526/PHASE1-1526-TRACKER.csv`, `README.md`, `PHASE1-COMPLETENESS-REVIEW-2026-12-22.csv`, `QUEUE-683-2026-12-23.csv`, `BATCH1-SCENARIO-MAP-2026-12-23.csv` on registry master at commit `1685fee2`.
- `project-1526/DPDP-100/DPDP-100-STEPS.csv` and summary on branch `plan/dpdp-100-steps-2026-12-22` (registry PR 338, open).
- `GATES.md` and `NOW.md` on master; the GitHub repo list and open-PR counts read today.

Status words used: Built, Audited, Live, Proven. DONE only when Proven. Today: 0 rows Proven.

---

## (a) Reconciling 1,455, 1,528 and the 100 DPDP steps

### What I verified by counting the files

| Figure | Where it comes from | Verified |
|---|---|---|
| 1,528 | Total tracker rows (1,388 games step register, 84 audit findings of 21 Dec, 56 manual list). No duplicate point IDs. | Yes, counted |
| 1,455 | The OPEN count on 21 Dec in the project README: 1,528 minus 1 DONE, minus 1 EXCLUDED, minus 71 PARKED. | Yes, arithmetic matches the README |
| 1,526 | The project name: OPEN 1,455 plus PARKED 71. | Yes |
| 1,455 today | OPEN 1,368 + AUDITED 86 + 1 row that moved from OPEN to DONE (console PR 36). | Yes: 1,368 + 86 + 1 = 1,455 |
| 100 DPDP | A separate file of 100 steps (CODE 44, TEST 32, OWNER 24), all OPEN, only on an unmerged branch (PR 338). | Yes, counted |

So 1,455 is not a different list from the 1,528. It is the 1,528 with the 71 parked, 1 excluded and 1 already-done row taken out. The working target is **1,455 tracker rows plus 100 DPDP steps = 1,555 items**, if the owner confirms the two lists are additive (decision D1).

### Overlap between the tracker and the DPDP 100

- No DPDP step cites a tracker ID (I searched all 100 rows for `AUD-DPD`, `P1-`, `REG-S`, `CL-DPDP`: zero matches). So there is no declared overlap.
- The tracker has 7 open DPDP rows in wave W4 (`AUD-DPD-01` to `AUD-DPD-06` and `P1-DPDP-P7`) plus 1 excluded row. Their "place" text names the same objects the DPDP plan works on (migrations 0764 and 0768, the dpdp-pay function, PR 56 which PR 59 rebases, the three mail templates). Likely overlap: **up to 7 rows**. The exact overlap cannot be confirmed because the finding text is in the private 21 Dec audit, which I did not read.
- Six W8 rows mention DPDP only in passing (wording and scope rules). They are games register rows, not DPDP work.

### What I could not verify

1. Whether the owner means 1,455 + 100 as additive. The packet says "plus", the tracker does not include the 100.
2. The true overlap of `AUD-DPD-01..06` with the DPDP steps (private audit text).
3. DPDP points 19 to 37: the DPDP summary says their text is in no supplied file. 5 of the 100 steps exist only to obtain and review them.
4. Any claim of "done": 85 W8 rows and 1 W1 row are AUDITED on one PASS, 2 rows are DONE, and only 1 row in the whole file has an evidence cell filled.
5. Queue size: the file is named QUEUE-683 and numbers run to 683, but it holds 668 rows. The 15 missing are `REG-S0186` to `REG-S0200`, consistent with the 15 rows marked "placeholder / invalid" in the batch-1 map. Whether they were dropped on purpose is not recorded.
6. Record drift that affects "done": 1,478 tracker rows still say two audits in `done_when`; the owner's standing rule since 22 Dec is one independent PASS (GATES.md already says so). The README's status list has no AUDITED value. NOW.md's top pointer is dated 21 Dec.

### How the 1,455 split today (from the completeness review of 22 Dec)

| Class | Rows | Meaning |
|---|---|---|
| pending-automatable | 534 | No owner gate found in the row text |
| decided-A, build pending | 149 | Owner default A applied on 22 Dec |
| pending-owner-only | 685 | Money, legal, secret, live or data step |
| audited-not-proven | 86 | One PASS, no live proof |
| completed-not-proven | 1 (of the 1,455) | Merged, not Proven |

By wave, the owner-only share is the important fact: W1 payment chain 26 of 30 open; W2 games 33 of 36; W3 Townhall 15 of 16; W4 DPDP 7 of 7; W5 Projexa 7 of 7; W6 Rajat Sir 14 of 14; W7 Vastu 3 of 4; W9 records 13 of 21; W8 games register 567 of 1,235. **Workers can move 683 rows (668 queued) without a new owner decision; 653 of those queued rows are games register rows.**

---

## (b) Lanes and devices

Device rules used for every lane:
- **GitHub Actions** runs everything heavy: installs, builds, test suites, scenario runs. Scenario runs touch UAT copies only.
- **This laptop** (about 2.7 GB free): orchestration, `gh api` reads, small edits. One shallow, single-branch clone at a time, removed after the push. No test suites here. `compliance-tracker` (73 MB) and `veda-advisors` (33 MB) only by sparse checkout or `gh api`.
- **Partner laptop** (about 680 MB free RAM, cmd only, PowerShell over SSH hangs): one light audit session at a time. Reads PR diffs with `gh pr diff` and CI logs. No installs, no builds.
- **OnePlus** (tunnel port 18022, about 650 MB free RAM, no bun): one light session at a time. Diff reviews and read-only GET checks with a mobile user agent.
- **Independence**: the auditor is never the builder session, and audits run on a different device from the build where possible.

| Lane | Scope (tracker rows) | Build / run | Edit and orchestrate | Independent audit | Reason |
|---|---|---|---|---|---|
| L0 Baseline and registry hygiene | W9 (21 open, 1 parked) plus drift list in (a) | none | This laptop | Partner laptop | API reads and small CSV edits; no build needed |
| L1 P05 Games register | W8: 1,235 open, 85 audited, 68 parked | GitHub Actions (scenario runs on UAT copies) | This laptop, one games repo at a time | OnePlus (phone-shaped checks suit a mobile-first product) | The largest lane; only Actions has the memory for 100-player scenario runs |
| L2 P05 Games fixes | W2: 36 open (33 owner-only) | GitHub Actions | This laptop | Partner laptop | Code fixes need full test suites; too heavy for any device here |
| L3 Payment chain and billing review | W1: 28 open, 1 audited (26 owner-only); billing plan steps 1 to 6 | GitHub Actions, TEST mode or replica only | This laptop, read-only map of 3 small repos (each under 2.5 MB) | Partner laptop | Live payment runtime: read-only first; an audit on a second device gives a real second reader |
| L4 P06 Townhall | W3: 16 open (15 owner-only); UX row T1 | GitHub Actions | This laptop | OnePlus | Mobile first |
| L5 P07 DPDP | W4: 7 open (all owner-only); DPDP-100 (PR 338) | GitHub Actions (the Postgres 16 migration tests already run in CI) | This laptop by sparse checkout of `dpdp-app/` only | Partner laptop | Laptop first product; repo too large to clone whole here |
| L6 P08 Projexa | W5: 7 open (all owner-only), 1 parked; UX row J1 | GitHub Actions | This laptop | Partner laptop | Laptop first |
| L7 P09 Startup Rajat Sir | W6: 14 open (all owner-only); UX row S1 | GitHub Actions | This laptop | OnePlus | Mobile first |
| L8 P10 Vastu Draw and P13 Sumeet Vastu | W7: 4 open (3 owner-only); UX rows V1, SV1 | GitHub Actions | This laptop | OnePlus | Mobile only, finger operated: the phone is the right checker |
| L9 UX review (all products) | PR 346 brief: 9 product rows, 12 repos | none (read-only at 360 px and 1280 px) | The Fable session named in the brief; Haiku workers supply raw screen and input inventories | Partner laptop | Inventory is mechanical and parallel; the gap judgement stays with the reviewer the owner named |
| L10 Repo hygiene | 60 repos: KEEP 55, MERGE 4, DELETE 1; visibility; 2 hosts; 193 open PRs | none | This laptop (API only) | OnePlus | Pure API reads until the owner decides |

Note on grouping: the tracker groups P13 Sumeet Vastu with P10 Vastu Draw (wave W7, both mobile only), so this plan keeps them together and keeps P08 Projexa on its own.

Parallel limit: Actions jobs can run in parallel across repos. The three devices each hold one session of their kind at a time, so there are at most two audits in flight (partner, OnePlus) while this laptop orchestrates. **Audit capacity, then owner acceptance, are the bottlenecks, not build capacity.**

---

## (c) Steps

Gate names: **G-A** = one independent audit PASS on the exact head. **G-CI** = required checks green on the exact head. **G-OWN** = owner A acceptance before merge. **G-IRR** = explicit owner yes for anything irreversible (deploy, live database, real e-mail, real payment, visibility, deletion). **G-R** = records updated (GATES.md Gate R and the triple sync).

| No | Step | Lane | Owner approval point | Verification (command or artefact) | Rollback | Gate needed |
|---|---|---|---|---|---|---|
| 1 | **Baseline.** Record for all 60 repos: default branch, head SHA, visibility, required checks, open PRs; live version of each product by GET; tracker counts at the registry head. | L0 | No | `baseline-2026-12-23.csv`; spot check with `gh api repos/FChecklist/<repo>/commits/<branch> --jq .sha`; tracker count script prints 1,528 / 1,368 / 86 / 71 / 2 / 1 | None (read-only) | None |
| 2 | **Scope record.** Write the reconciliation in (a) and a cross-map of the 7 DPDP tracker rows to DPDP-100 steps. | L0, L5 | Yes: D1 (additive scope, overlap rows) | Cross-map CSV; each of the 1,555 items has exactly one home | Discard the draft | G-OWN |
| 3 | **Proof definition.** One page: what evidence each status word needs (Built: PR and commit; Audited: PASS file on the exact head and green run id; Live: deploy id and version GET; Proven: walked journey or real transaction, owner-seen). Correct the 1,478 two-audit `done_when` cells and add AUDITED to the README. | L0 | Yes: accept the registry PR | PR diff; `grep -c "two" tracker` falls to 0; README table updated in the same PR | Revert the PR | G-A, G-CI, G-OWN |
| 4 | **Acceptance test per row.** Tag each of the 1,455 rows with one test type (scenario run, rule check, code fix, records check, owner action, live proof) and the artefact that closes it. | L0, L1 | No to draft; yes to merge | Tagged CSV with no blank test type; counts sum to 1,455 | Discard the draft | G-OWN to merge |
| 5 | **Open-PR triage.** 193 open PRs across 32 repos (tambola 30, registry 27, compliance-tracker 19, others). Mark each current, superseded or stale, with its head SHA and check state. | L10 | Yes before any PR is closed | `gh search prs --owner FChecklist --state open` count matches the list | None (read-only list) | G-OWN to close anything |
| 6 | **Scenario runner on UAT copies.** The batch-1 map says 0 of 50 batch-1 rows can run on the runner today; 19 need a Chrome UI runner. Add the workflow and a planted failure that it must catch. | L1 | No to open the PR; yes to merge | Workflow run id green on the PR head; planted-break run id red | Revert the workflow PR | G-A, G-CI, G-OWN |
| 7 | **Games register batches 1 to 14** (668 queued rows, 50 per batch). Per batch: write or extend scenario files, run on the UAT copy, attach run id and result file to each row. | L1 | Yes, once per batch, after PASS and green checks | Result CSV per batch; one evidence cell per row; audit file naming the exact head | Revert the batch PR; UAT copy reset | G-A, G-CI, G-OWN |
| 8 | **Rows the scenario run fails.** Each failure becomes a code-fix PR in its own repo, citing the tracker row. | L1, L2 | Yes per PR | Failing run id before, passing run id after, on the fix head | Revert the fix PR | G-A, G-CI, G-OWN |
| 9 | **Audit-finding fixes (84 rows `AUD-*`).** One PR per repo per finding group. Rows needing a decision stop at a short A or B question. | L2 to L8 | Yes per PR; first the decision for the row | Test added for the finding; green run id; audit PASS file | Revert the PR | G-A, G-CI, G-OWN |
| 10 | **UX inventory and gap list** per PR 346: every screen and input, type, prefilled or not, taps to publish, at 360 px and 1280 px. Read-only. | L9 | No | One review file per product with file path and line or URL per finding; summary table | None (read-only) | None |
| 11 | **UX change PRs**, one per product, citing R1 to R6 or the product row. A change that alters an existing specification is not built: it is marked OWNER DECISION NEEDED with A and B. | L9 with L1, L4 to L8 | Yes per PR | Screenshot pair at 360 px and 1280 px from CI; input counts before and after | Revert the PR | G-A, G-CI, G-OWN |
| 12 | **Billing step 1: dependency map** (read-only). Every caller and cross-repo URL or binding for the files in the billing plan, classed as runtime, database, API, payment, authentication or shared service. | L3 | No to produce; yes to accept (billing decision 1) | Map CSV: one row per call with file path and line; second reader on the partner laptop reproduces 10 random rows | None (read-only) | G-OWN to accept |
| 13 | **Payment risk evidence** for the three risks ChatGPT named: the MoneyPenny and IT Services loop; payment-to-credit reconciliation; credit expiry and refunds. Collect what tests exist; write the missing tests for TEST mode or the replica only. | L3 | No to collect; yes per test PR | List of existing idempotency, signature and retry tests with file paths; new tests green in CI; no production binding in the diff | Revert the test PR | G-A, G-CI, G-OWN |
| 14 | **Billing step 2: keep, move or delete table**, file by file. Anything the live flow calls is KEEP. | L3 | Yes: approve the table before any change | Table rows trace to map rows from step 12 | Discard the draft | G-OWN |
| 15 | **Billing step 3 and 4: visibility of itservices-site, new private repo.** | L3, L10 | Yes, each separately | Before and after visibility read by `gh repo view --json visibility` | Visibility can be set back; forks and caches made while public cannot be recalled | G-IRR |
| 16 | **Billing step 5: change PRs**, one per repo, each citing an approved table row. The old pay path stays in place and callable. | L3 | Yes per PR | Contract tests against the replica; old path tests still green | Revert the PR; old path untouched | G-A, G-CI, G-OWN |
| 17 | **Billing activation and removal.** New path switched on only by the owner. Old runtime removed only after a zero-consumer proof and a separate owner yes. Passing CI alone never removes live payment code. | L3 | Yes, twice (activate; later remove) | Server-side reconciliation records; caller search shows zero consumers | Switch back to the old path, which is still deployed | G-IRR |
| 18 | **DPDP-100, unblocked part.** 13 steps have no owner step upstream (DPDP-002, 006, 008 to 018: 5 CODE, 8 TEST). | L5 | No to build; yes to merge | Each step's own `done_when` in the steps file | Revert the branch | G-A, G-CI, G-OWN |
| 19 | **DPDP-100, owner-gated part.** 24 OWNER steps and the 63 CODE and TEST steps behind them. Starts with DPDP-001 (text of points 19 to 37). | L5 | Yes at each OWNER step | The steps file `done_when`; a backup and restore test before migration 0765, which cannot be reversed without a backup | Per step; migrations by the recorded down files and the backup | G-OWN, G-IRR for DPDP-087 to DPDP-100 |
| 20 | **Repo hygiene decisions.** The 5 repos described as private that are public; the 3 repos not verified in the audit; the 2 hosts that do not resolve; MERGE 4; DELETE 1; the held scrap PR; the 4 repos awaiting token scope. | L10 | Yes per item | Repo list with visibility (today: 57 public, 3 private); DNS lookup output for the 2 hosts | Merges revert; deletion and past public exposure do not | G-IRR for visibility and deletion |
| 21 | **Merge.** After G-A and G-CI on the exact head, the owner accepts one batch per reply. | All | Yes | PR shows merged at the audited SHA; default branch green | Revert commit | G-A, G-CI, G-OWN |
| 22 | **Records.** Tracker row, `releases.csv`, `tests.csv`, `VERSIONS.csv`, `version-history.csv`, the product `CHANGELOG` and `VERSION`. The product database version row is a live write and waits for the owner. | L0 | Yes for the registry PR and the database row | Registry PR diff; `SELECT` output for the version row once allowed | Revert the registry PR | G-OWN, G-IRR for the database row |
| 23 | **Deploy.** Per product and per repo. Rollback id read and written down before the deploy. Money switches unchanged. | Product lanes | Yes, per product and repo | Deploy id; `GET /version.json` equals the audited head | Roll back to the recorded id | G-IRR |
| 24 | **Live check.** Read-only GETs, no form submit. Status becomes Live. | Product lanes, OnePlus | No | Saved GET output with date; mobile user agent for mobile-first products | Not applicable | None |
| 25 | **Proof.** Owner walks each journey signed in; owner makes the two real payments (`P1-G1`, `P1-G2`). No AI session makes a payment. Status becomes Proven, then DONE. | Owner | Yes (the owner does it) | Walk log with screenshots; payment id, ledger row and webhook row | Refund route per the owner's refund rule | G-IRR |
| 26 | **Parked rows (71).** Reopened only when the owner supplies the item (key, password change, lawyer note). | L0 | Yes | `park_reason` cleared with the owner's note | Re-park | G-OWN |
| 27 | **Recount.** After each batch: counts by status, and a diff against the step 1 baseline. | L0 | No | Count script output committed with the batch | Not applicable | None |

---

## (d) What a Haiku 5.5 medium worker may do without asking, and what needs the owner

Allowed in every lane without asking: read any FChecklist repo; read-only GETs of live sites (no form submit); run CI and scenario runs on UAT copies; create a branch and open a PR in the lane's own repos; attach evidence; write an audit verdict on a PR it did not build.

Never, in any lane, without the owner's explicit yes: merge; deploy; write to a live database; send real e-mail; make or refund a payment; change repository visibility; delete a repo, branch, file list or Cloudflare project; change TEST_MODE in production, Vercel, prices, seller identity or published legal text; unpark a row; change a product rule or add scope; read or print a secret.

| Lane | Worker may do without asking | Needs the owner |
|---|---|---|
| L0 Registry | Draft the baseline, counts, tagged tracker, drift list; open registry PRs | Merging any registry PR; scope definition D1; proof definition |
| L1 Games register | Write scenario files for queued rows; run them on UAT copies; fill evidence; open batch PRs | Batch acceptance; any row among the 567 owner-only W8 rows; waivers and owner demo links beyond AI testing |
| L2 Games fixes | Fix the 3 automatable W2 rows on branches with tests | The 33 owner-only rows: vote cap, payee sentence, refund flag and G8 wording, single sign-in |
| L3 Payment chain, billing | Read-only dependency map; list existing tests; add tests that run in TEST mode or on the replica | Everything else: any change to pay code, the table, visibility, new repo, activation, removal, spent-credit refund rule, real-money tests |
| L4 Townhall | UX inventory; the 1 decided-A row on a branch | Agree tick box decision; pricing and terms wording; the other 15 rows |
| L5 DPDP | DPDP-002, 006, 008 to 018 on branches; UX inventory | The 24 OWNER steps; all migrations and deploys; legal wording; personal contact data; PR merge order; points 19 to 37 |
| L6 Projexa | UX inventory; reconcile the three differing P08 status sources into one draft | Seller identity and price; all 7 open rows; the Vercel-hosted DNS |
| L7 Rajat Sir | UX inventory | Booking mail switch; live legal pages; all 14 open rows |
| L8 Vastu Draw, Sumeet Vastu | UX inventory at 360 px; the 1 automatable row on a branch | Relay deploy or hold; the other 3 rows |
| L9 UX | Screen and input inventory; gap list with evidence; PRs for changes that keep the existing flow | Any change that alters an existing specification or flow (marked OWNER DECISION NEEDED) |
| L10 Repo hygiene | Lists, visibility table, DNS lookups, PR triage list | Visibility changes, deletions, closing PRs, merges of the 4 MERGE repos, token scope |

---

## (e) First 10 actions that can start now, and the decisions still blocking the rest

All ten are read-only or stop at an open PR. None needs a decision the owner has not already given.

1. Step 1 baseline for 60 repos and the live version GETs (this laptop).
2. Step 2 draft: the reconciliation in (a) and the DPDP cross-map, including DPDP-002 (re-check the three heads) (this laptop).
3. Step 4 draft: tag the 1,455 rows with a test type and closing artefact, starting from the completeness review (Haiku workers, this laptop).
4. Step 5: triage list of the 193 open PRs with head SHA and check state (OnePlus and partner laptop, read-only).
5. Step 12: billing dependency map for itservices-site, moneypenny and corporate-console (this laptop; second reader on the partner laptop).
6. Step 13, first half: list the existing idempotency, webhook signature, retry and refund tests in the three payment repos (partner laptop).
7. Step 10: UX screen and input inventory for the 12 repos, in parallel, one worker per product (read-only).
8. Step 6: draft the UAT-copy scenario runner workflow and its planted-failure check on a branch with a PR (GitHub Actions; no merge).
9. Step 20, read-only part: visibility table against the policy, the 3 unverified repos, DNS lookups for the 2 hosts (OnePlus).
10. Step 3 draft: the proof definition page and the registry drift list (two-audit wording in 1,478 rows, README status list, stale NOW.md pointer, `P1-SSH-ONEPLUS` still OPEN although the tunnel works, queue 668 versus 683) as one registry PR, not merged.

### Owner decisions still blocking the rest

| ID | Decision | Blocks |
|---|---|---|
| D1 | Is the target 1,455 + 100 = 1,555, with the 71 parked rows outside it? Which of the 7 DPDP tracker rows count once? | Step 2, every count after it |
| D2 | Accept or reject the open registry PRs that carry the plans: 338 (DPDP 100), 346 (UX standard), 348 (billing plan), 349, 344, 345, 337 | Steps 11, 14 to 19 rest on unmerged documents |
| D3 | The 11 decisions listed in the project README: vote cap and free allowance; payee sentence; refund flag and G8 wording; single sign-in; P08 seller identity and price; Townhall agree tick box; P10 relay; P09 booking mail switch; P07 personal contact data; spent-credit refund rule; merge order of the DPDP PRs | Most of W1 to W7 |
| D4 | The 685 owner-only rows (money, legal, secret, live or data). A or B per group, not per row | 567 W8 rows and 118 others |
| D5 | DPDP: text of points 19 to 37 (DPDP-001), then DPDP-003, 004, 005, 007, 020 | 87 of the 100 DPDP steps |
| D6 | Billing: accept the dependency map; approve the file table; itservices-site visibility; new private repo | Steps 14 to 17 |
| D7 | Repos: the 5 public repos described as private; MERGE 4; DELETE 1; the held scrap PR; token scope for the 4 deletions | Step 20 |
| D8 | Batch acceptance cadence for merges, given 193 open PRs | Step 21 |
| D9 | Deploy yes per product and repo; the product database version rows | Steps 22, 23 |
| D10 | The owner's own real-money tests and signed-in walks | Step 25: nothing can be Proven or DONE without them |
| D11 | The 71 parked rows (keys, passwords, lawyer notes); whether DPDP needs a legal review before release | Step 26 |

---

## (f) Honest feasibility

**Can finish without any new owner decision**
- Steps 1, 2 (draft), 4 (draft), 5, 10, 12, 24 and 27: baseline, reconciliation, row tagging, PR triage, UX inventory and gap lists, billing dependency map.
- Open PRs for step 3, step 6, the first half of step 13 and the 13 unblocked DPDP steps.
- Work on up to 683 tracker rows (668 queued) as far as **Built**, and as far as **Audited** at the pace of two light audit devices. 653 of the queued rows are games register rows.

**Can finish only with owner replies, but with no live action**
- Merges, at one owner reply per batch after PASS and green checks.
- The 149 decided-A rows and the batches of step 7 reaching Audited and merged.
- The billing file table and the UX change PRs.

**Cannot finish under the current rules, and why**
- **Proven or DONE for any row.** Proof needs a live deploy, a signed-in walk or a real payment, and each of those is owner-only. Today 0 of 1,528 rows are Proven, and 1 row has evidence filled.
- **The 685 owner-only rows and the 71 parked rows.** By the owner's own rules a worker may not decide or attempt them.
- **Product lanes outside Games.** In W3 to W6 (Townhall, DPDP, Projexa, Rajat Sir), 43 of 44 open rows are owner-only. Those lanes are waiting on decisions, not on capacity. Parallel workers do not shorten them.
- **87 of the 100 DPDP steps**, including every production step (DPDP-087 to DPDP-100) and one migration that cannot be undone without a backup.
- **The billing split beyond the map.** It is live payment runtime; every later step is an owner approval, and removal needs a zero-consumer proof.
- **Visibility and deletion items.** Outward and partly irreversible: making a repo private does not recall copies made while it was public.
- **The 24-hour commercial release.** Not feasible. The gates are serial (build, audit, owner acceptance, deploy, proof), and the owner is in four of the five.

**Limits I cannot size**
- Throughput is unmeasured. The only data point is 86 rows audited in one lane on 22 Dec. I have not put dates on the steps because any date would be a guess.
- The scenario runner does not exist yet in runnable form (0 of 50 batch-1 rows runnable today), so step 7 depends on step 6 landing first.
- Audit capacity is two light devices with under 700 MB of free memory each. If audits queue, Built work will wait.
- The tracker was written for two audits per row; until step 3 is accepted, "done" means different things in different files.
- I did not read the private 21 Dec audit, the three payment repos' code, or any live site for this plan. The lane sizes come from the registry files only.
