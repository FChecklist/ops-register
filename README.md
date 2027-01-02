# ops-register: START HERE (one page). Branch: master.

THE RULE AGAINST TOO MANY FILES: only the files marked CANONICAL are kept current. Everything else is SNAPSHOT (dated, read-only, never edit) or ARCHIVE. No new .md may be created unless it gets a row in this table in the same commit. One topic = one file.

| File | Class | Purpose (read when) |
|---|---|---|
| README.md | CANONICAL | this index |
| audit-reports/2026-12-31/AUDIT-DPDP-PR133-2026-12-31.md | SNAPSHOT | Independent audit of veridian-dpdp PR 133: verdict and release order |
| project-1526/README.md | CANONICAL | 1526 points completion project (Phase 1): plan, rules, counts, parked points |
| project-1526/PHASE1-1526-TRACKER.csv | CANONICAL | One row per point of the 1526 points project: status, wave, executor, evidence |
| project-1526/PHASE1-OPEN-CLASSIFIED-2026-12-26.csv | SNAPSHOT | Open Phase 1 points on 26 Dec, classed: agent / owner / outside party / looks done, with counts per product |
| project-1526/RECON-2026-12-25/COMPLETION-PLAN.md | SNAPSHOT | Order of work to finish Phase 1 |
| project-1526/RECON-2026-12-25/P-projects.md | SNAPSHOT | Completion by project, 25 Dec |
| project-1526/RECON-2026-12-25/WORK-7DAYS.csv | SNAPSHOT | Work completed 18-25 Dec, with evidence |
| project-1526/RECON-2026-12-25/P01-MARKETING.md | SNAPSHOT | Daily marketing status, 18-25 Dec |
| project-1526/DPDP-100/DPDP-100-STATUS-2026-12-27.csv | SNAPSHOT | DPDP 100 steps classed on 27 Dec: done / partly / needs owner |
| audit-reports/PHASE1-WAVE2-2026-12-23/row-batches/row-batches-A-B1-B2-C-verdicts-2026-12-23.csv | CANONICAL | Independent read-only audit of 271 tracker rows (cloud batch A 58, re-read batches B1 64 and B2 63, never-run batch C 86) against the merged default branches of 23 Dec: 27 PASS, 95 FAIL, 149 NOT_VERIFIABLE; 20 rows moved to AUDITED |
| NOT-RELEASED-2026-12-30.md | SNAPSHOT | Work of 30 Dec 2026 that is not merged or deployed (open pull requests, audit verdicts, owner decisions) |
| HANDOUT-P10-P11-2026-12-10.md | CANONICAL | Priority 10 (VDRW) and 11 (LALKITAB) audit, status, and 100-step plans, 10 Dec 2026 |
| plans/P10-VDRW-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 10 (Vastu Draw) audit and 100-step commercial release plan |
| plans/P11-LALKTB-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 11 (Jyotish / Lal Kitab) audit and 100-step commercial release plan |
| plans/P8-startup-coach-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 8 (startup coach) 100-step commercial release plan (audited; moved from old PR 10 which targeted main) |
| plans/P9-demerger-commercial-release-plan-2026-12-10.md | CANONICAL | Priority 9 (demerger) 100-step commercial release plan (audited; moved from old PR 10 which targeted main) |
| plans/AI-ASSISTANT-CONNECTORS-PLAN-2026-12-26.md | CANONICAL PLAN | "Add to ChatGPT/Claude/Gemini/Copilot/Grok" for DPDP, Games, Townhall: platform rules, shared MCP design, tool map, rollout, owner decisions (plan only, nothing built) |
| portfolio/CHATGPT-AUDIT-24H-REPLY-2026-12-16.md | CANONICAL | ChatGPT independent audit of the coordinator last 24 hours (16 Dec 2026), unchanged |
| portfolio/CHATGPT-AUDIT-24H-TRIAGE-2026-12-17.md | STATE NOTE (17 Dec 2026) | Line-by-line triage of that audit: what is relevant now, what is already fixed, who acts |
| portfolio/STATUS-2026-12-17.md | STATE NOTE (17 Dec 2026) | Versions live vs built for P05-P10 and P13, owner decisions of the day, machine check |
| portfolio/STATUS-2026-12-17-EVENING.md | STATE NOTE (17 Dec 2026, evening) | Live versions with deploy and rollback ids, work done, audits, owner decisions and open owner items; supersedes the morning table |
| portfolio/STATUS-2026-12-17-NIGHT.md | STATE NOTE (17 Dec 2026, night) | Changes since the evening note: audits, relay redesign, Sumeet Vastu fix round, Housie PR 69, Projexa PRs, machines |
| portfolio/TESTING-COMMON-2026-12-17.md | STATE NOTE (17 Dec 2026) | Common testing update, 18 Oct to 17 Dec 2026: every test, audit and live check by product, owner-named failures, recurring red workflows, gaps and open owner test steps |
| portfolio/STATUS-2026-12-17-LATE.md | STATE NOTE (17 Dec 2026, late) | Housie 1.17.16 and Vastu Draw 1.1.1 live with deploy and rollback ids; Sumeet Vastu 0.2.12 and the Vastu relay merged, not released; audits; owner decisions; open items |
| portfolio/PLAN-100-PERCENT-2026-12-17.md | CANONICAL PLAN | Definition of 100 percent without and with commercial release, per-product work for P05 to P10 and P13, waves, rules |
| portfolio/OWNER-CHASE-LIST-2026-12-17.md | WORKING LIST (update in place) | Every owner decision, access step and test in unblocking order, with recommended defaults and status |
| projects/P10/RESEARCH-PUBLIC-REPOS-2026-12-17.md | STATE NOTE (17 Dec 2026) | Vastu Draw study of 12 public repos: licence verdicts, logic and method, compass pipeline, five-engine verdict, backlog |
| projects/P10/research/notes-A-astro-engines.md | RESEARCH NOTES | Per-repo notes: Xalen Ephemeris, DivineAPI x2, Metaphysics Engine |
| projects/P10/research/notes-B-vastu-and-plan-tools.md | RESEARCH NOTES | Per-repo notes: AstroVastuPro, kinvastu, aihouseplanner, property-design-cad |
| projects/P10/research/notes-C-compass-fengshui-mahavastu.md | RESEARCH NOTES | Per-repo notes: online-compass, FengShuiCalculators, jc7k/fengshui, uiYzzi/fengshui; MahaVastu search; compass methods |
| checklists/CL-VDRW.csv | CANONICAL | 100 checklist points, Vastu Draw commercial release |
| checklists/CL-LALKTB.csv | CANONICAL | 100 checklist points, Jyotish / Lal Kitab commercial release |
| dossier/vdrw.md | CANONICAL | Vastu Draw dossier (manifest, versions, evidence) |
| dossier/lalktb.md | CANONICAL | Jyotish / Lal Kitab dossier (repos, Cloudflare, hosts, evidence) |
| audit-reports/2026-12-10/ | EVIDENCE | Test output, version check and live checks for 2026-12-10 |
| ai-prompts/ (README.md, STRATEGY.md, GUARDRAILS.md, TEMPLATE.md, FINDINGS.csv, SCOREBOARD.md, P05..P13/prompts, P05..P13/replies, SWEEP/prompts, SWEEP/replies) | CANONICAL | Prompts for free AI chat models and their saved replies, by product, with prompt ids and GitHub UTC times; history survives model changes |
| portfolio/SECRET-SCAN-2026-12-18.md | STATE NOTE (18 Dec 2026) | Secret scan of all 57 public repos: what is exposed, what needs rotation (no values) |
| projects/P11/NUMEROLOGY-LOGIC-2026-12-18.md | REQUIREMENT (owner input, 18 Dec 2026) | Numerology logic 1 to 5 for Jyotish Engine and Vastu Draw, open questions |
| portfolio/STATUS-2026-12-18-PHASE1.md | STATE NOTE (18 Dec 2026) | Phase 1 percent per product P05 to P13 (estimates), what changed, what blocks |
| portfolio/STATUS-2026-12-23-LAST-12H.md | STATE NOTE (23 Dec 2026, last 12 hours) | Work from 09:48 to about 22:20 IST: 57 merged pull requests by repository (none deployed), open PRs, 51 stale PRs closed, deleted scrap repos, tracker before and after (Proven 0), owner decisions, versions live vs merged, what is not done |
| portfolio/OWNER-DECISIONS-2026-12-18.md | STATE NOTE (18 Dec 2026) | Owner decisions of 18 Dec: keys parked, 12-zone, privacy contact, mail sender, R-C17, lawyer |
| portfolio/LAWYER-BRIEF-2026-12-18.md | WORKING BRIEF (draft, 18 Dec 2026) | One lawyer package for P06, P07, P09, P10: questions and facts |
| portfolio/PAYMENT-ARCHITECTURE.md | STATE NOTE (18 Dec 2026) | How every product takes money: site, brand console, MoneyPenny credits, IT Services, Razorpay. What exists, gaps, plan, owner questions. |
| portfolio/PAY-W1-WIRING-AUDIT-2026-12-18.md | AUDIT REPORT (18 Dec 2026) | Read-only wiring audit of console -> MoneyPenny -> IT Services -> Razorpay: findings, reuse list, minimum wiring per missing console. Verdicts: Games WIRED-WITH-GAPS; others NOT-WIRED. |
| portfolio/PHASE1-PAYMENT-CHAIN-ROADMAP-2026-12-20.md | STATE NOTE (20 Dec 2026) | Phase 1 payment chain (console, MoneyPenny credits, IT Services): status table and ordered steps to 100% |
| audit-reports/2026-12-20/DPDP-REV-1-firm-customer-publicpage.md | AUDIT REPORT (20 Dec 2026) | Read-only DPDP review: firm registration, customers, multi-customer, customer self-service, public policy page; Critical open invite link |
| audit-reports/2026-12-20/DPDP-REV-2-mail-replies-timers.md | AUDIT REPORT (20 Dec 2026) | Read-only DPDP review: Monday email (06:00 IST, not deployed), replies, all scheduled processes |
| audit-reports/2026-12-21/PHASE1-INDEP-SONNET-2026-12-21-REDACTED.md | AUDIT REPORT (21 Dec 2026, public redacted copy) | Phase 1 independent audit, first pass (Sonnet, read-only, public repositories): verdicts and counts; security, payment and personal-data detail withheld |
| audit-reports/2026-12-30/AUDIT-NEWWORK-P0-PRS-117-52-58-2026-12-30.md | AUDIT REPORT (30 Dec 2026) | Independent read-only audit of the P0 pull requests veridian-dpdp 117, voter-list 52 and rajatsir-site 58: verdict per exact head commit and findings |
| audit-reports/2026-12-30/USABILITY-DPDP.md | AUDIT REPORT (30 Dec 2026) | DPDP first-time-user usability and adoption audit for a CA / CS firm buyer: verdict, scores, action plan; public version |
| audit-reports/2026-12-30/USABILITY-TOWNHALL.md | AUDIT REPORT (30 Dec 2026) | Townhall human usability and adoption audit (read-only): verdict Not Ready, five scores, P0 to P2 plan; private findings kept outside this repository |
| audit-reports/2026-12-31/AUDIT-PRS-DPDP-123-129-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit of veridian-dpdp PRs 123 to 130: all PASS at the last audited heads (PR 129 failed at 6cfa7cd, passed at 65c51ba) |
| audit-reports/2026-12-31/AUDIT-VASTU-DRAW-PR86-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit of vastu-draw PR 86: FAIL at b12dd14, re-audit FAIL at ad0d5b2, third FAIL at f09483e, fourth PASS at 0f8e742, delta PASS at 6415eed (with probes vastu-draw-pr86-probe*.js) |
| audit-reports/2026-12-31/AUDIT-DEAD-CHECKOUT-REMOVAL-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit of the dead-checkout removal (Housie 132, Lucky Draw 69, Bingo 85, Moneypenny 41): four PASS at the audited heads |
| audit-reports/2026-12-31/AUDIT-TOWNHALL-74-RAJATSIR-61-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit: townhall-records PR 74 FAIL at 2c95342, re-audit PASS at d603b70; PR 75 PASS at 9cef02b; rajatsir-site PR 61 PASS at 94be207 |
| audit-reports/2026-12-31/AUDIT-PROJEXA-PR538-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit of projexa PR #538: migration 0033 alone PASS, PR PASS; addendum on PR #539 (public summary; detail held privately) |
| portfolio/P1CHAIN-REPLIES-ANALYSIS-2026-12-20.md | STATE NOTE (20 Dec 2026) | PM analysis of the first four AI replies on the Phase 1 payment chain: what was checked, where they agree, new items N1 to N7 |
| ai-prompts/DPDP/ (GEMINI-DPDP-REVIEW-PROMPT.md, DPDP-BRD.md, DPDP-BRD-GAP.md) | AI PROMPT: Gemini review of DPDP product against the BRD; BRD text; PM gap report (21 Dec 2026) |
| ai-prompts/GEMINI-GAMES-BRD-TRD-REVIEW-PROMPT.md | AI PROMPT: Gemini review of the games BRD and TRD (home, console, bingo, housie, lucky draw, MoneyPenny credits, IT Services); public repos only, no secrets | 21 Dec 2026 |
| ai-prompts/RUN/prompts/P1CHAIN-001..006 (six prompts), P1CHAIN-COMMON.md, P1CHAIN-BUNDLE-FOR-GEMINI.md | AI PROMPTS (20 Dec 2026) | Six free-chat AI prompts for Phase 1 payment chain audit and the next 24 hours; common brief; one-file bundle for Gemini |
| projects/P13/12-ZONE-DEFINITION-2026-12-18.md | REQUIREMENT (owner input, 18 Dec 2026) | 12-zone chakra table read from the owner's image; one edge question open (image file: projects/P13/12-zone-chakra-owner-image-2026-12-18.png) |
| project-1526/SMOKE-MATRIX-S1168.csv | CANONICAL | Smoke matrix cases (product x journey x device x market x state x role, live); PASS_RECORDED only from earlier records |
| tools/smoke-matrix.py | TOOL | Rebuilds project-1526/SMOKE-MATRIX-S1168.csv |
| GATES.md | CANONICAL | YES/NO gates + routes: read at the start of EVERY session |
| NOW.md | CANONICAL | live state, what is running, next |
| BOSS-PROMPT.md | CANONICAL | role, owner rulings |
| VERSIONS.csv | CANONICAL | version of every product/site/page |
| projects/P13/REQUIREMENTS.md | CANONICAL (new) | P13 Sumeet Vastu stage 1: 19 owner requirements |
| projects/P13/NEXT_ACTIONS.md | CANONICAL (new) | P13 next actions and owner-needed list |
| PROJECTS.json | CANONICAL (data) | the project map: every project_code (e.g. CMPL, PRJX), its repo, live URL, database config and channels. Owner must confirm the codes before use. Edit in place. |
| releases.csv, audits.csv, pending.csv, tests.csv, products.csv, websites.csv, pages.csv | CANONICAL (data) | the registers (append rows, no new files) |
| dossier/*.md (one file per product, INDEX.md lists them) | CANONICAL | the detailed notes of every product: identity, live version, full version history, how it works, build/deploy/rollback steps, tests, audits, rulings, faults, first 5 steps for a fresh session. Update in place after every release (GATE R item 11) |
| version-history.csv | CANONICAL (data) | every version of every product: version, date, what changed, why, PR/commit, deploy id |
| checklist-50.csv | CANONICAL (data) | the owner's summary view of the 51 points (detail now in checklists/CL-*.csv; MAP-from-checklist-50.csv maps old to new); THE 50-point checklist (owner's 22-item list expanded: games, dpdp, Townhall, Rajat Sir, Projexa, Moneypenny, Partner Circle, API hub, marketing, IT Services, platform); update the status column here, never in a new file |
| checklists/INDEX.md | CANONICAL | start here for the small numbered checklists (17 CL-*.csv, 210 points), their status words and the 5-step resume; the folder also holds MAP-from-checklist-50.csv, CHECKLIST-VERSIONS.csv and the registers below |
| checklists/CL-*.csv | CANONICAL (data) | one small checklist per area (CL-HOME, CONSOLE, HOUSIE, BINGO, LUCKYDRAW, GAMES-COMMON, DPDP, RAJATSIR, ITSERVICES, TOWNHALL, PROJEXA, MONEYPENNY-PAYMENTS, MARKETING, APIHUB-OTHER, PLATFORM, RULES-WORDS, RULES-MONEY-PROCESS): update the point, never add a new file |
| checklists/REG-REPOS, REG-WEBPAGES, REG-MDFILES, REG-WORKLOG, REG-PENDING-BY-PRODUCT, REG-VERSION-HISTORY-ALL (.csv) | CANONICAL (data) | registers of every repo, live page, .md file, piece of work, pending item and version; REG-WORKLOG gets a row after every merge/deploy/audit/decision |
| checklists/DISCREPANCIES.md | CANONICAL | where records disagree and what to check (short table) |
| project-1526/PHASE1-TRIAGE-2026-12-27.md | SNAPSHOT 27 Dec | Moneypenny PR and branch decisions, chat v1 audit order, master plan against older plans, PROJEXA main CI, and the proven / not proven journey matrix |
| MASTER-PLAN-100-2026-12-02.md | CANONICAL | the plan to 100% (reconcile with state/COMPARE-* fix lists) |
| NO-FORGETTING-RULES.md | CANONICAL | why and how not to forget |
| state/TAMBOLA-STANDARD-2026-12-02.md | CANONICAL | 99 YES/NO rules for words, flow, console, UI/UX, terms, English, chat, credits |
| state/STATE-*-2026-12-02.md (GAMES, TOWNHALL, VERIDIAN, PROJEXA, RAJATSIR, PLATFORM, CLOUDFLARE, ALL-REPOS, ALL-PAGES) | SNAPSHOT 2 Dec | what was built/working/pending per product at that date; refresh by NEW dated file only when the state changes materially |
| state/COMPARE-*-2026-12-02.md (RAJATSIR, VERIDIAN-PROJEXA, GAMES all done) | SNAPSHOT | product vs standard + fix lists for builders |
| state/MD-FILES-GUIDE-30DAYS-*, MD-INDEX-30DAYS-*.csv | SNAPSHOT | what the 1,303 older .md files are |
| CHECKLIST-REWORK-2026-12-02.md, MARKETING-STATUS-2026-12-02.md | SNAPSHOT | earlier status tables, superseded by NOW.md + STATE |
| PLAN-points-2026-12-01.md, PLAN-end-to-end-2026-12-01.md, PLAN-to-2dec-1200ist.md, TOWNHALL-FLOW-REVIEW-2026-12-01.md, MASTER-REGISTER-README.md | ARCHIVE (kept, do not follow) | older plans, folded into MASTER-PLAN-100 |
| FINAL-2dec.md | SNAPSHOT (was CANONICAL until 2 Dec 12:00 IST) | final report |
| governance/MASTER_OPERATING_RULES.md | CANONICAL (new, draft) | Top rules: independence, evidence, approval list, release gates (read first) |
| governance/ARCHITECTURE_POLICY.md | CANONICAL (new, draft) | Product independence, shared pieces, hosting, data, major changes |
| governance/VERSIONING_POLICY.md | CANONICAL (new, draft) | Semver and the four separate version records; rollback id first; triple sync |
| governance/SECURITY_POLICY.md | CANONICAL (new, draft) | No secrets in files, rotation owner-only, public repos, login and payments security |
| governance/DEVELOPMENT_POLICY.md | CANONICAL (new, draft) | Branches, PRs, commit style, comments, idempotency, what done means |
| governance/TESTING_POLICY.md | CANONICAL (new, draft) | Test layers, what counts as a pass, test record, plants, secret scan |
| governance/DEPLOYMENT_POLICY.md | CANONICAL (new, draft) | Who deploys, release steps in order, database steps, rollback |
| governance/SESSION_CONTINUITY_POLICY.md | CANONICAL (new, draft) | Session start and end protocols, status files, handovers |
| governance/PRODUCT_DOCS_STANDARD.md | CANONICAL (new, draft) | Documentation standard for each product repo docs/ folder (docs only) |
| governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md | CANONICAL (new, 12 Dec 2026) | USB standing policy: 24 components in 6 layers, 17 spec fields, 7 status words, gap table (what exists), change impact checklist, DEC-USB-001 |
| portfolio/PORTFOLIO_INVENTORY.md | CANONICAL (new) | Per-product identity, hosting, versions, docs, tests, gaps, conflicts |
| portfolio/PROJECT_REGISTRY.md | CANONICAL (new) | Owner priorities mapped to codes, groups and checklists |
| portfolio/PROJECT_HEALTH.md | CANONICAL (new) | Health score method (owner) and current state: nothing scored yet |
| portfolio/PRIORITY_MATRIX.md | CANONICAL (new) | Priority order, R1 targets, critical open issues, next steps |
| projects/P01/PROJECT_PROFILE.md | CANONICAL (new) | P01 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P01/CURRENT_STATUS.md | CANONICAL (new) | P01 status: what is live, built, open or blocked, with evidence |
| projects/P01/VERSION_HISTORY.md | CANONICAL (new) | P01 version history: pointer to version-history.csv rows (no copy) |
| projects/P01/RELEASE_NOTES.md | CANONICAL (new) | P01 release notes: pointer to repo notes and releases.csv rows |
| projects/P01/BLOCKERS.md | CANONICAL (new) | P01 blockers and owner items |
| projects/P01/NEXT_ACTIONS.md | CANONICAL (new) | P01 next actions in order |
| projects/P01/COMPONENT_REGISTER.md | CANONICAL (new) | P01 component register: 24 USB components in 6 layers, wiring map, status (12 Dec 2026, read-only) |
| projects/P02/PROJECT_PROFILE.md | CANONICAL (new) | P02 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P02/CURRENT_STATUS.md | CANONICAL (new) | P02 status: what is live, built, open or blocked, with evidence |
| projects/P02/VERSION_HISTORY.md | CANONICAL (new) | P02 version history: pointer to version-history.csv rows (no copy) |
| projects/P02/RELEASE_NOTES.md | CANONICAL (new) | P02 release notes: pointer to repo notes and releases.csv rows |
| projects/P02/BLOCKERS.md | CANONICAL (new) | P02 blockers and owner items |
| projects/P02/NEXT_ACTIONS.md | CANONICAL (new) | P02 next actions in order |
| projects/P02/COMPONENT_REGISTER.md | CANONICAL (new) | P02 component register: 24 USB components, mostly manual flow (12 Dec 2026, read-only) |
| projects/P03/PROJECT_PROFILE.md | CANONICAL (new) | P03 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P03/CURRENT_STATUS.md | CANONICAL (new) | P03 status: what is live, built, open or blocked, with evidence |
| projects/P03/VERSION_HISTORY.md | CANONICAL (new) | P03 version history: pointer to version-history.csv rows (no copy) |
| projects/P03/RELEASE_NOTES.md | CANONICAL (new) | P03 release notes: pointer to repo notes and releases.csv rows |
| projects/P03/BLOCKERS.md | CANONICAL (new) | P03 blockers and owner items |
| projects/P03/NEXT_ACTIONS.md | CANONICAL (new) | P03 next actions in order |
| projects/P03/COMPONENT_REGISTER.md | CANONICAL (new) | P03 component register: 24 USB components, Partner Circle and API Hub (12 Dec 2026, read-only) |
| projects/P04/PROJECT_PROFILE.md | CANONICAL (new) | P04 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P04/CURRENT_STATUS.md | CANONICAL (new) | P04 status: what is live, built, open or blocked, with evidence |
| projects/P04/VERSION_HISTORY.md | CANONICAL (new) | P04 version history: pointer to version-history.csv rows (no copy) |
| projects/P04/RELEASE_NOTES.md | CANONICAL (new) | P04 release notes: pointer to repo notes and releases.csv rows |
| projects/P04/BLOCKERS.md | CANONICAL (new) | P04 blockers and owner items |
| projects/P04/NEXT_ACTIONS.md | CANONICAL (new) | P04 next actions in order |
| projects/P04/COMPONENT_REGISTER.md | CANONICAL (new) | P04 component register: 24 USB components, Moneypenny, IT Services, Razorpay (12 Dec 2026, read-only) |
| projects/P05/PROJECT_PROFILE.md | CANONICAL (new) | P05 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P05/CURRENT_STATUS.md | CANONICAL (new) | P05 status: what is live, built, open or blocked, with evidence |
| projects/P05/VERSION_HISTORY.md | CANONICAL (new) | P05 version history: pointer to version-history.csv rows (no copy) |
| projects/P05/RELEASE_NOTES.md | CANONICAL (new) | P05 release notes: pointer to repo notes and releases.csv rows |
| projects/P05/BLOCKERS.md | CANONICAL (new) | P05 blockers and owner items |
| projects/P05/NEXT_ACTIONS.md | CANONICAL (new) | P05 next actions in order |
| projects/P05/EXTERNAL-AUDIT-EVALUATION-2026-12-13.md | STATE NOTE (13 Dec 2026) | P05: line-by-line evaluation of the external audit request and reply, finding F-EXT-01, items A to G status |
| projects/P06/CHATGPT-AUDIT-EVALUATION-2026-12-13.md | STATE NOTE (13 Dec 2026) | P06 Townhall: line-by-line evaluation of the ChatGPT audit report, live address checks, plan steps P06-A to P06-G |
| projects/P06/BRANCH-COMPARE-085-089.md | STATE NOTE (13 Dec 2026) | P06: comparison of the diverged site (0.8.5) and app (0.3.9) branches and the proposed merge order |
| projects/P06/SUBDOMAIN-REGISTER.md | STATE NOTE (13 Dec 2026) | P06: one register of Townhall addresses, repos, paths and live status |
| projects/P06/PRIVACY-RETENTION-FINDING.md | STATE NOTE (13 Dec 2026) | P06: what the code does about private-data retention and erasure, proposed single statement for owner and lawyer approval |
| portfolio/STATUS-2026-12-13-AFTERNOON.md | STATE NOTE (13 Dec 2026) | Status of all sessions, releases live, P05 to P11 progress and pending, partner laptop CD and SD transfer |
| portfolio/STATUS-2026-12-14.md | STATE NOTE (14 Dec 2026) | Status of all six products, owner click list, plan corrections (DEC-PORT-009 to 012) |
| portfolio/CHATGPT-REVIEW-2-EVALUATION-2026-12-14.md | EVALUATION (14 Dec 2026) | Second ChatGPT review (progress report) checked claim by claim against live CI, branch protection, CSVs and decisions; corrections applied to the report, NOW.md pointer; audit-register gap listed as open |
| portfolio/CHATGPT-SIX-AUDIT-EVALUATION-2026-12-14.md | EVALUATION (14 Dec 2026) | Each ChatGPT six-product audit finding checked against the repositories; DEC-PORT-013 to 015, EXC-003; plan corrections; owner question list |
| portfolio/CHATGPT-REVIEW-3-PROMPT-2026-12-15.md | PROMPT (15 Dec 2026) | Prompt for ChatGPT to review all six products: status, repo and registry links, where to write the reply |
| portfolio/CHATGPT-REVIEW-3-REPLY-2026-12-15.md | REPLY (15 Dec 2026) | ChatGPT review 3, saved verbatim from the owner's paste |
| portfolio/CHATGPT-REVIEW-3-EVALUATION-2026-12-15.md | EVALUATION (15 Dec 2026) | ChatGPT review 3 checked claim by claim against GitHub and the registry, plus review of the coordinator's own work and plan |
| portfolio/CHATGPT-AUDIT-24H-PROMPT-2026-12-16.md | PROMPT (16 Dec 2026) | Prompt for ChatGPT to audit the coordinator's last 24 hours: merges, audit rounds, approvals, process, with repo and registry links and where to write the reply |
| portfolio/AI-REVIEW-PROMPT-PHASE1-COMPLETION-2026-12-17.md | PROMPT (17 Dec 2026) | Prompt for ChatGPT and Gemini: review P05-P13 progress and testing, and how to finish Phase 1 at 100% |
| portfolio/AI-REVIEW-ANALYSIS-AND-PHASE1-PLAN-2026-12-17.md | ANALYSIS and PLAN (17 Dec 2026) | PM analysis of the ChatGPT and Gemini Phase 1 reviews, claim by claim, with the Phase 1 completion plan |
| portfolio/AI-REPLIES-GROK-CHATGPT-ANALYSIS-2026-12-18.md | ANALYSIS (18 Dec 2026) | PM analysis of the Grok astro reply and the ChatGPT DPDP privacy review, with Phase 1 mapping |
| portfolio/CHATGPT-AUDIT-24H-REPLY-2026-12-16.md | REPLY (16 Dec 2026) | Reply file for that audit (empty until ChatGPT writes it) |
| portfolio/STATUS-2026-12-14-EVENING.md | STATE NOTE (14 Dec 2026 evening) | Sessions reviewed, product state, laptop state, open owner items |
| portfolio/VASTU-DRAW-SINGLE-SCREEN-DESIGN-2026-12-14.md | DESIGN (14 Dec 2026) | Vastu Draw single-screen design (design only, no code): step map, parity table for CL-VDRW 100 rows, interaction rules, phasing 1.1.0 and 2.0.0, 12 owner questions (answered in DEC-PORT-021) |
| portfolio/STATUS-2026-12-14-NIGHT.md | STATE NOTE (14 Dec 2026 night) | Work since evening: review 2 corrections, Housie audits and PR 71 findings, RajatSir PR 20 build fix, Projexa fixture fix and live-run approval status, open items and plan |
| portfolio/STATUS-2026-12-14-LATE.md | STATE NOTE (14 Dec 2026 late) | Townhall head dedec344, Games PR 69 and 71, Projexa PR 492, RajatSir PR 20, DPDP PRs, pending owner review |
| portfolio/PROGRESS-REPORT-FOR-REVIEW-2026-12-14.md | REPORT (14 Dec 2026) | Six products: completion estimate, pending and why, plan, timeline, boolean action list; written for independent review |
| operations/CHATGPT-AUDIT-PROMPT-SIX-2026-12-14.md | PROMPT (14 Dec 2026) | Full prompt for an independent ChatGPT audit of the six-product release path and the daily marketing repo; read it and act |
| portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md | STATE NOTE (13 Dec 2026) | Important review: line-by-line evaluation of the ChatGPT portfolio audit (F01 to F22), decisions DEC-PORT-001 to 006 and the merged plan |
| portfolio/STEP-PLANS-REEVALUATION-2026-12-13.md | STATE NOTE (13 Dec 2026) | The 100-step plans re-evaluated from the CSV files; Proven is 0 everywhere |
| portfolio/PLAN-OF-ACTION-FOR-CHATGPT-REVIEW-2026-12-13.md | STATE NOTE (13 Dec 2026) | The merged plan of action, why it was chosen, expected outcome, and how completion is made a yes or no fact; written as a prompt for an independent review |
| portfolio/RELEASE-PLAN-SIX-2026-12-13.md | STATE NOTE (13 Dec 2026) | Release plan for the six products: targets, sessions and devices, order, the owner click list, estimate |
| projects/P05/GAMES_STEP_TABLE.csv | CANONICAL (new) | Games step status table: one row per step of the 59-step owner list, with status and blocker |
| projects/P06/PROJECT_PROFILE.md | CANONICAL (new) | P06 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P06/CURRENT_STATUS.md | CANONICAL (new) | P06 status: what is live, built, open or blocked, with evidence |
| projects/P06/VERSION_HISTORY.md | CANONICAL (new) | P06 version history: pointer to version-history.csv rows (no copy) |
| projects/P06/RELEASE_NOTES.md | CANONICAL (new) | P06 release notes: pointer to repo notes and releases.csv rows |
| projects/P06/BLOCKERS.md | CANONICAL (new) | P06 blockers and owner items |
| projects/P06/NEXT_ACTIONS.md | CANONICAL (new) | P06 next actions in order |
| projects/P07/PROJECT_PROFILE.md | CANONICAL (new) | P07 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P07/CURRENT_STATUS.md | CANONICAL (new) | P07 status: what is live, built, open or blocked, with evidence |
| projects/P07/VERSION_HISTORY.md | CANONICAL (new) | P07 version history: pointer to version-history.csv rows (no copy) |
| projects/P07/RELEASE_NOTES.md | CANONICAL (new) | P07 release notes: pointer to repo notes and releases.csv rows |
| projects/P07/BLOCKERS.md | CANONICAL (new) | P07 blockers and owner items |
| projects/P07/NEXT_ACTIONS.md | CANONICAL (new) | P07 next actions in order |
| projects/P07/SIGNIN-DEPLOY-PLAN.md | CANONICAL (new) | P07 console sign-in deploy plan: owner steps, release steps, rollback, owner decisions (not executed, 13 Dec 2026) |
| projects/P07/STEP-CLASSIFICATION.md | CANONICAL (new) | P07 100-step classification: which OWNER and LATER rows a builder can close now, and the blocker for each (13 Dec 2026, no status changed) |
| projects/P08/PROJECT_PROFILE.md | CANONICAL (new) | P08 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P08/CURRENT_STATUS.md | CANONICAL (new) | P08 status: what is live, built, open or blocked, with evidence |
| projects/P08/VERSION_HISTORY.md | CANONICAL (new) | P08 version history: pointer to version-history.csv rows (no copy) |
| projects/P08/RELEASE_NOTES.md | CANONICAL (new) | P08 release notes: pointer to repo notes and releases.csv rows |
| projects/P08/BLOCKERS.md | CANONICAL (new) | P08 blockers and owner items |
| projects/P08/NEXT_ACTIONS.md | CANONICAL (new) | P08 next actions in order |
| projects/P09/PROJECT_PROFILE.md | CANONICAL (new) | P09 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P09/CURRENT_STATUS.md | CANONICAL (new) | P09 status: what is live, built, open or blocked, with evidence |
| projects/P09/VERSION_HISTORY.md | CANONICAL (new) | P09 version history: pointer to version-history.csv rows (no copy) |
| projects/P09/RELEASE_NOTES.md | CANONICAL (new) | P09 release notes: pointer to repo notes and releases.csv rows |
| projects/P09/BLOCKERS.md | CANONICAL (new) | P09 blockers and owner items |
| projects/P09/NEXT_ACTIONS.md | CANONICAL (new) | P09 next actions in order |
| projects/P10/PROJECT_PROFILE.md | CANONICAL (new) | P10 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P10/CURRENT_STATUS.md | CANONICAL (new) | P10 status: what is live, built, open or blocked, with evidence |
| projects/P10/VERSION_HISTORY.md | CANONICAL (new) | P10 version history: pointer to version-history.csv rows (no copy) |
| projects/P10/RELEASE_NOTES.md | CANONICAL (new) | P10 release notes: pointer to repo notes and releases.csv rows |
| projects/P10/BLOCKERS.md | CANONICAL (new) | P10 blockers and owner items |
| projects/P10/NEXT_ACTIONS.md | CANONICAL (new) | P10 next actions in order |
| projects/P11/PROJECT_PROFILE.md | CANONICAL (new) | P11 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P11/CURRENT_STATUS.md | CANONICAL (new) | P11 status: what is live, built, open or blocked, with evidence |
| projects/P11/VERSION_HISTORY.md | CANONICAL (new) | P11 version history: pointer to version-history.csv rows (no copy) |
| projects/P11/RELEASE_NOTES.md | CANONICAL (new) | P11 release notes: pointer to repo notes and releases.csv rows |
| projects/P11/BLOCKERS.md | CANONICAL (new) | P11 blockers and owner items |
| projects/P11/NEXT_ACTIONS.md | CANONICAL (new) | P11 next actions in order |
| projects/P12/PROJECT_PROFILE.md | CANONICAL (new) | P12 profile: identity, repos, live URL, database, login, payments, scope |
| projects/P12/CURRENT_STATUS.md | CANONICAL (new) | P12 status: what is live, built, open or blocked, with evidence |
| projects/P12/VERSION_HISTORY.md | CANONICAL (new) | P12 version history: pointer to version-history.csv rows (no copy) |
| projects/P12/RELEASE_NOTES.md | CANONICAL (new) | P12 release notes: pointer to repo notes and releases.csv rows |
| projects/P12/BLOCKERS.md | CANONICAL (new) | P12 blockers and owner items |
| projects/P12/NEXT_ACTIONS.md | CANONICAL (new) | P12 next actions in order |
| projects/P12/COMPONENT_REGISTER.md | CANONICAL (new) | P12 component register: 24 USB components, Moneypenny chats (12 Dec 2026, read-only) |
| operations/SESSION_LOG.md | CANONICAL (new, register) | One line per session that changed the registry |
| operations/PLAN-NEXT-24H-2026-12-12.md | CANONICAL (new, 12 Dec 2026) | Phases, current completion and the plan to 06:00 IST 13 Dec 2026 for priorities 1 to 12 |
| operations/PROGRESS-LOG-30MIN.md | CANONICAL (new, 12 Dec 2026) | 30-minute progress entries until 06:00 IST 13 Dec 2026 |
| portfolio/FLOWCHART-GAPS-2026-12-12.csv | CANONICAL (new, 12 Dec 2026) | 160 Partly/Missing boxes from the owner's product flow charts (Products-FlowCharts-2026-12-12.xlsx, built from 11 Dec checks): severity, box, gap, fix, owner needed. Each product session reconciles its rows against current state and tracks them once in projects/Pxx/NEXT_ACTIONS.md |
| operations/SESSION_HANDOVER.md | CANONICAL (new, register) | Latest handover: done, decisions, next step |
| operations/CHANGE_REGISTER.md | CANONICAL (new, register) | Change IDs and index of new files |
| operations/DECISION_REGISTER.md | CANONICAL (new, register) | Owner decisions and recommended-option choices, with sources |
| operations/INCIDENT_REGISTER.md | CANONICAL (new, register) | Incidents: secrets, personal data, live breaks, mistakes |
| operations/RISK_REGISTER.md | CANONICAL (new, register) | Risks, owners and mitigations |
| templates/PROJECT_CONSTITUTION_TEMPLATE.md | CANONICAL (new, template) | Template: project constitution, sections A to P |
| templates/PRODUCT_RULES_TEMPLATE.md | CANONICAL (new, template) | Template: one product rule (PROD, AUTH, PAY, USER, E2E, SEC, DATA, NOTIF ids) |
| templates/AUTHENTICATION_RULES_TEMPLATE.md | CANONICAL (new, template) | Template: 20 login lifecycle items (draft list) |
| templates/PAYMENT_RULES_TEMPLATE.md | CANONICAL (new, template) | Template: 23 payment items and states (draft list) |
| templates/E2E_WORKFLOW_TEMPLATE.md | CANONICAL (new, template) | Template: one end-to-end journey walked on live |
| templates/TEST_PLAN_TEMPLATE.md | CANONICAL (new, template) | Template: test plan table |
| templates/RELEASE_CHECKLIST_TEMPLATE.md | CANONICAL (new, template) | Template: release gates checklist |
| templates/SESSION_HANDOVER_TEMPLATE.md | CANONICAL (new, template) | Template: session handover file |
| templates/COMPONENT_REGISTER_TEMPLATE.md | CANONICAL (new, template) | Template: 24-component register, 17 fields, input and output spec (USB) |
| templates/WIRING_MAP_TEMPLATE.md | CANONICAL (new, template) | Template: component wiring chain and 8 defect checks (USB) |
| templates/FILE_PATH_REGISTER_TEMPLATE.md | CANONICAL (new, template) | Template: file path, env variable name and migration register (USB) |
| templates/SCREEN_REGISTER_TEMPLATE.md | CANONICAL (new, template) | Template: screen register and per-screen checks (USB) |
| templates/TRACEABILITY_MATRIX_TEMPLATE.md | CANONICAL (new, template) | Template: requirement to component to rule to test to result matrix (USB) |
| templates/LOGIC_DOCS_TEMPLATE.md | CANONICAL (new, template) | Template: one logic file with 6 sections: processing, business logic, business rules links, conditional scenarios, workflows, calculations (USB) |
| governance/UX-STANDARD-2026-12-23.md | CANONICAL | Owner UX rules for every product (mobile or laptop first, input types, publish rules) and the brief for the Fable review session |
| audit-reports/UNPUSHED-REVIEW-2026-12-23/review.csv | CANONICAL | Review of 76 unpushed branches in the local copies: 46 published as backup refs, 19 skipped (already on default), 11 held. Counts only, no code or values |
| audit-reports/PHASE1-AUDIT-2026-12-23/README.md | CANONICAL (partial) | Index of the Phase 1 read-only audit (23 Dec 2026): what was read and what was not |
| audit-reports/PHASE1-AUDIT-2026-12-23/repo-classification.csv | CANONICAL (partial) | 60 repos: KEEP, MERGE or DELETE; 3 private repos unverified (token invalid in audit run) |
| audit-reports/PHASE1-AUDIT-2026-12-23/gap-analysis.md | CANONICAL (partial) | Code, logic and go-to-market gaps per product, with evidence paths |
| audit-reports/PHASE1-AUDIT-2026-12-23/plan-vs-reality.md | CANONICAL (partial) | Plans vs repos: completed, partial, pending; discrepancies; owner decisions |
| audit-reports/PHASE1-AUDIT-2026-12-23/payment-audit.md | CANONICAL (partial) | Payment code and logic audit; no live payment test, no legal sign-off |
| audit-reports/PHASE1-AUDIT-2026-12-23/dma-audit.md | CANONICAL (partial) | Daily marketing automation audit and P08/P13 queue check |
| audit-reports/SCRAP-DELETE-LIST-2026-12-23/delete-list.csv | CANONICAL (pending owner yes) | Exact list of scrap repos and files (Infisuite, SAP, Odoo, Zoho, Cityline, Billstack, BharatNet reverse-engineering) to delete after owner confirmation: 4 repos, 58 files |
| audit-reports/EXTERNAL-AUDIT-2026-12-23/audit-packet.md | CANONICAL | Sanitized packet sent to external AI reviewers on 23 Dec 2026 (no personal data, no secrets) |
| audit-reports/EXTERNAL-AUDIT-2026-12-23/chatgpt-reply.md | CANONICAL | ChatGPT review of the packet: CONDITIONAL PASS for the method, NOT READY for commercial release; three live payment risks; gates G1 to G3 |
| audit-reports/RULECHECK-LANES-2026-12-22/lanes-ab-rescope.md | CANONICAL | Lanes A and B re-scoped against corporate-tambola master: 80 rows must be re-audited, 114 carry candidates, 96 no-file rows; no tracker change |
| audit-reports/RULECHECK-LANES-2026-12-22/lanes-ab-rescope.csv | CANONICAL | Row-level re-scope for lanes A and B (290 rows): point_id, audit verdict, class, changed files cited |
| audit-reports/RULECHECK-LANES-2026-12-22/reaudit-master-1c2d10e0.md | CANONICAL | Independent re-audit of the 80 changed-file rows on corporate-tambola master 1c2d10e0: 59 PASS, 15 FAIL, 6 NOT_VERIFIABLE; no tracker change |
| audit-reports/RULECHECK-LANES-2026-12-22/reaudit-master-1c2d10e0.csv | CANONICAL | Row detail of the master 1c2d10e0 re-audit (80 rows: claim, verdict, evidence, reason) |
| audit-reports/RULECHECK-LANES-2026-12-22/audited-lane-A.csv | CANONICAL | Lane A audit (corporate-tambola 1270c5f): 186 PASS confirmed, 11 FAIL, 2 unsure. Held: not in tracker |
| audit-reports/RULECHECK-LANES-2026-12-22/audited-lane-B.csv | CANONICAL | Lane B audit (corporate-tambola 1270c5f): 62 already-fixed confirmed, 15 need fix. Held: not in tracker |
| audit-reports/RULECHECK-LANES-2026-12-22/audited-lane-C.csv | CANONICAL | Lane C audit (bingo, luckydraw, home): 112 PASS confirmed set AUDITED in tracker (status only) |
| audit-reports/RULECHECK-LANES-2026-12-22/audited-lane-D.csv | CANONICAL | Lane D audit (console, moneypenny, itservices-site): 86 PASS confirmed, AUDITED in PR 336 |
| governance/BILLING-SPLIT-PLAN-2026-12-23.md | CANONICAL (plan only) | Plan to split billing and admin code out of itservices-site, moneypenny and corporate-console without changing live flows; owner approvals at each step |
| governance/FABLE-STEPWISE-PLAN-2026-12-23.md | CANONICAL | Fable stepwise completion plan (plan only): reconciles 1,455, the tracker and the 100 DPDP steps; lanes; first 10 actions; blocking decisions D1 to D11 |
| audit-reports/WAVE1-2026-12-24/fable-review.md | CANONICAL | Fable UX and code review of 12 product repos against the owner UX standard: summary table, gaps with evidence, 14 owner decisions |
| audit-reports/WAVE1-2026-12-24/baseline-repos.csv | CANONICAL | Baseline of 60 FChecklist repos: visibility, default branch head, open PRs, workflow files (23 Dec 2026 snapshot) |
| audit-reports/WAVE1-2026-12-24/pr-triage.csv | CANONICAL | Triage of 267 open PRs across 40 repos: class and check state (heuristic classes) |
| audit-reports/WAVE1-2026-12-24/reconciliation.md | CANONICAL | Count check of tracker, queue and DPDP steps against the registry source |
| audit-reports/WAVE1-2026-12-24/payment-tests.md | CANONICAL | Read-only inventory of payment tests and safeguards in itservices-site, moneypenny, corporate-console (no tests run) |
| audit-reports/WAVE1-2026-12-24/copies-inventory.md | CANONICAL | Read-only inventory of the eight local copies: size, uncommitted files, unpushed commits (nothing changed) |
| audit-reports/WAVE1-2026-12-24/copies-secret-scan.md | CANONICAL | Secret-pattern scan of the three Downloads copies: counts and classes only, no values; stash 0 and the two untracked folders need owner review |
| audit-reports/COMBINED-AUDIT-2026-12-23/combined-audit.md | CANONICAL | Combined audit: ChatGPT (conditional pass, not ready for commercial release) and Fable UX review (12 repos, OD-1 to OD-14). Gemini missing; no reply was ever returned |
| audit-reports/PHASE1-WAVE2-2026-12-23/SUMMARY.md | CANONICAL | Wave 2: independent verification of the 416 automatable open rows: 169 PASS, 118 FAIL, 120 still NOT_VERIFIABLE; 163 rows to AUDITED |
| audit-reports/PHASE1-WAVE2-2026-12-23/code-audit-results.csv | CANONICAL | Row detail of the 407 code-audit results (claim, verdict, evidence, reason, citation check) |
| audit-reports/PHASE1-WAVE2-2026-12-23/registry-evidence-results.csv | CANONICAL | Row detail of the 92 registry-evidence checks (claim, verdict, evidence, reason) |
| audit-reports/PHASE1-WAVE2-2026-12-23/held-pass-no-file-cited.txt | CANONICAL | The 6 PASS rows held OPEN because their evidence names no file |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/STATUS.md | CANONICAL | Wave 2 builds: one fix PR per repo for the 118 FAIL rows, with CI and independent audit per head (living file) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-33.md | CANONICAL | Independent audit (PASS) of corporate-luckydraw PR 33 on head 5293f30 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-37.md | CANONICAL | Independent audit (PASS) of corporate-console PR 37 on head 183e183 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-corporate-luckydraw.csv | CANONICAL | Builder outcome per row for luckydraw PR 33 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-corporate-console.csv | CANONICAL | Builder outcome per row for console PR 37 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-82.md | CANONICAL | Independent audit (PASS) of corporate-tambola PR 82 (server side) on head 5a3f688 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-tambola-TE.csv | CANONICAL | Builder outcome per row for tambola PR 82: 2 fixed, 21 owner decisions with A/B questions, 8 cannot |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-corporate-bingo.csv | CANONICAL | Builder outcome per row for bingo PR 37 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-corporate-home-first-pass.csv | CANONICAL | First-pass builder outcome for home PR 29 (superseded: base is not the live line) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-37.md | CANONICAL | Independent audit (PASS) of corporate-bingo PR 37 on head 20bf3ab |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-itservices-15.md | CANONICAL | Independent audit (PASS) of itservices-site PR 15 (payment safeguard tests) on head ce0944e |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-itservices-18.md | CANONICAL | Independent audit (PASS, 0 Major, 1 Medium, 3 Minor) of itservices-site PR 18 (refund page: one refund sentence, no "no refund") on head f7dd5edb |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-86.md | CANONICAL | Independent audit (PASS, 0 Major, 1 Medium, 6 Minor) of corporate-tambola PR 86 (five stale tests fixed, test code only) on head 22b31fc1 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-41.md | CANONICAL | Independent audit of corporate-bingo PR 41 (claim-hold readers, 1.9.2) on head 4c83f558: PASS, 0 Major, 2 Medium, 5 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-39.md | CANONICAL | Independent audit of corporate-console PR 39 (console wording, 0.5.1) on head dcb9b4ea: PASS, 0 Major, 2 Medium, 8 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-itservices-19.md | CANONICAL | Independent audit of itservices-site PR 19 (Terms section 5 refund sentence, refund page Version 3.1) on head 62d62363: PASS, 0 Major, 2 Medium, 6 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-36.md | CANONICAL | Independent audit of corporate-luckydraw PR 36 (Lucky Draw wording, 1.7.2): PASS on head 3ca08cfb (0 Major, 2 Medium, 9 Minor) and DELTA PASS on 0a69b3f5 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-moneypenny-23.md | CANONICAL | Independent audit of moneypenny PR 23 (invoice GST line and US$, 0.5.9) on head 147421e1: PASS, 0 Major, 1 Medium (deploy gate), 8 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-87.md | CANONICAL | Independent audit of corporate-tambola PR 87 (Housie 1.17.19 tick-box follow-up) on head 0d3f07fe: PASS, 0 Major, 0 Medium |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-itservices-20.md | CANONICAL | Independent audit of itservices-site PR 20 (console per-currency totals, busy-reply test, 0.3.5) on head a56e26a0: PASS, 0 Major, 0 Medium, 7 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-40.md | CANONICAL | Independent audit of corporate-console PR 40 (Host and Co-host invitation limits, 0.5.2) on head e3303026: PASS, 0 Major, 3 Medium, 11 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-ops-register-374.md | CANONICAL | Independent audit of ops-register PR 374 (WO-01b leftover contact values and 17 mirror rows) on head 3f5a974c: PASS, 0 Major, 4 Medium, 8 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-42.md | CANONICAL | Independent audit of corporate-bingo PR 42 (WO-12 copy and legal wording, 1.9.3) on head 1a984444: PASS, 0 Major, 2 Medium, 7 Minor; the file also holds the delta audit PASS on the merged head 27ab8bb0 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-42-round1-FAIL.md | CANONICAL | Independent audit (FAIL round 1: 0 Critical, 1 Major, 3 Medium, 6 Minor) of corporate-console PR 42 (WO-07 pay fixes, 0.5.3) on head 7c779791 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-42.md | CANONICAL | Independent audit of corporate-console PR 42 (WO-07 pay fixes, 0.5.3): round 1 FAIL, round 2 FAIL, round 3 PASS on head a223cbd4 (all rounds in one file) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-home-33.md | CANONICAL | Independent audit of corporate-home PR 33 (WO-06 the one legal document, 2.6.9): round 1 FAIL on 3e11a2ff, round 2 PASS on 5c69f536 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-43.md | CANONICAL | Independent audit of corporate-bingo PR 43 (WO-14 privacy and retention, 1.9.4) on head eeadda05: PASS, 0 Major, 5 Medium, 8 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-37.md | CANONICAL | Independent audit of corporate-luckydraw PR 37 (WO-17 retention and consent text, 1.7.3) on head 11330b71: PASS, 0 Major, 2 Medium, 5 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-88-round1-FAIL.md | CANONICAL | Independent audit of corporate-tambola PR 88 (WO-11 privacy code, 1.17.20) round 1 on head 0f410d8e: FAIL, 1 Major, 5 Medium, 8 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-88.md | CANONICAL | Independent audit of corporate-tambola PR 88 (WO-11 privacy code, 1.17.21): round 1 FAIL on 0f410d8e, round 2 PASS on 67e5b9f4 (all rounds in one file) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-43.md | CANONICAL | Independent audit of corporate-console PR 43 (WO-09 consent record, 0.5.5) on head d0d111b0: PASS, 0 Major, 3 Medium, 7 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-45.md | CANONICAL | Independent audit of corporate-bingo PR 45 (WO-15 US pages, 1.9.5) on head 6c1f3658: PASS, 0 Major, 2 Medium, 6 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-44-round1-FAIL.md | CANONICAL | Independent audit of corporate-bingo PR 44 (WO-14b report without participant rows) round 1 on head 717f360b: FAIL, 1 Major, 2 Medium, 6 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-44.md | CANONICAL | Independent audit of corporate-bingo PR 44 (WO-14b report without participant rows, 1.9.6): round 1 FAIL on 717f360b, round 2 PASS on 306d8f20, delta PASS on 48a28e03 (all rounds in one file) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-44.md | CANONICAL | Independent audit of corporate-console PR 44 (WO-08c bridge wording, 0.5.6) on head b4d90ab5: PASS, 0 Major, 0 Medium, 5 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-90.md | CANONICAL | Independent audit of corporate-tambola PR 90 (WO-29 bridge re-vendor, 1.17.22) on head d14b3f49: PASS, 0 Major, 0 Medium, 7 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-38-round1-FAIL.md | CANONICAL | Independent audit of corporate-luckydraw PR 38 (WO-32 bridge re-vendor, 1.7.4) round 1 on head 541a9eb8: FAIL, 1 Major, 2 Medium, 3 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-38-round2.md | CANONICAL | Independent delta audit (PASS, 0 Critical, 0 Major, 1 Medium, 5 Minor) of corporate-luckydraw PR 38 round 2 on head f829dc09, merged 45746d7e (1.7.4) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-41.md | CANONICAL | Independent audit of corporate-console PR 41 (WO-08b, built by a cloud session, 0.5.4) on head 3e53be6f: PASS on code and tests, 2 Medium |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-89.md | CANONICAL | Independent audit of corporate-tambola PR 89 (WO-10 Housie wording, 1.17.20) on head 944c41bb: PASS, 0 Major, 5 Medium, 12 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-ops-register-378.md | CANONICAL | Independent audit of ops-register PR 378 (the 02:15 records update) on head 5a82e436: PASS, 2 Medium; delta PASS on c524d24d |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-ops-register-357.md | CANONICAL | Independent audit of ops-register PR 357 (the 12-hour records and audit files) on head 57f79272: PASS, 0 Major, 3 Medium, 8 Minor, and DELTA PASS on 7fd6f93e |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-home-32.md | CANONICAL | Independent audit of corporate-home PR 32 (home wording 2.6.8, stacked on PRs 30 and 31) on head f97f391f: PASS, 0 Major, 0 Medium, 7 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-ops-register-371.md | CANONICAL | Independent audit of ops-register PR 371 (WO-01 registry sentences) on head a250342f: PASS, 0 Major, 3 Medium, 9 Minor |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/FORECAST-0530-2026-12-23.md | CANONICAL | Forecast to 05:30 IST on 24 Dec 2026: where the 1,352 points stand, pace, what cannot finish and why (written 23 Dec 22:00 IST) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/payment-safeguard-findings.md | CANONICAL | Six payment-path findings pinned by itservices-site PR 15 tests (evidence for ChatGPT risk 2); nothing fixed |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-83-round1-FAIL.md | CANONICAL | Independent audit (FAIL, 2 Major) of corporate-tambola PR 83 round 1, head 9eababc; a fix round follows |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-home-30.md | CANONICAL | Independent audit (PASS on merge mechanics) of corporate-home PR 30, merging the live 2.6.6 line into the default branch; refund-wording decision for the owner |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-home-31.md | CANONICAL | Independent audit (PASS) of corporate-home PR 31, the fixes stacked on PR 30 (2.6.7) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-corporate-home-live.csv | CANONICAL | Builder outcome per row for home PR 31 (24 rows) |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-vastu-draw-61-round1.md | CANONICAL | Independent audit (PASS, 2 Medium) of vastu-draw PR 61 round 1, head c9145e9; a fix round follows |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-townhall-39.md | CANONICAL | Independent audit (PASS, 3 Medium) of townhall-records PR 39 (OD-8, OD-9) on head 63c8c66 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-od-townhall.csv | CANONICAL | Builder outcome for the Townhall UX decisions: OD-8 and OD-9 built, OD-7 owner decision |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-38.md | CANONICAL | Independent audit (PASS, 2 Medium) of corporate-console PR 38 (OD-2) on head ac87f4e |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-dpdp-60.md | CANONICAL | Independent audit (PASS, 2 Medium) of veridian-dpdp PR 60 (OD-10, 3 of 7 fields) on head 1b2bb8d |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-od-console.csv | CANONICAL | Builder outcome for console OD-2 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-od-dpdp.csv | CANONICAL | Builder outcome for DPDP OD-10: 3 built, 5 owner decisions with A/B |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-rajatsir-28-round1.md | CANONICAL | Independent audit (PASS, 3 Medium) of rajatsir-site PR 28 round 1, head f6d95af |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-rajatsir-28-round2.md | CANONICAL | Independent audit (PASS, 3 Medium) of rajatsir-site PR 28 round 2, head e57e033 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-od-rajatsir.csv | CANONICAL | Builder outcome for Rajat Sir OD-12: 4 built, 2 owner decisions |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-84.md | CANONICAL | Independent audit (PASS, 1 Medium) of corporate-tambola PR 84, the UI test kit for the no-tick-box consent, on head 3e474e4 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-84-round2.md | CANONICAL | Independent round-2 audit (PASS, 0 Major, 1 Medium, 7 Minor) of corporate-tambola PR 84 on the merge-commit head a3e0b364 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-85.md | CANONICAL | Independent audit (PASS, 0 Major, 3 Medium, 7 Minor) of corporate-tambola PR 85 (Housie 1.17.18, no confirmation tick boxes) on head 5f580c47 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/aud-recheck-2026-12-23.csv | CANONICAL | Re-check of the 35 docs-and-CI audit-fix rows on current default branches: 30 STILL-TRUE, 2 FIXED, 3 NOT_VERIFIABLE; five STILL-TRUE fixes need the owner |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-projexa-527.md | CANONICAL | Independent audit (PASS, 0 Major, 5 Medium, 8 Minor) of projexa PR 527 (OD-11 dropdowns) on head 3046e6bd |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/console-windows-run-2026-12-23.csv | CANONICAL | Per-file results of every corporate-console test file run under Windows on the partner laptop at commit e2af242b: 112 files, 1,766 pass, 0 fail |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/tambola-windows-run-2026-12-23.csv | CANONICAL | Per-file results of every corporate-tambola test file run under Windows on the partner laptop at master 7c936a3f: 359 files, 5,183 pass, 11 fail in 5 files |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/tambola-uncovered-investigation-2026-12-23.md | CANONICAL | Investigation of five corporate-tambola tests outside the each-file CI job that fail on Windows and Linux (TT-01, TT-02, CRD-10, CRD-11, capacity): all five are stale tests, no product defect; fix is test code only |
| audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/decision-pack-2026-12-23.md | CANONICAL | Owner decision pack: 617 open rows kept for the owner sorted into 30 questions (two options each, A recommended), 8 owner actions, 278 rows that need no owner, 2 unclear |
| audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/decision-pack-2026-12-23.csv | CANONICAL | One row per tracker row in the decision pack: point_id, kind, group, product, reason |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-34-round1-FAIL.md | CANONICAL | Independent audit (FAIL: 1 Major, 1 Medium, 6 Minor) of corporate-luckydraw PR 34 on head d5d3d045; e-mail addresses redacted |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-34-round2.md | CANONICAL | Independent audit (PASS, 0 Major, 0 Medium, 10 Minor) of corporate-luckydraw PR 34 on head 6e7fd142; addresses redacted |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-luckydraw-35.md | CANONICAL | Independent audit (PASS, 0 Major, 3 Medium, 8 Minor) of corporate-luckydraw PR 35 (no tick-box confirmations, 1.7.1) on head 1e61b397 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-83-round2.md | CANONICAL | Independent audit (PASS, 0 Major, 4 Medium, 8 Minor) of corporate-tambola PR 83 on head a92d5746 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-vastu-draw-61-round2-FAIL.md | CANONICAL | Independent audit (FAIL, 1 Major: legal pages blank on laptop widths) of vastu-draw PR 61 on head 52dcd3af |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-vastu-draw-61-round3.md | CANONICAL | Independent audit (PASS, 0 Major, 0 Medium, 4 Minor) of vastu-draw PR 61 on head e5a4abe8 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-38.md | CANONICAL | Independent audit (PASS, 0 Major, 2 Medium, 10 Minor) of corporate-bingo PR 38 on head d1dd7f97 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-39.md | CANONICAL | Independent audit (PASS, 0 Major, 0 Medium, 3 Minor) of corporate-bingo PR 39 (docs and CI fixes AUD-BNG-01, 04, 06) on head 7bd76701 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-40.md | CANONICAL | Independent audit (PASS, 0 Major, 1 Medium, 7 Minor) of corporate-bingo PR 40 (no tick-box confirmations, 1.9.1) on head 22a7cd30 |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-gamecore-3.md | CANONICAL | Independent audit (PASS, 0 Major, 1 Medium, 11 Minor) of corporate-game-core PR 3 (version docs, CI, Lucky Draw test, workflow limited to kept games) on head 5a31baa6 |
| audit-reports/PHASE1-WAVE2-2026-12-23/rerun-nv/NV-A-missing-repo-rows.csv | CANONICAL | Re-check of 9 rows that were NOT_VERIFIABLE for a missing repo (1 PASS, 3 FAIL, 5 NOT_VERIFIABLE) |
| audit-reports/PHASE1-WAVE2-2026-12-23/rerun-nv/NV-C-git-history-rows.csv | CANONICAL | Re-check of 9 rows that were NOT_VERIFIABLE for missing git history or registry rows (3 PASS, 1 FAIL, 5 NOT_VERIFIABLE) |
| audit-reports/PHASE1-WAVE2-2026-12-23/rerun-nv/tickbox-inventory-oneplus-2026-12-23.csv | CANONICAL | Inventory of tick boxes and consent wording in the Housie, Bingo and Lucky Draw web files, produced on the OnePlus |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-tambola-kit.csv | CANONICAL | Per-scenario outcome of the UI run on master 1c2d10e0 with the updated kit: 14 ok, 4 FAIL, 3 ERROR |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/builder-tambola-report-fix.csv | CANONICAL | Builder result for the 8 rows of the two 100-player findings (report PDF personal data; claim pause): 0 FIX, 1 ALREADY-OK, 7 OWNER-DECISION; no pull request opened |
| audit-reports/PHASE1-WAVE2-2026-12-23/builds/harness-100-players-verdicts.csv | CANONICAL | Verdicts for the 134 decided-A rows from the 100-player run on GitHub Actions (run 51329128801): 22 PASS, 8 FAIL, 104 NOT_RUN; builder report, not yet independently audited |
| audit-reports/PHASE1-WAVE2-2026-12-23/live-checks/SUMMARY.md | CANONICAL | Read-only live checks of 333 owner-only rows: 26 PASS, 7 FAIL, 300 NOT_VERIFIABLE; 27 rows to AUDITED, 6 held with real findings |
| audit-reports/PHASE1-WAVE2-2026-12-23/harness/harness-22-audit.md | CANONICAL | Independent audit (PASS, 0 Major, 4 Medium, 9 Minor) of rulecheck-harness PR 22 on head afe9fc60 and of its 30 PASS rows: 26 confirmed, 4 weak |
| audit-reports/PHASE1-WAVE2-2026-12-23/harness/harness-22-rows.csv | CANONICAL | Per-row verdicts of that audit (CONFIRMED, WEAK, NOT SUPPORTED) for the 30 PASS rows of the 100-player run |
| audit-reports/PHASE1-WAVE2-2026-12-23/harness/scenarios-100-ownerA.csv | CANONICAL | Builder verdicts for the 134 rows of the 100-player run 51358534633 under the owner A wording (30 PASS, 0 FAIL, 104 NOT_RUN) |
| audit-reports/PHASE1-WAVE2-2026-12-23/live-checks/live-check-results.csv | CANONICAL | Row detail of the 333 live checks (claim, verdict, URL evidence with date, how the row was read) |
| audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/dp-audit-results-2026-12-23.csv | CANONICAL | Independent read-only audit of 183 rows that needed no owner (past records, settled rules, process rules): 108 PASS, 12 FAIL, 63 NOT_VERIFIABLE; 99 PASS rows moved to AUDITED |
| audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/rule-audit-results-2026-12-23.csv | CANONICAL | Independent read-only audit of 212 rule-check rows against the merged default branches of 23 Dec: 16 PASS, 64 FAIL, 132 NOT_VERIFIABLE; the PASS rows with a confirmed citation moved to AUDITED |
| tools/registry-wording-check.py | CANONICAL (tool) | Read-only check: the fixed sentences sit once in state/TAMBOLA-STANDARD section 0c, the rule and checklist rows carry the settled words, and no personal contact value is in this public repo (WO-01B: any outside address, cut-off or removed mailbox names, ten-digit, split and partial mobile numbers, and the STEPS-1000 mirror rows; reports file and line only). Run: python tools/registry-wording-check.py [REV] or --self-test |
| audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/work-orders-2026-12-23.md | CANONICAL | Builder work orders for the 30 decision-pack answers (owner A for all, 23 Dec 2026): 49 orders in 3 waves, owner-go list, wording the owner still has to supply, conflicts |
| audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/work-orders-2026-12-23.csv | CANONICAL | The 49 work orders as a table: repo, branch, decisions, point_ids, risk, effort, dependencies, tasks, do-not-touch |
| audit-reports/PHASE1-WAVE2-2026-12-23/decision-pack/stale-prs-closed-2026-12-23.csv | CANONICAL | The 51 stale open pull requests (no activity since before 1 Dec 2026) in tambola, bingo, luckydraw, home and console closed on the owner answer A to D-27, with their last update date; branches kept, reopenable |
| tools/registry-wording-check.py | CANONICAL (tool) | Read-only check: the fixed sentences sit once in state/TAMBOLA-STANDARD section 0c, the rule and checklist rows carry the settled words, and no personal contact value is in this public repo. Run: python tools/registry-wording-check.py [REV] |
| audit-reports/PHASE1-WAVE2-2026-12-23/wo01/registry-wording-check-before.txt | EVIDENCE | WO-01 check run on origin/master fb487f0 before the change (fails) |
| audit-reports/PHASE1-WAVE2-2026-12-23/wo01/registry-wording-check-after.txt | EVIDENCE | WO-01 check run on the WO-01 branch after the change (passes) |
| audit-reports/PHASE1-WAVE2-2026-12-23/wo01b/registry-wording-check-before.txt | EVIDENCE | WO-01B widened check run on master 8be71ae before the change (fails: contact leftovers and 17 mirror rows) |
| audit-reports/PHASE1-WAVE2-2026-12-23/wo01b/registry-wording-check-after.txt | EVIDENCE | WO-01B widened check run on the WO-01B branch after the change (passes) |
| audit-reports/PHASE1-WAVE2-2026-12-23/wo01b/registry-wording-check-self-test.txt | EVIDENCE | WO-01B self-test of the contact detectors on made-up values (passes) |
| audit-reports/2026-12-30/USABILITY-RAJATSIR.md | AUDIT REPORT (30 Dec 2026) | Rajat Sir (incubation-cell buyer) usability and adoption audit of startup.rajatsir.com 1.7.9: verdict Not Ready, five scores, P0 to P2 plan; private findings kept out |
| audit-reports/2026-12-30/USABILITY-VASTUDRAW.md | AUDIT REPORT (30 Dec 2026) | Human usability and adoption audit of Vastu Draw 1.5.0 (read-only, made-up test plan): verdict Not Ready, five scores, taps to publish, P0 to P2 fixes; private findings exist and are not published |
| audit-reports/2026-12-30/USABILITY-GAMES.md | AUDIT REPORT (30 Dec 2026) | Read-only human usability and adoption audit of Games (home, console, Housie, Bingo, Lucky Draw), including data deletion and proof; verdict Not Ready; private findings exist outside this repository |
| audit-reports/2026-12-31/AUDIT-PRS-GAMES-VASTU-HOME-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent read-only audit of seven open PRs (Lucky Draw 62, 64, 65; Housie 126, 127; Vastu Draw 83; Games home 64): one PASS, six FAIL, with reasons and required-check status |
| audit-reports/2026-12-31/REAUDIT-SIX-PRS-AFTER-605-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent re-audit after audit 605 of Lucky Draw 62, 64, 65, Housie 126, Vastu Draw 83 and Games home 64: five PASS, one FAIL (Vastu Draw 83 at 0641e2f); follow-up: Vastu Draw 83 at edfc488 PASS; Lucky Draw 67 at e529721 PASS and at 2cd8f41 PASS |
| audit-reports/2026-12-31/AUDIT-PHONE-FIELD-AND-STEP-PRS-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent read-only audit of the mobile-number field and step pull requests (Housie 128, 129; Bingo 82, 83; Voter List 55; Townhall 70; Rajat Sir 59; Vastu Draw 84): verdict per exact head, findings and merge order; second pass on the new heads at the end |
| audit-reports/2026-12-31/AUDIT-PRS-REFUND-AND-OLD-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent read-only audit of the refund-sentence pull requests and older open pull requests: verdicts, merge order |
| audit-reports/2026-12-31/AUDIT-BLOCKING-PRS-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent read-only audit of corporate-tambola 123, voter-list 53 and 54, townhall-records 69 and rajatsir-site 58: verdict per head, live comparison, merge order |
| audit-reports/2026-12-31/P1-MINOR-ALL-triage-2026-12-31.csv | AUDIT REPORT (31 Dec 2026) | One verdict per minor finding of the 21 Dec independent audit, checked on the default branches (ids only; detail stays in the private reports) |
| audit-reports/2026-12-31/P1-OPEN-POINTS-check-2026-12-31.csv | AUDIT REPORT (31 Dec 2026) | Read-only check of the open tracker points that need an audit or could not be code-checked |
| audit-reports/2026-12-31/AUDIT-GAMES-MINOR-FIX-PRS-134-86-71-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit of the three games minor-fix PRs (tambola 134, bingo 86, luckydraw 71): all PASS |
| audit-reports/2026-12-31/AUDIT-SMALL-PRS-FIVE-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit of vastu-draw 88, corporate-game-core 8, moneypenny 43, itservices-site 37 and sumeet-vastu 25: all PASS at the audited heads |
| audit-reports/2026-12-31/AUDIT-PROJEXA-PR537-2026-12-31.md | AUDIT REPORT (31 Dec 2026) | Independent audit of projexa PR 537 (minor audit fixes, migrations 0030-0032): PASS with release order |

Where the OLD material is (do not copy it here; link to it): marketing-ledger/plans, marketing-ledger/boss (audits, deploys, specs), memory folder. If you need a fact, grep these, do not write another summary.
Update rule: change a CANONICAL file in place (git keeps history). New dated snapshots only for state notes. Never push to branch `main`.
| new-work/ONE-PLAN-2027-01-02.md | CANONICAL PLAN | The single working plan of 2 Jan 2027: totals and IDs by bucket and product, order of work, release waits, owner questions, live test sittings, commercial gates, LAUNCH points (point wording stays in MASTER-PLAN.md) |
| new-work/MASTER-PLAN.md | CANONICAL PLAN | "New work": the one master plan, with numbered steps, status, release order and Gantt chart (30 Dec audits, action plans, Audit 4, earlier pending work) |
| `new-work/WAITING-FOR-OWNER.md` | The points of the new-work plan that wait for the owner, same numbers |
| new-work/OPEN-PR-INVENTORY-2027-01-02.md | SNAPSHOT | Every open pull request on 2 Jan 2027, classed: audited PASS on the current head (with report, merge state, order), FAIL or on hold, not audited, superseded, records only |
| operations/plans/AUDIT-4-SINGLE-PAGE-FLOW-2026-12-30.md | REVIEW | Audit 4: single-page numbered-step review of the five set-up flows, step maps and new items |
