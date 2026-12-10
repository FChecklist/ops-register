# P9 - Demerger of products from compliance-tracker and projexa: 100-step commercial release plan

Owner priority 9 (memory `boss-priorities-and-ram-protocol-2026-10-29`). Audit date 10 Dec 2026. Read-only audit: nothing was moved, deleted or deployed.

## Product map (audit)

| Product | Where the code lives now | Repo of record | Status |
|---|---|---|---|
| 1 Games (Tambola, Bingo, TTT, Snakes, Luck, Lucky Draw, console, home) | corporate-* repos | separate, exists | VERIFIED |
| 2 Veridian DPDP | veridian-dpdp repo AND dpdp-app/ in compliance-tracker | duplicate | GAP |
| 3 Townhall | townhall-records repo | separate, exists | VERIFIED (code in compliance-tracker not searched) |
| 4 CA/CS | not found | none | GAP |
| 5 Startup (rajatsir.com) | rajatsir-site | separate, exists | VERIFIED |
| 6 Sumeet fit-out (Projexa) | projexa repo | projexa | BLOCKED (owner discussion) |
| 7 Compliance and audit | compliance-tracker | this repo | VERIFIED; needs scope cut |
| 8 Facilities / building management | not found (likely projexa) | none | BLOCKED |

## Summary

| Status | Count |
|---|---|
| VERIFIED | 7 |
| CLAIMED | 6 |
| OPEN | 42 |
| GAP | 4 |
| OWNER | 21 |
| BLOCKED | 20 |

**Commercially ready today?** No. Products 2, 4, 6 and 8 need owner decisions or Projexa discussion first. Product 7 needs a scope inventory before anything is removed.


## Research results (10 Dec 2026, read-only)

- **Step 23 (DPDP duplicate): RESOLVED.** `FChecklist/veridian-dpdp` (created from compliance-tracker commit 7ff2f835d, code only) and the `dpdp-app/` folder in compliance-tracker are byte-identical (`diff -rq`: 0 differences). Next decision: keep one copy and remove the other after the owner confirms the canonical repo. Owner action (step 25/29).
- **Steps 10, 36, 46 (search for game, Townhall and CA/CS code in compliance-tracker and projexa): no hits** from the GitHub code search for `townhall`, `ca-cs`, `CA/CS`, `tambola`, `bingo`. Caveat: GitHub code search indexes only part of a repo, so zero hits is not proof of absence. A full check needs a local grep of a clone (not done here).
- **Projexa steps (11, 53-56, 67-74, 83, 90):** still BLOCKED. No Projexa work was done.


## Owner answers on Projexa (10 Dec 2026, questions asked one at a time)

- **Projexa scope:** keep projexa as it is. No Projexa repo split for now.
- **Databases (projexa and compliance):** decide after the repo split.
- **Domains:** decide per domain, one at a time.
- **Facilities:** not built yet. Its repo is created only when the work starts. Search found no building-management code in projexa (no matching file names or text in src).
- **Next step:** compliance split only.
- **Projexa and construction routes in compliance-tracker:** keep for now.
- **Compliance-only modules to keep:** compliance, documents, notices, tasks.

**Inventory (read-only, compliance-tracker):** API v1 folders: brain, compliance, connectors, construction, documents, erp, notices, openapi.json, platform, pms, projexa, reports, tasks. Projexa routes: 302 files. Construction routes: 36 files.

**Proposed move list, awaiting owner approval before any code is moved:**
- Move out now: brain, connectors, erp, pms, platform, reports.
- Keep for now: compliance, documents, notices, tasks, projexa, construction (until Projexa is split).
- Not moved: anything that Projexa calls (the proxy surface) until the Projexa discussion.


## Owner decision: keep what is for Projexa (10 Dec 2026)

Checked read-only: every one of brain, connectors, erp, pms, platform and reports is imported by Projexa-linked code (counts of Projexa-linked files that import each module: brain 11, connectors 3, erp 33, pms 18, platform 8, reports 38). Per the owner's instruction, everything used by the Projexa project stays in compliance-tracker. So the 'move out now' list is EMPTY for now, and the compliance split has nothing safe to move until the Projexa split is decided.


