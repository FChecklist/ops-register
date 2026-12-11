# ops-register: START HERE (one page). Branch: master.

THE RULE AGAINST TOO MANY FILES: only the files marked CANONICAL are kept current. Everything else is SNAPSHOT (dated, read-only, never edit) or ARCHIVE. No new .md may be created unless it gets a row in this table in the same commit. One topic = one file.

| File | Class | Purpose (read when) |
|---|---|---|
| README.md | CANONICAL | this index |
| SESSIONS-24H-2026-12-11.md | CANONICAL (expires 12 Dec 2026 05:59 IST) | shared rules and tasks for the four priority sessions' 24-hour run |
| checklists/REL-GAMES-100.csv, REL-TOWNHALL-100.csv, REL-DPDP-100.csv, REL-PROJEXA-100.csv, REL-VASTUDRAW-100.csv, REL-STARTUP-100.csv | CANONICAL (data) | 100-step YES/NO release checklist per product, owner's target flow of 11 Dec 2026 (Jyotish uses CL-LALKTB.csv) |
| COMPLETION-PLAN-TO-12DEC-0600.md | CANONICAL (expires 12 Dec 2026 06:00 IST) | completion and release plan for the six products, time gates, owner-only items |
| status/COORD.md | CANONICAL | coordinator's 30-minute audit notes |
| handoff/HANDOFF-S-A.md to S-D.md (on each session's status branch) | CANONICAL | each session's resume notes |
| status/S-A.md, S-B.md, S-C.md, S-D.md | CANONICAL | hourly status of each priority session (each session writes only its own file) |
| HANDOUT-P10-P11-2026-12-10.md | CANONICAL | Priority 10 (VDRW) and 11 (LALKITAB) audit, status, and 100-step plans, 10 Dec 2026 |
| plans/P10-VDRW-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 10 (Vastu Draw) audit and 100-step commercial release plan |
| plans/P11-LALKTB-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 11 (Jyotish / Lal Kitab) audit and 100-step commercial release plan |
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
| state/TAMBOLA-STANDARD-2026-12-02.md | CANONICAL | 99 YES/NO rules for words, flow, console, UI/UX, terms, English, chat, credits |
| state/STATE-*-2026-12-02.md (GAMES, TOWNHALL, VERIDIAN, PROJEXA, RAJATSIR, PLATFORM, CLOUDFLARE, ALL-REPOS, ALL-PAGES) | SNAPSHOT 2 Dec | what was built/working/pending per product at that date; refresh by NEW dated file only when the state changes materially |
| state/COMPARE-*-2026-12-02.md (RAJATSIR, VERIDIAN-PROJEXA, GAMES all done) | SNAPSHOT | product vs standard + fix lists for builders |
| state/MD-FILES-GUIDE-30DAYS-*, MD-INDEX-30DAYS-*.csv | SNAPSHOT | what the 1,303 older .md files are |
| CHECKLIST-REWORK-2026-12-02.md, MARKETING-STATUS-2026-12-02.md | SNAPSHOT | earlier status tables, superseded by NOW.md + STATE |
| PLAN-points-2026-12-01.md, PLAN-end-to-end-2026-12-01.md, PLAN-to-2dec-1200ist.md, TOWNHALL-FLOW-REVIEW-2026-12-01.md, MASTER-REGISTER-README.md | ARCHIVE (kept, do not follow) | older plans, folded into MASTER-PLAN-100 |
| FINAL-2dec.md | SNAPSHOT (was CANONICAL until 2 Dec 12:00 IST) | final report |

Where the OLD material is (do not copy it here; link to it): marketing-ledger/plans, marketing-ledger/boss (audits, deploys, specs), memory folder. If you need a fact, grep these, do not write another summary.
Update rule: change a CANONICAL file in place (git keeps history). New dated snapshots only for state notes. Never push to branch `main`.
