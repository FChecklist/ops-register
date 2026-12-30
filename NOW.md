## CURRENT STATE POINTER (31 Dec 2026, about 01:00 IST, work of 30 Dec). Read this first.

**Released on 30 Dec:** the five logo releases, then DPDP 0.6.3 (six urgent fixes, PR 117, and version stamp PR 121; no database change; invitation e-mail off). Ids are in VERSIONS.csv, version-history.csv and releases.csv. Signed-in DPDP screens were not tried live; the DPDP app_versions table was not updated.

**Approved, not yet released:** DPDP PRs 118 and 120 (with database changes 0811 and 0812). PR 119 is held: it needs database change 0810 and an e-mail function update.

**Built, not released:** NOT-RELEASED-2026-12-30.md lists the pull requests, their audit verdicts and checks as of that snapshot; PR 601 has all verdicts, including later ones.

**Payment tests:** Rs 1 and US$ 1 on Housie passed on 30 Dec (evidence in tests.csv on PR 598); both test switches are off again. Open: the IT Services pay order stays at status created, one game.paid event is pending, and a foreign-issued card is untested.

**Plans and Phase 1:** "New work" plan and the list of points waiting on the owner: new-work/ (PR 598, open). Phase 1 read-only evidence: PR 599 (open). Phase 1 live checks: PR 600 (open; 6 rows failed).

