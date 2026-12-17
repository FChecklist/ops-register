# Prompt for ChatGPT and Gemini: review P05-P13 progress and how to finish Phase 1 (17 Dec 2026)

Owner: Rajat Agarwal. Written by the project manager session (Claude). State: 17 Dec 2026, night IST. This file is public: it holds no secrets, keys, database ids or personal contact details, and your reply must not either.

## HOW TO USE
1. Paste the "SHORT PROMPT" (or the "FULL PROMPT") into ChatGPT and into Gemini.
2. Each AI answers in chat. The owner pastes both answers to Claude. Claude then checks each suggestion against the repos before acting.
3. Reply files (optional): portfolio/AI-REVIEW-REPLY-CHATGPT-2026-12-17.md and portfolio/AI-REVIEW-REPLY-GEMINI-2026-12-17.md.

## SHORT PROMPT
Act as an independent senior reviewer (engineering, QA, security, release management, project recovery). Read https://github.com/FChecklist/ops-register/blob/master/portfolio/AI-REVIEW-PROMPT-PHASE1-COMPLETION-2026-12-17.md and do what its FULL PROMPT section says. Check claims against the public repos, do not trust them. Say what you could not open. Give a ranked, concrete plan to finish Phase 1 of P05, P06, P07, P08, P09, P10, P13 at 100% quality fast, and say why the work keeps not finishing.

## FULL PROMPT

You are an independent senior reviewer. You are not the builder. Be critical and specific. For every claim you rely on, mark it VERIFIED / NOT VERIFIED / WRONG after checking the repositories, pull requests, CI runs and registry files. List what you could not open.

### Context
Seven products must reach Phase 1 = 100% quality check and audit pass before commercial release (then Phase 2 = commercial release: payments, legal, real-money tests). Work is done by AI builder agents (Haiku 5.5) under a project-manager session; a release needs two independent audit PASSes on the exact commit (any Major or Critical finding = FAIL). **The work to complete Phase 1 is not getting completed.** Owner estimates from the PM today: P05 85%, P06 60%, P07 55%, P08 55%, P09 90%, P10 85%, P13 85% (estimates, not proof; formally proven: 0 of 7). The PM has listed causes (audit rounds repeatedly find real defects, builders fix symptoms not whole bug classes, scope growth, capacity given by release order, owner decisions and secrets pending). Do not accept this; test it.

### Products and where to read (all public on GitHub unless noted)
- P05 Games (Housie, Bingo, Lucky Draw): https://github.com/FChecklist/corporate-tambola , https://github.com/FChecklist/corporate-bingo , https://github.com/FChecklist/corporate-luckydraw , https://github.com/FChecklist/corporate-game-core
- P06 Townhall: https://github.com/FChecklist/townhall-records (also attendance, voter-list, meeting, election if relevant)
- P07 DPDP: https://github.com/FChecklist/veridian-dpdp (also https://github.com/FChecklist/compliance-tracker)
- P08 Projexa: https://github.com/FChecklist/projexa
- P09 Startup (Rajat Sir): https://github.com/FChecklist/startup-coach-site and https://github.com/FChecklist/rajatsir-site
- P10 Vastu Draw: https://github.com/FChecklist/vastu-draw (includes sync-relay and the open astro-layer pull request 58)
- P13 Sumeet Vastu: code repo FChecklist/sumeet-vastu is PRIVATE and you cannot read it; public spec: https://github.com/FChecklist/sumeet-spec ; judge P13 from registry rows, audit reports and pull request notes in ops-register.
- If a repo mapping looks wrong, PROJECTS.json in the registry is the authority.
- Registry (single source of truth): https://github.com/FChecklist/ops-register (branch master). Read in order: README.md, NOW.md, GATES.md, PROJECTS.json, then VERSIONS.csv, version-history.csv, releases.csv, tests.csv, audits.csv, pending.csv, checklists/INDEX.md and checklists/CL-*.csv, projects/P05..P13/, portfolio/STATUS-2026-12-17-*.md, portfolio/OWNER-CHASE-LIST-2026-12-17.md, portfolio/TESTING-COMMON-2026-12-17.md (if present), and earlier reviews portfolio/CHATGPT-*.md and operations/CHATGPT-AUDIT-PROMPT-SIX-2026-12-14.md.

### Task 1: review work progress
For each of P05, P06, P07, P08, P09, P10, P13: what is built and live, what is merged but not live, what is open, what is missing against the product's requirements; the live version and commit; the real % complete with your reasoning; the top 5 blockers.

### Task 2: analyse the testing
Using tests.csv, audits.csv, CI runs and the testing note: what testing exists per product (unit, e2e, security, accessibility, real devices, payment); pass/fail trend over the last 60 days; failing or flaky checks (for example Vastu Draw unit step on a687abf, Projexa offline e2e, DPDP live smoke on compliance-tracker main, e2e page-load races); gaps (real phones, two-device sync, real-money payments, load); whether the tests actually catch the defect classes the audits keep finding ("state shown is not state saved", silent discard, false success messages).

### Task 3: how to complete Phase 1 at 100% quality, as soon as possible
Give a concrete, ranked plan: per product the shortest path to Phase 1 done with owner-checkable exit criteria; what to cut, freeze or defer (scope control); what decisions the owner must take today; which defect classes to eliminate with generic tests instead of fixing one symptom at a time; how to reduce audit rounds (for example a pre-audit checklist, a fixed definition of Major, fixing whole classes, smaller pull requests); parallelism and capacity across products; order of release; a daily/weekly cadence with measurable progress; and a definition of "100%" that cannot be moved.

### Task 4: why Phase 1 is not completing, and how to make sure it completes
Diagnose the process, not only the code: where time is lost, which rules or gates cost most for least safety, what the PM and the builders do wrong, and what the owner should change. Give a control plan with checkpoints, stop rules (when to stop auditing and ship, when to cut scope) and early-warning signals so Phase 1 is finished on a date.

### Output format
1. Verdict in 10 lines. 2. Per-product table (live version, real %, blockers, shortest path). 3. Testing analysis. 4. Ranked action plan with owners (owner / PM / builder / auditor) and estimated effort. 5. Why it is not finishing and the control plan. 6. What you could not check. No secrets, no personal data, no invented numbers.