## My decisions (10 Dec 2026, owner: 'decide yourself')

- **Compliance split: paused.** The move-out list is empty, because every candidate module is used by Projexa-linked code. Nothing moves until the Projexa split is decided.
- **Projexa release with Sumeet's 111 requirements: NOT released.** Status per the 7 Dec report: 0 of 109 in-scope requirements verified live; 98 have a test file on main; 8 contradictions between the register and the 30 Aug audit.
- **First fix made:** `FChecklist/projexa` PR #509 (branch fix/projects-create-name-validation): POST /api/projects refuses a non-text or blank name with 400 (live 500 found on 7 Dec). Four unit tests pass. Not merged.
- **Next steps (from the 7 Dec report, in order):** merge and audit PR #509; find the BOQ create path live; re-test the 8 contradictions live; live-check rows 20-111; publish the count (checklist 8.3).

## Steps

| # | Area | Action | Status | Evidence / finding |
|---|---|---|---|---|
| 1 | Gate | Owner rule (29 Oct): no work on Projexa until the owner has discussed it. Every Projexa step below is BLOCKED until then. | BLOCKED | memory product-and-domain-architecture-2026-10-29 |
| 2 | Gate | Confirm the meaning of demerger: extract each product into its own repo with history, keep old copies until verified, then remove. | OWNER | memory: 'plan P9 as extraction into separate repos with history and rollback' |
| 3 | Inventory | Inventory top-level folders of FChecklist/compliance-tracker. | VERIFIED | gh api: 36 dirs incl. src, dpdp-app, projexa-link-pages, office-addin, mini-services, workers, ai-os |
| 4 | Inventory | Inventory top-level folders of FChecklist/projexa. | VERIFIED | gh api: 16 dirs incl. src, supabase, extension, drizzle, R80_PART7_KT |
| 5 | Inventory | Map product -> repo of record for all 8 products. | GAP | see product map table in this plan; CA/CS and facilities have no repo found |
| 6 | Inventory | Freeze: no moves until plan approved. | OWNER | owner go-ahead needed |
| 7 | Governance | Register Rule 11 claim in ai-os/boss/ACTIVE-CLAIMS.yaml for compliance-tracker work. | OPEN | required before any compliance-tracker edit |
| 8 | Governance | One releases.csv / VERSIONS.csv row per product after each move. | OPEN | ops-register |
| 9 | Games | List all corporate-* game repos and confirm each exists. | VERIFIED | gh repo list: corporate-tambola, -bingo, -tic-tac-toe, -snakes-and-ladders, -luck-by-chance, -luckydraw, -console, -home, -games-site, Corporate-Games index |
| 10 | Games | Confirm no game code remains in compliance-tracker or projexa. | OPEN | not searched in this audit |
| 11 | Games | Confirm no game code remains in projexa. | BLOCKED | Projexa rule |
| 12 | Games | Index repo Corporate-Games lists every product and its live URL. | OPEN | not read |
| 13 | Games | Decide public or private for each game repo (several are public). | OWNER | repo visibility: tambola, bingo, console, home are public |
| 14 | Games | Each game repo has CI and a release note file. | OPEN | not checked |
| 15 | Games | Games master console and home site wiring checked against each game. | OPEN | corporate-console, corporate-home |
| 16 | Games | Payments for games only via IT Services + Razorpay (owner rule). | CLAIMED | memory payments-only-itservices-razorpay-2026-10-29 |
| 17 | Games | Notify-me push service repo (corporate-push) registered. | OPEN | private repo exists |
| 18 | Games | Scheduler repo paths updated if any game path moves. | OPEN | FChecklist/scheduler |
| 19 | Games | Game tests green in each repo. | OPEN | not run; heavy runs to cloud |
| 20 | Games | Game repos commercial readiness reviewed (P1-P5 cycle). | OWNER | separate priority P1-P5 |
| 21 | DPDP | DPDP repo FChecklist/veridian-dpdp exists (pushed 10 Dec). | VERIFIED | gh repo list |
| 22 | DPDP | DPDP code also exists as dpdp-app/ inside compliance-tracker. | VERIFIED | gh api contents dpdp-app: 40+ entries |
| 23 | DPDP | Diff dpdp-app/ against veridian-dpdp: which copy is canonical? | GAP | two copies; not compared |
| 24 | DPDP | Confirm live DPDP host dpdp.veridian-aios.com and its deploy source. | OPEN | memory P6 and domain map |
| 25 | DPDP | Move dpdp-app history into veridian-dpdp (subtree split), keep old folder until verified. | OWNER | needs go-ahead |
| 26 | DPDP | DPDP tests green in veridian-dpdp after move. | OPEN |  |
| 27 | DPDP | DPDP wrangler/Pages config names only, no secret values in git. | OPEN | dpdp-app/wrangler.toml, .env.example |
| 28 | DPDP | DPDP partner/institution docs and DEPLOY.md match new repo. | OPEN |  |
| 29 | DPDP | Remove dpdp-app/ from compliance-tracker after verification. | OWNER | after step 26 |
| 30 | DPDP | DPDP payments via IT Services only. | CLAIMED | memory rule |
| 31 | DPDP | DPDP consent and retention wording reviewed by owner. | OWNER |  |
| 32 | DPDP | DPDP registry rows updated. | OPEN |  |
| 33 | DPDP | DPDP commercial readiness review (P6 cycle). | OWNER | separate priority P6 |
| 34 | DPDP | DPDP rollback id recorded before any move. | OPEN |  |
| 35 | Townhall | Townhall repo FChecklist/townhall-records exists (pushed 10 Dec). | VERIFIED | gh repo list |
| 36 | Townhall | Search compliance-tracker and projexa for townhall code. | OPEN | not searched |
| 37 | Townhall | Townhall domain townhall.veridian-aios.com vs townhall-records.com decided. | OWNER | memory: domain map says Townhall on townhall-records.com (superseded note) |
| 38 | Townhall | Townhall repo CI and tests green. | OPEN |  |
| 39 | Townhall | Townhall payments via IT Services only. | CLAIMED | memory rule |
| 40 | Townhall | Townhall release notes and version row. | OPEN |  |
| 41 | Townhall | Townhall commercial readiness review (P7 cycle). | OWNER | separate priority P7 |
| 42 | Townhall | Townhall repo visibility decided. | OWNER |  |
| 43 | Townhall | Townhall live check. | OPEN |  |
| 44 | Townhall | Townhall rollback id recorded. | OPEN |  |
| 45 | CA/CS | CA/CS product (ca-cs.veridian-aios.com): no GitHub repo found. | GAP | gh repo list has no ca-cs match |
| 46 | CA/CS | Locate CA/CS code across compliance-tracker, projexa, veridian-ai-os. | OPEN | not searched |
| 47 | CA/CS | Create CA/CS repo with its own history. | OWNER | needs go-ahead |
| 48 | CA/CS | CA/CS domain and live status checked. | OPEN |  |
| 49 | CA/CS | CA/CS payments via IT Services only. | CLAIMED | memory rule |
| 50 | CA/CS | CA/CS commercial readiness review. | OWNER |  |
| 51 | Compliance | compliance-tracker is the compliance product (src, drizzle, ai-os, scripts). | VERIFIED | top-level dirs |
| 52 | Compliance | Inventory non-compliance modules in src (project, CRM, HR, finance, construction). | GAP | memory: compliance ONLY; scope of removal not inventoried |
| 53 | Compliance | Remove projexa-link-pages/ from compliance-tracker. | BLOCKED | projexa-facing |
| 54 | Compliance | Remove /api/v1/projexa/* surface from compliance-tracker. | BLOCKED | projexa-facing |
| 55 | Compliance | Construction/BOQ modules: decide owner (facilities or Sumeet fit-out). | BLOCKED | projexa-facing |
| 56 | Compliance | Remove DB coupling to Supabase projexa project. | BLOCKED | P10 and Projexa rule |
| 57 | Compliance | Decide office-addin/, mini-services/, workers/ owner. | OWNER |  |
| 58 | Compliance | Compliance test suite green after removals. | OPEN | run in cloud session |
| 59 | Compliance | Authz drift guard still green after removals (authz-gap-inventory test). | OPEN | memory R75 |
| 60 | Compliance | Any DB migration needed: owner approval before running. | OWNER | AGENTS rules; no migration without go-ahead |
| 61 | Compliance | README and AGENTS.md describe compliance-only scope. | OPEN |  |
| 62 | Compliance | ai-os governance files updated for scope. | OPEN |  |
| 63 | Compliance | Compliance commercial release gate (P-cycle) documented. | OPEN | ops-register COMMERCIAL-RELEASE-GATE-2026-12-06 |
| 64 | Compliance | Compliance registry rows updated. | OPEN |  |
| 65 | Compliance | Compliance rollback plan. | OPEN |  |
| 66 | Compliance | Compliance deploy gate: no Vercel deploy without owner approval. | CLAIMED | CLAUDE.md R76/R87 policy |
| 67 | Projexa | Owner discussion on demerger of Projexa. | BLOCKED | rule step 1 |
| 68 | Projexa | Inventory projexa internals beyond top-level dirs. | BLOCKED | read-only study allowed per memory; not done here |
| 69 | Projexa | Separate Sumeet fit-out product (fitout.projexa.com) from facilities. | BLOCKED | owner decision |
| 70 | Projexa | Create facilities repo (buildingmanagement.projexa.com). | BLOCKED | owner decision |
| 71 | Projexa | Projexa Supabase project evpckeuxgvahguwsaeul: no change without owner. | BLOCKED | memory rule |
| 72 | Projexa | projexa-ai.com domain: DOMAIN_OWNERSHIP check before any change. | BLOCKED | AGENTS Rule 13 |
| 73 | Projexa | Vercel project projexa state checked (paused or live). | BLOCKED | Vercel lockdown rules |
| 74 | Projexa | Projexa tests green after split. | BLOCKED |  |
| 75 | Projexa | Projexa payments via IT Services only. | CLAIMED | memory rule |
| 76 | Projexa | Projexa registry rows. | BLOCKED |  |
| 77 | Projexa | Projexa rollback plan. | BLOCKED |  |
| 78 | Projexa | Projexa commercial readiness review. | BLOCKED | separate cycle; owner discussion first |
| 79 | Projexa | Projexa domain-drift workflow updated for new layout. | BLOCKED | domain-drift-check.yml |
| 80 | Projexa | Projexa owner sign-off recorded. | OWNER |  |
| 81 | Shared | List consumers of veridian-ui-kit. | OPEN | repo exists (pushed 28 Aug) |
| 82 | Shared | List consumers of veridian-bridge. | OPEN | repo exists (pushed 24 Aug) |
| 83 | Shared | Find cross-repo imports between compliance-tracker and projexa. | BLOCKED | projexa |
| 84 | Shared | Env var names used per repo (names only). | OPEN | no values in git |
| 85 | Shared | CI present in each new repo. | OPEN |  |
| 86 | Shared | GitHub Actions secrets per repo set by owner. | OWNER | names only |
| 87 | Shared | Cookie/session domain sharing between products reviewed. | OPEN |  |
| 88 | Shared | veridian-ai-os governance repo referenced by each product. | OPEN | repo exists (pushed 1 Sep) |
| 89 | Shared | veridian-brain and veridian-scripts: owner of each decided. | OWNER |  |
| 90 | Shared | Shared DB coupling audit across products. | BLOCKED | projexa DB |
| 91 | Release | Check history is preserved in each extracted repo. | OPEN | git subtree split |
| 92 | Release | Old copies kept until verified (memory rule). | OPEN |  |
| 93 | Release | Test suites green in every new repo. | OPEN | cloud sessions for heavy runs |
| 94 | Release | Deploy each product separately after two PASS audits. | OWNER | memory rule |
| 95 | Release | Registry rows per repo. | OPEN |  |
| 96 | Release | README, CHANGELOG, deploy notes per repo. | OPEN |  |
| 97 | Release | Commercial terms and pricing per product reviewed. | OWNER |  |
| 98 | Release | Rollback id per product recorded. | OPEN |  |
| 99 | Release | Final cross-import audit: zero leftover links between products. | OPEN |  |
| 100 | Release | Owner sign-off to archive old copies. | OWNER |  |

## What is missing or incomplete (point by point)
1. [BLOCKED] Owner rule (29 Oct): no work on Projexa until the owner has discussed it. Every Projexa step below is BLOCKED until then.
2. [OWNER] Confirm the meaning of demerger: extract each product into its own repo with history, keep old copies until verified, then remove.
5. [GAP] Map product -> repo of record for all 8 products.
6. [OWNER] Freeze: no moves until plan approved.
11. [BLOCKED] Confirm no game code remains in projexa.
13. [OWNER] Decide public or private for each game repo (several are public).
20. [OWNER] Game repos commercial readiness reviewed (P1-P5 cycle).
23. [GAP] Diff dpdp-app/ against veridian-dpdp: which copy is canonical?
25. [OWNER] Move dpdp-app history into veridian-dpdp (subtree split), keep old folder until verified.
29. [OWNER] Remove dpdp-app/ from compliance-tracker after verification.
31. [OWNER] DPDP consent and retention wording reviewed by owner.
33. [OWNER] DPDP commercial readiness review (P6 cycle).
37. [OWNER] Townhall domain townhall.veridian-aios.com vs townhall-records.com decided.
41. [OWNER] Townhall commercial readiness review (P7 cycle).
42. [OWNER] Townhall repo visibility decided.
45. [GAP] CA/CS product (ca-cs.veridian-aios.com): no GitHub repo found.
47. [OWNER] Create CA/CS repo with its own history.
50. [OWNER] CA/CS commercial readiness review.
52. [GAP] Inventory non-compliance modules in src (project, CRM, HR, finance, construction).
53. [BLOCKED] Remove projexa-link-pages/ from compliance-tracker.
54. [BLOCKED] Remove /api/v1/projexa/* surface from compliance-tracker.
55. [BLOCKED] Construction/BOQ modules: decide owner (facilities or Sumeet fit-out).
56. [BLOCKED] Remove DB coupling to Supabase projexa project.
57. [OWNER] Decide office-addin/, mini-services/, workers/ owner.
60. [OWNER] Any DB migration needed: owner approval before running.
67. [BLOCKED] Owner discussion on demerger of Projexa.
68. [BLOCKED] Inventory projexa internals beyond top-level dirs.
69. [BLOCKED] Separate Sumeet fit-out product (fitout.projexa.com) from facilities.
70. [BLOCKED] Create facilities repo (buildingmanagement.projexa.com).
71. [BLOCKED] Projexa Supabase project evpckeuxgvahguwsaeul: no change without owner.
72. [BLOCKED] projexa-ai.com domain: DOMAIN_OWNERSHIP check before any change.
73. [BLOCKED] Vercel project projexa state checked (paused or live).
74. [BLOCKED] Projexa tests green after split.
76. [BLOCKED] Projexa registry rows.
77. [BLOCKED] Projexa rollback plan.
78. [BLOCKED] Projexa commercial readiness review.
79. [BLOCKED] Projexa domain-drift workflow updated for new layout.
80. [OWNER] Projexa owner sign-off recorded.
83. [BLOCKED] Find cross-repo imports between compliance-tracker and projexa.
86. [OWNER] GitHub Actions secrets per repo set by owner.
89. [OWNER] veridian-brain and veridian-scripts: owner of each decided.
90. [BLOCKED] Shared DB coupling audit across products.
94. [OWNER] Deploy each product separately after two PASS audits.
97. [OWNER] Commercial terms and pricing per product reviewed.
100. [OWNER] Owner sign-off to archive old copies.

## Review of the checklist
- VERIFIED rows were checked against GitHub repo listings and folder listings in this audit.
- BLOCKED rows cannot be done until the owner discusses Projexa. That discussion is the first owner action.
- Conflicts recorded: DPDP duplicate (steps 22-23), CA/CS missing repo (step 45), facilities location (product 8).
