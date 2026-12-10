# Commercial release plan, Priority 5: Games (corporatetambola.com), steps 1-100
Record: AUD-P5-CRP-2026-12-10. Code group CORP_TAMBOLA (owner-approved 10 Dec, PROJECTS.json). Builds on PLAN-P5-100-STEPS.md (same folder); nothing already complete is repeated as a new task.

## Status key
- DONE = checked this pass with evidence written below.
- VERIFY = registry or repo says done; not re-checked this pass.
- OPEN = work still needed (fix, record, or triage).
- NOT-RUN = audit step not performed this pass (needs RAM, a live browser, or a device).
- OWNER = needs an owner yes, a real walk, a payment or DNS decision.

## Evidence basis (10 Dec 2026, read-only)
- Live GET /version.json (curl): home 2.6.5, console 0.4.16, housie 1.17.11, bingo 1.8.5, luckydraw 1.6.7; all HTTP 200, all equal to VERSIONS.csv.
- Default branches and last CI run (gh): corporate-tambola `master` (latest run on PR branch: success); corporate-console `claude/master-console-complete-882589` (last run: failure); corporate-home `home-bar-qa` (last run on docs branch: failure); corporate-bingo `master` (last run on release/1.8.6: success); corporate-luckydraw `feat/luckydraw-on-engine-2026-10-31` (last run: success).
- Local shallow clones at HEADs: tambola d626c20, console e82ee90, home 97e1a37, bingo 0641dd2, luckydraw 960acd4.
- Greps on those clones (text hits, not yet read in context): "Coming soon" in corporate-console public/gamesbar.js and screens/create.js; "I agree"/"agree" in corporate-console build.mjs and chooser.mjs; "Keep calling all numbers" in corporate-tambola apps/web/public/zc.js.
- RAM at the pass: 0.79 GB free (below the 1 GB stop line). No heavy suite was run.

