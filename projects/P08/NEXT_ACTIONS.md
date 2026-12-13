1. Owner: redeploy the edge function (v24 to the current version) when ready; record the deploy id.
2. Owner: confirm the role mapping (manager and above) or pick another rank.
3. Owner: confirm the PAUSED status.
4. Owner: confirm `platform.sumeet_requirements` is the scope source (BLOCKERS 8).
5. Builder: run the six cited tests for R-48, R-62, R-63, R-A4, R-A6, R-C03 on a GRANTed machine and record the real results in CURRENT_STATUS.md and tests.csv.
6. Builder: work the Partial rows (R-40, R-50, R-93..R-100, R-B2, R-C16) one at a time, each on its own branch with tests and two audits before any release.
7. Builder: fix PR 509 CI on a branch; never merge to main without owner yes.

## Flowchart gaps for product 2. Projexa (12 Dec 2026)

Source: `portfolio/FLOWCHART-GAPS-2026-12-12.csv` (38 rows, product "2. Projexa"). Built from 11 Dec checks, so rows marked live "0.2.2" or "CI failed" were outdated; 0.3.0 is now live.

Scope rule (owner): Projexa scope is Sumeet's 111 requirements only. Each gap row is decided once below.

Decision labels: **CLOSED** (evidence now), **ALREADY TRACKED** (maps to one of the 111 rows or to the release gate, already in this file or BLOCKERS), **NEW IN SCOPE** (no owner needed, done in this PR), **OUT OF SCOPE** (generic release/compliance item, not one of the 111; listed once in BLOCKERS.md under "Out of scope, for owner").

