# Analysis of the ChatGPT and Gemini reviews, and the Phase 1 completion plan (17 Dec 2026)

Written by the PM session (Sonnet 5.5, low effort) for the owner, Rajat Agarwal. Public file: no secrets, no personal data.
Inputs: the two replies pasted by the owner on 17 Dec 2026 (ChatGPT, Gemini). Both replies are summarised claim by claim below. This file keeps each claim and the PM's check; it does not store the replies word for word.
Tags: VERIFIED = PM checked on 17 Dec 2026 (GitHub or live endpoint); REGISTRY = taken from registry files, not re-checked; OPINION = reviewer's judgement; WRONG/UNPROVEN = contradicted or not supported.

## A. Claim-by-claim analysis

### A1. Facts both reviewers state
| # | Claim | Check | Result |
|---|---|---|---|
| 1 | 0 of 7 products formally proven | Registry count | AGREE |
| 2 | PM estimates are too high | Both give lower numbers (ChatGPT P05 65, P06 35, P07 40, P08 35, P09 75, P10 50, P13 45; Gemini P05 55-60, P06 35-40, P07 30-35, P08 35-40, P09 80, P10 60-65, P13 50-55) | OPINION. Working numbers from now: P05 60, P06 35, P07 35, P08 35, P09 78, P10 55, P13 50. Only requirement-level evidence counts |
| 3 | Housie PR 71 (reload restore) is open | `gh pr view` | VERIFIED open |
| 4 | Corporate-tambola has 31 open PRs | `gh pr list` | VERIFIED 31 |
| 5 | Vastu Draw 1.1.1 merge commit a687abf had red unit tests, and was deployed | Earlier seen by PM; registry row exists | VERIFIED; cause still unknown |
| 6 | Vastu Draw DEPLOYS.md has no 1.1.1 row on main | Grep on main today | VERIFIED (the row exists only on the PR 58 branch) |
| 7 | Live Vastu Draw is 1.1.1 | /version.json | VERIFIED 1.1.1 |
| 8 | Live Housie is 1.17.16 commit c91e056 | /version.json | VERIFIED |
| 9 | RajatSir live 1.4.5 | startup.rajatsir.com/version.json | VERIFIED (ChatGPT could not read it) |
| 10 | Townhall PR 33 and 34 merged | `gh pr view` | VERIFIED merged |
| 11 | corporate-console report-tick failing; compliance-tracker Domain Ownership Drift, Uptime alarm, DPDP site health failing | `gh run list` | VERIFIED failing now. The exact "145/145", "150/150", "60/60" counts are REGISTRY, not re-counted |
| 12 | Sumeet Vastu preview still 0.2.10 while 0.2.12 is merged | Registry | REGISTRY, agreed |
| 13 | P13 final head differs from the audited head | PM compared the two heads: only a test file changed | PARTLY WRONG in effect: app tree identical, so the exact-SHA rule is met by the tree-identity check (recorded). Keep as recorded exception |
| 14 | Squash merge SHA differs from audited head, so audit does not carry over | PM compared trees | **TRUE AND WORSE FOR HOUSIE (new finding, below)**; relay tree identical (checked); Vastu Draw 1.1.1 and RajatSir not yet compared |

### A2. NEW FINDING from this analysis (neither reviewer saw it)
Housie 1.17.16: the audited PR head 0a209fc and the deployed squash commit c91e056 have different trees. The difference is 3 lines in `apps/server/src/index.ts` (comes from the already merged PR 72, mail log masking). So the live Housie contains one small change that no auditor saw. This breaks the exact-SHA rule. Action H1 below.

