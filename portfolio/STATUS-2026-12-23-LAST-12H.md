# State note: the last 12 hours of work (23 Dec 2026, 09:48 to about 22:20 IST)

Dated state note. Sources read for it: `audit-reports/PHASE1-WAVE2-2026-12-23/builds/STATUS.md`, `project-1526/PROGRESS-LOG-2026-12-22.csv`, the audit files, the decision pack, and GitHub (`gh pr list` on 20 repositories, last read at about 22:20 IST, 16:50Z). Unknown values are written as "unverified". Times are IST unless marked Z (UTC).

## (a) Summary

In these 12 hours, 57 pull requests were merged: 29 in product, test or game repositories and 28 in this registry. One more home pull request (31) was closed after its commits were merged inside PR 32. Every product merge was pinned to the head that an independent auditor had passed, and was merged on the owner's answer A. **Nothing was deployed, and no live database was changed.** 55 audits were recorded: 36 pull-request audits (31 saved in the registry and 5 still only in the PM's local folder) plus 19 row-level and read-only audits. The register rows added today: 29 in `releases.csv`, 19 in `version-history.csv`, 50 in `tests.csv` and 55 in `audits.csv`. The tracker moved from 86 AUDITED and 2 DONE to 617 AUDITED and 2 DONE. In-scope rows fell from 1,456 to 1,352, so 619 of 1,352 (45.8%) are now audited or done. **Proven stays 0.** 51 stale pull requests were closed (their branches were kept). Two scrap repositories were deleted, and scrap files were removed from two others.

## (b) Pull requests merged in the window, by repository

Every row below: merged on the owner's A, the merged head is the audited head, **deployed: NO**.