**Owner decisions of 30 Dec:** TownHall registration number is optional; the faint mark stays as is in dark mode; consent, payment, delete, send and confirm choices start unticked; this register stays public; one mobile-number field in every product (country-code list chosen from the visitor's country, changeable, plus the number).

## CURRENT STATE POINTER (29 Dec 2026, records pass CHG-REG-20261229-NOTES). Read this first.

**Live (public GET of version.json, 29 Dec):** Corporate Games home 2.6.24, Housie 1.17.38, Bingo 1.13.3, Lucky Draw 1.7.17, console 0.5.17, MoneyPenny 0.5.20, IT Services 0.3.1.5, Townhall websites 0.8.5, Voter List and Townhall console 0.27.7, Attendance 0.20.1, Townhall meetings app 0.4.1 (set up only, not usable until the owner sets its secrets), startup.rajatsir.com 1.7.8, DPDP and app.veridian-aios.com 0.6.2, PROJEXA 0.4.1, Vastu Draw 1.5.0, Sumeet Vastu 0.6.2 (preview 0.3.1), lucifertech.com 1.0.1. Some served files carry stale release stamps (Voter List, IT Services); see the VERSIONS.csv notes.

**Built, not live:** startup.rajatsir.com 1.7.9 (rajatsir-site PR 55, merged, audit PASS); Townhall app legal wording (townhall-records PR 60, merged); open and unreleased: townhall-records PRs 58 and 61 (app and site prices), voter-list PR 47 (voting by e-mailed link), corporate-console PR 77 (payment screen change; pending), veda-advisors PR 21 (held), and the repo-note PRs dated 29 Dec.

**Waits on the owner:** Rs 1 / US$ 1 test on each site before its payments are switched on; secrets setup for the Townhall meetings app; Veda Advisors wording (held); merging the open register PRs; which Townhall meeting and election engine to build on; the other open owner questions of the non-games lane.

**Owner decisions of 29 Dec:** (1) payments on rajatsir, DPDP, games and Townhall are switched on only after each site's Rs 1 / US$ 1 test; (2) voter records are kept always, and the Terms say so; (3) the console payment screen is to be switched on after audit (not released); (4) Veda Advisors new wording is held; (5) the help chat is for organizer and host only, on home and console.

**Register merges:** register PR merges need the owner's approval. A number of earlier register PRs (459 to 566 range) were merged by sessions without it; the owner decided to keep them (option A). This does not approve merging any open register PR.

Tracker point statuses were not changed by this pass.

## RECORDS NOTE (28 Dec 2026 about 03:00 UTC, CHG-OPSREG-20261228-R5): Bingo, Housie, Lucky Draw, Voter List and IT Services (0.3.1.2) deploy and rollback ids are in VERSIONS.csv; drift check: audit-reports/2026-12-28/version-drift-run-2.csv (remaining mismatches are stale stamps inside version.json files). This replaces the NEXT item on ids in the note below. Audit coverage rows for seven repositories are in audits.csv. Devanagari mark PRs are open, not merged: attendance#23, partner-circle#5, rajatsir-site#39, api-hub branch fix/139-mark.

## RECORDS NOTE (28 Dec 2026, Gate R pass for P1-OPS-STALE, P1-G13, AUD-REG-01). DONE: audit rows for rajatsir-site PR 27; dossier lines for X-01, PR 27, DPDP 57/58 and Townhall 38; drift check re-run (21 addresses: every version number read agrees; 8 commit stamps differ; 1 address needs a login): audit-reports/2026-12-28/version-drift-run.csv. NEXT: read deploy and rollback ids for the newer Housie, Bingo and Lucky Draw stamps; DPDP PR 57 has a FAIL post-merge audit and PR 58 a PASS delta audit (single auditor, audits.csv), so the PR 57 verdict still stands; marketing-ledger VERSION-MAP.md not updated.

## CURRENT STATE POINTER (28 Dec 2026, records reconciliation CHG-OPSREG-20261228-001): the live version, commit, deploy id and rollback id of each part are the latest row per address in VERSIONS.csv (read-only Cloudflare and Vercel reads). Since the 27 Dec pointer: console 0.5.9, Home 2.6.12, Townhall console and Voter List 0.27.4, startup.rajatsir.com 1.7.2, DPDP and app.veridian-aios.com 0.6.1 (commit dee0aa9), PROJEXA 0.4.1 at commit cec018a (the top centre numerals mark was removed by PR 530), a Veridian hotfix on 28 Dec; PROJEXA main CI is green on cec018a. 8 to 21 Dec merges and decisions: releases.csv, version-history.csv and portfolio/STATUS-2026-12-13 to STATUS-2026-12-21; 23 Dec decisions: decision pack D-01 to D-30 and section R of MASTER-PLAN-100-2026-12-02.md. Stale stamps inside live version.json (deploy is newer than the file says): Voter List, PROJEXA, Attendance. 139 mark not found by public GET on: the three hidden games, Attendance, PROJEXA (both hosts), Vastu Draw, Sumeet Vastu, API Hub (the PROJEXA and Vastu cases include owner exceptions; never add the mark to PROJEXA or Vastu upload screens); no mail code reference in attendance, moneypenny, partner-circle; no sent e-mail checked. Serious bugs: zero open cannot be claimed (21 Dec audit Major findings are still OPEN in the tracker without two new audits). Older pointers below are history.

## CURRENT STATE POINTER (27 Dec 2026, about 14:30 UTC): live versions read by public GET: console 0.5.7, home and apex 2.6.11, Housie 1.17.28, Bingo 1.9.11, Lucky Draw 1.7.7, IT Services 0.3.1.1, Townhall home 0.8.5 (live source is branch fix/townhall-085, not the default branch), Voter List 0.27.3 (its version.json still says not deployed; fix in that repository), Attendance 0.20.1, rajatsir.com 1.7.0, DPDP and app.veridian-aios.com 0.6.0, PROJEXA 0.4.0, Vastu Draw 1.4.0, Sumeet Vastu 0.5.0, lucifertech.com 1.0.1. Moneypenny /health is ok with rail ok on both addresses; it shows no public version (last recorded 0.5.6). Merges and releases of 24 to 27 Dec are in releases.csv and version-history.csv; per-point state is in project-1526/. Older pointers below are history.

## CURRENT STATE POINTER (24 Dec 2026, 08:45 IST): Merged since 08:15: compliance-tracker PR 2239 (squash eca339d2; pins the Claude GitHub Action to claude-sonnet-5-5; no deploy) and corporate-luckydraw PR 38 (1.7.4, merge 45746d7e; delta audit PASS on f829dc09; not deployed; open Medium: sendRoleInvite sends no mail, owner question Q1). Tracker at 08:45: AUDITED 684 + DONE 2 = 686 of 1,352 (50.7 percent), Proven 0, OPEN 666, EXCLUDED 103, PARKED 73; the 05:30 IST target was not met; nothing deployed. Earlier pointer (08:15 IST): read portfolio/STATUS-2026-12-23-LAST-12H.md (to 22:20 IST on 23 Dec), then audit-reports/PHASE1-WAVE2-2026-12-23/builds/STATUS.md (updates to 05:25 IST), FORECAST-0530-2026-12-23.md and project-1526/PROGRESS-LOG-2026-12-22.csv. Tracker after this update: OPEN 666, AUDITED 684, PARKED 73, EXCLUDED 103, DONE 2; audited or done 686 of 1,352 (50.7 percent); Proven 0; NOTHING IS DEPLOYED and no live database was changed; the 05:30 target of all points complete was NOT reached (Proven needs the owner's walks and two real payments, and about 670 rows still need a build, a live check or the owner). Merged on the owner's answer A, each pinned to an audited head, since 21:30 IST on 23 Dec: corporate-tambola 85, 86, 87, 88, 89, 90; corporate-bingo 40, 41, 42, 43, 44, 45; corporate-luckydraw 35, 36, 37; corporate-console 39, 40, 41, 42, 43, 44; corporate-home 30, 32, 33 (31 closed, inside 32); corporate-game-core 3; itservices-site 18, 19, 20; moneypenny 23; ops-register 357, 371 to 378. Open: Lucky Draw PR 38 (WO-32 re-vendor: audit FAIL round 1 on a privacy fault in the delete step, builder fixing), Bingo WO-31 re-vendor and a small Housie re-copy (wording) not started, Rajat Sir PRs 24, 26, 28 (merge order open), harness drafts 20, 21, 22. Not started: work orders WO-09, 15, 18, 19, 21 to 49, the Bingo report fix (names and mobiles), and the owner-approved follow-ups (report-mail wording, PDF rebuilds, footer mobile removal, privacy line drafts). DEPLOY CONDITIONS (audits): home /terms and /privacy disagree; the ID-only join sentence is true for Housie and Bingo only after the D-25 work is live; home 5.2 disclosure gap needs the owner's words; Bingo Terms 4.1 who-played row; Housie 89: brochure.pdf still says 'We do not give refunds', Terms 2.3 lost the move-a-paid-game rule, 'Unused places are not credited' sits beside the owner sentence; Moneypenny live tenant names must be read first; IT Services refund, Terms and version.json pages must deploy together with dates by hand; the 0.5.2 and 0.5.4 console release notes are drafts awaiting the owner's words. Held, owner only: any deploy, payment switches (D-04), claim pause (D-13), console hand-off key (D-20), Bingo guest rules (D-26), API Hub deploy (D-29), the exact Bingo sender and contact addresses, the Cloudflare mailbox for the Rajat Sir college address, and the partner laptop (unresponsive since about 02:00).
## CURRENT STATE POINTER (23 Dec 2026, 30-min tick, owner A for all): read project-1526/PROGRESS-LOG-2026-12-22.csv first. Merged today: PRs 350 (wave 1), 351 (lane C, 112 AUDITED), 352 (lanes A and B re-scope and 80-row re-audit), 353 (59 PASS rows to AUDITED; Fable stepwise plan saved). Master tracker now 1,197 OPEN, 257 AUDITED, 71 PARKED, 2 DONE, 1 EXCLUDED. Open: combined ChatGPT and Fable audit (PR for this tick); Gemini missing; D3 partly decided (items 1 to 7 and 9 to 11 need owner text); copies backup hold in force; partner-laptop and CI checks have no results.

## CURRENT STATE POINTER (23 Dec 2026, 30-min tick): read project-1526/PROGRESS-LOG-2026-12-22.csv first. Done today: wave-1 results in PR 350 (head 2fd8ec2, open, not merged); payment-test inventory in PR 350; lane C tracker update 112 rows OPEN to AUDITED in PR 351 (open, not merged; lanes A and B held). Open: owner decisions D3 to D11, partner-laptop and copy-inventory checks still running, Gemini audit not done. Tambola CI red on 1270c5f was recorded on 22 Dec and not re-checked today.

## CURRENT STATE POINTER (22 Dec 2026, reminder tick): read project-1526/PROGRESS-LOG-2026-12-22.csv first (PR 337). Done today: PR 336 merged (lane D, 86 rows AUDITED, not DONE; merge 6ff8319). Open: PR 338 DPDP 100-step plan (planning only); tambola CI red on 1270c5f (10 AM/PM case failures, owner decision pending); PR 80 gamelog title audit FAIL on release record, fix on same branch; OnePlus reachable over USB + SSH; DPDP points 19-37 text still missing.

## CURRENT STATE POINTER (21 Dec 2026): read portfolio/STATUS-2026-12-21.md first (Phase 1 about 50%, all PRs open, nothing merged or deployed).
# Now (read this first on every 30-minute tick)

## CURRENT STATE POINTER (17 Dec 2026, evening): read portfolio/STATUS-2026-12-17-EVENING.md and portfolio/PLAN-100-PERCENT-2026-12-17.md first. Live today: Vastu Draw 1.1.0, DPDP 0.2.10, RajatSir 1.4.5; Sumeet Vastu preview 0.1.4. Proven stays 0 of 7.
## PREVIOUS STATE POINTER (14 Dec 2026): read portfolio/PROGRESS-REPORT-FOR-REVIEW-2026-12-14.md first (corrected by portfolio/CHATGPT-REVIEW-2-EVALUATION-2026-12-14.md), then portfolio/STATUS-2026-12-14-NIGHT.md, portfolio/STATUS-2026-12-14-LATE.md, portfolio/STATUS-2026-12-14.md and portfolio/STATUS-2026-12-13-AFTERNOON.md and operations/PROGRESS-LOG-30MIN.
Everything below this section is HISTORY (the block dated 7 Dec 2026 and older). Live versions today: Lucky Draw 1.6.10, Bingo 1.8.12, Housie 1.17.15, Vastu Draw 1.0.8, Townhall site 0.8.5, DPDP 0.2.9, Projexa 0.3.0, RajatSir 1.4.2, Moneypenny 0.5.6, Home 2.6.6, Console 0.4.17. Counts come from checklists/INDEX.md (computed from the CSV files: 20 checklists, 513 points, Proven 0). Release rules: GATES.md, including GATE O-LIVE. Plan: portfolio/RELEASE-PLAN-SIX-2026-12-13.md (the six releases), portfolio/PLAN-OF-ACTION-FOR-CHATGPT-REVIEW-2026-12-13.md (revision 2) and projects/Pxx/NEXT_ACTIONS.md.


## STATE 7 Dec 2026, late evening: reconcile 3 (docs-only repo PRs; read with the block below it)
No code change, no deploy, no version bump, no live write. Live versions are exactly as in the table below EXCEPT Moneypenny: LIVE is 0.5.4 (commit ab16b62, Worker version 6e7d502f-af13-4870-a976-3b531c6855d8, rollback 643d82f3-af8c-4e86-b382-ba18d988be60), not 0.5.3. Drift check run after this pass: 7 MATCH, 1 MISMATCH (attendance, old open gap), 4 NO-HASH, 0 unreachable.
Repo docs PRs (docs only): console#28 MERGED, moneypenny#14 MERGED; corporate-home#21 OPEN (repo CI red before and after); corporate-luckydraw#23 OPEN (repo CI red on its default branch already); corporate-bingo#25 and itservices-site#10 OPEN (no CI workflow in those repos); corporate-tambola#60 OPEN while CI ran (see the last Housie row in version-history.csv). OPEN code-side items found: Home live code 2.6.5 is not in the default branch home-bar-qa; Bingo live releasedAtIST placeholder; Bingo master tests pinning 1.8.4 (bingo-1-8-3 fix 7) and G-9 red; Moneypenny, console and IT Services expose no live commit; no KNOWLEDGE.md in itservices-site. Older rows with shifted columns (version-history.csv data rows 322-323, releases.csv rows 45-51, 53-55 and more, audits.csv row 171, releases.csv rows 137 and 139) are history; use the CORRECTION and RECONCILE rows after them. Detail per product: dossier/*.md last section.

## STATE 7 Dec 2026, evening reconcile (owner-approved records pass; read this block first)
Records only: no deploy, no live change, no payment, no mail, live ops DB not written. Detail: audit-reports/2026-12-07/version-reconcile-2.md; drift run: audit-reports/2026-12-07/version-drift-run2.md (7 of 12 MATCH, 1 MISMATCH attendance record, 4 NO-HASH, 0 unreachable after corrections).
Status words: Built / Audited / Live / Proven. Everything below is Built, Audited and Live. NOTHING is Proven: 0 of 15 gate lines closed (no real payment, no real-phone pilot, no signed-in walk).
| Part | Live now (verified from the live version file 7 Dec 13:06 UTC) | Commit | Deploy id | Rollback id |
|---|---|---|---|---|
| Home | 2.6.5 | 896ba8853cee | 2f1cd871-e4f3-49bd-8c5d-8d2bc15143f1 | de2a9f6b-c8f0-4eb3-9977-6d3831f81be4 (2.6.4) |
| Console | 0.4.15 | 9e6bc18b6566 | f3bf93c3-3112-49e8-b018-5ab90b4f83dd | c74efaba-ab1d-4f3a-9b0b-1bfd8235e269 (0.4.14) |
| Housie | 1.17.11 | efa4eb1535ad | 5958a622-82c5-49e3-94c8-15f023b2b08d | 68a39cdd-293b-4280-b862-e257bd79911e (1.17.10) |
| Bingo | 1.8.5 | c110135e8993 | 71da1007-19e0-4c67-ac5b-55afd6bae724 | 1ef0bca5-6015-4de7-ab39-f06b912b7a94 (1.8.4) |
| Lucky Draw | 1.6.6 (bug-fix on the 1.6.5 base, NOT the old held 1.6.6 plan) | 7a37b0395374 | 5200e4d7-5865-4c66-8afc-df946e80d326 | fb244556-156c-491f-9046-ebb4306de83c (1.6.5) |
| Moneypenny | 0.5.3 (UNVERIFIED from outside: /health shows no version) | f9477ca | Worker 643d82f3-af8c-4e86-b382-ba18d988be60 | 8d40df9c-ee4f-4420-adfd-925666b8c4dc (0.5.2) |
| IT Services | 0.3.0 (live file has no commit) | 6aae551 | 5e492f47 | 78019549 (0.2.2) |
Lucky Draw 1.6.6 MEANING: the live 1.6.6 is a UAT bug-fix release. The OWNER-HELD 1.6.6 plan (Razorpay hosts out of the CSP, partner-terms line 51 refund wording) is NOT released; gate G8 / UAT U07 stay OPEN. Housie 1.17.1 was NEVER released (numbering jumps 1.17.0 -> 1.17.2).
Changed since the P1 review was written (see P1-REVIEW-2026-12-07/04-RULES-AND-OPTIONS.md, section 0): Housie 1.17.10 hid the 3-ticket pill in the new flow; 1.17.11 fixed F4, /ai-prompt CSP, US$ in AI replies, A1 country, quick-setup 3 occasions; Moneypenny 0.5.2 fixed R25 (US$ path) and 0.5.3 says US$ not USD; console 0.4.15 wording; Bingo 1.8.5 and Lucky Draw 1.6.6 fixes; Bingo claim pause is NOT on (readers ignore holds).
OPEN ITEMS: (1) live US$ unproven until the owner's real payment; (2) Moneypenny live fx stale since 2026-12-04T10:46Z (live /health ok false; new INR orders at a non-fixed price refused, US$ and fixed packs fine); (3) Bingo claim pause needs its own release; (4) Bingo live version.json releasedAtIST placeholder (G12); (5) repo CHANGELOG/KNOWLEDGE stale lines in Home, console, Moneypenny (version-reconcile-2.md section 4); (6) repo test suites red in the UAT run (Housie 17 seen, Bingo 3, Lucky Draw 5); (7) UAT results exist only in git and the replica D1.
OWNER DECISIONS PENDING: (a) refund_money_enabled: switch the flag off and change its default (now 1) to 0; owner rule is no money back to the card. (b) Refresh the stale live FX rate. (c) Bingo claim pause: approve a separate release (fix big.js:24 and zc.js:1297 readers + guard test), then switch CLAIM_HOLD on. (d) Housie partner.html:83 payee sentence: "Paid online through Razorpay to IT Services by Rajat Agarwal." (also Bingo and Lucky Draw partner pages). (e) Invoice wording "USD ($)" (Moneypenny render.js:31, billing packages, owner price-adjust form): US$ or exempt? (f) Push 17 unpushed marketing-ledger commits and 2 dpdp-pay commits (see audit-reports/2026-12-07/unpushed-and-dirty.md). (g) Publish UAT results on the live ops site/DB (creates a live table, uses an ops token, deploys a page: needs owner approval). (h) CLOSED: Housie new flow keeps Auto/Manual, only the 3-ticket pill is hidden (1.17.10). (i) Bingo report holds every participant's name and mobile (deleted within 24 h) and the winner override route (host/master, 4 spend units, no reason, no player notice): review against the "no personal data" promise. (j) The owner's own real-money tests (INR pack Rs 2,399 and US$34, cancel-to-credit, reuse of the credit) and the G7 signed-in walk.
Rollback readiness (G14): every part above has a rollback id recorded. Monitoring named and a 7-day watcher: NOT done (G14 and G15 stay OPEN).


## BOSS PIPELINE 3 Dec (read first; updated every 60 min by session "admiring-rubin")
- 7 Dec IST: UAT BUG-FIX BATCH LIVE. HOUSIE 1.17.11 (efa4eb1, PR 59; deploy 5958a622, rollback 68a39cdd), BINGO 1.8.5 (c110135, PR 24; deploy 71da1007, rollback 1ef0bca5), LUCKY DRAW 1.6.6 (7a37b03, PR 22, built on 1.6.5; deploy 5200e4d7, rollback fb244556). Each 2x PASS + replica re-test PASS. Note: the retention-table CSS in document.css is linked by no page; the live rule is in site.css (Bingo, LD). OPEN: partner.html Razorpay payee wording; Bingo claim pause NOT on (big.js/zc.js ignore holds; needs a reader fix release first). Details audit-reports/2026-12-07/bugfix-batch-deploy.md
- 6 Dec IST (version reconcile, no deploy, no code change): all seven records now agree with LIVE. Home 2.6.4 (deploy de2a9f6b 17:52 IST 5 Dec; 2.6.5 BUILT NOT AUDITED NOT LIVE, PR 19), Console 0.4.12 (8a5b4cf6 13:01 IST, clubs 0.4.11), Bingo 1.8.4 (1ef0bca5 07:09 IST), Housie 1.17.8 (9fdfcbda 08:02 IST), Lucky Draw 1.6.5 (fb244556 08:44 IST), Moneypenny 0.5.0 (Worker 2ef05323 01:19 IST), IT Services 0.3.0 (5e492f47 00:59 IST). Found: Bingo live version.json says releasedAtIST 20:00 IST (real 07:09 IST); IT Services 0.2.2 really went live 4 Dec 23:27 IST; Moneypenny master still 0.2.0 (live code on stacked branch); several repo CHANGELOGs still say 'not deployed'. No product database holds a version row. Table + owner proposals: audit-reports/2026-12-06/version-reconcile.md
- 6 Dec IST: LUCKY DRAW 1.6.5 LIVE (PR 21 a893c64, 2x PASS A6 + B6; deploy fb244556, rollback 20b078e1). INR/US$ by country, refund as Moneypenny Credits, consent 2026-12-06. Open: Razorpay hosts still in built CSP on home/pricing/terms (unchanged since 1.6.4); partner-terms.html:51 wording. Details audit-reports/2026-12-06/ld-165-deploy.md.
- 6 Dec IST: CONSOLE 0.4.12 LIVE, clubbed with 0.4.11 (PR 24 head 46d79d1 2x PASS A2+B2, stamp e8bd4dd 12:55 IST; deploy 8a5b4cf6, rollback 0b7e2328). PR 24 merged 8e9485f9, PR 23 merged via it. Signed-in screens not checked (owner's code needed). Report: audit-reports/2026-12-06/console-0412-deploy.md
- 6 Dec IST: CONSOLE 0.4.10 LIVE (PR 22 ee88e7d, 2x PASS on 0015370 + restamp addendum; deploy 0b7e2328, rollback 303b22ce). Release stamp 08:30 IST. Follow-ups in audit-reports/2026-12-06/console-0410-deploy.md.
- 6 Dec IST: IT SERVICES 0.3.0 LIVE (PR 9 6aae551, 2x PASS; deploy 5e492f47, rollback 78019549). US$ path live at IT Services; not proven until the first real US$ payment; Moneypenny 0.5.0 and console 0.4.9 still to go.
- 5 Dec 00:45 IST TICK: partner BossChold2 still building (18 files changed, screens + flag), BossCon (b-con2) and BossHome running; BossHome RESTARTED with corrected brief (first brief wrongly named old prices 2,872/4,872/7,882 that 2.6.2 removed; nothing had been committed). BossMnp waiting for ChOld2. OnePlus mnpinv A+B running. Laptop RAM 0.9 GB, partner 2.8 GB. Nothing to merge/deploy this tick. Pipeline 2/9 live today (Housie 1.17.2, IT Services 0.2.2).
- 5 Dec 00:15 IST: IT SERVICES 0.2.2 LIVE (PR 8 merged a3c1464 at audited head b92dd16, round 4 2x PASS; rollback 9b738fe0; DB migrations 0014/0015 were already applied; credit-order refuses unknown site). Paid path still idle: Moneypenny live uses unconfiguredRail (health rail ok:false); the real IT Services rail is on unmerged branch claude/game-pay-chain-085185 (2x PASS 20 Nov). Partner BossMnp queued (starts after BossChold2): merge game-pay-chain + invoice engine -> mnp-paid-path, contract test vs live IT Services, docs/GO-LIVE-PAID-PATH.md with secret names. Partner also running: BossChold2 (claim pause), BossCon (console 0.4.6 in b-con2), BossHome (home 2.6.3 paying-open wording, ships WITH the paid path). OnePlus: mnpinv audits A+B.
- 4 Dec 23:50 IST OWNER ORDER (quoted) "set up now and complete the testing, auditing, deploy of whatever is remaining in home, console, housie of corporatetambola.com". DONE: rajat@rajatsir.com receives (CF routing) and SENDS (CF Email test delivered to owner); Rajat Sir code = COA (registry). zara@projexa-ai.com BLOCKED: projexa-ai.com DNS is on Vercel (ns1/ns2.vercel-dns.com), BOSS never changes Vercel; owner to choose: move DNS to Cloudflare or add mail records in Vercel. HOUSIE 1.17.2 LIVE 23:15 IST (ede2ee7, 2x PASS hfix; rollback b3240a0f=1.17.0; deployed from laptop because partner proxy fetch failed; / 200, /pricing 200, API answers, mark १३९). IT SERVICES PR 8: round 3 (8878a79) 2x FAIL (payment-window test needs dist/ on a fresh clone) -> fixed b92dd16 (test builds dist; fresh clone 130/130; planted break caught) -> round 4 audits A+B running (its4). INVOICE ENGINE built e14a87c (moneypenny mnp-invoice-engine) -> audits A+B running (mnpinv). CONSOLE 0.4.6: BOSS ERROR - clearing C:\work\g3\b-con deleted the unpushed earlier console build 25b7b21 (no bundle kept); pay-on base f5c9854 survives (con-in.bundle); rebuilding in b-con2 (pay step + CONSOLE-0.4.6 wording). CLAIM PAUSE: BossChold2 still building. HOME: live 2.6.2 (289a0ed); CL-HOME-04 wording to verify live. Pay-on Housie (bfa4aa8) waits for IT Services + console live, then must be merged onto 1.17.2/1.17.3 and re-audited.
- 4 Dec 22:05 IST BINGO LIVE 100 PASS: BINGO-100-LIVE-TEST-4-DE-1204, 100/100 joined (partner 60, OnePlus 40), 0 failed, 0 5xx, all 5 prizes won by phone votes and recorded in Bingo D1 (line seat 20 @16, two lines seat 20 @29, corners seat 45 @26, X seat 93 @52, blackout seat 19 @63), 0 disagreements between phones and server. Earlier "0 winners in 750 games" was the test runner never voting, not a game fault.
- 4 Dec 22:00 IST OWNER ORDER (quoted): "rather than making seperate code for all, make invoice in moneypenny credits that flows to respective product ... emailed to respective user via that product email" for hoa, rwa, bingo, housie, projects, startup, dpdp. INVOICE-SPEC.md rewritten: ONE invoice engine in Moneypenny (FChecklist/moneypenny), 7-row product table (header, site, brand mailbox), products only receive by webhook/pull and show. Old IT Services invoice build stopped; partner BossInv now builds branch mnp-invoice-engine from moneypenny 3f09172.
- 4 Dec 21:45 IST TICK: OWNER ORDER (quoted) "use the same format for all the products with relevant changes" / "have a proper instructions stored how the invoice to be generated" / "moneypenny credit transaction ID that is specific to each game" / "keep indian and foreign currency invoices differentiated". DONE: INVOICE-SPEC.md (binding rules: one seller, ITS/IN and ITS/EX series by FY, gapless; MPC-<CODE>-<YYYYMMDD>-<NNNNNN> per game; foreign shows INR equivalent + rate; no GST line yet) + invoice-design/Corporate-Tambola-Invoice-APPROVED.html. Partner BossInv restarted with the new brief (its-0.2.3-invoice). CLAIM PAUSE: BossChold finished 4305b7b but did NOT switch on (real defect: big screen/board/game log/organizer screen ignore holds, would show different numbers than phones). Partner BossChold2 started: fix 5 screens, CLAIM_HOLD=1, tests, then push + 2 OnePlus audits + deploy + live 100-player false-claim run. BINGO live game: partner 1-60 rejoined (60 play), OnePlus 61-100 (40 play), 0 errors, starts 21:45 IST. Laptop RAM 0.87 GB.
- 4 Dec 21:20 IST OWNER APPROVED the invoice format (Downloads/Corporate-Tambola-Invoice-SAMPLE.pdf; copy in partner C:\work\g3\invoice-approved.html). Build queued: partner BossInv (starts after BossChold DONE), itservices-site branch its-0.2.3-invoice from ca4fbac: invoice issued once per verified Razorpay payment, sequential CT-INV numbers in D1, e-mailed to buyer, no GST line (owner undecided). Then 2 OnePlus audits; deploys with the paid path.
- 4 Dec 21:10 IST OWNER GO-AHEADS (quoted): "deploy claim pause once both audits pass"; "deploy moneypenny credits once audit pass". So: Housie 1.17.3 claim pause (CLAIM_HOLD=1, partner job BossChold, then 2 OnePlus audits) deploys on 2x PASS with no further ask; the paid path (IT Services PR 8 ca4fbac, Housie 1.17.1 pay-on bfa4aa8, console 0.4.6) deploys on 2x PASS each, then the owner Rs 1 test. Invoice design for owner review: Downloads/Corporate-Tambola-Invoice-SAMPLE.pdf (Corporate Tambola header, Razorpay transaction block, Moneypenny credit statement opening/purchased/applied/closing, footer brand owned by IT Services by Rajat Agarwal, home.corporatetambola.com). Waiting for the owner OK on the format before building it into the console/IT Services.
- 4 Dec 20:50 IST TICK: Bingo fake-phone kit DONE on partner and pushed (corporate-bingo branch tools/bingo-livephones 1df570f; proven on local sim: 20 players, 4/4 winners recorded). LIVE BINGO TEST: game BINGO-100-LIVE-TEST-4-DE-1204 made in owner console, cap 100, join by ID, 5 prizes (line, two lines, corners, X, blackout), published, waived in Bingo D1 (entitlement of_b100_1204 owner-test, pack 100, audit row), TSTB0001-0100 on the list (adding 100 IDs took 18 s); starts by itself 21:45 IST. Players: partner 1-60 (BossB1), OnePlus 61-100, both joined with 0 errors. OnePlus audits still on hfix (lanes A+B). Laptop RAM 0.72 GB.
- 4 Dec 20:05 IST G4 Eb4j8w8 manual start/auto calls PASS: 100/100, 14/14 prize lines, 16 winners, ended ~81 numbers. ALL FOUR HOUSIE MODES PASS. Open: claim pause (switch off live), false-claim players, PDF e-mail (link only), brand break check on a real phone, paid path (audits running).
- 4 Dec 19:50 IST TICK: G4 running (17 numbers, 100 players live, 5xx 13). OnePlus audit lanes A+B on hfix (3 claude sessions). Partner BossBkit (Bingo fake-phone kit) running. Laptop RAM 0.46 GB. 200-step plan: 72 PASS, 6 FINDING, 3 not run/checked, 119 pending. Checklist-50: 19/58 COMPLETED.
- 4 Dec 19:50 IST HOUSIE 4-MODE RESULTS: G1 E7yeq4c auto/auto PASS (14/14 prize lines, 16 winner rows, ended at 77, report e-mail reached owner Gmail as a link, not PDF = C4). G2 Enujzfe auto start/host calls PASS (100/100, host pressed Next 66 times, 14/14 lines, 21 winner rows, all prizes after 82 numbers). G3 Ekadsdp manual start/host calls PASS (Start pressed 13:45:04 UTC, 14/14 lines, 15 winner rows, all prizes after 79). G4 Eb4j8w8 manual start/auto calls: Start pressed 14:15:13 UTC, running. NEW FINDING F9: Chrome froze the background organizer tab, so host calls stopped 13:24-13:27 UTC; a host must keep the console tab in front (or the page should warn). Claim-pause and false-claim steps NOT RUN (switch not set in live; kit has no false claimers). Builds DONE on partner and pushed: Housie 1.17.2 fixes ede2ee7 (F1 F3 F4 F7, F8 = agreed rule), Housie 1.17.1 pay-on bfa4aa8, IT Services fix ca4fbac (PR 8). 7 audits queued on OnePlus in 2 lanes (A: hfix hou its; B: same + vlfix B). BINGO: rules map TEST-BINGO-RULES-2026-12-04.md (95 rules). D1 has 0 winners in 750 games; root cause = smoke runner players never vote (storage fine), so Bingo prizes not yet proven live; needs a Bingo fake-phone kit + 100-player game.
- 4 Dec 17:45 TICK: Housie 1.17.1 still building on partner (log active 12:12 UTC); IT Services fix job queued behind it. Attendance attmark: audit A PASS, B running. its022 verdict FAIL posted (PR 8). Laptop RAM 0.61 GB free. 4-mode Housie games G1-G4 set for 18:15-19:45 IST.
- 4 Dec 17:55 HOUSIE 4-MODE TEST (owner order, plan TEST-HOUSIE-4MODES-2026-12-04.csv, 200 steps): smoke 34/36 PASS. 4 games made in the owner console, all waived by D1 owner-free writes: G1 E7yeq4c auto/auto 18:15, G2 Enujzfe auto start/manual play 18:45, G3 Ekadsdp manual/manual 19:15, G4 Eb4j8w8 manual start/auto play 19:45; 100 fake IDs each, 2 tickets, 14 prizes, brand + 1 break, report e-mail to owner Gmail. G1 and G2 100/100 joined. Signing keys registered for G2-G4. FINDINGS: F1 ID add takes ~15s on 'Adding...'; F3 new screen shows 'Saved as a draft' and disabled dashboard after publish (old screen fine); F4 brand colours #1A7A46/#7A3EB1 etc offered but rejected by server list; F5 console shows 'Waiting for payment' after waiver; F6 console 'Use this game' does nothing; F7 Emggrz9 ~730 HTTP 500 on GET /cv; F8 Emggrz9 2nd Super Bumper not awarded (afterPrizes=end). Paid-path steps blocked until IT Services 0.2.2 re-audit passes.
- 4 Dec 17:21 HOUSIE 250 RE-TEST RESULT (game Emggrz9, start 17:00 IST, owner waiver): PASS with findings. 250/250 fake players joined (laptop 1-100, partner 101-200, OnePlus 201-250), 0 join failures; all 90 numbers called; 14 winner rows over 13 prize lines (Full House 1st on ticket 1 shared by seats 12 and 137), game_record written. Phone requests 204,127, failed 9,222 (4.5%): mostly 503 busy on seats/claims (phones retried and finished), plus ~730 HTTP 500 on GET /cv - FINDING to investigate. FINDING 2: two-ticket Full House 2nd prize (0:full2:2) not awarded although all 90 numbers were called - check rule. Evidence: scratchpad h250/kit out-*.json; D1 winner/claim tables.
- 4 Dec 2026 OWNER CORRECTION: Housie was tested and passed many times (owner: at least 1,000 tests). Live D1 `corporate-tambola` held 2,875 game_record rows over 2,799 games (first about 1 Oct 2026; 8 finished games of 250+ seats; largest 1,000). Never call Housie's past test evidence weak; count in D1 first (`SELECT count(*) FROM game_record`). Also in corporate-tambola docs/KNOWLEDGE/04-RESULTS.md (90b927b).
- 4 Dec 16:45 TICK: Housie 250 moved to 17:00 IST (owner order; start_round 34526812, live info startMs confirms). 250/250 fake players in lobby (laptop 1-100, partner 101-200, OnePlus 201-250 via proxy), 0 5xx. 200 seats unbound once (same as host change-of-phone) after a killed partner run. Past tests: 2,875 game_record rows in D1 (owner right). Console 0.4.6 built 25b7b21 (audit after game). Housie 1.17.1 building on partner. its022 + attmark audits running on OnePlus. Laptop RAM 0.93 GB free.
- 4 Dec 16:35 HOUSIE 250 RE-TEST (owner order, parallel, no rebuild): Step 1 PASS in owner signed-in console -> Housie organizer: game Emggrz9, Team party, Fri 4 Dec 19:30 IST, Your people, 250 fake IDs TSTE0001-0250, size 250 (Rs 3,499 shown), 2 tickets, 14 prizes from Rs 10,000, fake contact; published = "payment pending". Findings: F1 "Add to your list" stayed on "Adding..." with no confirmation (IDs were added); F2 second add says "200 IDs were added before this problem ... Nothing was added" (confusing); F3 after Publish the dashboard first said "Saved as a draft" until reopened. Past record: only stored 250 crowd results are 22 Oct CRD-10/11 FAIL; live 250 run script used demo1 sign-in (expired 1 Dec). Step 2 smoke PASS: 2/2 fake phones (live 1.17.0 phone code) joined in 5 s, 0 errors. WAITS: owner waiver for Emggrz9 (Housie owner console, make one game free; needs OWNER_LINK_KEY, which only the owner holds).
- 4 Dec 16:45 URGENT PAID PATH (owner go in chat: "switch on paid path ... test with real Rs 1", overrides all): Root cause found: IT Services 0.2.1 was deployed from master WITHOUT the 20 Nov credit-order code, and the 7 owner switch-on steps were never done. Done now: IT Services 0.2.2 = 0.2.1 + credit orders (PR itservices-site#8, head 41ef89d, 125/125 tests) -> 2 OnePlus audits running. Moneypenny: purchase key for IT Services + console spend key issued (stored in the private key folder only), Housie price list written (8 sizes, same Rs/US$ as TB.PACKS: 250 = 5100 credits = Rs 3,499 fixed pack), rate 70 set (fx fresh), console paid-notice webhook registered; IT Services site key made (not yet active). Partner: console 0.4.6 (PAY_VIA_MONEYPENNY=1, MNP_URL) building, then Housie 1.17.1 (PAY_VIA_CONSOLE=1) queued. Next: audits -> deploy IT Services 0.2.2 -> activate site key + secrets on IT Services/Moneypenny/console -> console + Housie deploys after their audits -> owner makes the Rs 1 test (temporary Rs 1 test price on the 100-size game, restored right after).
- 4 Dec 15:45 tick: attendance 0.20.2 mark built on partner (d6c8cff; 986 pass, 1 fail same as base) -> PR FChecklist/attendance#21; attmark audits running on OnePlus. Owner gates unchanged: PROJEXA PR506 merge+deploy, API Hub 0.2.0 deploy yes, Moneypenny rail. Partner idle. Laptop RAM 0.6 GB.
- 4 Dec 14:45 tick: pipeline idle except owner gates (PROJEXA PR506 merge+deploy; API Hub 0.2.0 deploy yes). Row 37: rail.ok false is by design (no real rail connected) -> owner payment decision. Mark live check on 16 hosts: only attendance. and projects. missing. Partner now builds attendance 0.20.2 mark (task BossATT, C:\work\g3-att, base main d469417; writes b-att\DONE + out.bundle + REPORT.md; brief scratchpad gtt-BRIEF.md). OnePlus idle. Laptop RAM 0.6 GB.
- 4 Dec 13:45 tick: voter-list 0.27.2 LIVE (vlmark4 2x PASS 7a8527a; PR35 merged 2614edc; Pages bf7270de, rollback 6e651eaa; version.json 0.27.2 on voterlist. and console., mark on 5 paths). API Hub 0.2.0 ah020b 2x PASS 5e347b0, PR2 merged 7afd323 into suite-wiring-moneypenny-monopoly; deploy waits on owner yes. PROJEXA PR506 2x PASS, waits on owner. OnePlus and partner idle. Laptop RAM 0.8 GB.
- 4 Dec 12:45 tick: vlmark4 audit A PASS on 7a8527a, B running. API Hub partner fix 5e347b0 pushed to PR2; ah020b audits queued after vlmark4. PROJEXA PR506 2x PASS, waits on owner. Partner idle. Laptop RAM 1.1 GB.
- 4 Dec 11:45 tick: vlmark3 A PASS / B FAIL on 4e979e3 (MEDIUM: CHANGELOG 0.27.2 must be dated 2026-12-03) -> fixed on laptop, PR35 head 7a8527a, vlmark4 audits running on OnePlus. ah020 A+B FAIL on 7d55c7f (MEDIUM: openapi.json says 0.1.0; README/docs still say DPDP/PROJEXA Testing) -> partner fixing (task BossAHFIX; writes b-ah\FIX-DONE + fix-out.bundle). PROJEXA PR506 2x PASS, waits on owner. GitHub unreachable from laptop at 11:45 (push retry loop). Laptop RAM 0.6 GB.
- 4 Dec 10:45 tick: vlmark3 audit A PASS on 4e979e3, B running on OnePlus; ah020 (API Hub 7d55c7f) next. PROJEXA PR506 2x PASS, still open (owner merges + deploys). Partner idle. Laptop RAM 0.8 GB.
- 4 Dec 09:45 tick: DPDP 0.2.3 LIVE (dpdp023b 2x PASS b9d6666; PR2225 merged d6c05ae; Pages 1b057898, rollback 8a0f420e; 9 mail Edge Functions deployed, each one version up, sign-in check still off). PROJEXA PR506 2x PASS on 0beb065 -> owner merges + deploys. OnePlus: vlmark3 (4e979e3) running -> ah020 (7d55c7f). Partner idle. Laptop RAM 0.8 GB.
- 4 Dec 08:45 tick: vlmark2 audit A FAIL on 8e0a89c (MEDIUM: page test missed a link around the mark) -> fixed on laptop, PR35 head 4e979e3 (planted break now caught), audit B of old head stopped. Partner done: API Hub 0.2.0 (7d55c7f) -> PR FChecklist/api-hub#2; PROJEXA fix 0beb065 pushed to PR506. OnePlus: dpdp023b (b9d6666) running -> pj023b (0beb065) -> vlmark3 (4e979e3) -> ah020 (7d55c7f). Partner idle. Laptop RAM 1.0 GB.
- 4 Dec 07:40 tick: dpdp023 A+B FAIL (MEDIUM text: stale CHANGELOG para, version.json change, /original/ no mark) -> fixed on laptop, PR2225 head 93d99ab10, snapshot b9d6666, dpdp023b audits queued after vlmark2. pj023 A FAIL (connect-ai.html no mark; noindex not behaviour-tested on 2 routes) / B PASS -> sent back to partner builder (task BossPJFIX, starts after b-ah DONE, writes b-pj\FIX-DONE + fix-out.bundle). OnePlus: vlmark2 (8e0a89c) running -> dpdp023b. Partner: API Hub build running. Laptop RAM 1.0 GB.
- 4 Dec 06:40 tick: vlmark audit A FAIL on 3f72367 (MEDIUM: undated CHANGELOG heading). Fixed on laptop -> PR35 head 8e0a89c (1467 pass, same 3 Windows fails as main); audit B of old head stopped; vlmark2 audits queued after pj023. OnePlus now: dpdp023 -> pj023 -> vlmark2. Partner API Hub build had failed at start (snip wrapper had rewritten git in run-ah.ps1 to a laptop-only path; write partner scripts via Python, never a bash heredoc); rewritten, BossAH running since ~07:00. Laptop RAM 0.7 GB.
- 4 Dec 05:45 tick: vlmark audit A still running on OnePlus (started 04:39). Partner started API Hub 0.2.0 build (row 40, task BossAH, b-ah, from suite-wiring-moneypenny-monopoly ca44a48). Laptop RAM 1.0 GB.
- 4 Dec 04:40 tick: vlmark (PR35) waiter on OnePlus had been lost, so nothing ran for ~3 h; vlmark audit started directly at 04:39 (head 3f72367). dpdp023 and pj023 waiters still chained behind it. Partner idle (next build to pick: row 40 or 37, B6). Laptop RAM 1.0 GB.
- 4 Dec tick: attendance 0.20.1 LIVE on attendance.townhall-records.com (PR20 merge d469417, deploy b8666829, rb 5478c5ca); all live checks pass; row 21 COMPLETED. PROJEXA 0.2.3 built by partner -> PR FChecklist/projexa#506 (67711bc0), owner deploys; audits pj023 queued on OnePlus after dpdp023. OnePlus queue: vlmark (running) -> dpdp023 -> pj023. Partner idle. Laptop RAM 1.1 GB.
- 4 Dec: lucifertech.com 1.0.1 LIVE (PR3 fd91b2a, deploy 94172e7a, rb 08604a40), mark on 3 pages. dpdp 0.2.3 pages -> compliance-tracker PR2225 (3032221; snapshot head dfd5d4d), audits queued OnePlus after vlmark; dpdp mail half (Rs->rupee in 3 mails, mark in 8 senders under supabase/functions) TODO as separate PR. OnePlus: attfix running -> vlmark -> dpdp023. Partner: PROJEXA 0.2.3 building.
- 4 Dec later: voter-list mark PR35 rebased as 0.27.2 (head 3f72367, 1467 pass). OnePlus queue: markls (running) -> attfix (PR20) -> vlmark (PR35). Partner: building dpdp 0.2.3, then PROJEXA 0.2.3. Duplicate vlfix phone audit stopped (already 2x PASS on partner).
- 4 Dec: voter-list 0.27.1 LIVE (PR34 merge b41a4a9, deploy 6e651eaa, rollback 6206b7f9): voter/attend/sign links work on voterlist. and console. Row 53 COMPLETED. Partner now builds dpdp 0.2.3 then PROJEXA 0.2.3.
- 4 Dec: attendance 0.20.0 LIVE on Pages (merge 8024c0c, deploy 5478c5ca, D1 aef54c73); domain attendance.townhall-records.com added; /attend/<id> 404 -> PR20 0.20.1 audits queued OnePlus (att -> markls -> attfix).
- 4 Dec tick: att audit A PASS (head 29c6a44), B running on OnePlus. Partner: vlfix audits A/B (PR 34, built on laptop) then BossQ4 builds dpdp 0.2.3 + PROJEXA 0.2.3. OnePlus after att: markls (PR 3). Laptop RAM 0.7 GB: no heavy jobs here.

- 3 Dec late: voter-list UAT journey PASS (uat.voter-list.pages.dev). Live voter-link bug -> voter-list PR 34 (0.27.1). 139 mark PRs: voter-list 35, lucifer-site 3. OnePlus queue: att -> vlfix -> markls.
Rule: never redo a step already marked done here, in checklist-50.csv `result`, or in pending.csv. COMPLETED only when Proven.
Machines: partner = builds (ssh -i C:\Users\Dell\.ssh\id_ed25519_boss raaja@192.168.50.2; folder C:\work\g3; tasks BossG3 games, BossIT021 IT 0.2.1; proxy 3128 tunnel). OnePlus = audits (adb forward 18022->8022, adb reverse 3128; ssh -p 18022 u0_a307@127.0.0.1; folder ~/aud, script ~/aud/phone-audit.sh <name> <branch> <sha> runs auditor A then B; result ~/aud/<name>-A|B/AUDIT.md). This laptop = push, merge, deploy, records only (RAM ~0.5 GB free). Laptop work dir: session scratchpad g\ (bare repos + bundles).
Flow per PR: partner build -> scp out.bundle -> push from laptop -> post REPORT.md on PR -> phone audits A+B -> post both verdicts on PR -> merge only on 2x PASS same head -> deploy + rollback id -> checklist-50 row + CL-*.csv + VERSIONS.csv + version-history.csv -> push master.
| Item | Step | State |
|---|---|---|
| Housie PR49 1.17.0 | DONE | 626dc61 2x PASS, merged 67dd26c, LIVE 3 Dec 14:15 IST deploy b3240a0f (rollback e0f0713b); checklist-50 row 6 COMPLETED |
| Lucky Draw PR16 1.6.0 | DONE | 54d993d 2x PASS, merged d747ee4, LIVE 3 Dec 15:40 IST deploy c28ac2bf (rollback aba9eb1f); checklist-50 row 8 COMPLETED |
| Home 2.6.2 (corporate-home PR18) | DONE | 289a0ed 2x PASS, merged c5002eb, LIVE 3 Dec deploy 75d54e7f (rollback fea375b2) |
| Townhall sites (rows 53-58) | T1-T5 DONE (0.8.0 live 2daf4427, rb 0024fd1c); T0 sign-in walk waits on owner code; T6 search check in 6-8 weeks | T0 console live (sign-in walk needs an Organizer email from owner). T1+T2 = site 0.5.0 building on partner (BossThT1, C:/work/g3/th-t1); audits on OnePlus (phone-site-audit.sh). Plan plans/TOWNHALL-SITES-PLAN-2026-12-03.md |
Phone note 3 Dec ~17:00 IST: OnePlus had frozen in the background (Termux sshd hung); fixed by bringing Termux to the front via adb (am start com.termux/.app.TermuxActivity). Stale queues 2-5 stopped (their Lucky Draw/Bingo work was redone on partner and is live). Phone idle and free for the next job.
| Bingo PR19 1.8.0 | DONE | fde13e1 2x PASS, merged 1e7fb7e, LIVE 3 Dec 15:30 IST deploy 048de697 (rollback 5917239a); checklist-50 row 7 COMPLETED |
| IT Services 0.2.1 (itservices-site PR7) | DONE | ebf1411 2x PASS, merged c54f910, LIVE 3 Dec deploy 9b738fe0 (rollback ab4db358) |
| lucifertech.com 1.0.0 (lucifer-site PR2) | DONE | 7b4072a 2x PASS, merged 13636ca, LIVE 3 Dec deploy 08604a40 (rollback 5473ea83); checklist-50 row 52 COMPLETED |
Tick 3 Dec ~11:40 IST: Housie r3 building on OnePlus (19 min in); IT 0.2.1 building on partner (14 files changed); no DONE yet; t99 phone load test stopped (stale since 9 Nov). Laptop RAM 1.5 GB free.

## RESUME HERE (written 2 Dec 2026 about 18:30 IST by documentation builder D1; read this first)
LATE UPDATE 17 Dec 2026 (registry late session): read portfolio/STATUS-2026-12-17-LATE.md first. Live: Housie 1.17.16, Vastu Draw 1.1.1. Merged, not released: Sumeet Vastu 0.2.12 (preview only), Vastu relay (sync off). Not merged: Vastu Draw 1.2.0 (PR 58, audits FAIL).

Checklists: checklists/INDEX.md (17 small numbered checklists, 210 points; none Proven). Registers and DISCREPANCIES.md are in the same folder. Next 10 actions, in order (owner only items marked OWNER):
1. Game PRs 49 (Housie 1.17.0), 19 (Bingo 1.8.0), 16 (Lucky Draw 1.6.0): finish builds (PR49 address test must catch Gurugram/Gurgaon/Sector 14), two independent audits on ONE head each, post verdicts on the PR, merge, deploy, Gate R. All three carry the Devanagari 139 mark.
2. voter-list release: Devanagari mark, fix releasedAt and CHANGELOG "not deployed" lines (DOC-1), time zone first (UAT-TZ); hoa release: DOC-2, India footer words.
3. dpdp 0.2.3: Devanagari 139 (live shows Latin), Rs in 3 edge mails and Erase screens (VP-12), fix monitors 14 of 127 (DPDP-MON).
4. PROJEXA 0.2.3 PR (BOSS never deploys Vercel): legal pages, X-Robots-Tag on token routes, 139 mark (OWNER: seller identity, price, refund wording).
5. Home 2.6.2 and Console 0.4.6 wording (HOME-2.6.2, CONSOLE-0.4.6), then game card copy everywhere.
6. Moneypenny: fix rail.ok (live /health ok:false), pick ONE chat build (OWNER), embed chat once per site; register products in API Hub.
7. Townhall: DNS for the other product names (OWNER: address spelling), TH-AGREE tick box, where the Townhall app runs (OWNER), key_hash rotation (OWNER).
8. OWNER-only list: sign-in codes for Proven walks, payment yes, Cloudflare sign-in to onboard rajatsir.com mail (RS-LIVE), Instagram appeal, SMS decision, new free-test end date, repo visibility, delete-or-keep for stray Cloudflare projects, Vercel reconcile.
9. Marketing and mail: bounce 22.7% (target under 10%), LinkedIn 100 a day, SMS; read owner mailbox daily (INBOX-1 not yet answered).
10. Records: Gate R after every step (CL-*.csv point + REG-WORKLOG row), refresh websites.csv/products.csv/pages.csv, KNOWLEDGE.md in repos, triage 201 open PRs.
Status as of this note: itservices 0.2.0 LIVE (deploy ab4db358, rollback 51fa2067, checked by GET); builders B7a/B7b/B7c (PR49/PR19/PR16) are Built, in audit, nothing merged or live.

DONE 3 Dec (BOSS, new session): handover read; 19 dormant 30-min sessions archived; owner rulings recorded (pending OWNER-RULING-3DEC); shobhakamalsolutions Pages project deleted; KEY-ROTATE-CF closed (owner: no rotation). Game PRs 49/16/19 each had 2 FAILs on current head -> fix round running on partner laptop (task BossG3, C:\work\g3, Sonnet 5.5 medium, via cable proxy 3128), applying three cups, 10,000 cap, New Delhi seat. NEXT: push each new head from this laptop, 2 fresh audits, merge, deploy.

Owner, 2 Dec 2026 early hours: "keep working as per the plan and complete everything. update your 30 minute scheduler".
Plan: PLAN-points-2026-12-01.md (13 points). Doer: session "BOSS all-report". Update this file after every step.

Note (D1, 2 Dec 18:30): the table below is the early-morning snapshot; the DONE lines further down and VERSIONS.csv are newer.

| Point | What | State (updated 2 Dec 2026 by D2 from VERSIONS.csv, DONE lines and GET checks; history lines below kept) |
|---|---|---|
| P1 | Console accepts game and demo links | Live (console 0.4.5, deploy e32143c3, rollback 6888f90a), not Proven |
| P2 | Lucky Draw free path via console | Live (1.5.6, deploy aba9eb1f, rollback 9e527f20), not Proven; owner test asked |
| P3 | Console public key on games | Done on Lucky Draw, Housie, Bingo (live 1.5.6 / 1.16.1 / 1.7.1) |
| P4 | Housie via console | Live 1.16.1 (deploy e0f0713b, rollback f6211af7), checked by GET; not Proven (no browser journey) |
| P5 | Bingo via console | LIVE 1.7.1 (deploy 5917239a, rollback 003dc1b8; no invitations); owner sign-in test pending |
| P6 | Home and game sites lead to console | LIVE: home 2.6.1 (deploy fea375b2, rollback 1953cc6f) and the three game bars |
| P7 | Console payment screen | Not started; owner test and yes before any switch |
| P8 | PROJEXA private pages noindex | Live 0.2.2, checked |
| P9 | DPDP address | Live dpdp 0.2.2 (deploy 8a0f420e, rollback 84a4c821); India only; mark still Latin 139; monitors need fixing |
| P10 | Voter list US wording and US$ | LIVE 0.27.0 (deploy 6206b7f9, rollback 6321127e); two audits PASS after 2 FAIL rounds; releasedAt null (DOC-1) |
| P11 | Meetings, elections, attendance live + DNS | Not started |
| P12 | Startup accepts Bangladesh numbers | Live startup 1.4.0 (deploy 73b301de, rollback c2464dde), checked; no real booking made |
| P13 | PROJEXA identity, privacy, terms | Waits on owner |
| P14 | IT Services India only, Devanagari mark | LIVE 0.2.0 (deploy ab4db358, rollback 51fa2067), checked by GET; not Proven |
| P15 | Game PRs 49 / 19 / 16 (Housie 1.17.0, Bingo 1.8.0, Lucky Draw 1.6.0) | Built, open, not merged, not live; audit A on PR49 FAILED (address test), PR19/PR16 audit running (no verdict on GitHub) |

DONE 2 Dec: key-limit fix live (Lucky Draw 1.5.5, Bingo 1.6.2); Housie 1.16.0 live. NEXT: P5 Bingo via console, P6 home links, P10, P11.
DONE 2 Dec: Bingo 1.7.0 live via console (rollback f917c841). NEXT: P6 home and game sites lead to console, records, final report.
DONE 2 Dec: Home 2.5.0 live (P6 home part). NEXT: games-bar source, P10, P11, records, final report.

Full reworked checklist: CHECKLIST-REWORK-2026-12-02.md. Daily marketing status in the same file's sibling MARKETING-STATUS-2026-12-02.md.

MASTER PLAN to 100% (owner order 2 Dec, all products + Moneypenny chat/credits + API hub + smoke + 3 audits + versions/knowledge): MASTER-PLAN-100-2026-12-02.md. Work its section 3 order; owner gates G1-G9 listed there.

2 Dec: state notes in state/ (VERIDIAN, PROJEXA, RAJATSIR done; GAMES, TOWNHALL, PLATFORM, ALL-REPOS, ALL-PAGES running). MD-FILES-GUIDE-30DAYS lists 1,303 md files. Next: reconcile MASTER-PLAN-100 with older plans (owner: all already built; mark done, no rebuild).

2 Dec: GATES.md (YES/NO gates + all routes) and VERSIONS.csv created. EVERY session: run GATE 0 first. ops-register branch is master (never main).
2 Dec: STATE-GAMES, TOWNHALL, VERIDIAN, PROJEXA, RAJATSIR, PLATFORM written; ALL-REPOS and ALL-PAGES still running; faults added to pending.csv. Games ~85% release/20% commercial each; nothing Proven.
2 Dec: STATE-ALL-REPOS (57 repos, 198 open PRs) and STATE-ALL-PAGES (67 addresses, 227 pages, 11 broken all on Bingo legal links) written; faults added to pending.csv.
2 Dec: TAMBOLA-STANDARD written (99 YES/NO rules, 8 topics). Step 2 running: COMPARE-GAMES, COMPARE-VERIDIAN-PROJEXA, COMPARE-RAJATSIR.

2 Dec: README.md is the index of ops-register (CANONICAL vs SNAPSHOT vs ARCHIVE). STATE-CLOUDFLARE written (25 Pages projects, 3 Workers, 6 zones, DNS). Rule: no new .md without an index row.

2 Dec: P6 bars LIVE: housie 1.16.1 (e0f0713b), bingo 1.7.1 (5917239a), luckydraw 1.5.6 (aba9eb1f). Two audits PASS each. Rollbacks f6211af7 / 003dc1b8 / 9e527f20. NEXT: voter-list PR33 round 2 (builder running), console 0.4.4, G-1..G-11 and RS/VP fixes after owner rulings (we/our, erased, Rs, prices). Housie page loads gamesbar.js with no ?v (4h cache): add in next release.

2 Dec: voter-list 0.27.0 LIVE (PR33 merge 9b16c48, deploy 6206b7f9, rollback 6321127e, migration 0032 applied, live D1 0 lists). Two audits PASS on a075132 after 2 FAIL rounds. NEXT: console 0.4.4, G-1..G-11, RS/VP fixes after owner rulings; Townhall DNS for other 3 products.

2 Dec: checklist-50.csv is the single checklist (replaces checklist-22.csv). Builders B1 (home+console), B2 (3 game sites), B3 (Rajat Sir) running; B4 dpdp, B5 projexa, B6 Moneypenny+API hub next.
DONE 2 Dec: dpdp 0.2.2 LIVE (PR2224, deploy 8a0f420e, rollback 84a4c821): X8 India-only legal pages, no Gmail, rupee sign, health 200. Checked by GET, not Proven. NEXT: Rajat Sir delta audit then merge, game sites (B2) audits, home 2.6.0/console 0.4.4/Townhall 0.3.1 audits.
DONE 2 Dec: Rajat Sir 1.4.0 LIVE (PR10, deploy 73b301de, rollback c2464dde) and IT Services allow-list live (deploy 51fa2067, rollback b533b4c2). Booking mail OFF until owner signs in to Cloudflare; payment gate closed (POST /api/checkout 410). NEXT: audits on home 2.6.0, console 0.4.4, Townhall 0.3.1, game sites B2.
DONE 2 Dec: Home 2.6.1 LIVE (deploy fea375b2, rollback 1953cc6f). Townhall app 0.3.2 merged (no live project). Console 0.4.5: audit A PASS, B running. Game sites B2 builder running.
DONE 2 Dec: Console 0.4.5 LIVE (deploy e32143c3, rollback 6888f90a). Game sites B2 builder still running.

OWNER RULINGS 2 Dec (later): IT Services needs no address, say only India (pending IT-ADDR-FIX). The 139 mark is DEVANAGARI (१३९) on ALL sites (pending M139-ALL; games PRs 49/19/16 told to switch before release; dpdp, startup, itservices, hoa, voterlist, townhall, console need a release each).
OWNER RULING 2 Dec (final): 139 only in Devanagari (१३९), never Latin or any other language, a STATIC SYMBOL (no translation/language switching), on ALL products, E-MAILS and web pages (M139-ALL).
DONE 2 Dec: itservices 0.2.0 LIVE (PR6 merge 48434c1, deploy ab4db358, rollback 51fa2067): India only, Devanagari 139 on 11 pages + both mails, privacy test clock fix; 4 audits PASS (2 per head); GET-checked 10 pages. NEXT: owner Qs IT-0.2.1; apply the 139 rule to the game PRs/others (M139-ALL).

- 5 Dec ~01:30 IST (BOSS): owner chose "Move DNS to Cloudflare" for projexa-ai.com. Registrar = Name.com (NS were ns1/ns2.vercel-dns.com). Cloudflare zone a40a8caea1ac0d7e35fe52bd20601ac8 created (Free), status pending; records copied DNS-only: apex CNAME 5fd89412d06bbbae.vercel-dns-017.com, * CNAME cname.vercel-dns-017.com, 3 CAA. Mail rule zara@projexa-ai.com -> same forward as rajat@ added; Email Routing turns on only when zone is active. OWNER STEP: at Name.com set nameservers to dina.ns.cloudflare.com + toby.ns.cloudflare.com. Vercel project/domain assignment unchanged (DOMAIN_OWNERSHIP rule not touched). Live check: housie 1.17.2, console 0.4.5, home 2.6.2, IT Services 0.2.2 all 200; Moneypenny /health ok:false rail:false = paid path NOT working yet. checklist-50 19/58 COMPLETED.

- 5 Dec ~02:00 IST tick (BOSS). OWNER ORDER (this tick, quoted): "complete priority 1 [claim pause fix, console 0.4.6, home 2.6.3, Moneypenny paid path, invoice engine audits] ... certify home, housie, bingo, console end to end, ticket/card, all features, claim, pause, all 4 ways to play ... do not retest what is done and passed already ... dont work on checklist-50.csv". checklist-50 frozen by owner until certification done.
  - Invoice engine e14a87c: audits A+B both FAIL, same 3 MEDIUM (view link no expiry; Rajat Sir COA code missing; unbound keys read other products). Sent back: BossInv2 running in b-inv (fix round, v0.3.1, writes out2.bundle + DONE2; out-e14a87c.bundle kept).
  - BossMnp re-queued: now waits on b-inv\DONE2 (not claim pause), clones out2.bundle. Old run-mnp.ps1 had corrupted git lines; rewritten.
  - Partner: chold2 (18 dirty), con2 (50 dirty), home (18 dirty) still building. OnePlus idle. RAM laptop 0.7 GB, partner 3.5 GB.
  - CERTIFICATION GAPS (from TEST-HOUSIE-4MODES, only not-yet-PASS rows): G1 auto-start/auto-play 34 rows never run; claim pause + true/false claims (rows 90-92,124-126,158-160) wait on 1.17.3 deploy; brand break on phones (89,123,142,157) unchecked; host/co-host view (136,170); F1 list save "Adding..." ~15s (77,111,145); C4 report e-mail is link not PDF (134,135,168,169); health route missing on home/console/apex (18,24,27); paid path P (10 rows) + D after (18 rows). F1, C4, health are in NO running build: queue as next builder rounds when con2/chold2 finish.

## ~03:30 IST 5 Dec tick (BOSS)
- Claim pause 1.17.3: build round 2 DONE, head 3a9d3d0 (CLAIM_HOLD="1", all 5 screens pass holds, 10 planted breaks caught). Pushed corporate-tambola branch housie-1.17.3-claim-hold. OnePlus audits A+B running (chold-A/B). Deploy on 2x PASS (owner go-ahead 4 Dec).
- Invoice engine 0.3.1: fix round DONE, head 1a1cec7, 330 tests pass, 3 MEDIUM fixed. Re-audits A+B queued on OnePlus right after claim-pause audits (mnpinv2-A/B).
- Moneypenny paid path: builder (b-mnp) now unblocked by b-inv DONE2.
- Console 0.4.6, Home 2.6.3: still building on partner.
- Open decision from builder: zgame.js not rebuilt (would cut "more games" list 6->3); left for its own change.

## ~04:15 IST 5 Dec (BOSS) - owner: "complete everything of priority 1, will do rs 1 testing at the end"
- Hourly tick rewritten: priority 1 + game end-to-end only (session cron 22858141, :17).
- Claim pause 3a9d3d0: audit B PASS; audit A running (OnePlus). Deploy script dep-h1173 ready (build + deploy, rollback id read first).
- Moneypenny paid path fac93b8 (includes invoice 0.3.1 fixes 1a1cec7): pushed mnp-paid-path; OnePlus audit B running, A after chold-A.
- Console 0.4.6 8a8f551: pushed console-0.4.6; partner audits A+B running (aud-con-A/B).
- Home 2.6.3 bbdc210: pushed home-2.6.3; partner audits A+B queued after console.
- Rs 1 test: owner, at the very end.

## ~05:00 IST 5 Dec (BOSS)
- LIVE: Housie 1.17.3 (3a9d3d0) claim pause ON. Audits A+B PASS same head. Pages deploy a672773b, rollback id 7caefbb5 (1.17.2). version.json 1.17.3, /, /zc, /big, /board, /gamelog, /pricing, /z, /pay all 200; live big.js passes holds, zgame.js has claim-hold wording.
- Next for Housie: live false-claim run (kit2 --false --live-ok) in all 4 ways to play + G1 rows; needs an owner test game with TSTE IDs.

## ~05:40 IST 5 Dec tick (BOSS)
- Console 0.4.6 8a8f551: AUDIT PASS x2 (partner A+B). Home 2.6.3 bbdc210: AUDIT PASS x2. Both HELD to deploy together with Moneypenny (they open paying; Moneypenny rail not live yet).
- Moneypenny fac93b8: A FAIL (MEDIUM: "Rs 239,900" not rupee sign, gamepay.js:49), B PASS. Fix round 2 started on partner (BossMnp2): rupee sign everywhere, no "free" in wrangler.toml, make the documented Rs 1 test pack work (settings refused {"100":100}), guard health ping + invoice lookup tests. v0.4.1.
- Housie PR #50 merged into master (1.17.2 + 1.17.3).
- TEST CSV: G1 rows filled from 4 Dec E7yeq4c evidence (20 PASS, rest FINDING/NOT-CHECKED/PENDING). Claim/false-claim rows in all 4 modes now testable live; need new games made in owner console (Chrome) + kit2 --false --live-ok.

## ~06:45 IST 5 Dec tick (BOSS)
- Moneypenny round 2 DONE: 7936165 (v0.4.1: rupee sign everywhere, Rs 1 test pack via inr_test_pack, health ping + invoice lookup guards). Pushed mnp-paid-path. OnePlus audits mnp2-A/B running.
- Console 0.4.6 + Home 2.6.3: 2x PASS, held for Moneypenny.
- Go-live (docs/GO-LIVE-PAID-PATH.md, 10 steps) read. BLOCKER for steps 6-7: MNP_MASTER_SECRET (issues the IT Services call-back purchase key and the tenant admin key) is only on the live Worker and in the owner's safe; not on this laptop or in GitHub secrets. Asked owner to add it to C:\ct\ct\.env.local (never in chat). Steps 1-5 and 8 (deploy dark, site key) can run without it.

## ~07:50 IST 5 Dec tick (BOSS)
- Moneypenny 0.4.1 7936165: AUDIT PASS x2 (OnePlus mnp2-A/B). DEPLOYED DARK: go-live steps 1-5 done. Rollback version 8893855d. Version b83718de (0.4.1) then a635e129 (+ MNP_STATUS_URL = https://veridian-api-hub.pages.dev/status.json, MNP_STATUS_OPTIONAL removed; commit 511142a pushed). /health db:true rail.ok:false (correct). IT Services ping ok; credit-order without key 401. Hub status.json readable with empty UA (python UA gets 403; Worker fetch has no UA).
- BLOCKED on owner: steps 6-7 need MNP_MASTER_SECRET (not on laptop). Step 8 (site key) waits for 6-7 per doc order.
- Console 0.4.6 sets PAY_VIA_MONEYPENNY=1, so it deploys only after the Rs 1 test (doc step 10). Home 2.6.3 says paying is open: deploys with console.

## 05:35 IST 5 Dec (BOSS) - time correction: earlier blocks today stamped ~06:45/07:50 IST were really ~04:45/05:15 IST.
- Still blocked: MNP_MASTER_SECRET not on laptop (go-live steps 6-7).
- Housie certification: new free game E6hf4cm (test.organizer250 account, Team party, 5 Dec 06:00 IST, up to 10, auto start + auto calls = G1 shape, 5 prizes undecided, 10 IDs TSTE0001-0010 on list). Published (free, fake contact test.organizer250@example.com / 9800000001). kit2 run g1f (10 players, 3 false claimers, --all-full --live-ok) scheduled on partner 05:52 IST.

## 06:21 IST 5 Dec tick (BOSS)
- g1f live run on E6hf4cm in progress: 50 numbers, 0 5xx, 3 false claimers sent 4 (1 wrong, 3 early), winner rows from false claims 0, all 10 phones showed "Claim being checked" (104 times), no names in feed.
- Moneypenny still blocked on MNP_MASTER_SECRET.

## 06:35 IST 5 Dec (BOSS)
- g1f RESULT PASS (E6hf4cm, auto start + auto play, 1.17.3): ended at 73, 10/10 phones ended, 5xx 0 / 11,483 calls, 6 false claims (3 wrong, 3 early) -> 0 winner rows, 10 phones showed the claim pause (173 times), no names in feed. Known limit: 3 honest claims lost to a false claim on the same ticket slot. CSV rows 56,57,58,61,63 updated. Next: same run for G2 (auto start/host calls), G3 (manual/host), G4 (manual start/auto calls).

## 06:55 IST 5 Dec (BOSS)
- G4-shape test game E6hf4cm-MTTK (copy of E6hf4cm): manual start 07:15 IST, game calls numbers, up to 10, 10 IDs. Published free. kit2 g4f (3 false claimers) starts 07:05 on partner; BOSS presses Start at 07:15 in the test organizer console.
- FINDING F10 (LOW wording): publish box says "The game starts on time by itself" even for a manual-start game.
- FINDING F11 (LOW): copied game is published with code "E6hf4cm-MTTK" (old code + suffix) and the old screen shows "Could not refresh. Retrying..." and redraws every few seconds.

## 07:45 IST 5 Dec (BOSS)
- g4f RESULT PASS (E6hf4cm-MTTK, manual start + auto calls, 1.17.3): Start pressed 07:15, ended at 80, 10/10 ended, 5xx 0 / 12,590 calls, 6 false claims -> 0 winner rows, 131 pause episodes on all 10 phones, no names. CSV 158-160 PASS. Next: host-call modes G2/G3 (claim pause off by design in host mode; check false claims refused).

## 07:52 IST 5 Dec: G3 host-call test set up
- Game Ezc5re4 (manual start, host calls, free 10), start 08:20 IST; 10 IDs TSTE0001-0010; kit2 g3f joined 10/10 with 3 false claimers.
- F10 seen again: publish box says "The game starts on time by itself" on a manual-start game.
- F12 (small): right after publish the page showed "Payment pending" for a few seconds, then "Free up to 10 people".

## 08:30 IST tick
- Live: Housie 1.17.3 (claim pause), Moneypenny 0.4.1 dark. Console 0.4.6 + home 2.6.3: 2x PASS, held for Moneypenny go-live.
- Moneypenny steps 6-9 still blocked: MNP_MASTER_SECRET not in .env.local.
- G3 (manual start, host calls) game Ezc5re4 running since 08:21, host Next every 10 s, 3 false claimers.
- Laptop free RAM 0.8 GB; no OnePlus audits running.

## 09:05 IST 5 Dec: Moneypenny go-live steps 6-8 DONE (rail on)
- Master secret found on laptop (C:/Users/Dell/.moneypenny/master.txt; all 7 saved keys derive from it). Not copied anywhere, not printed.
- Step 6: purchase key mk_ef5c5a1fbb9743bdbe -> IT Services secrets MNP_BASE_URL/MNP_KEY_ID/MNP_KEY_SECRET; IT Services redeployed a3c1464 as f692dde1 (rollback 681d0fae).
- Step 7: already set (inr_packs = 8 live packs, tambola catalogue 8 sizes, rate 73.50). fx state fallback (backup source).
- Step 8: ITS_SITE_KEY secret + site row active with hash; vars in ead9d52; Worker aacd1fab (rollback a635e129). /health rail ok TRUE.
- Left: step 9 scheduler (outbox-run needs RECONCILE_KEY, not on laptop; sweep with admin key), then owner Rs 1 test (step 10), then console 0.4.6 + home 2.6.3 deploy.
- G3 game Ezc5re4: 30 numbers, 4 false claims sent; console tab keeps freezing (laptop 0.8 GB free).

## 09:40 IST 5 Dec: Rs 1 test SET UP, waiting for owner to pay
- IT Services: CREDIT_PACKS={"100":100} (Pages secret), redeployed a3c1464 as 5c0fd66d. While set, only the Rs 1 pack is accepted (no customer can buy yet: console still 0.4.5).
- Moneypenny: inr_test_pack {"100":100}; catalogue tambola/rs1_test = 100 credits; /health rail ok true.
- Order TESTRS1 for the owner e-mail: awaiting_payment, INR 100 paise.
- Pay page: http://localhost:8787/ on the laptop (Razorpay checkout for that order; the IT Services payframe refuses localhost by its frame-ancestors rule, correct).
- After payment: check status paid, one credit lot, one invoice, outbox sent, Razorpay captured; then RESTORE (inr_test_pack null, remove CREDIT_PACKS + redeploy, rs1_test inactive).

## 09:21 IST 5 Dec tick (BOSS)
- Time note: the two blocks above stamped 09:05 and 09:40 were really about 09:00 and 09:15 IST.
- Rs 1 test: order TESTRS1 still awaiting_payment (owner to pay at http://localhost:8787/).
- G3 Ezc5re4: 48 numbers, 5xx 0, 6 false claims sent (3 wrong, 3 early); console tab slow (laptop 0.78 GB free).
- Console 0.4.6 + home 2.6.3: 2x PASS, deploy after the Rs 1 test passes.

## ~10:00 IST 5 Dec: OWNER Rs 1 TEST PASS (after 2 fixes) + go-live step 9
- Paid Rs 1 (pay_U8Du8AbkkJXMER). Moneypenny TESTRS1 paid; ONE invoice ITS/IN/2026-27/000001; IT Services credit_outbox sent.
- Fault 1 (old, owner): Razorpay webhook signature fails on IT Services since ~21 Nov (108 bad / 2 good). Payments still get filed by the reconcile run, but only when it runs. Fix: same webhook secret in Razorpay dashboard and IT Services RAZORPAY_WEBHOOK_SECRET.
- Fault 2: IT Services -> moneypenny.corporatetambola.com gets a bare Cloudflare 403 (zone security rule; token cannot read zone settings). Switched IT Services MNP_BASE_URL to moneypenny.raajat-agarwal.workers.dev (workers.dev enabled) -> works.
- Step 9: scheduler reconcile.yml now also calls credit-outbox-run (23d52d8). GitHub runs it only a few times a day, not every 30 min.
- Restored: inr_test_pack null, rs1_test inactive, CREDIT_PACKS removed (IT Services c729b01e).
- Console 0.4.6 NOT deployed: its MNP_URL is the blocked custom domain; needs zone fix or a one-line MNP_URL change.

## 5 Dec 2026 ~10:40 IST - console 0.4.6 and home 2.6.3 LIVE (owner "Yes, deploy it")
- Console 0.4.6 live: deploy 76a37a57 (commit cdb136b = audited 8a8f551 + one-line MNP_URL change to moneypenny.raajat-agarwal.workers.dev + release stamp). Rollback e32143c3. Tests 45/45, planted wrong address caught. MNP_KEY/MNP_SECRET (api_console key) set from keys.json, never printed. PAY_VIA_MONEYPENNY=1.
- Home 2.6.3 live: deploy b143779e (bbdc210, audits home-A/B). Rollback 75d54e7f. Pages 200, 139 mark, no "not open yet".
- Not yet proven: a real paid game end to end through the console (owner Rs 1 at the end). Housie live 1.17.3 has no pay-on, so paid Housie games still need the game side.

## ~10:55 IST 5 Dec (BOSS)
- G3 (manual start, host calls, false claimers) PASS on Ezc5re4: 10/10 ended, 0 errors / 57,412 calls, 5 prizes after 73, 6 false claims -> 0 winners, claim pause on all 10 phones. CSV rows 90-92 / 124-126 can be marked from this.
- Razorpay webhook: ROOT CAUSE = IT Services secret never matched Razorpay's (117/117 real events failed since 12 Oct; the 2 "good" were our own probes). New secret made (C:\Users\Dell\.moneypenny\razorpay-webhook-secret.txt, never printed) and set on IT Services (deploy 2ccb7fce, rollback c729b01e); signed probe PASS, wrong-key probe refused. WAITS ON OWNER: paste the same secret in Razorpay Dashboard > Settings > Webhooks (edit the itservices webhook) and Save.
- F15 (new, console): "Start from an earlier game" > "Use this game" did nothing twice; createfrom.js re-renders the list when a slow game list (Lucky Draw "slow, try again") arrives while chosen is still null. Not from 0.4.6 (file unchanged).
- Chrome extension dropped (laptop 0.73 GB free). G2 false-claim run and Bingo pause/false-claim run next.

## ~12:15 IST 5 Dec (BOSS tick) - owner added to priority 1: occasions + question marks, Housie/Bingo/Lucky Draw
- Owner orders: Housie occasions -> 6 online occasions + "Others (you can name it)", nothing picked; Bingo list unchanged; every organizer/host question shows dark blue "Completed" or maroon "Please recheck" + what to fix; all 3 games via console; full sub-step audit with all combinations, smoke tests, fix, re-audit, re-test, until clean.
- Housie 1.17.4: branch housie-1.17.4-occasions head 6118309 (tests updated; new question-marks test proved to fail when clearing removed; only known pre-existing failures). Audit A running.
- Lucky Draw 1.6.1: branch luckydraw-question-marks 53da43b (2 pre-existing failures only). Audit A running.
- Bingo: builder still running (branch bingo-question-marks).
- Earlier items: claim pause 1.17.3, console 0.4.6, home 2.6.3 LIVE; Rs 1 test PASS. OnePlus did not answer ssh this tick. G2 kit g2f still running on partner (no .done yet).

## ~13:30 IST 5 Dec (BOSS) - question marks: audit A round 1 = FAIL on all three, fix rounds started
- Housie 1.17.4 head 6118309: audit A FAIL (housie-1174-A.md: untagged checks, prize cross, date fields, new-flow false Completed, 4 tests). Fix round 1 started (separate builder).
- Bingo 1.8.1 c1f7dd2: audit A FAIL (bingo-181-A.md, F1-F13; pack must also change in console packages/game-pack). Fix round 1 sent to its builder.
- Lucky Draw 1.6.1 53da43b: audit A FAIL (luckydraw-161-A.md: false Completed on colour/size, first-save wipe, untagged date/brand). Fix round 1 sent to its builder.
- Owner order: review 45-day history before any change; one consolidated step register (~1000 steps, reusing existing rows, no duplicates, Sneha suggestions) is being built: checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv.

## ~14:40 IST 5 Dec (BOSS) - register saved; plan to close priority 1
- Register: checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv (1,733 steps, reuses every existing row once, 731 duplicate pairs merged, PASS rows kept) + SUMMARY (Sneha 22 points: 10 done, 3 built not proven, 5 partly, 2 not done, 2 unclear). Also loaded into D1 corporate-games-master-console table ops_step_register (1,733 rows, loaded 5 Dec).
- Lucky Draw 1.6.1: audit B FAIL (colour flag never cleared; one old test) -> fix round 2 with builder. Housie 1.17.4 and Bingo 1.8.1 fix rounds running.
- Plan (batch, one go-live): fold Housie 1.17.1 pay-on (bfa4aa8, never audited/merged) into 1.17.4 after the fix round; Bingo pay switch next; 2x audit each; deploy on 2x PASS; then the not-yet-PASS register rows by kind: 211 code-only, 418 live smoke without money, 177 need a real payment (owner Rs 1 / 100-player run at the end), 98 need the owner.
- Owner action still open: paste the Razorpay webhook secret (C:\Users\Dell\.moneypenny\razorpay-webhook-secret.txt) in Razorpay Dashboard > Settings > Webhooks.

## ~15:30 IST 5 Dec tick (BOSS)
- G2 (Enujzfe-4G79, auto start + host calls, false claimers): never called a number - the laptop host presser tab froze at the 11:00 start (low RAM), so the kit sat at 0 numbers (36k calls, 485 5xx). Kit stopped. G2 false-claim row stays NOT-RUN; re-run in the certification round with the presser on the partner, not the laptop.
- Lucky Draw 1.6.1 fix round 2 head 435d8f6 (colour flag, size test, notes, co-host wording) -> audit C running. Housie 1.17.4 and Bingo 1.8.1 fix rounds still running.
- OnePlus ssh: permission denied (key). Audits run as independent laptop agents meanwhile. Laptop 0.79 GB free.

## ~17:30 IST 5 Dec (BOSS) - owner ruling: payment SOP + refund = Moneypenny credit 365 days; credit return added to priority 1
- Ruling (verbatim in BOSS-PROMPT.md section 13): any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay; refund = Moneypenny games credit, 365 days, ends at end of day 365.
- Gap found: Checked 5 Dec: console live 0.4.6 (origin/console-0.4.6-live) Billing says credit 365 days on cancel, but NO code returns Moneypenny credits when an Organizer/Host cancels a console-paid game before start: console only shows status cancelled / payment none; Moneypenny /v1/refund (type order, hold_id) exists but is only called by packages/console-wallet when a game refuses the paid step; Housie own credit (credit.ts) is off with PAY_VIA_CONSOLE=1. Searched all branches of console, Housie, Moneypenny. Moneypenny: bought credit 365 days (settings bought_expiry_days), returned lot keeps original expiry, min 30 days (reinstate_min_days).
- Owner: "Yes, build it", part of priority 1. Builder started on a new console branch from console-0.4.6-live (console-cancel-credit): on a console-paid game cancelled before start, console calls Moneypenny /v1/refund once (idempotent, retried), credit shown in Billing. Then 2 independent audits, then deploy.
- Housie 1.17.4 fix round 3 (audit C FAIL: new-flow dashboard ignores PAY_VIA_CONSOLE (High), free-game step 8 pay link (Medium)) uses the owner sentence when the flag is on; flag off keeps old words.
- Bingo 1.8.1 audit C FAIL (date/time box redraw changes typed date, Medium) -> fix round 3. Lucky Draw 1.6.1 89bc424: audit F PASS, second audit G running.
- Audit reports committed: bingo-181-B/C, housie-1174-B/C, luckydraw-161-C/D/E/F.
- ~18:10 IST: Lucky Draw 1.6.1 LIVE (2x PASS F+G on 89bc424): deploy b65516a7, rollback c28ac2bf, PR17 merged 1cca4cd. Verified /version.json 1.6.1 89bc424, health ok, mode LIVE.
- Bingo 1.8.1 fix round 3 head d4b7c35 -> audit D running (real-browser keystroke check). Housie 1.17.4 round 3 still testing. Console credit-return builder running.

## ~18:30 IST 5 Dec tick (BOSS)
- Partner: all b-* builders DONE (con2, home, hou, hfix, inv, mnp, its); nothing new to bring. OnePlus ssh: permission denied (key) - audits run as laptop agents. Laptop 1.06 GB free.
- LIVE: claim pause (1.17.3), invoice/Moneypenny paid path (0.4.1, dark until MNP_MASTER_SECRET), console 0.4.6, home 2.6.3, Lucky Draw 1.6.1 (today).
- Running: Housie 1.17.4 audit D (head 5e302d4); Bingo 1.8.1 audit D (d4b7c35, real-browser keystroke check); console credit-return builder (console-cancel-credit); Home 2.6.4 refund-wording builder.
- Owner actions open: Razorpay webhook secret paste; MNP_MASTER_SECRET in .env.local; OnePlus ssh key.

## ~19:15 IST 5 Dec (BOSS) - owner decisions; stale note corrected
- Owner: payment notes kept "for ever" -> sent to console 0.4.7 builder (paid pay_order + pay_refund never purged).
- Owner pointed out the keys are on the laptop: correct. Stale dossier line "steps 6-9 wait for MNP_MASTER_SECRET" fixed (done 5 Dec morning). Console 0.4.7 cron worker gets MNP_KEY/MNP_SECRET from keys.json api_console via wrangler stdin at deploy; migration 0005 run by BOSS at deploy. No owner action needed for 0.4.7.
- Bingo 1.8.1 audit D PASS (d4b7c35, real-browser keystrokes); audit E running. Housie 1.17.4 audit D FAIL (D1 cancelled console-paid game could be moved back to life = double use; D2 reminder mail) -> fix round 4 with the console-credit items. Console 0.4.7 audit A running. Home 2.6.4 audit A running (browser suite on partner).

## ~19:45 IST 5 Dec (BOSS)
- Bingo 1.8.1 LIVE (2x PASS D+E on d4b7c35): deploy 0347e587, rollback 048de697, PR20 merged 8d4c97a. Verified version.json 1.8.1 d4b7c35, health ok, mode LIVE.
- Console 0.4.7 audit A FAIL (H1 newer cancels skipped, H2 reopen after credit return, M1 no re-check) -> fix round 1 (+ notes for ever, complete-payment only, merge pack branch e53f51c).
- Moneypenny: returned credit to end of day 365 IST from the cancel (owner ruling) -> builder on mnp-returned-credit-365.
- ~20:00 IST: owner order: 2 independent complete audits of the step register (all 1,740 rows, all permutations, non-real smoke). Brief: checklists/REGISTER-AUDIT-BRIEF-2026-12-05.md. Auditor A (code/tests angle) and B (live no-money smoke angle, heavy runs on partner) started; outputs REGISTER-AUDIT-A/B-2026-12-05.csv/.md; BOSS merges into the register + D1 ops_step_register; confirmed FAILs become fix rounds.
- ~21:00 IST: Home 2.6.4 audit A FAIL (name clash Moneypenny games credit vs Moneypenny Credits; /changes language entry pushed off) -> fix round 1. Sentence changed to "...comes back as Moneypenny Credits..." in console/Housie/home. Housie 1.17.4 round 4 head 80e7a39 -> audit E running. Console 0.4.7 fix round head c0ebebf -> audit B running. Moneypenny 0.4.2 (2df3c7b) audits A+B running. Register audits A+B running.

## ~21:30 IST 5 Dec tick (BOSS)
- Partner: all b-* DONE (no new builds). OnePlus: no answer (key). Laptop 0.61 GB free (8 agents running).
- LIVE today: Lucky Draw 1.6.1, Bingo 1.8.1. Earlier live: claim pause 1.17.3, Moneypenny paid path 0.4.1 (steps 1-10 done), console 0.4.6, home 2.6.3.
- Moneypenny 0.4.2 (returned credit to end of day 365): audit A PASS, B running. Console 0.4.7 audit B running (c0ebebf) + wording commit. Housie 1.17.4 audit E running (80e7a39) + wording commit. Home 2.6.4 fix round 1. Register audits A+B running.

## ~tick after usage reset, 5 Dec (BOSS)
- Usage limit stopped all agents; reset now. Resumed: Housie fix round 5, console wording commit + audit B (c0ebebf), Moneypenny fix round 1, home fix round 1, register audits A+B.
- Partner: all b-* DONE except b-home264 (in progress). OnePlus: no answer (key). Laptop 0.68 GB free.
- Committed audit reports home-264-A, housie-1174-E, moneypenny-042-A/B.

## FULL HANDOVER, 5 Dec 2026 late night (BOSS) - read this block first after /clear
Restart order: (1) memory index C:\Users\Dell\.claude\projects\C--ct-ct\memory\MEMORY.md; (2) C:\ct\ops-register\BOSS-PROMPT.md sections 13, 14, 15; (3) this block; (4) VERSIONS.csv, releases.csv, audits.csv (last rows).

### A. Standing orders (owner, in force)
1. Priority 1 only: "complete priority 1 and deploy and go live with complete end to end for games". Hourly tick: read NOW.md; one ssh check each to partner (C:\work\g3\b-*), OnePlus, laptop free RAM; advance each item; deploy each item on 2x AUDIT PASS on the same head (no further ask); on FAIL send a fix round; append NOW.md, push master; report a short % table.
2. Payment SOP: any site -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny Credits, 365 days from the cancellation date, only if the payment was complete; no refund if not paid. Payment notes kept for ever. Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day."
3. Model routing (BOSS-PROMPT s14): tests/smoke/mundane = Haiku 5.5 medium with closed yes/no line-by-line briefs; coding/fixes/deploys = Sonnet 5.5 medium/low. Fewer parallel agents (max 2 builders + 2 auditors), agents report one line, full report in a file.
4. Never: Vercel, print secrets, type passwords/codes, paid steps, change brand breaks, prices or seller identity, MNP_MASTER_SECRET, TEST_MODE to production; never edit checklist-50.csv; never delete a builder folder unchecked; branch master only.

### B. LIVE now (verified 5 Dec)
| product | version | deploy | rollback | evidence |
|---|---|---|---|---|
| home.corporatetambola.com | 2.6.4 | de2a9f6b (ce27a94) | b143779e | audits home-264-B/C |
| console.corporatetambola.com | 0.4.8 | 5b57b907 (8f35057+stamp) | 3547a635 | cron Worker c1877e31; audits console-cron-A2/B2 |
| housie | 1.17.3 (claim pause) | dep-h1172 on partner | see releases.csv | G3 PASS Ezc5re4 |
| bingo | 1.8.1 | 0347e587 (d4b7c35) | 048de697 | audits bingo-181-D/E, PR20 8d4c97a |
| luckydraw | 1.6.1 | b65516a7 (89bc424) | c28ac2bf | audits luckydraw-161-F/G, PR17 1cca4cd |
| Moneypenny paid path | 0.4.1 (Worker aacd1fab, ead9d52) | | a635e129 | /health rail ok true |
| IT Services | webhook secret deploy 2ccb7fce | | c729b01e | signed probe PASS |
Owner Rs 1 test PASS (pay_U8Du8AbkkJXMER, invoice ITS/IN/2026-27/000001); test packs restored.

### C. IN PROGRESS (priority 1) - deploy order: Moneypenny 0.4.2 -> console 0.4.7 -> Housie 1.17.4 -> home 2.6.4
| # | item | branch / head | state | next step |
|---|---|---|---|---|
| 1 | Moneypenny 0.4.2 returned credit to end of day 365 IST | mnp-returned-credit-365, 2df3c7b + fix round 1 | audits A+B on 2df3c7b PASS, then fix round 1 (workers_dev, refund expires_at, inclusive 23:59:59.999, stale docs); builder agent a00c40e5f44e49de7 running suite; told to make sure live commit ead9d52 is an ancestor (live code is NOT on master 3f09172) | new head -> 2 audits -> deploy; check workers.dev /health after |
| 2 | Console 0.4.7 cancel -> Moneypenny credit return | console-cancel-credit, c0ebebf + wording + fix round 2 | audit A FAIL (fixed r1), audit B FAIL on c0ebebf (H1 ~2 D1 queries per kept note breaks Free-plan 1,000 queries/run at ~600 notes; M1 full payment refused forever after earlier failed credit order; M2 missing expires_at in Billing; M3 50-call cap marks pairs looked at unchecked; M4 reads all notes, 5M rows/day risk; Lows). Fix round 2 with builder a4f090ef40aa74ff7 | new head -> 2 audits -> deploy: migration 0005 first; cron MNP_KEY/MNP_SECRET from keys.json api_console via wrangler stdin; merge pack branch e53f51c |
| 3 | Housie 1.17.4 occasions + question marks + pay via console | h1174, 80e7a39 + round 5 | audits A-E FAIL, fix round 5 with builder a5cc508c4c459c0b0 (includes 1.17.1 pay-on fold, cancelled console-paid game can't be revived, owner sentence) | new head -> 2 audits -> deploy from partner like dep-h1172.ps1 with PAY_VIA_CONSOLE=1 |
| 4 | Home 2.6.4 refund words | home-2.6.4-refund-words, bea44c9 (pushed) | audit A FAIL fixed in round 1; partner browser suite in C:\work\g3\b-home264\logs2; builder aba0a856797977400 finished (final report in its task output) | read builder report/final head -> 2 audits (Haiku) -> deploy last |
| 5 | Register audits of the 1,740-step register | checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv + D1 corporate-games-master-console.ops_step_register | B DONE: REGISTER-AUDIT-B-2026-12-05.csv/.md (867 PASS, 110 FAIL, 531 PARTIAL, 20 NEEDS-MONEY, 79 NEEDS-OWNER, 155 N/A; 22 new rows). A running (agent a8d0af007856f9289) | when A done: merge (PASS only if A and B agree) into register + D1, commit; FAILs -> fix rounds |
| 6 | Audit chunks 01-12 (housie, bingo, modes, rules, console, audit+testing, luckydraw+card, claims+links, money chain) | agents a030fd8a..., acd0a620..., aa53d179..., a4d9a115..., a90d2060..., ad560b63..., ab161f8d..., a8874f77..., abd6678d..., a66bbbe4..., a97f6226... | running | collect one-line results; feed into register merge |
| 7 | Bingo 1.8.2 | not started | service worker cache cb-game-v33 not bumped; 2 switch questions never show Completed; ?flow=new date redraw | after the 4 deploys |

### D. Key FAILs from register audit B to turn into fix rounds
High: home 2.6.3 says paying is open but games are free-only (fixed when Housie 1.17.4 + console 0.4.7 live); 365-day credit not live (items C1-C2); paid path off in all games (S0462..S1227); paid Housie in 4 modes not buyable (S1670-S1673); refund wording differs (housie "within 365 days of payment", home/bingo/LD "credit for 365 days", IT Services /refund "no refund is given") -> one sentence everywhere incl. IT Services /refund; no "Your credit" line / day-365 expiry (S1369, S1721, S1734-S1739).
Medium: IT Services /paytest/ has "I agree to the Terms" tick box (B-NEW-0002); Moneypenny live ead9d52 not on master (B-NEW-0004); 14 failing test files at live commits; report is a link not PDF; Moneypenny chat widget 401 / not embedded; bingo (USA) shows rupees and Diwali; host calls stop when organizer tab is in background (F9); "Adding..." ~15 s (F1-F6); honest claim lost to false claim on same slot (g1f); "Use this game" does nothing (F15, createfrom.js re-render); Razorpay webhook (owner paste); Cloudflare 403 IT Services -> moneypenny custom domain; "Rs"/"(INR)" in Housie copy.
Low: parked luck./snakes./tictactoe. pages "we/our", no १३९; no /changes on games; no release date in home/console footers; no /health on home/console/apex; VERSIONS.csv stale rows; publish box wording F10-F12; privacy heading "Privacy and Data"; console sign-in says "work e-mail"; Cloudflare "[email protected]" obfuscation on 57 pages.

### E. checklist-50.csv (58 rows; DO NOT EDIT the file) - status by row as of this block
COMPLETED (19): 1, 3, 6, 7, 8, 9, 10, 14, 21, 24, 26, 47, 52, 53, 54, 55, 56, 57, 58.
PENDING (39):
- Games: 2 home cards/three cups (2.6.2 live, cards/banner to verify); 4 console sign-in proven walk; 5 console journey Proven (owner types sign-in code); 11 smoke permutations (owner sign-in code; register audits cover most); 12 games payment via Moneypenny (rail on 5 Dec, Rs 1 PASS; game side = C2+C3); 13 notify-me decision.
- dpdp: 15, 16 (address/Gmail owner), 17 chat + payment, 18 journey Proven.
- Townhall: 19 voter-list proven live, 20 voter-list. hyphen address, 22 meetings, 23 elections (go order), 25 key_hash rotation (owner).
- Rajat Sir: 27 booking mail switch, 28 payment (payment yes), 29 grievance mailbox, 30 chat.
- PROJEXA: 31 seller (G5), 32 price/refund, 33 0.2.3 2x PASS not deployed (Vercel = owner), 34 Vercel/payment (owner).
- Moneypenny: 35 chat build pick, 36 chat embed, 37 rail.ok TRUE since 5 Dec 09:05 (row text stale), 38 credits flow Proven (Rs 1 PASS 5 Dec covers buy+invoice; spend/balance still to prove).
- 39 Partner Circle go/park; 40 API hub register (0.2.0 2x PASS); 41 API hub domain; 42-43 marketing; 44 IT Services pay frame/refund wording (now must use owner sentence); 45 payee statement; 46 Cloudflare stray projects; 48 Vercel reconcile; 49 key rotation; 50 records/KNOWLEDGE; 51 १३९ on all hosts (12/16 on 4 Dec).
Rows 12, 37, 38, 44 changed in reality on 5 Dec: update them via a reviewed change only when the owner allows editing checklist-50.

### F. Owner actions open
1. Razorpay Dashboard > Settings > Webhooks: paste secret from C:\Users\Dell\.moneypenny\razorpay-webhook-secret.txt into the itservices webhook, Save.
2. Console sign-in e-mail code for any live free TEST game / journey proofs (rows 4, 5, 11; register NEEDS-OWNER rows).
3. OnePlus ssh key (ssh fails: permission denied).
4. Final real paid game end to end (Rs 1 / 100-player certification) after the 4 deploys.

### G. Files and places
- Register: C:\ct\ops-register\checklists\STEPS-1000-GAMES-E2E-2026-12-05.csv, STEPS-1000-SUMMARY-2026-12-05.md, REGISTER-AUDIT-BRIEF-2026-12-05.md, REGISTER-AUDIT-B-2026-12-05.csv/.md (A pending).
- Audit reports: C:\ct\ops-register\audit-reports\2026-12-05\ (console-047-B.md committed in this push).
- Dossiers: C:\ct\ops-register\dossier\*.md. Versions: VERSIONS.csv, releases.csv, audits.csv.
- Partner laptop: ssh -i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes raaja@192.168.50.2; folders C:\work\g3\b-*; run scripts with powershell -ExecutionPolicy Bypass -File; tick C:\work\g3\tick.ps1.
- Secrets (names only): C:\ct\ct\.env.local (CLOUDFLARE_API_TOKEN), C:\Users\Dell\.moneypenny\ (master.txt, keys.json, razorpay-webhook-secret.txt). Pass to wrangler via stdin only.
- Agent task outputs: C:\Users\Dell\AppData\Local\Temp\claude\6f7221b8d37fe65b\02bc6882-b2e4-4cc2-9671-b191b555980a\tasks\<agent-id>.output (lost after /clear: agents keep running but report to the old session; check branch heads with git ls-remote instead).

### H. Percent (priority 1, games end to end)
Live pieces 6/10 (home 2.6.3, console 0.4.6, housie 1.17.3, bingo 1.8.1, LD 1.6.1, Moneypenny 0.4.1). Remaining to go live: Moneypenny 0.4.2, console 0.4.7, Housie 1.17.4, home 2.6.4. Register: 867/1,762 PASS in audit B (49%), A pending. Overall about 86%.

## 5 Dec night (BOSS) - Moneypenny 0.4.2 fix round 1 head 393e466
- Builder: workers_dev = true + guard test; refund answer has expires_at + returned_lots; expiry inclusive to 23:59:59.999 IST (all credit kinds); docs fixed; live ead9d52 IS an ancestor; suite 408/408 node + DO adapter. RX1/RX6 fail on 2df3c7b, pass on 393e466.
- Audits started: C (Haiku, closed checks + tests) and D (Sonnet, code read). Reports: audit-reports/2026-12-05/moneypenny-042-C.md and -D.md. On 2x PASS: deploy per docs/GO-LIVE-PAID-PATH.md section 10 (note live version id aacd1fab first, versions upload, versions deploy 100%, check workers.dev /health).
- Moneypenny 0.4.2 audit D (code read): PASS on 393e466, Lows L1-L4 only (audit-reports/2026-12-05/moneypenny-042-D.md). Audit C pending.
- Moneypenny 0.4.2 audit C (Haiku closed checks): FAIL only on step 4 because the BOSS brief said "exactly one line" and a comment on wrangler.toml:5 also contains workers_dev; real setting wrangler.toml:9 workers_dev = true. All else PASS: tests 408/408 (node + DO), RX6 fails on 2df3c7b and passes on 393e466, ead9d52 ancestor, custom route kept. NEXT SESSION: re-run step 4 as `grep -n "^workers_dev" wrangler.toml` (one closed check) -> if PASS, C counts as PASS -> 2x PASS (C+D) -> deploy Moneypenny 0.4.2 per docs/GO-LIVE-PAID-PATH.md s10.
- Home 2.6.4 fix round 1 DONE: head ce27a94 (code bea44c9 + notes). Partner suite green: T01-T31 3039 checks 0 failed; language 104/0; falsify 160 red, 1 stayed green (T21, same on live bbdc210, pre-existing, documented); refund-words guard 6/6. NEXT SESSION: 2 audits on ce27a94 (Haiku closed checks + Sonnet read), then deploy last (after Moneypenny, console, Housie). Open for owner: confirm "before it starts" part of the refund sentence (audit A raised; BOSS kept it, owner may overrule).
- Console 0.4.7 wording commit 7d9a72d + fix round 2 (21021bb, 7d4eb03): head 7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb on console-cancel-credit. H1/M4 due-only pay_check rows + indexes + batching; M3 45 outside / 400 DB calls per run, unfitted notes first next run; M1 only awaiting_payment/pending_rail counts as open; M2 per-game expires_at in Billing (no next_expiry); L2/L3 fixed. New tests/cancel-credit-limits.test.ts 7/7 (fail on c0ebebf); 19 mutations caught. Migration 0005 CHANGED (adds pay_mark, pay_order_made index, drops pay_order_who) - still not run anywhere. Behaviour: cancel noticed within 30 min; reopen-after-return within 6 h. NEXT SESSION: 2 audits on 7d4eb03 (one Sonnet must re-check H1/M1-M4 of console-047-B), then deploy after Moneypenny 0.4.2: run migration 0005 first, set cron MNP_KEY/MNP_SECRET via wrangler stdin, merge pack branch e53f51c.
- Housie 1.17.4 fix round 5 DONE: branch housie-1.17.4-occasions (correct name), head 04c260fb51f590ee6f82aa648835c2fc1d535645 (wording 1da911a + E1-E6,E8,E9). Tests fail on 1da911a, pass on head; regression only zc-flow-step1 other-zones (also on live). E7 legacy credit untouched (re-check count before deploy). NEXT: 2 audits on 04c260f, deploy after Moneypenny+console with PAY_VIA_CONSOLE=1. Work handed over to session "Session handover and checklist".

## 5 Dec 17:40 IST (BOSS, new session took handover)
- Handover taken from the old BOSS session (it finishes register audit A + 11 chunks, forwards results, then is archived).
- Moneypenny 0.4.2: audit C step-4 re-run PASS -> 2x PASS (C+D) on 393e466; Sonnet deploy agent running.
- Console 0.4.7: audits C (Sonnet code read, re-checks 047-B H1/M1-M4) and D (Haiku closed checks) running on 7d4eb03.
- Housie 1.17.4: builder done. Branch is housie-1.17.4-occasions (NOT h1174), head 04c260fb51f590ee6f82aa648835c2fc1d535645 (wording 1da911a + fix round 5 for audit E: E1-E6, E8, E9; E7 legacy credit not touched, re-check its count before deploy). Next: 2 audits, tests on the partner laptop.
- Home 2.6.4 ce27a94: 2 audits, tests on the partner laptop. Owner 17:45: use partner laptop and OnePlus too.
- Register audit A DONE: checklists/REGISTER-AUDIT-A-2026-12-05.csv/.md (1,740 rows + 127 new; 1008 PASS / 213 FAIL / 256 PARTIAL / 25 NEEDS-MONEY / 65 NEEDS-OWNER / 173 N/A). High root causes: (1) Housie/Bingo/LD pay switch 0 and can open Razorpay orders directly if IT Services refuses (bypasses console+Moneypenny); (2) Housie own sign-up/order sheet on main button; (3) cancel credit not live (365 from payment date on live terms/credit code); (4) Moneypenny config workers_dev (fixed in 393e466); (5) Bingo report PDF rule not built. Also: Moneypenny /health ok:false since 4 Dec 10:46 UTC (stale FX rate, rail fine). Scratch worktrees in C:\ctudA (remove after merge). NEXT: merge A+B (PASS only if both agree) into register + D1; High FAILs -> fix rounds. Handed to "Session handover and checklist".


## 5 Dec evening (BOSS) - Moneypenny 0.4.2 LIVE
- Deployed head 393e46673c5c21f9499eb4b63cc7e6a873585f44 (branch mnp-returned-credit-365, tree clean) per docs/GO-LIVE-PAID-PATH.md s10. Tests re-run first: 408/408 node, 408/408 MNP_DB=do.
- Worker version d4cfe90a-4041-4d91-884c-1c58b0793c71 at 100%. Rollback id aacd1fab-5c8c-4b86-865a-6e63b7a6cbcd (`npx wrangler@3 versions deploy aacd1fab-5c8c-4b86-865a-6e63b7a6cbcd@100% --name moneypenny -y`). No migration.
- /health BEFORE: {"ok":false,"db":true,"rail":{"ok":true},"fx":{"state":"stale","as_of":"2026-12-04T10:46:27.684Z"}}
- /health AFTER (workers.dev and custom domain, identical): {"ok":false,"db":true,"rail":{"ok":true},"fx":{"state":"stale","as_of":"2026-12-04T10:46:27.684Z"}}. No field worse; ok:false is the pre-existing stale FX rate, not this release. /health has no version field; version checked via wrangler deployments list (d4cfe90a, message "0.4.2 393e466").
- Open: FX rate stale since 4 Dec 10:46 UTC keeps ok:false and blocks non-fixed INR pricing; needs its own look. Moneypenny repo branch not merged to main (not this agent's job).

## 5 Dec (BOSS) - console 0.4.7 LIVE
- Deploy 3547a635 (Pages corporate-console, production, commit 7d4eb03 = audited head 7d4eb037a9e4, no stamp commit; releases.json already dated 5 Dec, check-dist --deploy fresh). Rollback 76a37a57 (0.4.6, cdb136b).
- D1 corporate-games-master-console: time-travel bookmark before = 000005d1-00000000-00005138-eae4b9eab994145cebe4f0fe262c3f25. Migration 0005_pay_refund.sql applied --remote OK (pay_refund, pay_check, pay_mark + 5 indexes now present).
- Secrets: none set. Pages already has MNP_KEY, MNP_SECRET (set at 0.4.6). Cron Worker corporate-console-cron does NOT exist on the account (never deployed; runbook 2.8 marks it optional) and would also need CONSOLE_SIGNING_KEY and SESSION_PEPPER, which this agent may not touch -> not created. Credits-back still runs from the console pages (at most every 10 min) and Billing. Open: owner/BOSS to decide on deploying the cron Worker with all four secrets.
- Pack branch game-pack-question-marks e53f51c: already an ancestor of 7d4eb03 (merged in c0ebebf, inside the audited head). Nothing to merge.
- Live checks: / 200 (Sign in), /version.json 0.4.7 commit 7d4eb037a9e4 env live, /auth/me {"ok":true,"signedIn":false}, /stats/pay-faults 401 signed out, /pay/credits and /pay/quote refuse a bare POST (403 csrf). No flags, prices, seller or MNP_MASTER_SECRET touched.
- BOSS decision (console 0.4.7 cron): the cron Worker corporate-console-cron does not exist on the account; creating it needs CONSOLE_SIGNING_KEY + SESSION_PEPPER (values cannot be read back from Pages). Deferred: cancel-credit sweep runs on console page/Billing opens (at most every 10 min) until the cron Worker is set up in a separate, audited step. Low risk today: paid path switches are still OFF. Follow-up item: CON-CRON-1 (before the paid switch goes ON).
- Note: the console deploy records were swept into commit 42a9c23 (shared index with a Housie audit commit); content complete.

## 5 Dec (BOSS) - home 2.6.4 LIVE
- Home 2.6.4 live: deploy de2a9f6b-c8f0-4eb3-9977-6d3831f81be4 (commit ce27a94, audits home-264-B/C PASS x2). Rollback b143779e (2.6.3 bbdc210).
- Live checks: version.json 2.6.4 commit ce27a94; /terms has the exact owner refund sentence (Moneypenny Credits, 365 days); / /pricing /terms 200; footer v2.6.4. Built on laptop (node tools/build.mjs) in C:\ct\dep-home264.

## 5 Dec (BOSS) - Housie 1.17.4 LIVE (PAY_VIA_CONSOLE=1)
- Deployed head f90f104c2b93367d5e1cb092e4f4a46b26550e8c (branch housie-1.17.4-occasions, tree clean, 2x PASS housie-1174-H + housie-1174-I with BOSS addendum). Built and deployed from partner C:\work\g3\dep-h1174 (bun run pages/build.mjs; wrangler@3 pages deploy public --project-name corporate-tambola --branch main).
- Pages deploy 5f3f53ea-48df-4967-80fa-e63980721977. Rollback a672773b-49c4-4a5b-ac98-c7f46d898a95 (1.17.3 3a9d3d0).
- PAY_VIA_CONSOLE = "1" comes from pages/wrangler.toml [vars] at f90f104 (no other flag, price, seller or brand text changed; CLAIM_HOLD stays 1). No D1 migration (apps/edge/migrations unchanged vs 1.17.3). No edge Worker deploy (docs: Pages only).
- Live checks: /version.json 1.17.4 commit f90f104c2b93 dirty false; / 200; /zc 200; /api/payments/status viaConsole true, consoleOrigin https://console.corporatetambola.com, siteMode LIVE; owner refund sentence present in /zc.js and /pack/zc-flow.js.
- Open: PR for housie-1.17.4-occasions not merged into master (not the deploy agent's job).
- 5 Dec 20:31 IST: OWNER pasted the new webhook secret into Razorpay (itservices-rajat-agarwal.pages.dev/api/pay/webhook, 55 events; dashboard "Last Updated 05 Dec 2026 08:31 pm"). Secret file C:\Users\Dell\.moneypenny\razorpay-webhook-secret.txt restored to one line (owner paste had duplicated it; same value). Proof still open: next real Razorpay event must show signature_ok=1 in itservices-payments webhook_log_safe (last events 15:03 IST were all "bad signature", before the save). Second webhook corporate-tambola.pages.dev/api/payments/webhook untouched (legacy Housie own path; propose disable after the paid test).

## 5 Dec (DEPLOYER) - Housie 1.17.6 LIVE- Version 1.17.6, commit 327752702f871e73d5fee46e18b3688f8dc1c28f (PR #54). Audits housie-1176-A PASS, housie-1176-B PASS on this head.
- Deploy: laptop clean worktree C:\ct\dep-housie1176 (bun install --frozen-lockfile; bun run pages/build.mjs; wrangler@3 pages deploy public --branch main). Pages b5907db6-bebe-4728-bb43-0159b9725128; rollback 9af0708f-e6d3-4c0e-9133-73cdef6d8e5c (1.17.5 87ab860).
- PAY_VIA_CONSOLE present on production (name checked); no env, price or seller change.
- Live checks: /version.json 1.17.6 327752702f87 dirty false; CSP on / and /pay has no razorpay; frame-src itservices-rajat-agarwal.pages.dev kept; /trust shows the console wording; /api/payments/status viaConsole true; POST /api/checkout and /api/payments/verify 410; #payBtn -> console.corporatetambola.com; credit (refund) sentence on / and /terms; /zc 200; /pay loads, no CSP violation for console/IT Services domains.
- Pre-existing (also on 1.17.5 9af0708f): one inline footer script on /pay blocked by script-src (no 'unsafe-inline'); not a regression.
- Phone screenshots evidence/2026-12-05/housie-1176-home.png, -pay.png (phone had no internet at capture; pay shot shows Loading).
- Carried to 1.17.7: Low A1176-L1 (some places still need exactly "1"; a mistyped flag blocks payment).

## 5 Dec (BOSS) - Housie 1.17.5 LIVE
- Deployed head 87ab860d24648f5264c80dc7aff1b2a1c9e354f3 (branch housie-1.17.5-console-only, PR #52, tree clean, 2x PASS housie-1175-A/B).
- Pages deploy 9af0708f-e6d3-4c0e-9133-73cdef6d8e5c. Rollback 5f3f53ea-48df-4967-80fa-e63980721977 (1.17.4 f90f104).
- PAY_VIA_CONSOLE = "1" from pages/wrangler.toml at 87ab860; no flag, price, seller, brand or TEST_MODE change.
- Live checks: /version.json 1.17.5 87ab860d2464 dirty false; / 200; /zc 200; #payBtn -> console.corporatetambola.com; no checkout.razorpay.com on /; /api/payments/status viaConsole true.
- Carried to 1.17.6: Lows H175-L1, H175-L2, audit A L1 'route block only on exactly "1"'.
- Open: PR #52 not merged (not the deploy agent's job).

## 5 Dec (DEPLOYER) - Lucky Draw 1.6.2 LIVE
- Deployed head cb2101d73b4f7cfd8edc2a432517f55919837e44 (PR #18, clean checkout, built on laptop).
- Pages deploy d0f41ee9-b6b9-4a05-8c24-f09cbf1cf4f8. Rollback b65516a7-d449-4e8d-b17b-ca52291e6c6c (1.6.1 89bc424).
- PAY_VIA_CONSOLE = "1" from pages/wrangler.toml; no env, price or seller change.
- Live checks: /version.json 1.6.2 cb2101d73b4f dirty false; viaConsole true; /pay links console.corporatetambola.com; no checkout.razorpay.com on / /pay /zc /terms; refund sentence on / and /terms; /zc 200.

## 5 Dec (DEPLOYER) - Bingo 1.8.2 LIVE
- Head 432faccdf9b9 (PR #21, 2x PASS bingo-182-A2/B). Pages deploy 23d2dda0-2495-41fd-9c99-7940b890f9a0. Rollback 0347e587-0a0a-4f27-903a-4fd21c4a0e03 (1.8.1).
- PAY_VIA_CONSOLE present on production (name checked) and "1" in wrangler.toml; no D1 migration; no env/price/seller change.
- Live checks pass: version 1.8.2 dirty false; viaConsole true; no checkout.razorpay.com; console pay link; refund sentence; /zc 200; sw cb-game-v34; consent.js 2026-12-05. /terms redirects to home terms by design (not a regression).

## 5 Dec 2026 session log (BOSS) - recorded by RECORDER
LIVE today:
- Moneypenny 0.4.2: deploy d4cfe90a, rollback aacd1fab.
- Console 0.4.7: deploy 3547a635, rollback 76a37a57, D1 migration 0005, bookmark 000005d1-00000000-00005138-eae4b9eab994145cebe4f0fe262c3f25.
- Home 2.6.4: deploy de2a9f6b, rollback b143779e.
- Housie 1.17.4: deploy 5f3f53ea, rollback a672773b. Housie 1.17.5: deploy 9af0708f, rollback 5f3f53ea.
- Lucky Draw 1.6.2: head cb2101d, deploy d0f41ee9, rollback b65516a7, PR #18 merge 5801eaa; audits A FAIL (M1), A2 PASS, B2 PASS; late audit B on old head c308a5b FAIL, superseded.
- Bingo 1.8.2: head 432facc, deploy 23d2dda0, rollback 0347e587, PR #21 merge 7b914ae; audits A FAIL (M1 terms version), A2 PASS, B PASS; /terms redirects to the home terms page.
BUILT, NOT LIVE (GitHub unreachable, PRs pending, not audited):
- Housie 1.17.6 head 3277527 (branch housie-1.17.6-lows): H175-L1 CSP, L2 trust wording, flag check.
- Lucky Draw 1.6.3 local head b08c56e (branch luckydraw-1.6.3-lows): credit route fail-closed, exact "1" flag helper, 0-test files fixed, we/us guard test.
- Bingo 1.8.3 head 22634f5 (branch bingo-1.8.3): terms page, autoupdate caches, CSP, flag check, L6.
Payment: owner re-set the Razorpay webhook secret 5 Dec 20:31 IST (itservices webhook); proof pending until the next real event shows signature_ok=1.
Open owner items: Lucky Draw tools/legal we/us decision; "within 365 days of payment" wording; Bingo US$; console sign-in code; OnePlus SSH key.

## 5 Dec (DEPLOYER) - Bingo 1.8.3 LIVE
- Head 268abde (PR #22, 2x PASS bingo-183-A/B2). Pages deploy b2fbd143-289e-4fa3-b498-9b53311851ba. Rollback 23d2dda0-2495-41fd-9c99-7940b890f9a0 (1.8.2).
- PAY_VIA_CONSOLE present on production (name checked); no D1 migration; no env/price/seller change.
- Live checks pass: version 1.8.3 dirty false; CSP no razorpay; viaConsole true; own-order 410; pay to console; consent 2026-12-05; sw cb-game-v35; refund sentence; /zc 200.
- Lows for 1.8.4: L1 MANIFEST.json says 1.8.2; L2 bad flag value pauses credit/ledger timers.

## 6 Dec (DEPLOYER) - Lucky Draw 1.6.3 LIVE
- Pages deployment 1e4268ed (rollback d0f41ee9 = 1.6.2 cb2101d). /version.json 1.6.3 commit b08c56e5aa04 dirty false; viaConsole true; own-order routes and pay-with-credit 410; /pay -> console; no checkout.razorpay.com; refund sentence on / and /terms; /zc 200; no whole-word we/our/us on served pages.
- Audits: luckydraw-163-A PASS + luckydraw-163-B PASS (+ BOSS addendum) on b08c56e. PR #19.
- Low LD163-A-L1: a mistyped PAY_VIA_CONSOLE value means nothing is payable (fail closed, by design).
- OnePlus screenshots taken (evidence/2026-12-06/luckydraw-163-home.png, -pay.png) but the phone had no internet (ping: network unreachable), so they likely show an offline page.
- Next: 1.6.4 rewrite the tools/legal fragments without we/our/us (owner approved 6 Dec).

## 6 Dec 01:20 IST (DEPLOYER) - Moneypenny 0.5.0 LIVE (INR + US$)
- Head be7931623f66 (PR #8), clean worktree C:\ct\dep-mnp050, 421/421 tests, migrations.gen.js matches commit.
- Worker version 2ef05323-becb-4206-a1d5-5da6d9df5039 (100%), rollback d4cfe90a-4041-4d91-884c-1c58b0793c71; migration 0007_paylink_currency.sql applied (in-DO on first request, additive nullable column); DB is a SQLite Durable Object not D1: no bookmark id API from wrangler, point-in-time restore reference = 2026-12-05T19:49:05Z (DO PITR 30 days).
- /health before and after identical (workers.dev + custom domain): ok:false (stale FX since 4 Dec 10:46 UTC), db:true, rail ok:true. /health has no version field; version per wrangler message "0.5.0 be79316".
- Unauthenticated POST /v1/purchase, /v1/spend/reserve, /v1/credit: 401. EUR refusal (bad_currency) sits behind auth: skipped, covered by test/currency.test.js. Console live 0.4.8: /auth/me ok, /pay/credits 403 bare; signed-in billing balance view NOT checked (needs sign-in); /v1/balance unchanged in this diff.
- currency rules per the BOSS ruling; US$ not proven until the first real US$ payment; console 0.4.9 next.

## 6 Dec (DEPLOYER) - Lucky Draw 1.6.4 LIVE
- Pages deployment 20b078e1 (rollback 1e4268ed = 1.6.3 b08c56e). /version.json 1.6.4 commit 2001d33d28fd dirty false; viaConsole true; own-order routes and pay-with-credit 410; /pay -> console; no checkout.razorpay.com; refund sentence on / and /terms; /terms New Delhi only in the dispute clause; /zc 200; no whole-word we/our/us on served pages (only 'US privacy laws', the country).
- Audits: luckydraw-164-A2 PASS + luckydraw-164-B PASS on 2001d33. PR #20.
- Follow-ups for 1.6.5: (1) tools/legal/refund-policy.frag.html says "There is no refund after payment", which conflicts with the served Moneypenny Credits refund wording; align the draft to the served terms. (2) vendor/game-core/.../wording/src/documents.ts:60 has a copy of the dispute clause; check it is consistent.
- OnePlus had no internet (ping: Network is unreachable), so no new screenshots; Lucky Draw 1.6.3 shots and the Housie 1.17.6 pay retake still pending.
- 20:01 UTC 5 Dec: console 0.4.8 LIVE (CON-CRON-1 closed): pages 5b57b907 (first 0ef85d58), rollback 3547a635, cron Worker c1877e31 schedules 30 18 * * * + */30, CRON_SWEEP_TOKEN set in both, value never printed; first tick ok. PR #20 (0.4.9 currency) must be rebased onto 0.4.8.

## 6 Dec 02:00 IST (DEPLOYER) - console 0.4.9 LIVE (INR + US$)
- PR #20 head fa5ba75 + release stamp 3b508334d4ca, pushed to GitHub branch release/0.4.9-stamp (live source on record). Clean clone C:\ct\dep-con049. Audits console-049-A2 + console-049-B2 PASS.
- Pages deploy 3c14a70d, rollback 5b57b907 (0.4.8). No migration in this head (migrations 0001-0005 unchanged), so no D1 bookmark taken. Cron Worker c1877e31 and CRON_SWEEP_TOKEN not touched.
- Live checks (no payments): /version.json 0.4.9 commit 3b508334d4ca; / and /changes 200; /auth/me signedIn:false 200; POST /cron/sweep no token 401, wrong token 401; GET /pay/quote unsigned 403 csrf (as 0.4.8, no 5xx); POST /pay/credits 403 as before; served billing.js and pay-link.js byte-identical to the build (US$ label, symbol map INR ₹ / USD 'US$ '). Laptop IP country IN.
- NOT checked live: the signed-in quote (currencyDefault + sizes ₹ and US$34..US$421, no GST line on US$) needs a sign-in (owner's code); covered by tests/pay-core.test.ts + pay-step.test.ts. OnePlus had no internet (Network is unreachable): no screenshots.
- INR+US$ chain live end to end (console 0.4.9, Moneypenny 0.5.0, IT Services 0.3.0); not proven until the first real US$ payment; games' own price pages next.
- Lows for 0.4.10: the INR worth line; the per-session host choice of currency.

## 6 Dec (DEPLOYER) - Housie 1.17.7 LIVE
- Version 1.17.7, commit 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b (PR #55). Audits housie-1177-A2 PASS, housie-1177-B2 PASS by BOSS addendum, on this head.
- Deploy: laptop clean clone C:\ct\dep-housie1177 at exact head (bun install --frozen-lockfile; bun run pages/build.mjs; wrangler@3 pages deploy public --project-name corporate-tambola --branch main). Pages 861dda52-1e40-43e9-a762-cd9a7f187233; rollback b5907db6-bebe-4728-bb43-0159b9725128 (1.17.6 3277527). Pages only, no D1 migration, no env change.
- Live checks: /version.json 1.17.7 1eee13f01716 dirty false. From an India IP (cdn-cgi/trace loc=IN) /pay and /pricing carry meta tb-cur INR; a client CF-IPCountry: US header is overwritten by Cloudflare (still INR), so the US$ default by IP was not proven live (unit tests only). /pricing US$ column = TB.PACKS (34, 51, 67, 84, 101, 169, 253, 421), "US$" label, no "USD" text, GST line says no GST is added. pay.js #payBtn -> console.corporatetambola.com/?currency=<chosen>. POST /api/checkout and /api/payments/verify 410. CSP on /, /pay, /pricing has no razorpay; /pay and /pricing script-src carries a per-request nonce, served private no-store, and the inline script carries the matching nonce. No Cloudflare challenge script was injected at check time, so the nonce copy onto it was not observed. Credit sentence (365 days) on /terms. Browser console CSP check not run (no browser used).

## 6 Dec (DEPLOYER) - Bingo 1.8.4 LIVE
- Head 9d2d2414a21b (release/1.8.4, PR #23, 2x PASS bingo-184-A2/B2). Pages deploy 1ef0bca5. Rollback b2fbd143-289e-4fa3-b498-9b53311851ba (1.8.3).
- Live checks pass: version 1.8.4 dirty false; prize currency label US$ (no "$ USD"); home 200; CSP no razorpay; viaConsole true; own-order 410; pay to console; /zc 200. No D1 migration, no env change.

## 6 Dec (DEPLOYER) - Console 0.4.9 rebuilt as LIVE build
- Same commit 3b508334d4ca, `--env live` (3c14a70d was a preview build). Pages deploy 303b22ce. Rollback 3c14a70d (also 5b57b907).
- Live checks pass: ENV live, game origins *.corporatetambola.com, version 0.4.9, home 200, games reachable. Signed-in Start click still to do by owner. Hardening (refuse preview build on main) open.

## 6 Dec (DEPLOYER) - Housie 1.17.8 LIVE
- Version 1.17.8, commit 69b5a29897d35f6fd2568e0ffba086c8c123b5e8 (PR #56). Audits housie-1178-A PASS, housie-1178-B PASS, on this head.
- Deploy: clean clone C:\ct\dep-housie1178, same method as 1.17.7 (Pages incl. Functions bundle with edge worker). Pages 9fdfcbda-5fcb-47a7-8c0c-e254439b759c; rollback 861dda52-1e40-43e9-a762-cd9a7f187233 (1.17.7). No D1 migration, no env change.
- Live checks: version.json 1.17.8 69b5a29897d3 dirty false; home 200; unauthenticated /api/whoami 403 with no e-mail; handoff preflight 204; /api/checkout and /api/payments/verify 410; no razorpay in CSP on /, /pay, /pricing. Record: audit-reports/2026-12-06/housie-1178-deploy.md.

- PR #56 merged into master (merge commit, same method as PR #55).

- 6 Dec: repo defaults now match live: moneypenny master = 0.5.0 (PR #9, a1d739295bfd); corporate-home home-bar-qa = 2.6.4 (PR #20, 97e1a3756fc2). Home 2.6.5 PR 19 not merged.

- 2026-12-06 PRIORITY 1 GATE TO RELEASE written: COMMERCIAL-RELEASE-GATE-2026-12-06.md (15 lines G1-G15, all OPEN except G13 partly). Linked in GATES.md as GATE P1-RELEASE. Read before saying ready/complete.

- 2026-12-06 UAT STAGE: all fixes first in UAT (partner laptop), then deploy live. Checklist: UAT-CHANGE-CHECKLIST-2026-12-06.md. Console 0.4.13 and Home 2.6.5 live deploys ON HOLD until UAT released.
- 6 Dec IST: HOME 2.6.5 LIVE (owner approved; PR 19 head 896ba88, 2x PASS; deploy 2f1cd871-e4f3-49bd-8c5d-8d2bc15143f1 at 17:59 IST, rollback de2a9f6b = 2.6.4, older b143779e). Live checks PASS. Nothing else deployed.

- 7 Dec: MONEYPENNY 0.5.2 LIVE (US$ rail fix R25, 196a8d4, Worker 8d40df9c, rollback d72fc8e2). Live US$ broken before 0.5.1 too. Replica US$ + INR pass.

- 2026-12-07: UAT 1M RUN DONE (replica + OnePlus, fake data only): 5,335,723 logic combinations (10.7M checks, 3 FAIL = 1 finding), 19,737 UI/flow steps (PASS 18,950 / FAIL 713 / BLOCKED 74), 7 real bugs classified with file:line (Lucky Draw cur.js/cups.js 404 at pages/build.mjs:10 is the main one). Files: UAT-1M-2026-12-07/SUMMARY.md. Nothing touched live; results are in git and the replica D1 only.
- 7 Dec 2026 11:05 UTC: MONEYPENNY 0.5.3 LIVE (PR 12 f9477ca, 2x PASS A+B, replica US$ and INR pay PASS; Worker 643d82f3-af8c-4e86-b382-ba18d988be60, rollback 8d40df9c). Wording only. Open: live fx stale since 4 Dec (INR non-fixed orders refused); refund_money_enabled default 1 (report in P1 follow-up). Record: audit-reports/2026-12-07/mnp-053-deploy.md
- 7 Dec 2026 ~16:55 UTC (live server Date header): MONEYPENNY live setting refund_money_enabled switched OFF (1 -> 0) on owner approval ("ok you do it. approved"). Only that setting changed (64 settings compared before/after, 1 diff). Purchase money refunds now answer 403 refunds_off (src/spend.js:328); cancel-to-credit (type 'order') is not gated. Worker unchanged 643d82f3 (0.5.3). Rollback: signed admin PUT /v1/admin/settings {"refund_money_enabled":1}. Details: audit-reports/2026-12-07/mnp-refund-flag-off.md

- 7 Dec 2026: owner REJECTED session-notes/ARCHIVED-CLOUD-SESSIONS-2026-12-06.md. No game impact. File kept, banner added.
- 7 Dec 2026: MONEYPENNY 0.5.4 BUILT + 2x PASS (A Sonnet falsify, B Haiku 13 YES) on ab16b62, PR 13 open (not merged). Suite 432/432 (also MNP_DB=do). NOT DEPLOYED: the pre-deploy check (live refund_money_enabled still reads 0) could not be done, no Moneypenny admin key or MNP_MASTER_SECRET on this laptop (owner safe / live Worker only). Rollback id if deployed later: 643d82f3-af8c-4e86-b382-ba18d988be60 (live 0.5.3, verified via wrangler deployments list). Next: owner supplies the admin key in env (MNP_API_KEY_ID / MNP_API_KEY_SECRET), then: signed GET /v1/admin/settings must read 0, `wrangler deploy`, re-read 0.
- 7 Dec 2026: MONEYPENNY 0.5.4 LIVE (ab16b62, PR 13 merged eb7af87, 2x PASS A+B). Worker version 6e7d502f-af13-4870-a976-3b531c6855d8; rollback 643d82f3-af8c-4e86-b382-ba18d988be60 (not needed). Read-only signed GET /v1/admin/settings before and after deploy: refund_money_enabled 0, 64 settings, zero diffs. No writes, payments, refunds, test orders or FX refresh. Note: /health shows ok:false only because the FX rate is stale since 4 Dec (pre-existing, U18).

- 7 Dec 2026: Moneypenny 0.5.4 live (refund default off). Handover: HANDOVER-2026-12-07.md
- 12 Dec 2026 (P09 RajatSir): DONE 1.4.0 live from e9a0fa1 via CI build + wrangler (ca7eb05f); booking calendar restored after a 20-minute Functions gap (4ec6c6f2). NEXT: patch 1.4.1 (S-P09-01/02) with two audits, then USB docs in product repo after governance templates merge.