### A3. Diagnoses and what we adopt
| # | Reviewer point | Verdict | Adopt |
|---|---|---|---|
| 1 | Scope keeps growing; freeze Phase 1 scope (both) | AGREE; PM did not freeze formally (Astro layer, relay, polish ran in parallel) | Scope baseline per product, states REQUIRED / COMMERCIAL-ONLY / OWNER-BLOCKED / ACCEPTED-LIMITATION / DROPPED. Anything else = post-Phase-1, no audit |
| 2 | Builders fix symptoms, not defect classes (both) | AGREE (PM said so earlier; audits prove it) | Every Major gets a class label; recurring class gets one generic test before the fix counts |
| 3 | Registry contradicts itself (both) | AGREE; PM registry PR 285 fixed the main ones, older notes remain | One machine-readable release record per product; other notes link to it |
| 4 | Exact-SHA audit identity (ChatGPT) | AGREE, proven by Housie | Release-candidate rule: audit the tree that will be deployed; if the merge adds anything, either audit the delta or deploy the audited commit |
| 5 | Red CI was bypassed in deploy (Gemini); deploy only on green exact SHA (both) | AGREE; PM did this on Vastu Draw 1.1.1 and owned it | Deploy guard: no deploy unless required checks on the target SHA are green |
| 6 | Audit inflation with no entry gate (Gemini) | PARTLY. Audits found real defects. But entry gate is missing | Pre-audit checklist (CI green, version/CHANGELOG match, saved test output, class tests, no forbidden strings) |
| 7 | Permanent red monitors teach everyone to ignore alarms (Gemini) | AGREE, VERIFIED red now | Fix or disable and ticket any monitor failing 3 runs in a row, within 24 h |
| 8 | Two correction cycles, then change approach (both) | AGREE | Stop rule C below |
| 9 | Classify owner items Phase-1-blocking / Phase-2 / optional (ChatGPT) | AGREE | Done in plan section C |
| 10 | Build in parallel, deploy in owner's order (ChatGPT); max 2 streams, RAM 94% (Gemini) | Both partly right | 2 heavy streams on this laptop plus 1 on the partner laptop; deploy order stays the owner's |
| 11 | Define "Major" narrowly; wording is Minor (Gemini) | PARTLY WRONG. A false statement about money, privacy or saved data is Major | Written Major list: data loss, security or privacy leak, silent failure or false success message, broken core flow, wrong money or maths, false legal or privacy statement. Style = Minor |
| 12 | "PM writes the class fix" at the 2-round stop (Gemini) | WRONG role. PM is a coordinator at low effort | A Sonnet builder writes the class fix; PM only decides |
| 13 | Builders push directly into broken main (Gemini) | UNPROVEN. All merges went through PRs; the failure is merge-commit CI after a green PR | Investigate why PR runs pass and main push fails (a687abf, 3b91503) |
| 14 | Zero real-phone, two-device, load, security-scan, real-money tests (both) | AGREE (registry shows none) | Plan items T-list below. Real-money stays Phase 2 |
| 15 | Phase 1 needs 5 generic test families (ChatGPT): persistence, failure/retry, authorisation, deletion/retention, multi-device | AGREE | Build once in a shared helper, each product wires it in |
| 16 | Gemini: Meetings and Elections (no DNS) out of Phase 1 for Townhall | Needs owner decision | Recommended; asked to owner |
| 17 | Dates: ChatGPT 12 Jan 2027, Gemini 10 Jan 2027 | Optimistic for P07 and P08, which are still builds | Target 12 Jan 2027 only if P07 and P08 scope is cut to an owner-approved MVP; otherwise date moves, quality gate does not |
| 18 | Which order | Gemini: P09, P10, P05, P13, P06, P08, P07. ChatGPT: P05 and P09, P06, P07 and P08, P10 and P13 | Owner's order stands (P05 to P10, then P13). P09 closes first because it only waits for the owner |

## B. Definition of "100%" for Phase 1 (fixed, cannot move)
All true on one exact commit: (1) frozen scope fully built; (2) CI green on that exact commit; (3) generic class tests green; (4) two independent audit PASSes on that commit, no Critical or Major; (5) deployed with money OFF, rollback id recorded, live read-back matches; (6) one recorded signed-in walkthrough (write, reload, verify, clean console); (7) registry, repo VERSION/CHANGELOG, app_versions row and DEPLOYS row all match.

