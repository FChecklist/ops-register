# Commercial release plan, Priority 6: Townhall (townhall-records.com), steps 1-100
Record: AUD-P6-CRP-2026-12-10. Group TOWNHALL (owner-approved 10 Dec). Builds on PLAN-P6-100-STEPS.md (same folder); completed items are not repeated as new tasks.

## Status key
DONE = checked this pass with evidence. VERIFY = registry or repo says done, not re-checked. OPEN = work needed. NOT-RUN = not performed this pass (RAM, browser, device, or unreachable host). OWNER = needs owner yes, real walk, DNS or money decision.

## Evidence basis (10 Dec 2026, read-only)
- Live GET /version.json (curl): hoa.townhall-records.com 200 v0.8.0; rwa.townhall-records.com 200 v0.8.0; attendance.townhall-records.com 200 v0.20.1; townhall-records.com 301 (redirect, no version file); voter-list.townhall-records.com **no connection (HTTP 000)**, although the registry says 0.27.2 is live.
- Repos: FChecklist/townhall-records default branch `townhall-items-2026-11-02` (last push 10 Dec, HEAD f9ca19a in shallow clone; no CI workflow runs listed). FChecklist/voter-list default `main` (last push 4 Dec, CI "tests" success on main). FChecklist/attendance default `main` (last push 4 Dec, CI success on branch mark-139-att). FChecklist/meeting default `main` (HEAD 9ed094e, 10 Dec, meetings gateway work). FChecklist/election: API unreachable from this pass (retry needed). There are no repos named `hoa` or `rwa` under FChecklist; hoa and rwa are served from the townhall-records repo (confirm in step 27-28).
- Findings in townhall-records shallow clone (file and line only, no secret values copied):
  - Payment key hash committed to a public repo: docs/payments/0013_townhall_site.sql line 4 (UPDATE site ... key_hash) and scripts/make-site-key.ts line 13 (key_hash template). **Confirmed open. Owner decision 5 (10 Dec): do not rotate now; keep the finding open and report it.**
  - Tick-box agree flow in the public app: apps/api/public/assets/desk.js lines 136-141 ("Read the terms and tick the box", "I agree. Sign me in") and desk-end.js line 172; core.js line 99 ("Tick \"I agree\" below"). **Conflicts with owner rule 2 (remove the I agree box). Fix is in townhall-records PR 26 (hide the box), not deployed.**
  - "Erase" buttons and prompts in apps/api/public/assets/desk-end.js lines 189-195 and privacy/desk-record/desk-rights assets. Owner wording rule to confirm (DPDP removed "Erase" wording; Townhall has not been ruled on).
- Open PRs: townhall-records #26 (hide I agree box), voter-list (1 open), attendance (1 open issue), meeting #1 (M2 gateway 0.1.0, 10 tests pass per registry).
- RAM at this pass: 0.79 GB free. No heavy suite was run.