## Steps
| # | Step | Status | Evidence / note |
|---|---|---|---|
| 1 | Live GET /version.json home, console, housie, bingo, luckydraw | DONE | All 200; values above (10 Dec) |
| 2 | Compare each to VERSIONS.csv | DONE | All five match |
| 3 | Fix CL-HOUSIE-01 (says 1.16.1) to live value | OPEN | Checklist still stale |
| 4 | Fix CL-CONSOLE-01 (says 0.4.5) | OPEN | Checklist still stale |
| 5 | Fix CL-HOME-01 (says 2.6.1) | OPEN | Checklist still stale |
| 6 | Fix CL-LUCKYDRAW-01 (says 1.5.6) | OPEN | Checklist still stale |
| 7 | Fix CL-BINGO-01 (says 1.7.1) | OPEN | Checklist still stale |
| 8 | Append corrections to VERSIONS.csv (append-only) | VERIFY | Not re-read this pass |
| 9 | releases.csv rows 6-8 Dec have deploy and rollback ids | VERIFY | Not re-read this pass |
| 10 | Mark unknown rollback as "unverified" | VERIFY | Depends on 9 |
| 11 | Console 0.4.16 deploy a67c248, rollback f3bf93c3 recorded | VERIFY | Per registry |
| 12 | Lucky Draw 1.6.7 deploy c94357ba, rollback 5200e4d7 recorded | VERIFY | Per registry |
| 13 | Housie 1.17.11 deploy 5958a622, rollback 68a39cdd recorded | VERIFY | Per registry |
| 14 | Bingo 1.8.5 deploy 71da1007, rollback 1ef0bca5 recorded | VERIFY | Per registry |
| 15 | Reconcile as docs PR on a branch | DONE (this pass) | Lands on ops-register PR #5 with this file |
| 16 | Housie: every Worker route has auth | NOT-RUN | Needs route read of apps/edge |
| 17 | Housie: create-game input audit | NOT-RUN | |
| 18 | Housie: claim hold after 20 holds | OPEN | Known fault. Fix in PR 62 (1.17.12), not deployed |
| 19 | Housie: pause/resume shown only if supported (CL-HOUSIE-07) | NOT-RUN | |
| 20 | Housie: status codes for bad claim, expired game, wrong key | NOT-RUN | |
| 21 | Housie: PAY_VIA_CONSOLE=0 on live /health; no direct Razorpay path | VERIFY | Switch exists in apps/edge source; live /health not read |
| 22 | Housie: 3-ticket pill hidden on public pages (owner ruling 8 Dec) | OPEN | Not deployed per registry |
| 23 | Housie: "Keep calling all numbers" hidden | OPEN | String present in apps/web/public/zc.js; check whether it renders |
| 24 | Housie: secrets scan, names only | NOT-RUN | |
| 25 | Housie: gamesbar.js version query (CL-HOUSIE-10) | OPEN | 4-hour cache risk |
| 26 | Bingo: route list and auth | NOT-RUN | |
| 27 | Bingo: claim-pause readers (big.js, zc.js) | OPEN | Fix not deployed |
| 28 | Bingo: first audit failed, identify exact check | OPEN | Audit report not in registry |
| 29 | Bingo: claim and result output audit | NOT-RUN | |
| 30 | Bingo: payment OFF; old pay routes 410 (CL-BINGO-09) | NOT-RUN | |
| 31 | Bingo: 139 mark on every page (CL-BINGO-07) | NOT-RUN | |
| 32 | Bingo: legal links return 200 (CL-BINGO-04) | NOT-RUN | |
| 33 | Lucky Draw: routes, auth, one-game key limit (CL-LUCKYDRAW-04) | OPEN | |
| 34 | Lucky Draw: fairness wording matches code (CL-LUCKYDRAW-05) | NOT-RUN | |
| 35 | Lucky Draw: no "Coming soon" on console, bars, home | OPEN | "Coming soon" hits in corporate-console gamesbar.js and create.js |
| 36 | Lucky Draw: payment OFF, old pay routes refused | VERIFY | Per CL-LUCKYDRAW-11 |
| 37 | Console: sign-in has no agree box (CL-CONSOLE-03) | OPEN | "agree" hits in build.mjs and chooser.mjs; confirm if a tick box |
| 38 | Console: free-path buttons open the organizer | NOT-RUN | |
| 39 | Console: console key per game and key limits | NOT-RUN | |
| 40 | Console: 139 mark on pages and sent e-mails (CL-CONSOLE-08) | OPEN | Blocked by owner per registry |
| 41 | Console: payment screen blocked, PAY_VIA_CONSOLE still 0 (CL-CONSOLE-09) | OWNER | |
| 42 | Home: wording and legal fixes live (CL-HOME-02) | NOT-RUN | |
| 43 | Home: three-cup prices only (CL-HOME-03) | NOT-RUN | |
| 44 | Home: every start/try button goes to console (CL-HOME-07) | NOT-RUN | |
| 45 | Home: games bar links via console; copy identical (CL-HOME-06) | OPEN | 2.6.5 code not on default branch |
| 46 | Housie claim-pause: failing test first, then fix | VERIFY | PR 62 branch fix/claim-hold-keep-all-holds-1-17-12; CI "tests" success on that branch |
| 47 | Housie claim-pause: version bump and CHANGELOG (1.17.12) | VERIFY | In PR 62 |
| 48 | Housie: audit A on exact head | OPEN | Not performed |
| 49 | Housie: audit B on exact head | OPEN | Not performed |
| 50 | Housie: rollback id recorded before deploy (5958a622 live, prior 68a39cdd) | OPEN | Record 1.17.12 plan in releases.csv before deploy |
| 51 | Housie: deploy only on 2 PASS | OPEN | Depends on 48-49 |
| 52 | Housie: live check and tests.csv row with commit sha | OPEN | Depends on 51 |
| 53 | Housie D3: hide 3-ticket wording on public pages | OPEN | Same as 22 |
| 54 | Housie D3: audits, rollback id, deploy, live GET | OPEN | |
| 55 | Housie CI: PR 61 result read; fix test, not gate | VERIFY | PR 61 result not read this pass |
| 56 | Housie: triage 27 open PRs (keep, close, owner) | OPEN | List not written |
| 57 | Bingo claim-pause: fix the failed check, add test | OPEN | |
| 58 | Bingo: audit A and B on exact head | OPEN | |
| 59 | Bingo: rollback id, deploy on 2 PASS | OPEN | |
| 60 | Bingo: CI workflow on master (CL-BINGO-08) | VERIFY | "tests" success on release/1.8.6; master status not read |
| 61 | Bingo: triage 11 open PRs | OPEN | |
| 62 | Lucky Draw: default branch decision | OWNER | Default is feature branch feat/luckydraw-on-engine-2026-10-31 |
| 63 | Lucky Draw: one-game key refusal test (CL-LUCKYDRAW-04) | OPEN | |
| 64 | Lucky Draw: audits, rollback, deploy | OPEN | |
| 65 | Home: merge 2.6.5 to default branch via PR (CL-HOME-10) | OPEN | Audit first |
| 66 | Home: triage 4 open PRs | OPEN | |
| 67 | Console: triage 7 open PRs; default branch plan | OWNER | Default branch is a claude/ branch |
| 68 | Console: shared pack/zc-flow.js copy note (CL-CONSOLE-11) | NOT-RUN | |
| 69 | Games: gamesbar.js version query on all games | OPEN | Same as 25 across repos |
| 70 | Housie: CHANGELOG gap 1.0.0-1.9.0 (CL-HOUSIE-12), docs PR | OPEN | |
| 71 | Every game repo has KNOWLEDGE.md | PARTIAL | corporate-console has docs/KNOWLEDGE.md; others not checked |
| 72 | Console: 139 mark in e-mails with test | OWNER | Same as 40 |
| 73 | Console: audits, rollback, deploy on 2 PASS | OPEN | |
| 74 | Home: no change beyond 65-66 unless audit finds a gap | NOT-RUN | |
| 75 | RAM check before next phase | DONE | 0.79 GB free: stop heavy work |
| 76 | Live GET each game, console, home: 200 and expected version | DONE | Version GET matched (step 1). Full page check NOT-RUN |
| 77 | Legal links on Bingo and Lucky Draw return 200 | NOT-RUN | |
| 78 | 139 mark on each live page (first 3,000 chars) | NOT-RUN | |
| 79 | No "Coming soon" on console, bars, home | OPEN | Grep hits, see 35 |
| 80 | No "up to 20 people" and no "100,000" text | NOT-RUN | |
| 81 | Each game CI run id in tests.csv | PARTIAL | Latest runs read (see evidence); tests.csv not updated |
| 82 | Checklist points YES only with evidence and path | OPEN | Depends on 3-7 |
| 83 | releases.csv row per deploy in this plan | OPEN | No deploy yet |
| 84 | Triple sync VERSIONS.csv, version-history.csv, CHANGELOG | OPEN | |
| 85 | Owner walk 1: Housie real 3-ticket game on phone | OWNER | Needs owner |
| 86 | Owner walk 2: Bingo console to game to result | OWNER | Needs owner |
| 87 | Owner walk 3: Lucky Draw free draw from console | OWNER | Needs owner |
| 88 | Owner walk 4: console sign-in and create game | OWNER | Needs owner |
| 89 | Owner walk 5: home first visit and repeat visit on phone | OWNER | Needs owner |
| 90 | Record each walk as Proven only with evidence | OWNER | Depends on 85-89 |
| 91 | OnePlus phone-width check of each game page | NOT-RUN | Needs device |
| 92 | No heavy suites locally; GitHub Actions only | DONE | Policy followed this pass |
| 93 | PROJECTS.json has five games' repos and live URLs | VERIFY | CORP_TAMBOLA group lists 17 repos; live_url per game not checked |
| 94 | No secret in any game repo (names only) | NOT-RUN | |
| 95 | Every Housie (27) and Bingo (11) PR has keep/close decision | OPEN | Same as 56, 61 |
| 96 | P5 status table | DONE | Section "Status summary" below |
| 97 | Handout entry with ids | OPEN | |
| 98 | Progress line to owner | DONE | Reported in chat, 10 Dec |
| 99 | Release session locks | VERIFY | SESSION_LOCKS.json not read this pass |
| 100 | Mark P5 complete only if every Proven item has evidence | OPEN | P5 is NOT complete (see summary) |

