# ops-register: START HERE (one page). Branch: master.
THE RULE AGAINST TOO MANY FILES: only the files marked CANONICAL are kept current. Everything else is SNAPSHOT (dated, read-only, never edit) or ARCHIVE. No new .md may be created unless it gets a row in this table in the same commit. One topic = one file.
| File | Class | Purpose (read when) |
|---|---|---|
| README.md | CANONICAL | this index |
| HANDOUT-P10-P11-2026-12-10.md | CANONICAL | Priority 10 (VDRW) and 11 (LALKITAB) audit, status, and 100-step plans, 10 Dec 2026 |
| plans/P10-VDRW-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 10 (Vastu Draw) audit and 100-step commercial release plan |
| plans/P11-LALKTB-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 11 (Jyotish / Lal Kitab) audit and 100-step commercial release plan |
| plans/P8-startup-coach-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 8 (startup coach) 100-step commercial release plan (audited; moved from old PR 10 which targeted main) |
| plans/P9-demerger-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 9 (demerger) 100-step commercial release plan (audited; moved from old PR 10 which targeted main) |
| checklists/CL-VDRW.csv | CANONICAL | 100 checklist points, Vastu Draw commercial release |
| checklists/CL-LALKTB.csv | CANONICAL | 100 checklist points, Jyotish / Lal Kitab commercial release |
| dossier/vdrw.md | CANONICAL | Vastu Draw dossier (manifest, versions, evidence) |
| dossier/lalktb.md | CANONICAL | Jyotish / Lal Kitab dossier (repos, Cloudflare, hosts, evidence) |
| audit-reports/2026-12-10/ | EVIDENCE | Test output, version check and live checks for 2026-12-10 |
| GATES.md | CANONICAL | YES/NO gates + routes: read at the start of EVERY session |
| NOW.md | CANONICAL | live state, what is running, next |
| BOSS-PROMPT.md | CANONICAL | role, owner rulings |
| VERSIONS.csv | CANONICAL | version of every product/site/page |
| PROJECTS.json | CANONICAL (data) | the project map: every project_code (e.g. CMPL, PRJX), its repo, live URL, database config and channels. Owner must confirm the codes before use. Edit in place. |
| projects/P13/REQUIREMENTS.md | CANONICAL (new) | P13 Sumeet Vastu stage 1: 19 owner requirements |
| projects/P13/NEXT_ACTIONS.md | CANONICAL (new) | P13 next actions and owner-needed list |
| releases.csv, audits.csv, pending.csv, tests.csv, products.csv, websites.csv, pages.csv | CANONICAL (data) | the registers (append rows, no new files) |
| dossier/*.md (one file per product, INDEX.md lists them) | CANONICAL | the detailed notes of every product: identity, live version, full version history, how it works, build/deploy/rollback steps, tests, audits, rulings, faults, first 5 steps for a fresh session. Update in place after every release (GATE R item 11) |
| version-history.csv | CANONICAL (data) | every version of every product: version, date, what changed, why, PR/commit, deploy id |
| checklist-50.csv | CANONICAL (data) | the owner's summary view of the 51 points (detail now in checklists/CL-*.csv; MAP-from-checklist-50.csv maps old to new); THE 50-point checklist (owner's 22-item list expanded: games, dpdp, Townhall, Rajat Sir, Projexa, Moneypenny, Partner Circle, API hub, marketing, IT Services, platform); update the status column here, never in a new file |
| checklists/INDEX.md | CANONICAL | start here for the small numbered checklists (17 CL-*.csv, 210 points), their status words and the 5-step resume; the folder also holds MAP-from-checklist-50.csv, CHECKLIST-VERSIONS.csv and the registers below |
| checklists/CL-*.csv | CANONICAL (data) | one small checklist per area (CL-HOME, CONSOLE, HOUSIE, BINGO, LUCKYDRAW, GAMES-COMMON, DPDP, RAJATSIR, ITSERVICES, TOWNHALL, PROJEXA, MONEYPENNY-PAYMENTS, MARKETING, APIHUB-OTHER, PLATFORM, RULES-WORDS, RULES-MONEY-PROCESS): update the point, never add a new file |
| checklists/REG-REPOS, REG-WEBPAGES, REG-MDFILES, REG-WORKLOG, REG-PENDING-BY-PRODUCT, REG-VERSION-HISTORY-ALL (.csv) | CANONICAL (data) | registers of every repo, live page, .md file, piece of work, pending item and version; REG-WORKLOG gets a row after every merge/deploy/audit/decision |
| checklists/DISCREPANCIES.md | CANONICAL | where records disagree and what to check (short table) |
| MASTER-PLAN-100-2026-12-02.md | CANONICAL | the plan to 100% (reconcile with state/COMPARE-* fix lists) |
| NO-FORGETTING-RULES.md | CANONICAL | why and how not to forget |
... more files changed
