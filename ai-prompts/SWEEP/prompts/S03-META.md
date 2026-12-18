# ROUND 3 SWEEP PROMPT S03-META for Meta AI: registry hygiene across all products

PROMPT ID: S03-META
STORED AT: ai-prompts/SWEEP/prompts/S03-META.md
YOUR REPLY WILL BE STORED AT: ai-prompts/SWEEP/replies/S03-META-R.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 05:40 UTC. The GitHub commit time of this file is the official issue time. You cannot see a clock: copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.
STRATEGY: ai-prompts/STRATEGY.md (read it first if you can; if you cannot, this file is enough). In round 3 each AI does ONE type of work across ALL products, by what it is best at.

## THE FIVE QUESTIONS
- WHAT: act as a senior auditor: reconcile counts and versions and find stale registry rows.
- WHERE: only the files and text listed in this prompt.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of products P05 to P13, then Phase 2 (commercial release). The owner is not a coder: be plain.
- WITH WHOM: alone. The project manager (Claude) confirms each finding; a different AI may be asked to confirm it.
- WHEN: one reply. Order: read, then sweep, then findings, then cleared list.

## RULES
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file, with a line number) or GUESS. Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you saw the output. A desk-check is a paper walk-through, not a test.
- Do not read the replies/ folders and do not read other AIs' answers.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name file and line, never the value.
- No legal wording for products. Say 'draft for the owner and a lawyer'.
- Your suggestions and patches are leads only. Nothing you write is merged or deployed without CI and two independent audits. The project manager checks every claim.

## YOUR TYPE OF WORK: REGISTRY HYGIENE (counts, versions, stale files)
You cannot fetch files, so the facts are copied below. Task: (1) compare the live versions with the registry rows and list every mismatch or stale row; (2) list the contradictions in the Projexa (P08) counts and give ONE clean recount table that adds to 111 (say which numbers you trust and why, and which you cannot decide); (3) from the status-file version lists, say which P05 to P13 status files are stale; (4) give a short list of what the project manager must fix in the registry. Mark each item VERIFIED (both numbers are in the text below) or GUESS.

LIVE VERSIONS (read by the project manager on 2026-12-18 05:40 UTC):
- housie: 1.17.16
- luckydraw: 1.6.10
- corporate-home: 2.6.6
- townhall site: 0.8.5
- dpdp: 0.2.10
- rajatsir: 1.4.5
- vastu-draw: 1.2.0