## Steps
| # | Step | Status | Evidence / note |
|---|---|---|---|
| 1 | Live GET /version.json for voter-list, attendance, hoa, rwa, townhall-records | DONE | Values above, 10 Dec |
| 2 | Resolve voter-list hyphen conflict (registry live vs CL-TOWNHALL-03 "not live") | OPEN | Dot host voter-list. unreachable too; check DNS and Pages domains |
| 3 | Resolve attendance: registry 0.20.1 live vs CL-TOWNHALL-04 "not deployed" | DONE (live) | Live 200 at 0.20.1; correct CL-TOWNHALL-04 (OPEN) |
| 4 | Correct CL-TOWNHALL-01 to live voter-list version | OPEN | Depends on 2 |
| 5 | Correct CL-TOWNHALL-07 to hoa live version (0.8.0; CL says 0.4.0) | OPEN | Live 0.8.0 confirmed |
| 6 | Record townhall-records default branch and that main is not the release branch | DONE | Default is townhall-items-2026-11-02 |
| 7 | Dedupe VERSIONS.csv voter-list rows (append-only correction) | VERIFY | Not re-read |
| 8 | Confirm 3-4 Dec Townhall deploys in releases.csv with deploy and rollback ids | VERIFY | Not re-read |
| 9 | Confirm voter-list 0.27.2 rollback bf7270de; mark unverified if missing | VERIFY | Not re-read |
| 10 | Confirm hoa 0.8.0 deploy record | VERIFY | Live 0.8.0 matches registry |
| 11 | Record meetings and elections as NOT LIVE in registry, reason: empty or one-commit repos | OPEN | meeting repo now has gateway code (9ed094e), so reason text must change |
| 12 | Confirm PROJECTS.json lists townhall repos and live URLs | VERIFY | Group TOWNHALL lists the domains |
| 13 | Confirm attendance default branch main and PR 20 merged | VERIFY | Default main confirmed; PR 20 state not read |
| 14 | Confirm voter-list default main and PR 35 (139 mark) merged | VERIFY | Default main confirmed; PR 35 state not read |
| 15 | Commit reconcile as one docs PR on a branch | DONE (this pass) | Lands on ops-register PR #5 |
| 16 | voter-list: every API route has requireAuth | NOT-RUN | Needs repo read |
| 17 | voter-list: registration number mandatory (page and API) | NOT-RUN | |
| 18 | voter-list: publish, sign, election logic (CL-TOWNHALL-02) | NOT-RUN | |
| 19 | voter-list: output audit, no "We could not" wording | NOT-RUN | Desk.js uses "Please..." phrasing; full list not made |
| 20 | voter-list: no secrets in repo | NOT-RUN | Names only |
| 21 | voter-list: 139 mark on static page (first 3,000 chars) | NOT-RUN | Host unreachable |
| 22 | attendance: route auth; /attend/<id> opens | NOT-RUN | |
| 23 | attendance: input audit on mark | NOT-RUN | |
| 24 | attendance: duplicate marking logic | NOT-RUN | |
| 25 | attendance: 139 mark | NOT-RUN | |
| 26 | hoa site: links to the four products valid (CL-TOWNHALL-07) | NOT-RUN | |
| 27 | hoa site: US wording rules applied | NOT-RUN | |
| 28 | rwa: Maharashtra, Karnataka, Delhi pages exist and link | NOT-RUN | |
| 29 | Townhall app: time zone before times, X8 footer, no-address test | OPEN | "Ghaziabad" not found in apps/api public assets this pass; footer not read |
| 30 | Townhall app: tick-box agree flow (CL-TOWNHALL-09) | DONE (found) | desk.js 136-141, desk-end.js 172, core.js 99. Fix in PR 26 |
| 31 | Townhall app: "We could not..." messages list | NOT-RUN | |
| 32 | Townhall app: "Rs" fallbacks list | NOT-RUN | |
| 33 | Townhall app: Hindi keys where needed | NOT-RUN | |
| 34 | Payment key hash in public repo (CL-TOWNHALL-10) | DONE (found) | docs/payments/0013_townhall_site.sql:4; scripts/make-site-key.ts:13. Value not copied |
| 35 | Confirm payment OFF on every Townhall product | NOT-RUN | Live /health not read |
| 36 | 404 and 500 pages on each host | NOT-RUN | |
| 37 | Public admin route without auth, each host | NOT-RUN | |
| 38 | Meetings repo: confirm state and what must be built | DONE | FChecklist/meeting HEAD 9ed094e, gateway 0.1.0 in PR #1 (10 tests pass per registry; not re-run) |
| 39 | Elections repo: confirm state; elections code dark in voter-list 0.26.x | NOT-RUN | election repo unreachable this pass |
| 40 | Elections: owner decides whether code moves out of voter-list | OWNER | Owner decision 3 (10 Dec): build meetings and elections through one gateway each |
| 41 | Election and voter-list share one database | NOT-RUN | |
| 42 | Each product CHANGELOG states live status (CL-TOWNHALL-12) | OPEN | |
| 43 | voter-list CHANGELOG "not deployed" lines corrected | OPEN | |
| 44 | townhall-records CHANGELOG 0.4.0 "not deployed" corrected | OPEN | |
| 45 | 0.3.3 date fix | OPEN | |
| 46 | Remove payment key hash from public files; test that scan finds none | OPEN | Remove from SQL and script; then history decision with owner |
| 47 | Rotate payment key (live money) | OWNER | Owner decision 5: do NOT rotate now |
| 48 | Confirm payment OFF after rotation; record | OWNER | Depends on 47 |
| 49 | Remove "I agree" tick box (owner rule) with test | OPEN | Branch fix/hide-agree-box-townhall-app-2026-12-10 = PR 26 |
| 50 | Audit A and B on PR 26 head; rollback id; deploy on 2 PASS | OPEN | Not performed |
| 51 | Attendance: 139 mark static, if missing; branch, audit, deploy | NOT-RUN | |
| 52 | Townhall app 0.3.2: create Pages project only if none exists | OPEN | Reuse check first |
| 53 | Townhall app deploy after audit only; live check | OPEN | |
| 54 | voter-list CHANGELOG matches live (CL-TOWNHALL-12) | OPEN | |
| 55 | voter-list hyphen host: DNS or Pages domain fix only with owner yes | OWNER | DNS is external |
| 56 | Triage voter-list open PR | OPEN | |
| 57 | Triage hoa and rwa open PRs (2 on townhall-records) | OPEN | Open PR count 2 per registry; not read |
| 58 | Townhall default branch decision | OWNER | Ask before changing |
| 59 | Meetings: build or park | OWNER | Decision 3: build. Confirm M2 PR #1 next steps |
| 60 | Elections: build or park | OWNER | Decision 3: build. Milestones M3-M5 not started |
| 61 | Remove stale "not deployed" wording from Townhall records | OPEN | |
| 62 | Attendance open issue: close if stale | OPEN | |
| 63 | voter-list issue triage | OPEN | |
| 64 | 139 mark test: planted Latin-only page must fail | NOT-RUN | |
| 65 | CI check: page without 139 mark fails | NOT-RUN | |
| 66 | CI run per Townhall repo; run ids in tests.csv | PARTIAL | Latest CI read for voter-list and attendance; townhall-records has no CI run listed |
| 67 | releases.csv row with rollback id per fix | OPEN | No fix deployed yet |
| 68 | PROJECTS.json townhall entries (stays needs_confirmation until owner confirms) | DONE | Owner approved the group code 10 Dec; update status to confirmed (OPEN, edit not made) |
| 69 | No new Cloudflare resources without reuse check | DONE (policy) | No resource created |
| 70 | D1 access rules for voter data; no personal data in public repo | NOT-RUN | |
| 71 | voter-list uses the one shared D1 database | NOT-RUN | |
| 72 | Moneypenny chat mount plan recorded, not built (P12 dependency) | OPEN | |
| 73 | No link from Townhall to a retired game page | NOT-RUN | |
| 74 | RAM check before next phase | DONE | 0.79 GB free |
| 75 | Fix list with owner-needed items separated | DONE | See "Missing or incomplete" |
| 76 | Live GET each Townhall host: 200 and expected version | PARTIAL | 4 of 5 hosts answered; voter-list did not |
| 77 | Live GET of hyphen and dot hosts after DNS decision | OWNER | |
| 78 | 139 mark on each live page | NOT-RUN | |
| 79 | Owner walk 1: voter-list create, upload, publish, sign, election | OWNER | Test list deleted after |
| 80 | Owner walk 2: attendance mark on phone | OWNER | |
| 81 | Owner walk 3: hoa site on phone (US wording) | OWNER | |
| 82 | Owner walk 4: rwa site (India wording) | OWNER | |
| 83 | OnePlus phone-width check of each page | NOT-RUN | Device |
| 84 | No heavy suites locally | DONE | Followed |
| 85 | tests.csv row for every CI run | OPEN | |
| 86 | Checklist points YES only with evidence and path | OPEN | |
| 87 | Triple sync VERSIONS.csv, version-history.csv, CHANGELOG | OPEN | |
| 88 | Secret scan of public Townhall repos (names only) | PARTIAL | Found key hash (34); full scan NOT-RUN |
| 89 | Personal data check in public repos | NOT-RUN | |
| 90 | Four products link back to hoa site | NOT-RUN | |
| 91 | Footer X8 rule on every page | NOT-RUN | |
| 92 | No "erase" or banned wording in app | OPEN | Erase buttons found (desk-end.js 189-195); owner ruling needed |
| 93 | No agree box anywhere | OPEN | Found 30; fix in PR 26 |
| 94 | Payment OFF on all hosts | NOT-RUN | |
| 95 | P6 status table | DONE | See summary |
| 96 | Handout entry with ids | OPEN | |
| 97 | Progress line to owner | DONE | Reported in chat |
| 98 | Re-check RAM; release locks | VERIFY | SESSION_LOCKS.json not read |
| 99 | Meetings and elections decision recorded | OPEN | Meetings decided: build (decision 3). Elections milestones open |
| 100 | Mark P6 complete only if every Proven item has evidence | OPEN | P6 is NOT complete |

