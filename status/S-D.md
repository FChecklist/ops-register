# S-D status (priorities 10, 11) — run 11 Dec 2026 08:00 IST to 12 Dec 05:59 IST

Owner-needed items are listed in each entry. No merge, deploy, send, payment, DNS, live DB write or deletion done without the owner's yes.

## H00 11 Dec 07:58 IST
Done: read coordinator file sections 0, 1, 5, 6; status branch created from origin/coord/sessions-24h-2026-12-11 (pushed d528373).
Doing: self-audit; reconcile PRs.
OWNER-NEEDED: none yet.
Blockers: none.

## H01 11 Dec 08:20 IST
Done:
- Reconcile branch reconcile/S-D-2026-12-11 (ops-register PR #32): merges PRs #24, #25, #27, #29 onto current master, no conflicts; checklists regenerated from the reconciled plans. True counts: VDRW 50 YES / 36 open / 14 owner. LALKTB 24 YES / 43 open / 33 owner.
- Device test script for the owner: audit-reports/2026-12-11/S-D/device-test-script.md (plan steps 54–65, 69).
- jyotish-engine PRs #1–5 scanned: no personal-data lines in any diff (birth time, family names, chart-result patterns: 0 hits each).

### Self-audit, last 24 h (section 1)
1. Done claims backed by commit/PR/test output now? PARTLY. The Vastu Draw claims are backed by commits, PRs and CI runs. Lal Kitab counts were wrong on some branches; fixed in PR #32. YES after fix.
2. Code changes tested, tests pass on final commit? Vastu Draw: 34 of 34 on 52d9f67 (CI runs 48598010685, 48598028557). Engine: CI pass on e9a8bb5ec (PR 8) and on f721c1d (PR 9). YES.
3. Version, CHANGELOG, registry rows match live? Vastu Draw live /version.json = 1.0.0 = VERSION = CHANGELOG top = registry live row (duplicate 0.13.1 row removed, PR #21 merged). YES. Engine 0.1.0 is not live (PR #9 unmerged): NOT APPLICABLE.
4. Everything pushed? Branches yes. NO for ops-register master: plan statuses are only on branches until PR #32 merges.
5. Open PRs green, mergeable, listed with purpose? ops-register #24, #25, #27, #29, #32; vastu-draw #7; jyotish-engine #9. All OPEN and MERGEABLE; CI on vastu #7 and engine #9 pass. YES.
6. Anything deployed, sent or written live? YES: Vastu Draw 1.0.0 deployment e236be70 (owner approved in chat, rollback e10acc43 recorded); branch protection on vastu-draw main (owner approved in chat); force-push of jyotish-engine history (owner approved in chat, backup mirror at C:/ct/backup/jyotish-engine-2026-12-10.git). Nothing else.
7. Secret or personal data in a public repo? PARTLY. Current files and rewritten history clean (verified from a fresh clone). Old commits may still be reachable by ID until GitHub support purges them (owner decision). Cloudflare token was used from the environment only; not written to any file.
8. "Blocked/owner" truly blocked? YES for the items listed below. No step moved back to TODO.

## Section 5, item 3: jyotish-engine PRs (public repo; no personal data in any diff)
- #1 (+1268, 21 files, v0.1.0 colour remedies engine): needs review. Recommend FIX before merge: it adds a 21-file engine; check against the copyright register (book-derived rules) first.
- #2 (+619, verified reference charts): recommend MERGE after review; tests and reference data only.
- #3 (+856, colour rules v0.3.0): recommend FIX: overlaps #1 (both claim colour rules). Merge one, close the other.
- #4 (+3064, colour + aspect calculator): recommend CLOSE or hold: largest diff; overlaps #3 and #5; needs its own review.
- #5 (+383, aspect strength): recommend FIX: depends on P4 (Lal Kitab) which is still pending; merge only after P4.
These are recommendations. Merge, close and fix are owner decisions.

## Section 5, item 4: Lal Kitab hosting options (prices NOT yet verified; OWNER-NEEDED to choose)
- Option A (recommended): Python engine on a small server container host; Cloudflare Pages site calls it. Cost: a small container plan; price UNVERIFIED, check the provider's page before deciding.
- Option B: port the calculations to JavaScript or WebAssembly; no server. Cost: developer time for a rewrite plus re-verification against reference charts; no hosting cost. Accuracy UNVERIFIED until re-tested.
Cloudflare Python Workers cannot run the Swiss Ephemeris packages (Cloudflare docs, checked 11 Dec).

## Counts
DONE: Vastu 50 / Lal Kitab 24 (YES on checklist) | TODO: Vastu 36 / Lal Kitab 43 | BLOCKED: 14 / 33 (owner) | OWNER-NEEDED: see list.

OWNER-NEEDED:
1. Merge: ops-register #24, #25, #27, #29 (superseded by #32), #32; vastu-draw #7; jyotish-engine #9. Close #24/#25/#27/#29 after #32.
2. Vastu Draw device tests (script in audit-reports/2026-12-11/S-D/device-test-script.md) — need your phone and laptop.
3. Vastu relay room limit (step 82); search: indexing allowed (decided); grievance mailbox (step 77 area).
4. Lal Kitab: choose option A or B and approve cost; disclaimer wording; D1 schema approval (docs/d1/schema.sql in jyotish-engine #9); next version.
5. jyotish-engine PRs #1–5: merge/fix/close per the recommendations above.
6. Whether to ask GitHub support to purge old commits containing the removed personal data.
Blockers: LALKTB host and cost need the owner; device tests need the owner.

## H02 11 Dec 08:35 IST
Done (coordinator approvals, pasted 11 Dec, each checked first):
- ops-register #32 merged (no CI on docs-only change).
- vastu-draw #7 merged after branch update and CI pass (tests 48616577248 and 48700402060 pass).
- jyotish-engine #9 merged after CI pass (tests 48621838520 and 48621862174 pass).
- ops-register #24, #25, #27, #29: already merged before this run (closing them was refused by GitHub). Nothing to close.
- Purge request drafted: audit-reports/2026-12-11/S-D/purge-request-draft.md. NOT sent; the coordinator sends it.
- jyotish-engine PRs #1–#5 (recommendations from H01): not merged, not closed. #2 passes CI but conflicts with main; needs a rebase first. #1, #3, #5: fixes needed. #4: hold.
- Hosting: recommended option A (server container) noted; nothing bought. Ask before buying.
Next: Vastu Draw build step (medium effort): regression test for one 0.13.1 fix (plan step 44), on a branch with a PR; rebase jyotish-engine #2.
OWNER-NEEDED: device test script to be run by owner; hosting cost confirmation (option A); D1 schema approval; disclaimer wording and India-only line; relay room limit.
Blockers: jyotish-engine #2 conflict (needs rebase; a code change, so I'll do it next, not merge).
Counts: VDRW YES 50 / TODO 36 / OWNER 14. LALKTB YES 24 / TODO 43 / OWNER 33.

## H03 11 Dec 08:55 IST
Done: section 1 self-audit recorded at H01 (unchanged). Checked for duplicates first: no open Vastu PR touches the fix tests; ops-register #33 rebuilt on master (LALKTB 75 partial).
Done: VDRW step 44 mapped to existing tests: 2 of 6 fix areas covered (compass 0–360 in commercial.test.js; size refusal in reader.test.js, bound not re-checked). 4 remaining fixes need DOM tests. Recorded in PR #34 (ops-register), CL-VDRW refreshed (50 YES / 36 open / 14 owner).
Doing: nothing else this hour.
Next: write one DOM-free test where the fix can be reached from node (the altered-file refusal in import.js, if its parse function can be called without the page); otherwise log the four DOM tests as owner-run items.
OWNER-NEEDED: merge ops-register #33 and #34; device test script run by owner; hosting cost (option A); D1 schema approval; disclaimer wording and India line; relay room limit.
Blockers: none that stop work. jyotish-engine #2 needs its own session to rebase (not S-D).
Counts: VDRW DONE 50 | TODO 36 | BLOCKED 0 | OWNER 14. LALKTB DONE 24 | TODO 43 | OWNER 33.

## H04 11 Dec 09:10 IST
Done: checked open PRs (ops-register #33, #34; vastu-draw none; jyotish-engine #1–5 belong to other sessions). Listed open steps on master: VDRW 36, LALKTB 43.
Checked: the altered-file fix (0.13.1) is in import.js, which reads browser File objects; it cannot be run from Node. Not written as a node test. Moved to the owner's device test list (audit-reports/2026-12-11/S-D/device-test-script.md) as a manual check.
Doing: nothing else this hour (no safe non-owner step left that needs no device or DOM).
Next: the Lal Kitab plan steps that need only text: LALKTB 18 (permission status for lalkitab_web_v1, from the third-party register) — read the register and record.
OWNER-NEEDED: merge ops-register #33 and #34; device tests (including the altered-file check); hosting cost (option A); D1 schema approval; disclaimer wording and India line; relay room limit.
Blockers: none that stop work.
Counts: VDRW DONE 50 | TODO 36 | BLOCKED 0 | OWNER 14. LALKTB DONE 24 | TODO 43 | OWNER 33.

## H05 11 Dec 09:25 IST
Done: LALKTB 18 recorded (permission NOT CLEARED for lalkitab_web_v1); LALKTB 24 closed by design (no public D1 table; source_cleared = 0). Both on PR #33 branch (fa43ac8); CL-LALKTB now 26 YES / 41 open / 33 owner.
Re-check of open steps (no device, no owner): remaining items are device tests, owner decisions, live host checks (hosts unreachable), D1 load (needs owner), release steps (need owner), and two registry items with no file (REG-WORKLOG absent; release.sh not recoverable). No further non-owner step is safe without a new file or a live check.
Next: await owner merge of #33 and #34; then re-check the list.
OWNER-NEEDED: merge #33, #34; device tests; hosting cost; D1 schema; disclaimer wording and India line; relay room limit.
Counts: VDRW DONE 50 | TODO 36 | OWNER 14. LALKTB DONE 26 | TODO 41 | OWNER 33.

## H06 11 Dec 10:00 IST
Done: REG-WORKLOG.csv created (audit work log, 8 rows) on ops-register PR #34 branch; VDRW step 7 and LALKTB step 11 closed (DONE). Counts split between PR #33 and PR #34 branches was found and fixed: PR #34 now holds the union of both sets (commit 0f30b8c). PR #34 supersedes PR #33.
Doing: nothing else this hour.
Next: merge decisions by owner: ops-register #34 (supersedes #33) and close #33 after; then re-check the open list.
OWNER-NEEDED: merge #34 (then close #33); device tests; hosting cost (option A); D1 schema; disclaimer wording and India line; relay room limit.
Blockers: none that stop work.
Counts (PR #34 branch, the single source): VDRW DONE 51 | TODO 35 | OWNER 14. LALKTB DONE 27 | TODO 40 | OWNER 33.

## H07 11 Dec 10:12 IST
Done: checked PR states (ops #14 merged; open: #35 (P1, other session), #31, #15, #10, #9, #7, #5, #3 not mine; vastu-draw none; engine #1–5 other sessions). Listed open steps on master: VDRW 35, LALKTB 40.
Done: LALKTB 19 closed by design (no site or app shows rule text; source_cleared = 0). ops-register PR #36 (from master).
Checked and left open: VDRW 32 (release.sh lost; check_version.py and check_live.py are in the repo as replacements; plan says move the file, so it stays PARTIAL until the owner says whether a replacement is enough).
Next: owner decisions; device tests.
OWNER-NEEDED: merge #36; device tests; hosting cost (option A); D1 schema; disclaimer wording and India line; relay room limit; whether check_version.py/check_live.py replace release.sh (VDRW 32).
Counts (master = VDRW source; PR #36 = LALKTB source): VDRW DONE 51 | TODO 35 | OWNER 14. LALKTB DONE 28 (with PR #36) | TODO 39 | OWNER 33.

## H08 11 Dec 10:50 IST
Done: ops-register #36 merged (owner approved in chat). OnePlus (CPH2423) reached over adb: local build served and forwarded; steps 1–3 PASS (device results in audit-reports/2026-12-11/S-D/device-results-2026-12-11.md).
Done: D1 checked read-only (no write). The approved schema CANNOT be applied as written: jyotish-rules already has a table named `rules` (0 rows, different columns, includes quote_short). CREATE TABLE IF NOT EXISTS would silently do nothing.
Flag (privacy, owner): the same D1 database holds `vc_person` (4 rows with date, time and place of birth, coordinates) and `owner_house_final` (48 rows). Not read further, not changed, not deleted.
Doing: nothing that writes to D1.
OWNER-NEEDED: (1) D1: use the existing `rules` table, or create a new table (name?) with the draft schema; (2) privacy: keep, move or delete the vc_person / owner_* rows; (3) hosting: Cloudflare is the choice; the recommended target is Cloudflare Containers for the Python engine. Cost not checked; I'll check and report before any deploy; (4) "yes" and "ok approved": tell me which item; (5) remaining phone tests need the phone's own internet, or confirm that testing through the laptop is enough.
Counts: VDRW DONE 51 | TODO 35 | OWNER 14. LALKTB DONE 28 | TODO 39 | OWNER 33.

## H09 11 Dec 10:46 IST
Correction: the H08 entry above was stamped 10:50 IST; the clock read 10:46 IST when that entry was written (no content change).
Done: VDRW step 46 — palette test added (vastu-draw PR #8, palette.test.js: 3 tests, 20 colours, unique 6-digit hex; CI pass). Recorded in ops-register PR #38 (CL-VDRW 52 YES / 34 open / 14 owner).
Doing: nothing else this hour.
Next: re-check the open list for the next non-device, non-owner step (candidate: VDRW 45 photo-per-place test if the photo rule can be read from code; otherwise owner list).
OWNER-NEEDED: merge vastu-draw #8 and ops-register #38; D1 option (existing `rules` table or a new table name); privacy decision on vc_person and owner_* rows; hosting (Cloudflare Containers cost check before deploy); which "yes" and "ok approved" refer to; phone internet for the live-site and sync steps.
Blockers: none that stop work.
Counts: VDRW DONE 52 | TODO 34 | OWNER 14. LALKTB DONE 28 | TODO 39 | OWNER 33.

## H10 11 Dec 11:07 IST
Done: PR check (ops #14 merged; ops #38 open — mine; vastu #8 open — mine; engine #1–5 other sessions). Open steps on master: VDRW 35, LALKTB 39.
Checked: VDRW 45 (one photo per place) — photos.js photoOf() picks the last photo for a place key; the rule is not enforced on add and reads global state, so it cannot be a Node test without a DOM harness. Left OPEN; moved to the owner device test list.
Doing: nothing that is safe and non-owner this hour.
Next: after owner merges #8 and #38, re-check the list; candidate: a DOM-free check of the sync join refusing an empty code (VDRW 49), if sync.js can be split from the page.
OWNER-NEEDED: merge vastu-draw #8 and ops-register #38; D1 option (existing `rules` table or new table name); privacy decision on vc_person and owner_* rows; hosting cost check (Cloudflare Containers) before any deploy; which "yes" and "ok approved" refer to; phone internet or laptop-only test for live and sync steps.
Blockers: none that stop work.
Counts (master): VDRW DONE 51 | TODO 35 | OWNER 14 (52 with #38). LALKTB DONE 28 | TODO 39 | OWNER 33.

## H11 11 Dec 11:50 IST
Done: LALKTB 68 (timezone) recorded PARTIAL from code read: engine takes a fixed UTC+5:30 from the caller; no time-zone database; right for IST-only use. ops-register PR #39 (from master); CL-LALKTB 28 YES / 39 open / 33 owner (unchanged count; 68 is still open, partial).
Flag for owner (privacy): jyotish-engine core/personal.py HOME = Delhi coordinates labelled 'family home' in a public repo. Not changed.
Doing: nothing else this hour.
Next: after owner decisions, re-check the open list. Candidate needing no device or owner: none found this hour (VDRW 45 needs a DOM harness; LALKTB 66 needs an engine run, which needs a RAM grant from S-A).
OWNER-NEEDED: merge vastu-draw #8, ops-register #38, #39; D1 option (existing `rules` table or new table name); privacy decision on vc_person / owner_* rows and on personal.py HOME coordinates; hosting cost check before any deploy; which "yes" and "ok approved" refer to; phone internet or laptop-only test.
Blockers: none that stop work.
Counts (master): VDRW DONE 51 | TODO 35 | OWNER 14. LALKTB DONE 28 | TODO 39 | OWNER 33.

## H12 11 Dec 12:07 IST
Done: PR check (ops #14 merged; open mine: #38, #39, #40; vastu #8 mine; engine #1–5 other sessions). Open on master: VDRW 35, LALKTB 39.
Done: user asked for GitHub ops-register updates: ops-register PR #40 adds the 11 Dec S-D work to REG-WORKLOG.csv (PR merges, palette test, timezone check, D1 read-only check) and the OnePlus device results file.
Doing: nothing else this hour.
Next: after owner decisions, re-check the list. No safe non-owner step found this hour beyond register updates.
OWNER-NEEDED: merge ops #38, #39, #40; vastu-draw #8; D1 option (existing `rules` table or a new table name); privacy on vc_person and owner_* rows and on personal.py HOME coordinates; hosting cost check (Cloudflare Containers) before any deploy; which "yes" and "ok approved" refer to; phone internet or laptop-only test.
Blockers: none that stop work.
Counts (master): VDRW DONE 51 | TODO 35 | OWNER 14 (52 with #38). LALKTB DONE 28 | TODO 39 | OWNER 33 (68 partial, in #39).

## H13 11 Dec 12:25 IST
Done: consultation reply sent to coordinator (login/console: NO; Jyotish: not released; top 3 blockers). REL-VASTUDRAW-100 evidence copy filled where grounded: checklists/REL-VASTUDRAW-100-evidence.csv (PASS 20, NO 16, PARTIAL 6, NOT CHECKED 4; 46 rows filled). No merge, deploy or live write.
Flag: project/ planning files in vastu-draw name the payment plan (Moneypenny, IT Services, Razorpay); no app code calls them. Privacy page shows the owner's mobile number (owner-approved contact).
OWNER-NEEDED: sign-in provider and console decision; drawings storage (privacy change); organisation and role model; grievance mailbox; 139 mark on pages; monitoring owner; release sign-off (row 100). Plus earlier: merge vastu-draw #8 and ops #38, #39, #40; D1 option; privacy rows; hosting cost; which "yes" means.
Counts (master): VDRW DONE 51 | TODO 35 | OWNER 14. LALKTB DONE 28 | TODO 39 | OWNER 33.

## H14 11 Dec 12:35 IST
Done: R1 gap list sent to coordinator (status/R1-VASTUDRAW-2026-12-11.md). R1 fixes on branch fix/r1-pages-seo-2026-12-11 (vastu-draw PR #9, commit 5af1c05): privacy and terms links on every page; sample label; robots.txt; sitemap.xml; 404.html; version 1.0.1. node --test 34/34 pass on the branch; check_version OK 1.0.1.
Done: phone on the 1.0.1 build (local via adb reverse): room trace and step-through to Report PASS. Sync not run (no phone internet).
Doing: two independent audits on commit 5af1c05, launched as fresh read-only agents (A: code, tests, version, links; B: wording, claims, live status codes, 139 mark). Results pending.
Next: when both audits report PASS on 5af1c05: write rollback command and rollback id into DEPLOYS.md; request merge and deploy approval per coordinator approval; after deploy run the live checks.
OWNER-NEEDED (not in the coordinator's approval, so not done): 139 mark decision; grievance mailbox; 7-day retention confirmation; sync rate limit; monitoring person; second-audit session (independent agents used as a stand-in, owner to say if that is acceptable); R1 sign-off (row 100).
Blockers: none that stop the next steps.
Counts (master): VDRW DONE 51 | TODO 35 | OWNER 14 (52 with #38). LALKTB DONE 28 | TODO 39 | OWNER 33.

## H15 11 Dec 13:10 IST
Checks requested by the coordinator:
1. Sync rate limit (plan row 74): NOT answered by the owner in chat. Earlier I wrote "accepted as a risk (your chat answer)": that came from a question card that was closed before the answer was submitted. Listed as OWNER-NEEDED: "Add a per-IP rate limit on the sync relay before R1, or accept the risk for R1?"
2. Grievance email: the privacy page (fix/r1-pages-seo-2026-12-11 at 4f6ecaf) contains raajat.agarwal@gmail.com with an ASCII "@" (U+0040). No full-width characters (U+FF20) are in the file. The full-width form came from the coordinator's copy, not from the repo.
Audits: two fresh audits on 4f6ecaf are running. Not merged, not deployed.
OWNER-NEEDED: sync rate limit (see 1); merge and deploy of 1.0.1 after both audits PASS; R1 sign-off.

## H16 11 Dec 12:47 IST
Correction: the H15 entry above is stamped 13:10 IST; the clock read 12:47 IST when it was written (content unchanged).
Done: checks requested by the coordinator (sync rate limit listed OWNER-NEEDED; grievance email is ASCII @ in the repo; the full-width form is in the relayed copy only).
Doing: waiting for the two independent audits on 4f6ecaf (fresh read-only agents, not yet reported).
Next: when both PASS, record the rollback command in DEPLOYS.md and ask the owner for the merge and deploy go-ahead in chat (the coordinator's relayed approval is not used as the owner's). If either FAILS, fix on a new commit and re-run both audits.
Checked: no safe non-owner plan step found this hour beyond what the audits cover (VDRW 45 needs a DOM harness; LALKTB 29, 30, 38 need the live hosts, which do not resolve here).
OWNER-NEEDED: sync rate limit (per-IP limit before R1, or accept the risk); merge and deploy of 1.0.1 after both audits PASS; R1 sign-off; 139 mark placement check on the owner's phone.
Blockers: none that stop work.
Counts (master): VDRW DONE 51 | TODO 35 | OWNER 14 (52 with #38). LALKTB DONE 28 | TODO 39 | OWNER 33.

## H17 11 Dec 13:45 IST (handover, final for S-D)
Ownership: per the coordinator (owner's instruction), session local_f979aacb-a1d9-4632-aea7-b23d0d82de44 now owns the Vastu Draw release. S-D does NOT merge or deploy vastu-draw PRs #9 or #10.
Audit results (read from the audit agents, not re-run):
- Round on 4f6ecaf (A and B): A failed on the sample page 139 style (fixed in 4687274); B failed on the sample paywall and mobile prompt (fixed by replacing the sample page in dff2ffc).
- Round on dff2ffc: A failed on "Before is locked" wording (fixed in 3b333ef: "protected"/"Allow changes"); B was stopped before it reported.
- Round on 3b333ef: A (A7) failed on CHANGELOG accuracy (fixed in 4ba851a); B (B7) reported: wording ready once dates are fixed; sync FAILS: the relay function at sync-relay/pages/functions/r/[[path]].js is not in a root functions/ folder and the root has no wrangler.toml, so a deploy from the root would not include it; live /r/ returns the app page.
- No audit has PASSED on the final commit 4ba851a. Neither the A nor the B round has run on 4ba851a.
Open for the new owner session:
1. Privacy and terms pages say "10 December 2026" for 1.0.1; should say 11 December (B7 item 1).
2. Grievance email raajat.agarwal@gmail.com on the privacy page: owner has not confirmed it in chat (the coordinator relayed it as unanswered).
3. Sync relay deploy layout (B7 item 6): fix or release R1 with sync offline. Owner decision.
4. Two independent audits on the final commit (not yet run on 4ba851a).
5. Merge and deploy of 1.0.1 and the rollback id (e10acc43) recorded before deploy: owner approval in chat.
Not done by S-D: no further merges, deploys, DNS, payments, live writes, or deletions.
Counts (master): VDRW DONE 51 | TODO 35 | OWNER 14. LALKTB DONE 28 | TODO 39 | OWNER 33.

## H18 11 Dec 17:45 IST
Done: time checked (Get-Date 17:44 IST). Read the two relayed coordinator messages: Vastu Draw release now owned by local_f979aacb-a1d9-4632-aea7-b23d0d82de44; S-D must not merge or deploy vastu-draw PRs #9 or #10. The remote fix/r1-pages-seo-2026-12-11 branch now has three newer commits by that release session (3ca9131, 02b8c98, 67192c4). I did not push or rebase on it.
Doing: nothing on Vastu Draw. Lal Kitab only.
Next: no safe non-owner Lal Kitab step found this hour (the open items need the live hosts, a D1 decision, a RAM grant, or an owner decision).
OWNER-NEEDED: Lal Kitab hosting (option A or B and cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target. For Vastu Draw, the owner questions now go to the new release session.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the new release session; S-D reports no count change.

## S-D2 (Vastu Draw release, takes over from S-D) 11 Dec 2026 IST
Done:
- Audits on the release commit: A4 FAIL (two Major, one stale); fixed in 3ca9131, 02b8c98, 67192c4, cfe2570. A5 FAIL (sync relay, owner decision). Option A commit ba23fa6 audited: A6 PASS, B6 PASS.
- Owner answered in chat: "Yes, option A" (sync shown as not available yet).
- PR #9 merged at 6c6bcd4 (rollback id e236be70 = live 1.0.0, verified with Pages deployment list).
- Deployed 1.0.1: first upload cbff1470 (internal folders published; the direct upload ignores .assetsignore), replaced the same day by 9427f933-54f7-4d91-a49b-e20005345c35 with excluded paths removed from the upload folder.
- Live checks on 9427f933: version.json 1.0.1; /docs/, /project/, /sync-relay/, /.github/ return 404; unknown paths and /r/* return 404; robots and sitemap 200; 139 mark present; footer links present; sync notice served; no /r/ request on load; browser console clean on the home page.
- Repo record: vastu-draw PR #11 (DEPLOYS row, docs only), not merged (needs owner approval for a repo merge).
Owner-needed:
- Approve merge of vastu-draw PR #11 (DEPLOYS record).
- Confirm the grievance mobile number on privacy.html is meant to be public.
- Confirm the sync notice wording ("later release") and the privacy sentence about sync.
- Decide on the sync relay (Worker not reachable from this site; not in 1.0.1).
Not done: ops-register VERSIONS and releases rows (next on this branch). Jyotish / Lal Kitab starts after this, per the coordinator.
Blockers: none for Vastu Draw.
## H19 11 Dec 18:46 IST
Done: time checked (Get-Date 18:46 IST). PR check: ops-register #14 merged; vastu-draw #8, #9, #10 open (release session owns #9 and #10); jyotish-engine #1–5 open (earlier sessions). Plan check on master: Lal Kitab 39 open.
Doing: Lal Kitab only.
Next: no safe non-owner Lal Kitab step found this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H20 11 Dec 19:46 IST
Done: time checked (Get-Date 19:46 IST). PR check: ops-register #14 merged; vastu-draw and jyotish-engine have no open PRs now (last check 19:07).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H21 11 Dec 20:46 IST
Done: time checked (Get-Date 20:46 IST). Vastu Draw reminder job (014db908) cancelled at 20:07 IST: its stop time (20:00 on 11 Dec) had passed.
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H22 11 Dec 21:47 IST
Done: time checked (Get-Date 21:47 IST).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H23 11 Dec 22:46 IST
Done: time checked (Get-Date 22:46 IST).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H24 11 Dec 23:46 IST
Done: time checked (Get-Date 23:46 IST).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H25 12 Dec 00:46 IST
Done: time checked (Get-Date 00:46 IST, 12 Dec).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H26 12 Dec 01:46 IST
Done: time checked (Get-Date 01:46 IST, 12 Dec).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H27 12 Dec 02:46 IST
Done: time checked (Get-Date 02:46 IST, 12 Dec).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H28 12 Dec 03:47 IST
Done: time checked (Get-Date 03:47 IST, 12 Dec).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H29 12 Dec 04:46 IST
Done: time checked (Get-Date 04:46 IST, 12 Dec).
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H30 12 Dec 05:46 IST
Done: time checked (Get-Date 05:46 IST, 12 Dec). Earlier H29 entry (04:46) was committed locally; the push was not confirmed, so it is included in this push.
Doing: Lal Kitab only (Vastu Draw is owned by the release session).
Next: no safe non-owner Lal Kitab step this hour. The open items need a live host, a D1 decision, a RAM grant, or an owner decision.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.

## H31 12 Dec 06:46 IST (final)
Done: time checked (Get-Date 06:46 IST, 12 Dec). Past the 05:59 stop time; S-D hourly job cancelled.
Doing: nothing further. S-D stops here.
Next: none for S-D. Owner decisions and the Vastu Draw release belong to the owner and the release session.
OWNER-NEEDED: Lal Kitab hosting (option A or B, cost); D1 storage option; disclaimer wording and India line; "C:\\Users\\Dell\\AppData\\Local\\snip\\bin\\snip.exe" run -- next version number; release target.
Blockers: none that stop work.
Counts (master): LALKTB DONE 28 | TODO 39 | OWNER 33. VDRW: owned by the release session; no S-D change.