## Status summary (steps 1-100)
- DONE: 1, 2, 15, 75, 76 (version part), 92, 96, 98 = 8
- VERIFY (registry/repo says done, not re-read): 8-14, 21, 36, 46, 47, 55, 60, 93, 99 = 14
- PARTIAL: 71, 81 = 2
- OPEN: 3-7, 18, 22, 23, 25, 27, 28, 33, 35, 37, 40, 45, 48-54, 56, 57-59, 61, 63, 64, 65, 66, 69, 70, 73, 79, 82-84, 95, 97, 100 = 45 (approximate; by row status)
- OWNER: 41, 62, 67, 72, 85-90 = 10
- NOT-RUN: remainder = 21

## Missing or incomplete (pointwise)
1. Checklist CSVs stale: CL-HOUSIE-01, CL-CONSOLE-01, CL-HOME-01, CL-LUCKYDRAW-01, CL-BINGO-01 show old versions.
2. Housie claim-hold fault after 20 holds is live; fix (PR 62, 1.17.12) is not audited or deployed.
3. Housie 3-ticket wording hiding (owner ruling 8 Dec) not deployed.
4. Bingo claim-pause fix failed its first audit; the failing check is not recorded.
5. Lucky Draw one-game key limit (CL-LUCKYDRAW-04) open.
6. "Coming soon" text found in console gamesbar.js and create.js; must be checked and removed per owner rule.
7. "agree" hits in console build/chooser: confirm whether a tick box exists (owner rule: none).
8. "Keep calling all numbers" string in Housie zc.js: confirm hidden in UI.
9. gamesbar.js lacks a version query on Housie (4-hour cache risk).
10. 139 mark missing or unverified on Bingo, Lucky Draw, console pages and e-mails.
11. Home 2.6.5 code is not on the default branch (home-bar-qa); last home CI run failed.
12. Console default branch is a claude/ branch; last run failed.
13. Open PRs: Housie 27, Bingo 11, Home 4, Console 7, Lucky Draw 4 — no keep/close decisions.
14. KNOWLEDGE.md present only in console (verified); confirm other game repos.
15. tests.csv and releases.csv not updated for this pass's checks.
16. Owner walks (5) never done; no Proven status possible without them.
17. OnePlus phone-width checks not done.
18. Live page checks (legal links, 139 mark, forbidden wording) not run.
19. PAY_VIA_CONSOLE=0 on live /health not read this pass.
20. Lucky Draw and Console default-branch decisions pending owner.