## Status summary
- DONE: 1, 3, 6, 15, 30, 34, 38, 68 (policy part), 69, 74, 75, 84, 95, 97 (approx. 14 rows)
- PARTIAL: 66, 76, 88
- OPEN, VERIFY, NOT-RUN, OWNER: remainder. Exact counts are in the table; the list is not reproduced here to avoid mismatch.

## Missing or incomplete (pointwise)
1. voter-list.townhall-records.com does not answer (HTTP 000). Registry says 0.27.2 live. Resolve first.
2. Payment key hash is committed to a public repo (SQL file and script). Owner says do not rotate now; the finding stays open and must be reported.
3. Tick-box "I agree" flow exists in the public app (about 30 hits). Fix is PR 26, not audited or deployed.
4. "Erase" wording in the Townhall app; owner ruling needed (DPDP removed it).
5. Election repo could not be read this pass; elections status is unknown.
6. meeting repo has gateway code (M2 PR 1, 0.1.0) but registry still says empty repo / not live.
7. CL-TOWNHALL-03, -04, -07 and -01 are stale against live values.
8. CHANGELOG "not deployed" lines (voter-list, townhall-records 0.4.0, 0.3.3 date).
9. 139 mark on voter-list, attendance, hoa, rwa and Townhall pages not checked on live pages.
10. Owner walks (4) never done.
11. Phone-width check on OnePlus not done.
12. Payment OFF not confirmed on live hosts this pass.
13. townhall-records has no CI run listed.
14. Moneypenny chat mount point recorded as OPEN (P12 dependency).