## C. Plan (dates IST, conditional on owner inputs)
### 18 Dec: control reset (PM, 1 day)
- C1 Publish one scope baseline per product (states above).
- C2 One release record per product (live version and commit, candidate SHA, rollback id, audits, open requirements, owner blockers). Link old notes to it.
- C3 Housie H1: audit the 3-line delta (c91e056 vs 0a209fc), or record it as a small delta audited by two auditors; update audits.csv.
- C4 Vastu Draw V1: find why main push test failed on a687abf and 3b91503; merge DEPLOYS.md 1.1.1 row (already on the PR 58 branch; take it as its own docs PR).
- C5 Compare squash-merge trees to audited heads for Vastu Draw 1.1.1 and RajatSir; record results.
- C6 Alarm hygiene: fix or disable and ticket report-tick, Domain Ownership Drift, Uptime alarm, DPDP site health and DPDP live smoke.
- C7 Stop new features. Vastu Draw 1.2.0 (PR 58) finishes the audit already running, then waits; relay deploy waits for owner keys.
### Owner batch (30 minutes, can be answered in one reply)
Blocking Phase 1: Townhall key rotation and lawdata file (A1, A4); Projexa database target, secret, unpause (D5, A2, A6); DPDP fallback mail and personal contact removal (A5, D4); RajatSir mail sender and one live booking (A3, T1); Sumeet 12-zone definition (D-12zone); unlock phone tests (done: OnePlus unlocked). Commercial only (leave to Phase 2): paid plans, real-money tests, legal sign-off, price changes not affecting security.
### 19 to 23 Dec: first closures (builders on Sonnet or Haiku per owner rule, max 2 heavy streams)
- P09: live read-back done (1.4.5). Remaining: owner mail sender and one booking, deletion test, privacy check, RS-15, RS-16, recorded walkthrough. Target: first product proven.
- P05: merge PR 71 with tests; Housie loose ends (DEPLOYS row, app_versions row, 503 alert, ALLOW_UNKEYED_COUNTERS check); Bingo claim-pause readers; Lucky Draw CSP and wording; fix or retire corporate-console report-tick; triage the 31 open PRs (close stale, label the rest).
- P10: V1 fix, privacy page contact (owner decision D4), phone test on OnePlus (T2), baseline requirements; PR 58 audits finish.
### 24 to 31 Dec: P13 and P06
- P13: update preview to 0.2.12, owner tests 3 real plans on phone, CL-SUMV points closed with evidence, known limits documented.
- P06: one consolidated privacy/release candidate (public data policy, masking on all public routes, removed officials, free text, retention test, mail mark 139, price decision); then one audit pair.
### 1 to 8 Jan: P08 and P07 (the real builds)
- P08: 12 partial and 6 unverified requirements, backend persistence tests, database target fixed, real single-page workspace (mock v6 to real). Offline e2e green.
- P07: console as small module PRs (sign-in and server auth, notice and consent, data requests and grievance, breach register, retention and erasure); database-level authorisation tests; MVP scope approved by owner.
### 9 to 12 Jan: final audit pair per product, live read-back, walkthrough, acceptance register.

## D. Generic tests to build once (owner of work: one Sonnet builder, 19 to 22 Dec)
1. Persistence round trip: change state, save, hard reload, compare; failed save shows failure.
2. Failure and retry: 429, 503, timeout, permission denied; no false success, no partial commit, retry is safe.
3. Fail-closed config: missing key gives refusal, no fake success.
4. Authorisation and tenancy (DPDP, Townhall, Projexa).
5. Deletion and retention (RajatSir, Vastu relay, DPDP, Townhall).
6. Multi-device and concurrency (relay).
7. Deploy guard: script refuses to deploy unless required checks on the target SHA are green.
8. Pre-audit gate script.

## E. Stop rules
- A: no audit before CI green, scope frozen, saved test output, exact SHA recorded.
- B: Critical or Major = FAIL; an audit FAIL is never rewritten.
- C: after 2 failed audit rounds on one product, stop; a builder writes the class fix and the class test; change approach or cut the feature (owner-approved) before a third round.
- D: no deploy on red or missing CI for the exact SHA, missing rollback id, or an audit tied to another SHA.
- E: owner item open more than 24 h: park that product, move capacity to the next unblocked one.
- F: monitor failing 3 runs in a row: fix or disable with a ticket within 24 h.

## F. What the PM still cannot do
Real phone tests and real-money tests need the owner (phone), keys and secrets need the owner, legal approvals need the owner. P13 code is private, so the two AIs judged it from registry rows only.