## Documentation checklist (P5)
- [ ] CL-HOUSIE-01, CL-CONSOLE-01, CL-HOME-01, CL-LUCKYDRAW-01, CL-BINGO-01 corrected to live values (steps 3-7)
- [ ] VERSIONS.csv and releases.csv rows verified (steps 8-14)
- [ ] tests.csv rows for each CI run used as evidence (step 81)
- [ ] CHANGELOG per game repo matches live version (step 84)
- [ ] KNOWLEDGE.md per game repo (step 71)
- [ ] Handout entry with ids (step 97)
- [ ] Owner decisions recorded: default branches (62, 67), walks (85-90)

## Not complete
This plan is not a commercial release. P5 cannot be released until: the Housie and Bingo fixes are audited (two PASS each) and deployed with rollback ids recorded; the 139, "Coming soon", and agree-box checks pass on live pages; the five owner walks are done; and the owner gives yes. None of these are done yet.

## Progress update, 10 Dec 2026 (later pass)
Changed from the table above. Nothing deployed.
| # | Was | Now | Evidence |
|---|---|---|---|
| 18 | OPEN | IN REVIEW | Fix on PR 62 head b4f6d09 (1.17.12). Audit A PASS; Audit B items 1-10 YES; CI on b4f6d09 see AUDIT-PR62-RE-2026-12-10 (updated below) |
| 46 | VERIFY | DONE | Failing regression test in apps/edge/test/claim-hold-keep-all-1-17-12.test.ts; 7 pass locally |
| 47 | VERIFY | DONE | 1.17.12 in package.json and releases.json; CHANGELOG entry |
| 48, 49 | OPEN | DONE | Audit A (adversarial) PASS; Audit B YES on items 1-10 for head b4f6d09 (see audit record) |
| 50 | OPEN | OPEN (value known) | Rollback id for the deploy: 5958a622 (live 1.17.11) |
| 51 | OPEN | OWNER | Deploy needs owner go-ahead; not given |
| 22 | OPEN | OPEN (fix in PR 62 cap, not the pill) | 3-ticket pill hiding not yet done |
| 71 | PARTIAL | DONE | docs/KNOWLEDGE.md present in corporate-bingo, corporate-luckydraw, corporate-console, corporate-home; corporate-tambola has docs/KNOWLEDGE/ folder |
| 35, 79 | OPEN | OPEN (conflict) | corporate-console/public/gamesbar.js line 19 says Lucky Draw note "Coming soon, ask for it" while corporate-home says Lucky Draw is live. Live console gamesbar grep for "Coming soon" returned no match on 10 Dec, so the live state is unconfirmed; owner/console fix needed |
| 23 | OPEN | OPEN | "Keep calling all numbers" still in corporate-tambola apps/web/public/zc.js; not checked whether it renders |
| 66 | OPEN | OPEN | Home open PRs (4) not triaged |
| 81 | PARTIAL | PARTIAL | CI on PR 62 head c25dec4 and b4f6d09 read; tests.csv row not yet written |
Still open and not doable without the owner or a device: owner walks 85-90, OnePlus check 91, live legal-link and 139 checks 77-78 (not run this pass), Lucky Draw and console default-branch decisions 62 and 67, Housie 27-PR and Bingo 11-PR triage 56 and 61, Bingo claim-pause fix 57-59.