| Row | Severity | What the flowchart asks | Decision | Maps to / reason | Evidence or next step | Owner needed |
|---|---|---|---|---|---|---|
| P02 | Major | Signed in already? | OUT OF SCOPE | Sign-in link set is generic identity UX | BLOCKERS OOS list | Y |
| P05 | Critical | Terms and privacy pages visible | OUT OF SCOPE | Generic compliance page | BLOCKERS OOS list | Y (text) |
| P06 | Major | Email and login code; rate limit on login only | OUT OF SCOPE | Generic sign-in | BLOCKERS OOS list | Y |
| P07 | Major | Signed-in user is in the console | OUT OF SCOPE | Generic app shell | BLOCKERS OOS list | Y |
| P08 | Major | Sidebar menu: BOQ, Scope, Progress, Dashboard | ALREADY TRACKED (P&L part) | P&L menu follows R-100. Register menu part is OUT OF SCOPE (see P16) | R-100 Partial | Y (menu choice) |
| P09 | Minor | User chooses a module | ALREADY TRACKED | Follows P12, P13, P15 | R-96..R-100, R-40 | Y |
| P12 | Major | Scope and change orders | ALREADY TRACKED | R-96, R-97, R-98 | Journey test is part of R-97 work | N (test) |
| P13 | Major | Progress | ALREADY TRACKED | R-40, R-41 | R-40 blocked by owner JWT decision (BLOCKERS 12) | Y |
| P15 | Major | Profit and loss (P&L) | ALREADY TRACKED | R-100 (Profit and loss analysis for the project). Owner note named "P&L page" as not in the 111, which conflicts with R-100 wording; flagged in BLOCKERS | R-100 Partial | Y (wording) |
| P16 | Major | Sumeet register (all 111 rows) | OUT OF SCOPE | An internal tracking view, not one of the 111 requirements | BLOCKERS OOS list | Y |
| P17 | Minor | Timelines and billing milestones | ALREADY TRACKED | R-94 and R-95 (both in the 111). Owner note said "not release 1"; flagged in BLOCKERS | R-94, R-95 Partial | Y (release timing) |
| P18 | Major | Manager records a change or progress update | ALREADY TRACKED | R-97, R-40 write paths | Journey test in R-97 | N |
| P19 | Major | Role check passes on the write | ALREADY TRACKED | Role mapping decision | BLOCKERS 2 | Y |
| P21 | Major | Write refused when role check fails | ALREADY TRACKED | Role mapping decision | BLOCKERS 2 | Y |
| P24 | Major | Rate limit on every open write | OUT OF SCOPE | Generic security control, not one of the 111 | BLOCKERS OOS list (owner may want it) | N |
| P25 | Major | No secret in repo or built files | CLOSED | CI "Secret Scanning" success on PR 516 head 532f31c9 (run 48933940260). Re-run on each release commit | Repeat at release | N |
| P26 | Major | No personal data in logs or public repo | OUT OF SCOPE | Generic compliance scan | BLOCKERS OOS list | N |
| P27 | Critical | Account and data deletion request | OUT OF SCOPE | Generic compliance flow | BLOCKERS OOS list | Y |
| P28 | Critical | Retention period decided; deletion job tested | OUT OF SCOPE | Generic compliance | BLOCKERS OOS list | Y |
| R01 | Critical | Terms and privacy routes exist and linked | OUT OF SCOPE | Same as P05 | BLOCKERS OOS list | Y |
| R02 | Critical | Full test suite passes in CI on release commit | ALREADY TRACKED | Release gate. PR 516 and PR 517 CI in progress | PR 517 (timeout fix), then PR 516 | N |
| R03 | Critical | Type check and build pass on release commit | ALREADY TRACKED | Type Check success on 532f31c9. Build is skipped on PR runs, so it must run on the release commit | Release gate | N |
| R04 | Minor | No console errors on main pages | OUT OF SCOPE | Generic web-quality sweep | BLOCKERS OOS list | N |
| R05 | Minor | Main pages under 3 s on mobile data | OUT OF SCOPE | Generic performance check | BLOCKERS OOS list | Y (phone test) |
| R06 | Minor | Keyboard and screen-reader basics on forms | OUT OF SCOPE | Generic accessibility check | BLOCKERS OOS list | Y (tester) |
| R08 | Critical | Second independent audit PASS on release commit | ALREADY TRACKED | Release gate. Two audits for PR 517 then PR 516 | Audit notes to be added | N |
| R10 | Minor | Title, canonical, sitemap, robots correct | OUT OF SCOPE | Public-site SEO, not one of the 111 | BLOCKERS OOS list | N |
| R12 | Major | Version number and CHANGELOG updated | CLOSED | 0.3.0 in package.json and CHANGELOG.md on main (f6a35976). Repeat for each release | CHANGELOG.md 0.3.0 | N |
| R13 | Major | Live version.json shows version and commit | CLOSED | `projects.projexa-ai.com/version.json` returned HTTP 200, version 0.3.0, commit f6a35976 (checked 12 Dec 2026) | This PR | N |
| R14 | Minor | Registry rows match live | ALREADY TRACKED | Registry row for 0.3.0 exists. Remaining rows are the coordinator's to merge | This PR plus coordinator | Y |
| R16 | Major | Rollback id recorded before deploy | CLOSED | 0.3.0 rollback `dpl_H6dUxNyY21QMiBXiHiQALDASLAR8` recorded in PROJECT_PROFILE and registry | PROJECT_PROFILE.md | N |
| R17 | Major | Rollback tried or exact command written | NEW IN SCOPE (done here) | Written in RELEASE_NOTES.md. Exact CLI command is `unverified` until the owner runs it once | RELEASE_NOTES.md | N |
| R19 | Major | Release branch merged to default branch | ALREADY TRACKED | Coordinator merges after audits and CI green | PR 516, PR 517 | Y (merge) |
| R21 | Major | Error and uptime watch with a named person | OUT OF SCOPE | Ops monitoring, owner names the person | BLOCKERS OOS list | Y |
| R22 | Minor | Support steps for first customer | OUT OF SCOPE | Generic support content | BLOCKERS OOS list | N |
| R23 | Minor | Short user guide for sign-in and main task | OUT OF SCOPE | Generic user content | BLOCKERS OOS list | N |
| R25 | Minor | Open issues list with priorities | CLOSED | This table is the priority list. Open issues are in BLOCKERS and NEXT_ACTIONS | This PR | N |
| R26 | Minor | Handoff notes updated | CLOSED | CURRENT_STATUS.md and this table updated in this PR | This PR | N |

Counts: CLOSED 6 (P25, R12, R13, R16, R25, R26). NEW IN SCOPE 1 (R17). ALREADY TRACKED 14 (P08, P09, P12, P13, P15, P17, P18, P19, P21, R02, R03, R08, R14, R19). OUT OF SCOPE 17 (P02, P05, P06, P07, P16, P24, P26, P27, P28, R01, R04, R05, R06, R10, R21, R22, R23). Total 38.

## Added 13 Dec 2026: ChatGPT portfolio audit actions (see portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md)
- P08-A: R-93 rendering test, then recount the 111 requirements on the exact head; take one canonical number into FINAL-STATUS.
- P08-B: owner: migration for the missing app_versions table, role mapping, Edge function redeploy.