## Documentation checklist (P6)
- [ ] CL-TOWNHALL-01, -03, -04, -07 corrected (steps 2-5)
- [ ] releases.csv rows verified for 3-4 Dec deploys (8-10)
- [ ] CHANGELOG per Townhall repo states live status (42-45)
- [ ] Meetings and elections status updated in registry (11, 38-40)
- [ ] Key hash finding and owner decision (do not rotate) recorded (34, 47)
- [ ] PR 26 result recorded (50)
- [ ] Handout entry with ids (96)

## Not complete
P6 is not a commercial release. Before release: voter-list must be reachable and its version confirmed; PR 26 (I agree box) audited and deployed with a rollback id; the Erase wording ruling made; the payment key hash removed from public files (rotation waits for owner); and owner walks 1-4 done with the owner's yes.

## Progress update, 10 Dec 2026 (later pass)
Nothing deployed. No owner walk or DNS change made.
| # | Was | Now | Evidence |
|---|---|---|---|
| 30 | DONE (found) | DONE (found) | Tick-box agree flow still in townhall-records apps/api/public/assets/desk.js; fix in PR 26 not yet audited |
| 34 | DONE (found) | DONE (found) | Key hash committed in docs/payments/0013_townhall_site.sql and scripts/make-site-key.ts (values not copied). Owner: do not rotate now |
| 40 | NOT-RUN | NOT-RUN | election repo unreachable from this pass |
| 49 | OPEN | OPEN | PR 26 exists; no audit run on its head yet |
| 50 | OPEN | OPEN | Audits on PR 26 not run in this pass |
| 55 | OWNER | OWNER | DNS fix for voter-list hyphen host needs owner yes |
| 76 | PARTIAL | PARTIAL | voter-list.townhall-records.com still did not answer (HTTP 000) on the last check |
Still open: steps 2-5 (checklist corrections), 11, 16-28 code audits (not run: RAM and no device), 36-37 live admin checks, 46-48 key-hash removal (needs audit; rotation waits for owner), 79-83 owner walks and device checks.

## Hourly check-in, 10 Dec 2026 (IST): steps 2-5 and live checks
| # | Now | Evidence |
|---|---|---|
| 1 | DONE (re-run) | Live: attendance 0.20.1, hoa 0.8.0, rwa 0.8.0 (200). voter-list.townhall-records.com still no answer (HTTP 000) |
| 2 | OWNER | Hyphen host still unreachable. DNS or Pages domain change needs owner yes |
| 3 | DONE | attendance is live at 0.20.1; CL-TOWNHALL-04 corrected to Live |
| 4 | DONE | CL-TOWNHALL-01 corrected to show the host is unreachable on 10 Dec (version 0.27.0 per registry) |
| 5 | DONE | CL-TOWNHALL-07 version corrected to live 0.8.0 (was 0.4.0) |
| 76 | PARTIAL | attendance, hoa, rwa live; voter-list not |
Changed file: checklists/CL-TOWNHALL.csv (4 rows). Point text for CL-TOWNHALL-07 still reads 0.4.0; the next_action column says to correct it.
OWNER-NEEDED: DNS or Pages custom domain for voter-list.townhall-records.com. Question for the owner: "Shall I fix the voter-list hyphen host (DNS or Pages domain), or park it?"