## Progress update, 10 Dec 2026 (step pass 2)
| # | Now | Evidence |
|---|---|---|
| 56 | DONE (recommendation written; closure needs owner yes) | PR-TRIAGE-P5-GAMES-2026-12-10.md: Housie 28 open: 1 KEEP, 14 CLOSE-CANDIDATE, 11 REVIEW, 2 OWNER (prices PR 39 conflicts with 23 Nov ruling; notify-me shipped dark PR 40) |
| 61 | DONE (recommendation written) | Bingo 11 open: 1 REVIEW, 9 CLOSE-CANDIDATE, 1 REVIEW (notify-me, OWNER) |
| 66 | DONE (recommendation written) | Home 4 open: 2 REVIEW, 2 CLOSE-CANDIDATE. Mark 139 PR 9 is one of five identical PRs |
| 67 | DONE (recommendation written) | Console 7 open: 1 REVIEW, 5 CLOSE-CANDIDATE, 1 OWNER (notify-me shipped dark PR 9) |
| 35, 79 | OWNER | corporate-console/public/gamesbar.js says Lucky Draw "Coming soon, ask for it"; corporate-home says Lucky Draw is live. Owner to confirm the wording to show. No change made |
| 95 | PARTIAL | Triage written for all 54 open PRs; keep/close decisions pending owner |
Still open for P5: the Housie claim-pause audit already done; Bingo claim-pause fix (57-59); owner walks (85-90); device checks (91); live legal and 139 checks (77-78, 80).
