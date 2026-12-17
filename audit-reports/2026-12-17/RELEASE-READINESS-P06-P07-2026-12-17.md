# Release readiness: P06 Townhall and P07 DPDP (17 Dec 2026)

Source: `projects/P06/NEXT_ACTIONS.md`, `projects/P06/BLOCKERS.md`, `projects/P06/CURRENT_STATUS.md`, `projects/P07/NEXT_ACTIONS.md`, `projects/P07/BLOCKERS.md`, `projects/P07/CURRENT_STATUS.md` (all read from origin/master). Nothing was deployed, merged, or changed live. Labels: DONE, BUILDER (builder can do with no owner decision), OWNER (owner must do or decide).

## P06 Townhall (townhall-records.com)

| Item | Status | Type |
|---|---|---|
| Public payment key_hash rotation steps written | DONE: PR 266 (`audit-reports/2026-12-17/P5-P6-P7/READONLY-CHECKS-AND-ROTATION-STEPS-2026-12-17.md`) | BUILDER, done |
| Key_hash still in public repo (location confirmed read-only) | DONE check, not fixed | — |
| Full test suite on site 0.8.0 on the exact commit; record in tests.csv | NOT RUN (CURRENT_STATUS says "no full suite run") | BUILDER, LEFT |
| Finish masking branch for officials' names + its tests; two audits | Open. Code on branch ci/townhall-suite-e0522e8 (DEC-P06-001) | BUILDER, LEFT |
| Flowchart R01 (suite passes in CI on release commit) | CI 1,400 of 1,400 earlier; typecheck fix d797a36, new run pending | BUILDER (confirm run) |
| Flowchart R03 (`bun run check:packs` in CI) | NEW, not done | BUILDER, LEFT |
| Flowchart R05 (139 mark on e-mails and every page) | NEW, not done. DEC-OWN-018 says mandatory | BUILDER, LEFT |
| Flowchart R04 (terms link on every page, checklist 65) | NEW, not done | BUILDER, LEFT |
| Flowchart T23 (Rs and US$ kept separate; mixing test) | NEW, not done | BUILDER, LEFT |
| Flowchart R26 (marketing price = code price, USD 19) | Verify only, on live copy | BUILDER (verify) |
| Payment SQL 0013 still has old USD 5 and 15 labels | Not applied (touches live payment rows) | OWNER |
| Rotate the public payment key hash | Not rotated | OWNER |
| Remove literal from public git history | Not done; owner decides history rewrite | OWNER |
| Switch payments on in test mode, one low-value payment (T20) | Payments OFF | OWNER |
| Release branch merged to default branch (R23) | Not merged | OWNER |
| Error and uptime watch named person and tool (R25) | Not named | OWNER |
| Console sign-in link timing (T02, T06) | Not decided | OWNER |
| Meetings and elections launch date (T11) | Later; not in release 1 | OWNER |
| Browser walk of voting after release 1 (T17) | Not approved | OWNER |
| Cancellation wording (T24) | Not approved | OWNER |
| Retention period (T30) | Not decided | OWNER |
| Second audit PASS: which commit (R13) | Not confirmed | OWNER |
| Two visitor routes for release 1 (T03) | Not confirmed | OWNER |
| Webhook rate-limit exception (T28) | Not decided | OWNER |
| Turnstile: set TURNSTILE_SITE_KEY and TURNSTILE_SECRET in production (DEC-P06-010) | Not set; release keeps the live rule (no check) | OWNER (before public go-live) |
| Plain-text Townhall mail accepted for this release | Recorded; no mail sent | OWNER (already recorded) |

**P06 summary:** DONE 1 (rotation steps). BUILDER LEFT: suite run, masking branch + tests, check:packs, footer 139 mark, terms link, currency test, price verify. OWNER: 14 items, including payment decisions and the public key rotation.

## P07 DPDP (dpdp.veridian-aios.com)

| Item | Status | Type |
|---|---|---|
| Live version and source found (0.2.3, compliance-tracker d6c05ae) | DONE | — |
| Test run on 0.2.7 PR #8 (CI green, 941/942 pass) | DONE | — |
| Audits A and B PASS on 0.2.7 head 5fbc0a5 | DONE (gate 1) | — |
| Rollback id verified (1b057898) | DONE (gate 3) | — |
| Console module 1 rules merged (veridian-dpdp PR #10) | DONE, not deployed | — |
| Console sign-in mount PR #25 (feat/p07-console-signin-mount) | Open, built | BUILDER (review) |
| D03 pricing wording ("not yet available") PR #11 | Open | OWNER (review wording) |
| Phase B code audit (routes, data layer, steps 17–26) | Routes partly done; data layer and 17–26 LEFT | BUILDER, LEFT |
| Remove personal address from 4 tracked files (D21) | Owner kept it for now | OWNER |
| Personal Gmail backup mailbox (blocker 5) | Owner accepted for now | OWNER (may change later) |
| Which internal documents may become public (blocker 2 / DEC-P07-001) | Owner list; recommended: none published | OWNER |
| Legal text for /dpa.html | Owner writes or approves | OWNER |
| Private repo path (DEC-P07-002): veridian-dpdp made private | Coordinator set private; owner may reverse | OWNER (confirm) |
| Supabase edge function deploy for mail (0.2.4–0.2.7) | Not done | OWNER |
| Apply db/console/0001_console_roles.sql (live DB write) | NOT APPLIED | OWNER |
| Retention period (step 67, D19) | Not decided | OWNER |
| Real low-value payment test (step 64, D14/D15) | Not done | OWNER |
| Razorpay payee and price rule (step 50, D13) | Not decided | OWNER |
| Deletion test approval (D11, step 68) | Not approved | OWNER |
| Backup and restore test (step 73) | Not done | OWNER |
| Support address and first-customer steps (72, 95) | Not done | OWNER |
| Error and uptime watch owner (step 94) | Not named | OWNER |
| Marketing copy review (step 97) | Not done | OWNER |
| Release 0.2.7 deploy (dispatch-only workflow) | Gates 1–3 met; gate 4 (owner decision on which public path) | OWNER |
| Console build steps 1–46 (sign-in, notice, consent, requests, grievance, breach, children, retention, audit) | LATER, built in order on branches | BUILDER, LEFT |
| Money flow steps 47–63 | Needs Moneypenny credits and Razorpay; payments OFF first | BUILDER (payments-off part) / OWNER |

**P07 summary:** DONE: source found, CI green, two audits on 5fbc0a5, rollback verified, console rules merged. BUILDER LEFT: phase B audit, console build (steps 1–46 and the payments-off money screens), review of PR #25. OWNER: about 15 items, including the deploy decision, legal text, the live DB migration, retention, payment tests, and the public-documents list.

## Builder items started in this pass
- None beyond PR 266 (P06 rotation steps, already open). Other BUILDER items above are not started; they need more time than this pass allowed (test runs in product repos, console build). They stay LEFT in this list.
