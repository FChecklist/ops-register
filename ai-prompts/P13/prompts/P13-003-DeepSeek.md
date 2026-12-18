> ROUND 3, ASSIGNED TO DEEPSEEK; sumeet-vastu IS NOW PUBLIC (2026-12-18 05:13 UTC, GitHub UTC). In round 1 some AIs could open only this one file and not the links inside it. So this version carries the registry evidence INSIDE this file and lists RAW file links for the code. If a link still does not open, say exactly which one, and judge only from what is inside this file. Do not invent anything you could not read.

# SELF-CONTAINED PROMPT P13-003 for DeepSeek: Sumeet Vastu (P13)

PROMPT ID: P13-003
STORED AT: ai-prompts/P13/prompts/P13-003-DeepSeek.md
YOUR REPLY WILL BE STORED AT: ai-prompts/P13/replies/P13-003-R-DeepSeek.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 04:58 UTC. Its GitHub commit time is the official issue time. You cannot see a clock, so copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.

## THE FIVE QUESTIONS
- WHAT: act as a senior auditor, a senior tester and a senior developer, each independently. Tell the owner where we are going wrong and where we are going right in Sumeet Vastu. Do a desk-check smoke test (not a real test) to find gaps.
- WHERE: only the files and pages listed below. Nothing else.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of P13 and then Phase 2 (commercial release: payments, legal, real-money tests). The owner is not a coder: be plain.
- WITH WHOM: alone. Do not read other AIs' replies. The project manager (Claude) will check each of your claims against the code. You are not the final judge.
- WHEN: answer in one reply. Order: 1 read, 2 desk-check, 3 findings, 4 what is right, 5 suggestions.

## OBJECTIVE OF THIS PRODUCT
Turn Sumeet's 19 requirements into a simple tool that produces a correct, readable Vastu plan for a client.

## TARGET AUDIENCE
Sumeet's Vastu clients: people who give plot and room details and receive a clear plan with remedies.

## WORK COMPLETED (as written by the project manager: check it, do not trust it)
Preview exists (older than the latest build). Held on PREVIEW until P05 to P10 are finished.

## WORK TO BE DONE
Update the preview, owner tests three real plans, close the open owner points, define the 12-zone view.

## WHERE TO READ (all public GitHub unless stated)
Repos:
  - https://github.com/FChecklist/sumeet-spec  (sumeet-spec (public spec))
  - https://github.com/FChecklist/sumeet-vastu  (sumeet-vastu (code) - MAY BE PRIVATE; if you cannot open it, say so and judge from the registry)
Registry files for this product (ops-register, branch master):
  - https://github.com/FChecklist/ops-register/blob/master/projects/P13/REQUIREMENTS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P13/NEXT_ACTIONS.md
Also read: https://github.com/FChecklist/ops-register/blob/master/ai-prompts/GUARDRAILS.md , VERSIONS.csv, tests.csv, audits.csv, PROJECTS.json in the same repo.
Live pages (open them if you can; say if you cannot):
  - https://preview.sumeet-vastu.pages.dev (preview only, not production)

## RULES (full text in GUARDRAILS.md)
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file or page) or GUESS (you did not). Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you actually saw the output. 'Smoke test' here means a desk-check on paper: walk each screen and flow in the code and pages and say where it would break. It is not a real test.
- Do not read the replies/ folders. You must judge on your own.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name the file and line, not the value.
- No legal wording for the product. Say 'draft for the owner and a lawyer'.
- Your suggestions and code patches are leads only. Nothing you write is merged or deployed without CI and two independent audits.

## YOUR TASKS
1. As SENIOR AUDITOR: check the claims above against the repos and registry files. List what is right and what is wrong.
2. As SENIOR TESTER: for each main screen and flow, walk through it on paper. Look for: data shown but not saved, errors swallowed, false 'success' messages, double-submit, reload losing data, two tabs, offline, slow or failed server, wrong maths, wrong money. List the gaps.
3. As SENIOR DEVELOPER: read the code that does each flow. Point to the exact file and line where a flaw lives. You may write a small patch or a test inside the reply as text.
4. SIMPLICITY CHECK: for each main screen say pass or fail on: one clear main action; plain words (no jargon); an error tells the user what to do next; a first-time user can finish the main task alone.
5. List what to cut, freeze or defer so Phase 1 finishes sooner, and what the owner must decide.

## HOW TO REPLY (use exactly this format, one reply)
Line 1: PROMPT ID: P13-003
Line 2: AI: DeepSeek | Model/version you are | Issue time copied: 2026-12-18 04:58 UTC | Your time: <UTC, AI-stated, unverified>
Then:
A. VERDICT: ten lines at most.
B. WHAT IS RIGHT: bullets.
C. FINDINGS: a table with columns: Finding ID (P13-003-F01, F02...), UTC time, Role (Auditor/Tester/Developer), File path or URL, Version or commit (if known), VERIFIED or GUESS, Severity (Critical / Major / Minor), Note (plain words).
D. SIMPLICITY CHECK: table of screen, pass/fail, why.
E. CUT / FREEZE / DEFER and OWNER DECISIONS.
F. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. Everything else is Minor.