REGISTRY VERSIONS.csv ROWS for these products (cut at 210 characters per row):
console.corporatetambola.com,site,corporate-console,0.4.14,2026-12-06,https://console.corporatetambola.com/version.json,repo CHANGELOG.md + dossier/console.md,"0.4.13 + 0.4.14 LIVE 6 Dec 2026 12:40 UTC = 18:10 
housie.corporatetambola.com,product Games,corporate-tambola,1.17.8,2026-12-06,/version.json,CHANGELOG.md,"1.17.8 69b5a29897d3 deploy 9fdfcbda rollback 861dda52 (PR #56); prev 1.17.7 1eee13f01716 deploy 861dda52
bingo.corporatetambola.com,product Games,corporate-bingo,1.8.4,2026-12-06,/version.json,CHANGELOG.md,"1.8.4 9d2d2414a21b (release/1.8.4, PR #23) deploy 1ef0bca5 rollback b2fbd143 (1.8.3); audits bingo-184-A2/B2
luckydraw.corporatetambola.com,product Games,corporate-luckydraw,1.6.5,2026-12-06,/version.json,CHANGELOG.md,"1.6.5 a893c64 (PR #21) prices INR/US$ by country, refund as Moneypenny Credits, consent 2026-12-06 +
home.corporatetambola.com,site Games,corporate-home,2.6.4,2026-12-05,/version.json,CHANGELOG.md,"2.6.4 branch home-2.6.4-refund-words ce27a94 (version.json commit ce27a94), deploy de2a9f6b-c8f0-4eb3-9977-6d3831
home./hoa./strata./rwa./apex/www townhall-records.com (townhall-site),site Townhall,townhall-records,0.8.0,2026-12-03,/version.json,site/CHANGELOG,"deploy 2daf4427, rollback 0024fd1c, PR25 head da679d8 merge f9
voterlist.townhall-records.com,product Townhall,voter-list,0.27.2,2026-12-04,/version.json (releasedAt empty: fix),CHANGELOG.md,"0.27.2 deploy bf7270de (rollback 6e651eaa), PR35 merge 2614edc. PR34 merge b41a4a
voter-list.townhall-records.com,product Townhall,voter-list,0.27.2,2026-12-04,,,"0.27.2 deploy bf7270de (rollback 6e651eaa), PR35 merge 2614edc. PR34 merge b41a4a9 (2x PASS head d7219c3, partner audits); deploy
attendance.townhall-records.com,product Townhall,attendance,0.20.1,2026-12-04,/version.json,repo CHANGELOG.md,"PR20 merge d469417 (2x PASS head c7e79f6, OnePlus); deploy b8666829, rollback 5478c5ca; live on dom
meetings.townhall-records.com,product Townhall,meeting (empty),NOT LIVE (no DNS),,,,
elections.townhall-records.com,product Townhall,election (empty),NOT LIVE (no DNS),,,,
dpdp.veridian-aios.com,product Veridian,compliance-tracker / veridian-dpdp,0.2.9,2026-12-12,/version.json,CHANGELOG in compliance-tracker dpdp app,"Live 0.2.9 from 6ce8d4b (12 Dec 2026). deploy run 48970283311 
projects.projexa-ai.com,product Projexa,projexa,0.3.0,2026-12-12,/version.json,CHANGELOG.md,"PR507 merge f6a35976; deploy dpl_BdqTGKcjNGF7Cz5sUAck6r9YmHAj; rollback dpl_H6dUxNyY21QMiBXiHiQALDASLAR8; Open gaps s
startup.rajatsir.com,product RajatSir,rajatsir-site,1.4.5,2026-12-17,/version.json,docs/CHANGELOG.md,"LIVE 17 Dec 2026 (1.4.5, startupcoach.rajatsir.com 301 to startup.rajatsir.com in code (functions/_middlewar
api-hub (veridian-api-hub.pages.dev),platform,api-hub,UNCHECKED here: see STATE-PLATFORM,,,repo,9 products Testing
console.townhall-records.com,product Townhall,voter-list,0.27.0,2026-12-03,/version.json,CHANGELOG.md (voter-list),"T0 3 Dec: custom domain on Pages project voter-list, CNAME to voter-list.pages.dev; same app a
home.corporatetambola.com,site Games,corporate-home,2.6.5,2026-12-06,/version.json,CHANGELOG.md,"2.6.5 LIVE 6 Dec 2026 12:29:25 UTC = 17:59 IST. PR #19 head 896ba8853ceec3236c37a28699a91f12a22f3560 (branch home
housie.corporatetambola.com,product Games,corporate-tambola,1.17.9,2026-12-06,/version.json,CHANGELOG.md,"1.17.9 LIVE 6 Dec 2026 14:07 UTC = 19:37 IST. Head 0a7a195de822447951f56e6c5ef4eadcee381399 (branch rele
console.corporatetambola.com,site,corporate-console,0.4.15,2026-12-06,https://console.corporatetambola.com/version.json,CHANGELOG.md,"0.4.15 LIVE 6 Dec 2026 about 16:25 UTC = 21:55 IST. Copy only: sign-in says 
housie.corporatetambola.com,product Games,corporate-tambola,1.17.10,2026-12-06,/version.json,CHANGELOG.md,1.17.10 LIVE 69d457b986bc deploy 68a39cdd rollback 6554c7ee (PR #58); prev 1.17.9 0a7a195 deploy 6554c7e
housie.corporatetambola.com,product Games,corporate-tambola,1.17.11,2026-12-07,/version.json,CHANGELOG.md,"1.17.11 LIVE 7 Dec 2026 head efa4eb1535ad (PR #59 merge 17e8b1d2); Pages deploy 5958a622-82c5-49e3-94c8
bingo.corporatetambola.com,product Games,corporate-bingo,1.8.8,2026-12-12,/version.json,CHANGELOG.md,"1.8.8 LIVE 12 Dec 2026 01:14 IST; commit 30d51818e23d (merge of PR #27, head af6aa47fea98); Pages deploy 033
luckydraw.corporatetambola.com,product Games,corporate-luckydraw,1.6.6,2026-12-07,/version.json,CHANGELOG.md,"1.6.6 LIVE 7 Dec 2026 head 7a37b0395374 (PR #22 merge a302c17b), built on 1.6.5; Pages deploy 5200e4
console.corporatetambola.com,site,corporate-console,0.4.15,2026-12-06,https://console.corporatetambola.com/version.json,CHANGELOG.md; dossier/console.md,"CORRECTION 7 Dec 2026 (reconcile run 2, audit-reports/20
home.corporatetambola.com,site,corporate-home,2.6.5,2026-12-06,/version.json,CHANGELOG.md; dossier/home.md,"CORRECTION 7 Dec 2026 (audit-reports/2026-12-07/version-reconcile-2.md): canonical live row. commit 89
housie.corporatetambola.com,site,corporate-tambola,1.17.14,2026-12-11,/version.json,CHANGELOG.md; dossier/housie.md,"LIVE 1.17.14 (11 Dec 2026). Commit 5538329 (PR #64, merge bb62e924). Cloudflare Pages deploy 
bingo.corporatetambola.com,site,corporate-bingo,1.8.8,2026-12-12,/version.json,CHANGELOG.md; dossier/bingo.md,"1.8.8 LIVE 12 Dec 2026 01:14 IST; commit 30d51818e23d (merge of PR #27, head af6aa47fea98); Pages d
luckydraw.corporatetambola.com,site,corporate-luckydraw,1.6.6,2026-12-07,/version.json,CHANGELOG.md; dossier/luckydraw.md,"CORRECTION 7 Dec 2026 (audit-reports/2026-12-07/version-reconcile-2.md): canonical live
console.townhall-records.com,site,voter-list,0.27.2,2026-12-04,/version.json,CHANGELOG.md; dossier/voter-list.md,"CORRECTION 7 Dec 2026 (audit-reports/2026-12-07/version-reconcile-2.md): the row above said 0.27
voterlist.townhall-records.com,site,voter-list,0.27.2,2026-12-04,/version.json,CHANGELOG.md; dossier/voter-list.md,"CORRECTION 7 Dec 2026 (audit-reports/2026-12-07/version-reconcile-2.md): drift script reported
home.corporatetambola.com,site,corporate-home,2.6.5,2026-12-06,/version.json,CHANGELOG.md; dossier/home.md,"2.6.5 commit 896ba8853cee: CORRECTION 7 Dec 2026 (audit-reports/2026-12-07/version-reconcile-2.md) to 
home.corporatetambola.com,site,corporate-home,2.6.5,2026-12-06,/version.json,CHANGELOG.md; dossier/home.md,"2.6.5 commit 896ba8853cee unchanged: CORRECTION 7 Dec 2026 evening, reconcile 3 (docs-only repo PRs; a
console.corporatetambola.com,site,corporate-console,0.4.15,2026-12-06,https://console.corporatetambola.com/version.json,CHANGELOG.md; dossier/console.md,"0.4.15 commit 9e6bc18b6566 unchanged: CORRECTION 7 Dec 2
housie.corporatetambola.com,site,corporate-tambola,1.17.11,2026-12-07,/version.json,CHANGELOG.md; dossier/housie.md,"1.17.11 commit efa4eb1535ad unchanged: CORRECTION 7 Dec 2026 evening, reconcile 3 (docs-only 
bingo.corporatetambola.com,site,corporate-bingo,1.8.8,2026-12-12,/version.json,CHANGELOG.md; dossier/bingo.md,"1.8.8 LIVE 12 Dec 2026 01:14 IST; commit 30d51818e23d (merge of PR #27, head af6aa47fea98); Pages d
luckydraw.corporatetambola.com,site,corporate-luckydraw,1.6.6,2026-12-07,/version.json,CHANGELOG.md; dossier/luckydraw.md,"1.6.6 commit 7a37b0395374 unchanged: CORRECTION 7 Dec 2026 evening, reconcile 3 (docs-o
vastu-draw.pages.dev,site,vastu-draw,1.0.5,2026-12-12,https://vastu-draw.pages.dev/version.json,vastu-mockup CHANGELOG.md and DEPLOYS.md,"0.13.1 commit 2cce009bad6e tag v0.13.1; deploy e10acc43-7d15-48f0-93d1-c
home.townhall-records.com (and hoa., rwa., strata.),site,townhall-records (site/ folder; Pages project townhall-site),0.8.1,2026-12-12,/version.json,CHANGELOG.md 0.8.1 (townhall-records),"SITE TRACK 0.8.1 (site
home.corporatetambola.com,site,corporate-home,2.6.6,2026-12-12,/version.json,CHANGELOG.md; dossier/home.md,"2.6.6 deployed 12 Dec 2026, Pages deployment bcf62a05, commit 7e873b1, tag v2.6.6, rollback 7b6aebbf (
luckydraw.corporatetambola.com,product Games,corporate-luckydraw,1.6.7,2026-12-08,/version.json,CHANGELOG.md,"1.6.7 LIVE 8 Dec 2026 12:57 UTC, commit 960acd4b5fa9, Pages Production c94357ba-da61-45e3-b4b9-e0ed1
luckydraw.corporatetambola.com,product Games,corporate-luckydraw,1.6.8,2026-12-12,/version.json,CHANGELOG.md,"1.6.8 LIVE 12 Dec 2026, commit 123df21, Pages Production c119ec5f (official build with functions). R
"home.townhall-records.com (and hoa., rwa., strata.)",site,townhall-records (site/ folder; Pages project townhall-site),0.8.2,2026-12-12,/version.json,CHANGELOG.md; version-history.csv,Deployed 2026-12-12 about
luckydraw.corporatetambola.com,site,corporate-luckydraw,1.6.9,2026-12-12,"/version.json (commit e830b3ee9082, dirty false)",CHANGELOG.md; version-history.csv,"Deployed 2026-12-12 about 16:20 GMT (21:50 IST), Pa
vastu-draw.pages.dev,site,vastu-draw,1.0.7,2026-12-12,/version.json app 1.0.7,CHANGELOG.md; DEPLOYS.md,Deployed 2026-12-12 about 17:15 GMT (22:45 IST) Pages deploy ee4493f1 from 4a92930 (PR 41); adds the Open-s
"home.townhall-records.com (and hoa., rwa., strata.)",site,townhall-records (site/ folder; Pages project townhall-site),0.8.3,2026-12-13,/version.json,CHANGELOG.md; version-history.csv,Deployed 2026-12-13 about
housie.corporatetambola.com,site,corporate-tambola,1.17.15,2026-12-13,"/version.json (commit 601c23a4b96d, dirty false)",CHANGELOG.md; version-history.csv,Deployed 2026-12-13 about 20:08 GMT (01:38 IST) Pages d
"home.townhall-records.com (and hoa., rwa., strata.)",site,townhall-records (site/ folder; Pages project townhall-site),0.8.4,2026-12-13,/version.json,CHANGELOG.md; version-history.csv,Deployed 2026-12-13 about
"home.townhall-records.com (and hoa., rwa., strata.)",site,townhall-records (site/ folder; Pages project townhall-site),0.8.5,2026-12-13,/version.json,CHANGELOG.md; version-history.csv,Deployed 2026-12-13 about
bingo.corporatetambola.com,site,corporate-bingo,1.8.11,2026-12-13,"/version.json (commit bbd5a11617a9, dirty false)",CHANGELOG.md; version-history.csv,"Deployed 2026-12-13 about 21:40 GMT (03:10 IST) Pages depl
vastu-draw.pages.dev,site,vastu-draw,1.0.8,2026-12-13,https://vastu-draw.pages.dev/version.json (checked after deploy: 1.0.8),CHANGELOG.md; DEPLOYS.md,"Deployed 2026-12-13 app only, commit 3acfc722aede63e8c199b
sumeet-vastu.pages.dev,website,sumeet-vastu,0.1.0 (planned),,PLANNED - not live,projects/P13/,"SUMV stage 1: planned v0.1.0 (preview only, no production). Not yet live."
dpdp.veridian-aios.com,product Veridian,veridian-dpdp,0.2.10,2026-12-17,/version.json,"CHANGELOG.md (root) and dpdp-app/CHANGELOG.md, 0.2.10 entry","Live 0.2.10 from e1d1f3811f2c1876aec34bc9f81d1c54530a1fe6 (PR
vastu-draw.pages.dev,site,vastu-draw,1.1.0,2026-12-17,https://vastu-draw.pages.dev/version.json,"CHANGELOG.md; DEPLOYS.md; audit-reports-vd52 (A7, B7)","1.1.0 LIVE 17 Dec 2026 (Pages project vastu-draw). Deploy
vastu-draw.pages.dev,site,vastu-draw,1.1.1,2026-12-17,https://vastu-draw.pages.dev/version.json (app 1.1.1),"CHANGELOG.md; DEPLOYS.md; audit-reports-vd52 (VD-A8, VD-B8)","1.1.1 LIVE 17 Dec 2026. PR 57 squash-me
housie.corporatetambola.com,product Games,corporate-tambola,1.17.16,2026-12-17,"/version.json (commit c91e05695abd, dirty false, releasedAtIST '17 Dec 2026, 22:15 IST')",CHANGELOG.md; docs/DEPLOYS.md (row pendi
preview.sumeet-vastu.pages.dev (P13 preview),"website (preview only, not production)",sumeet-vastu,"preview 0.2.10 (commit 04283f4); 0.2.12 merged to main, NOT released",unverified,preview serves 0.2.10 (04283f
"vastu-draw-sync (relay Worker, sync-relay/ in vastu-draw repo)","worker (relay, NOT deployed)",vastu-draw,"not deployed (sync off; app 1.1.1, SYNC_ENABLED=false)",unverified,"FChecklist/vastu-draw main, sync-r

P08 COUNT LINES (from projects/P08/CURRENT_STATUS.md and FINAL-STATUS-2026-12-13.md):
- Audit evidence: side-session-notes `S-C2/P08-sumeet-111-audit-2026-12-12.csv` (session S-C2, 12 Dec). Classes: **Verified by record** = DB CLOSED and the cited file is on main (tests NOT re-run); **Unverified** = DB CLOS
- - complete (record + test file on main; not re-run): 83
- - partial: 12
- - implemented but unverified (cited file missing on main): 6
- - owner-only (no code; owner action): 6
- - not implemented: 3
- - dropped by owner 7 Dec (not counted): 1
- | R-40 | Work Progress | Record partial progress against a weighted sub-task | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:e2e/r40-work-progress-weighted-subtask-env1.spec.ts |
- | R-45 | Work Progress | Parent % complete = cum amount / total amount | BUILT - VERIFIED, all gating … | Verified by record | ct:src/lib/services/construction-reports-service.earned-value.test.ts |
- | R-48 | Work Progress | Daily progress report with photos | DONE - VERIFIED (R75 Phase 3,… | Unverified | projexa:src/app/api/work-progress/photos/route.test.ts |
- | R-50 | Dashboard | R-50 (EXPANDED per D91, claude_log id 375): the system maintains an I… | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:e2e/demo-gate-smoke-env1.spec.ts |
- | R-62 | Currency | Dashboard and other screens show AED | CONFIRMED LIVE 2026-09-04 (R7… | Unverified | projexa:src/lib/currency-fallback-env.test.ts |
- | R-63 | Currency | projexa_demo_org has no currency row - would fall back to rupee | FIXED AT SOURCE - provisionin… | Unverified | ct:src/lib/services/firm-client-portal-service.test.ts |
- | R-A1 | Security | Demo admin password rotated before any prospect sees product | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
- | R-A2 | Security | Live GitHub PAT in a clone remote URL rotated | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
- | R-A3 | Security | compliance-tracker repo visibility decision | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
- | R-A4 | Security | Tenant isolation - org A cannot read org B BOQ | PASS | Unverified | ct:src/app/api/v1/projexa/scope/route.test.ts |
- | R-A5 | Legal | Review of GPLv3 ERPNext / scraped / reverse-engineered code | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
- | R-B2 | Gate | DEMO GATE - TC-01 TC-10 TC-11 TC-30 TC-40 TC-90 each pass TWICE | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:e2e/rb2-boq-create-real-click-and-progress-dropdown-env1.spec.ts |
- | R-A6 | Security | nanoid CVE-2026-67213 fix merged into veridian-ui-kit | DONE - VERIFIED, MERGED (R75 … | Unverified | ct:src/lib/dependency-pins.test.ts |
- | R-A7 | Legal | veridian-ui-kit repo visibility decision | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
- | R-C03 | Module: Documents | Document store - any email, permit-related etc | DONE (WIRED, no second table) | Unverified | ct:src/app/api/v1/documents/route.test.ts |
- | R-C12 | Module: Design Studio | Daily timesheets - designer enters daily work, manager validates on r… | DROPPED BY OWNER 7 Dec 2026 -… | Dropped | ct:src/lib/services/pms-time-service.test.ts |
- | R-C16 | Platform: Institution… | CRR (Capture / Recall / Reuse): a generic backend capability. CAPTURE… | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:src/lib/crr/capture.test.ts |
- | R-C17 | Platform: Email Engine | Owner-initiated 2026-09-13 (not from Sumeet's original spec -- tracke… | DROPPED BY OWNER 7 Dec 2026 -… | Owner-only | owner action |
- | R-93 | PROJEXA: BOQ 4 variab… | BOQ must track 4 variables: CONTRACT VALUE (unit numbers + unit price… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/components/BoqDualViewGrid.tsx |
- | R-94 | PROJEXA: Timelines AN… | A project must show TIMELINES and MILESTONES as two different things,… | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:src/app/api/v1/projexa/milestones/route.test.ts |
- | R-95 | PROJEXA: Billing mile… | Billing milestones must be a real, usable feature -- not just visible… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:e2e/sumeet-billing-milestones-env1.spec.ts |
- | R-96 | PROJEXA: Scope of work | Scope of work in a project must be a real, usable concept in PROJEXA.… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/lib/matrix/m07-sumeet-r96.test.ts |
- | R-97 | PROJEXA: Change of sc… | Change of scope of work in a project must work end-to-end. Owner dire… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/components/ChangeOrdersClient.test.tsx |

VERSION NUMBERS SEEN IN THE STATUS FILES:
- projects/P05/CURRENT_STATUS.md: version numbers seen in the text: 1.8.10
- projects/P05/NEXT_ACTIONS.md: version numbers seen in the text: none
- projects/P06/CURRENT_STATUS.md: version numbers seen in the text: none
- projects/P06/NEXT_ACTIONS.md: version numbers seen in the text: 0.3.8, 0.3.9
- projects/P07/CURRENT_STATUS.md: version numbers seen in the text: 0.2.3, 0.2.7, 0.2.9
- projects/P07/NEXT_ACTIONS.md: version numbers seen in the text: 0.2.7
- projects/P08/CURRENT_STATUS.md: version numbers seen in the text: 0.3.0
- projects/P08/NEXT_ACTIONS.md: version numbers seen in the text: 0.2.2, 0.3.0
- projects/P09/CURRENT_STATUS.md: version numbers seen in the text: 1.4.0, 1.4.2
- projects/P09/NEXT_ACTIONS.md: version numbers seen in the text: 1.4.1
- projects/P10/CURRENT_STATUS.md: version numbers seen in the text: 1.0.4, 1.0.1, 1.0.3, 1.0.2
- projects/P10/NEXT_ACTIONS.md: version numbers seen in the text: 1.0.5
- projects/P13/NEXT_ACTIONS.md: version numbers seen in the text: none


## HOW TO REPLY (exactly this format, one reply)
Line 1: PROMPT ID: S03-META
Line 2: AI: Meta AI | Model/version you are | Issue time copied: 2026-12-18 05:40 UTC | Your time: <UTC, AI-stated, unverified>
A. VERDICT: ten lines at most.
B. FINDINGS table. Columns: Finding ID (S03-META-F01, F02, ...), UTC time, Product, File path (and raw link), Line, VERIFIED or GUESS, Severity (Critical / Major / Minor), What is wrong in plain words, Suggested fix (one line; a patch as text is welcome).
C. CLEARED: the calls or files you checked and found safe, with the reason (so we do not re-check them).
D. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. The rest is Minor.