| Repository | PR | Merged head | Merge commit | Version at merge | Audited |
|---|---|---|---|---|---|
| corporate-bingo | 37 | 20bf3abd | 9bd855ce02 | 1.8.13 | yes, PASS |
| corporate-bingo | 38 | d1dd7f97 | 62e154db44 | 1.9.0 | yes, PASS |
| corporate-bingo | 39 | 7bd76701 | c1f4584882 | 1.9.0 (docs and CI, no bump) | yes, PASS |
| corporate-bingo | 40 | 22a7cd30 | d15de92bf9 | 1.9.1 | yes, PASS |
| corporate-bingo | 41 | 4c83f558 | 94721324d3 | 1.9.2 | yes, PASS (report not yet in the registry) |
| corporate-console | 37 | 183e1837 | 78772fb8dc | 0.4.19 | yes, PASS |
| corporate-console | 38 | ac87f4e3 | e2af242b51 | 0.5.0 | yes, PASS |
| corporate-console | 39 | dcb9b4ea | 4cd3b7989d | 0.5.1 | yes, PASS (report not yet in the registry) |
| corporate-home | 30 | 747666d7 | 747666d7 (fast-forward) | 2.6.6 (live line into the default branch) | yes, PASS |
| corporate-home | 32 (contains PR 31) | f97f391f | 231c0519c4 | 2.6.8 (and 2.6.7 from PR 31) | yes: PR 31 PASS (head 426516e4), PR 32 PASS (report not yet in the registry) |
| corporate-game-core | 3 | 5a31baa6 | 5b6b956670 | 0.9.11 (unchanged) | yes, PASS |
| corporate-luckydraw | 33 | 5293f305 | d6d23e7c1c | 1.6.11 | yes, PASS |
| corporate-luckydraw | 34 | 6e7fd142 | ebf151a069 | 1.7.0 | yes, round 1 FAIL, round 2 PASS |
| corporate-luckydraw | 35 | 1e61b397 | 5a2326fcd9 | 1.7.1 | yes, PASS |
| corporate-tambola | 82 | 5a3f6886 | d238b3c276 | 1.17.17 line (no bump) | yes, PASS |
| corporate-tambola | 83 | a92d5746 | 3a66f2ec1f | 1.17.17 line (no bump) | yes, round 1 FAIL, round 2 PASS |
| corporate-tambola | 84 | a3e0b364 | 7c936a3f7b | test tooling (no bump) | yes, PASS (two rounds) |
| corporate-tambola | 85 | 5f580c47 | 6b6455e23c | 1.17.18 | yes, PASS (merged at 21:28 by the shared login before the assistant's pinned merge; same head) |
| corporate-tambola | 86 | 22b31fc1 | 327dd28ef1 | 1.17.18 (test code only) | yes, PASS |
| itservices-site | 15 | ce0944e8 | 71c5b74029 | 0.3.2 (tests only) | yes, PASS |
| itservices-site | 18 | f7dd5edb | dea7fed0f8 | 0.3.3 | yes, PASS |
| itservices-site | 19 | 62d62363 | 6e62d39ecb | 0.3.4 | yes, PASS (report not yet in the registry) |
| projexa | 527 | 3046e6bd | 91388aa6be | 0.4.0 | yes, PASS |
| townhall-records | 39 | 63c8c667 | c96bd10102 | app 0.4.0 | yes, PASS |
| vastu-draw | 61 | e5a4abe8 | b42edea042 | 1.2.1 | yes, round 1 PASS, round 2 FAIL, round 3 PASS |
| veridian-dpdp | 60 | 1b2bb8d4 | f693add3fa | 0.3.0 | yes, PASS |
| rulecheck-harness | 19 | 3ff7b5ea | bfc5e94bd9 | n/a (test runner) | unverified (no audit file found) |
| veridian-ai-os | 24 | 7b4872e7 | e89aea17fa | n/a (scrap deletion, 50 files) | unverified (no audit file found) |
| veridian-scripts | 450 | 528e053b | df6bcec4d6 | n/a (scrap deletion, 1 file) | unverified (no audit file found) |

All 29 rows are in `releases.csv`.

ops-register (this registry; tracker, audit and plan records only, no product code). 28 pull requests merged in the window: 337, 338, 344, 345, 346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 358, 359, 361, 362, 363, 364, 365, 366, 367, 368, 369, 370, 371 (WO-01 registry sentences, merge 8be71aef, audit PASS; tracker counts unchanged). PRs 342 and 343 merged before the window (03:12Z and 03:33Z). The biggest: 355 (163 rows AUDITED), 364 (99 rows AUDITED), 351 (112 rows AUDITED), 370 (owner A on D-01 to D-30: 73 rows EXCLUDED, 2 PARKED), 361 (the deleted scrap repositories), 362 (9 rows on the dropped games EXCLUDED).

Correction to the list the assistant was given: compared with `registry-12h-merged-list.txt`, there are five more product merges. They are itservices-site 19 (16:31Z), console 39 (16:39Z), bingo 41 (16:40Z), home 32 (16:48Z) and home 30 (16:48Z). PR 31 was closed at 16:48Z because its commits are inside PR 32.

## (c) Pull requests opened and still open (at about 22:20 IST)

| Repository | PR | Head | Note |
|---|---|---|---|
| corporate-tambola | 87 | 0d3f07fe | Housie 1.17.19 tick-wording follow-up and server reload text; opened 16:28Z; no audit file in the registry yet |
| rulecheck-harness | 20 | f8410ab1 | CI: non-fatal artifact upload, playwright-core for the UI runner |
| rulecheck-harness | 21 | bb811f86 | Draft: 100-player API scenarios (run 51329128801) |
| rulecheck-harness | 22 | afe9fc60 | Draft: owner-A wording for the 100-player run; audit PASS (harness-22-audit.md) |
| ops-register | 357 | b5648b9a | The living audit pull request (this note's base branch) |
| ops-register | 360 | 0640d566 | Plan to 05:30 IST 24 Dec |
| itservices-site | 16 | 2c41ca2d | Draft: dispute safeguard tests |
| itservices-site | 17 | e36c9fcf | Draft: settlement safeguard tests |
| veridian-dpdp | 61 | 6dd54dc8 | Draft: 13 unblocked DPDP-100 steps, titled DO NOT MERGE |
| compliance-tracker | 2238 | d9ba631c | Scrap deletion; stays open until the repository is deleted (owner) |
| rajatsir-site | 24 | e127b108 | Release 1.4.6; opened 18 Dec; still open |
| rajatsir-site | 26 | ca53c1d0f075b3b0129641936bb1e6177770d927 | v1.5.0: college seminar series and founder consultation home page. Built by another session. Opened 20 Dec; its head commit was pushed 23 Dec (16:22Z). Open, mergeable, based on master. **NOT audited, NOT merged, NOT deployed.** Its description names a college contact mailbox (not copied here) |
| rajatsir-site | 28 | e57e033c | OD-12 booking topic dropdown (1.5.0); audit PASS in two rounds; not merged |

The merge order of rajatsir-site 24, 26 and 28 is an open owner decision. Their version lines clash, and 24 and 28 edit the same form lines.

Closed without merge in the window. corporate-home 29 (superseded by 30 and 31), corporate-home 31 (closed after its commits were merged inside PR 32) and veridian-ai-os 23 (superseded by 24). The 51 stale pull requests were closed under D-27 (no activity since before 1 Dec 2026). The branches were kept, so each one can be reopened. Per repository: corporate-tambola 27, corporate-bingo 10, corporate-console 6, corporate-luckydraw 4, corporate-home 4. The log is `audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/stale-prs-closed-2026-12-23.csv`.

## (d) Repositories deleted and scrap removed

- Two repositories were deleted on the owner's order: `infisuite-reverse-engineering` and `zai-sap-reports-queue`. The registry record is PR 361 (merge ca21ad78), which updated `PROJECTS.json` and `audit-reports/SCRAP-DELETE-LIST-2026-12-23/delete-list.csv`.
- Scrap files were deleted by pull request: veridian-ai-os PR 24 (50 files, merge e89aea17) and veridian-scripts PR 450 (1 file, merge df6bcec4). The files are still in git history. Removing them fully needs those repositories deleted.
- compliance-tracker PR 2238 (scrap deletion) stays open, unmerged.
- cg-journey-tmp: the delete failed because the token lacks the delete_repo scope. The owner has to refresh the token first.

## (e) Tracker movement today (`project-1526/PHASE1-1526-TRACKER.csv`, 1,528 rows)

| Status | Before (master c660c9a5, 09:40 IST) | After (master fb487f03, PR 370) |
|---|---|---|
| OPEN | 1,368 | 733 |
| AUDITED | 86 | 617 |
| PARKED | 71 | 73 |
| EXCLUDED | 1 | 103 |
| DONE | 2 | 2 |
| In scope (all minus PARKED and EXCLUDED) | 1,456 | 1,352 |
| Audited or done | 88 | 619 (45.8%) |
| Proven | 0 | 0 |

AUDITED means an independent read of the code or the records. It does not mean live, and it does not mean proven.

## (f) Owner decisions today

- **One answer, A, as the default for every question** (standing).
- The UX decisions OD-1 to OD-14 were answered A. They were built in bingo 38, luckydraw 34, console 38, townhall 39, dpdp 60, projexa 527, rajatsir 28 and vastu-draw 61. OD-7 was not built: the Townhall voter-list and attendance prices are still owed by the owner. OD-14 is an allowed exception.
- **No confirmation tick boxes** (A). Bingo 40, Lucky Draw 35 and Housie 85 replace them with a plain line or one Continue button. Tick boxes that choose something (for example "Prize given") stay. Consent sentences that a server test matches, including the Help Desk "By tapping Allow" line, stay as they are until a new Terms version.
- **The three dropped games** (Tic Tac Toe, Snakes and Ladders, Luck by Chance) get no more work. 9 rows were EXCLUDED (PR 362), and the game-core workflow leaves them out.
- **Decision pack D-01 to D-30, all answered A.** PR 370 recorded them: 73 rows EXCLUDED (D-01), 2 PARKED (D-28), 215 rows noted.
- **The refund sentence.** The D-06 sentence wins for an accidental double charge, and the spare pack applies only to a second payment the payer chooses to keep. Products that are not games use "with your account". IT Services PRs 18 and 19 apply it.
- **Court seat.** "New Delhi, India" is the one exception, and it appears in the legal document only.
- Smaller answers:
  - Report PDF: keep it as the Organizer's data copy and reword the rows.
  - Host-call modes: no automatic claim hold.
  - Projexa OD-11: keep the list built from saved values for now.
  - Lucky Draw Quick start: one answer.
  - game-core CI: only the kept games.
  - Tambola tests/ and tools/: join the each-file CI in a separate PR.
- **OWNER-GO items, not built and not switched:**
  - D-04: paid games on, after the 1 rupee INR and US dollar tests.
  - D-13: claim pause on (Housie now, Bingo after WO-05; bingo 41 prepares the readers only).
  - D-20: console hand-off with the owner's signing key.
  - D-26: Bingo guest rules.
  - D-29: API Hub deploy.
  - D-30: keep the backup address.

## (g) Versions: live and merged-not-deployed

Nothing was deployed today, so every live version is unchanged. The live values for Housie, Bingo, Lucky Draw and Home come from STATUS.md, which read each site's version.json on 23 Dec. The others come from the last registry row and were **not re-read live today**.

| Product | Live (unchanged) | Merged today, not deployed |
|---|---|---|
| Housie (corporate-tambola) | 1.17.16 | 1.17.18 (master 327dd28e) |
| Bingo | 1.8.12 (VERSIONS.csv last says 1.8.11: mismatch to fix) | 1.9.2 (master 94721324) |
| Lucky Draw | 1.6.10 (VERSIONS.csv last says 1.6.9: mismatch to fix) | 1.7.1 (5a2326fc) |
| Console | unverified (last registry deploy row 0.4.17, 12 Dec) | 0.5.1 (4cd3b798) |
| Home | 2.6.6 | 2.6.8 (home-bar-qa 231c0519; includes 2.6.7) |
| IT Services | unverified (registry 0.3.0) | 0.3.4 (6e62d39e). Deploy only the refund and Terms pages together |
| Projexa | unverified (registry 0.3.0, 12 Dec) | 0.4.0 (91388aa6). public/version.json already says 0.4.0 |
| Townhall app (apps/api) | unverified | 0.4.0 (c96bd101) |
| Vastu Draw | unverified (registry 1.2.0, 18 Dec) | 1.2.1 (b42edea0) |
| DPDP | unverified (registry 0.2.10, 17 Dec) | 0.3.0 (f693add3) |
| Game core (shared) | n/a | 0.9.11 (unchanged) |
| Rajat Sir | unverified (registry 1.4.5) | none merged; PRs 24, 26, 28 open |

## (h) Not done or not verified

- **Database leg of the triple sync: not written.** No live database change is allowed without the owner's approval, so no `app_versions` row was inserted for any product.
- **No deploys.** Every merged version above is code on a default branch only. `deploy_id` is "NOT DEPLOYED" in every new releases row.
- **Proven is 0.** Nothing was checked live in a browser with sign-in.
- Builders were still running at the time of this note: Housie 87 and the tests/ and tools/ CI pull request.
- **The DPDP-100 cloud session is unreadable from here.** Its progress is unverified.
- Five audit reports (bingo 41, console 39, itservices 19, home 32, ops-register 371) exist only in the PM's local folder. They are now saved in audit-reports/PHASE1-WAVE2-2026-12-23/builds/ (audit-bingo-41.md, audit-console-39.md, audit-itservices-19.md, audit-home-32.md, audit-ops-register-371.md).
- No audit file was found for rulecheck-harness 19, veridian-ai-os 24 or veridian-scripts 450.
- The tambola Windows run had 11 failures. 5 of them were stale tests (fixed in PR 86). The other 6 (pages.test.ts 4, private-site.test.ts 2) are not judged.
- The flaky `apps/edge/test/param-people.test.ts` needs its own small pull request.
- The live versions for Console, IT Services, Projexa, Townhall, Vastu Draw, DPDP and Rajat Sir were not re-read today.