## EVIDENCE COPIED INTO THIS FILE (registry files, cut at 6000 characters each)

### FILE projects/P13/REQUIREMENTS.md
```
# P13 Sumeet Vastu Project: stage 1 requirements (owner's words, saved verbatim in meaning)

Source: owner, 17 Dec 2026, via the PM session. Project code SUMV. Stage 1 only.

1. Mobile web app; reuse existing Vastu Draw elements and code
2. Mobile phone is the only supported device (not designed for laptop)
3. Opening: user can take a photo, upload an image, or upload a PDF
4. Software converts the photo or PDF automatically into an image
5. Image shows walls, boundaries, rooms, bathrooms, etc.
6. Software reads the image and draws the plan from it
7. User runs a finger along the image line by line and edits lines by moving the finger over them
8. User places and moves every object, line, wall or item by finger
9. User confirms the plan is correct (first inspection image)
10. Mahavastu 16-zone chakra can be laid over the plan (check box on the same screen; click shows it)
11. Sumeet Vastu 12-zone chakra can be laid over the plan (check box on the same screen)
12. Both 16-zone and 12-zone chakras can be shown together (both check boxes on)
13. Bar chart made for the chosen chakra(s): 16-zone, 12-zone, or both
14. Bars above average shown green, below average shown red, for both 16-zone and 12-zone
15. Common area of red and green for 16-zone and 12-zone is shown
16. Above-average formula: (average + highest value) / 2
17. Below-average formula: (average + lowest value) / 2
18. North is pointed up, south below
19. User can rotate all three layers: (1) Map, (2) 16-zone chakra, (3) 12-zone chakra

Ambiguity open: the 12-zone Sumeet Vastu chakra angles and zone definition are NOT in Vastu Draw or the registry. Owner must supply them; not invented.

```

### FILE projects/P13/NEXT_ACTIONS.md
```
# P13 Sumeet Vastu Project (SUMV): next actions

Updated 17 Dec 2026. Stage 1 only. Requirements: [REQUIREMENTS.md](REQUIREMENTS.md). Checklist: checklists/CL-SUMV.csv (19 points, all NO at start).

## Builder (no owner needed)
1. Create private repo FChecklist/sumeet-vastu and local folder C:\ct\sumeet-vastu; copy common Vastu Draw components (intake, outline, touch edit, compass).
2. Build requirements 1 to 19 as a mobile-only web app; tests for the two average formulas and the red/green/common-area logic; mobile viewport smoke test.
3. Branch and PR in sumeet-vastu; never push to main.
4. Cloudflare Pages project sumeet-vastu: PREVIEW deploy only, no production, no custom domain.

## Owner needed
- Definition of the 12-zone Sumeet Vastu chakra (zone angles and names). Not in Vastu Draw or the registry; not invented.
- Approval to promote anything beyond preview (none requested).

## Release gate
v0.1.0 is planned. Not live. Triple-sync (registry, repo, database if any) only after owner review of the preview.

```

## PUBLIC SPEC (sumeet-spec, file sumeet.md, copied here in full)

```
# Sumeet Construction Project Specification

> Master specification document for the Construction Project Execution & Management System.

## Status
Work in Progress. This repository will become the single source of truth.

## Planned Volumes
1. Business Requirement Document (BRD)
2. Functional Requirements Specification (FRS)
3. Software Requirements Specification (SRS)
4. Database Design Document
5. Reports & Dashboard Catalogue
6. UI & Screen Specification

## BRD Outline
- Executive Summary
- Business Objectives
- Existing Process
- Proposed Solution
- Scope
- Stakeholders
- Modules
- Business Rules
- Reports
- Acceptance Criteria

> Detailed content will be expanded incrementally until complete.
```

## CODE LINKS (raw, open each one). Repo https://github.com/FChecklist/sumeet-vastu (branch main, made public on 2026-12-18 05:33 UTC by owner decision). Unit tests sit next to the source as *.test.js; e2e/ holds browser tests.
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/404.html
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/CHANGELOG.md
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/README.md
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/VERSION
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/_headers
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/app.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/area.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/core.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/detect.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/geometry.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/index.html
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/invalidate.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/package.json
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/playwright.config.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/rooms.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/styles.css
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/zonearea.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/zones.js
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/docs/EVIDENCE-0.1.4.md
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/docs/MESSAGES.md
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/docs/TESTING-HISTORY.md
- https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/scripts/build.js

Round 3 task, first: for each of the 19 requirements say, from the code above, built / partly / missing, with file and line (VERIFIED) or GUESS. Then the simplicity check on index.html, and the desk-check flows (reload, double tap, offline, photo too big, PDF input). Do not repeat the questions for Sumeet from round 2; add only new ones.
