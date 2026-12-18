# PROMPT P05-001 for ChatGPT: Games: Housie, Bingo, Lucky Draw (P05)

PROMPT ID: P05-001
STORED AT: ai-prompts/P05/prompts/P05-001-ChatGPT.md
YOUR REPLY WILL BE STORED AT: ai-prompts/P05/replies/P05-001-R-ChatGPT.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 04:58 UTC. Its GitHub commit time is the official issue time. You cannot see a clock, so copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.

## THE FIVE QUESTIONS
- WHAT: act as a senior auditor, a senior tester and a senior developer, each independently. Tell the owner where we are going wrong and where we are going right in Games: Housie, Bingo, Lucky Draw. Do a desk-check smoke test (not a real test) to find gaps.
- WHERE: only the files and pages listed below. Nothing else.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of P05 and then Phase 2 (commercial release: payments, legal, real-money tests). The owner is not a coder: be plain.
- WITH WHOM: alone. Do not read other AIs' replies. The project manager (Claude) will check each of your claims against the code. You are not the final judge.
- WHEN: answer in one reply. Order: 1 read, 2 desk-check, 3 findings, 4 what is right, 5 suggestions.

## OBJECTIVE OF THIS PRODUCT
Run a live tambola/bingo/lucky-draw event from a phone with no training: organizer creates the event in a few steps, players join, numbers are called, claims are checked, nothing is lost or falsely confirmed.

## TARGET AUDIENCE
Organizers of corporate and community games and the players on their phones. Free demo cap is 10 people; paid events are larger.

## WORK COMPLETED (as written by the project manager: check it, do not trust it)
Housie, Bingo and Lucky Draw are live. Device binding on claims is closed. A pull request (PR 74, Housie) is in its fourth audit round for one bug: the organizer's step 1 loses data on reload and some saves show success when the server did not confirm.

## WORK TO BE DONE
Stop 'screen shows saved, server did not save' bugs in every call (PR 77 planned). Prove the games on real phones. Phase 2: payments, legal text, real-money test.

## WHERE TO READ (all public GitHub unless stated)
Repos:
  - https://github.com/FChecklist/corporate-tambola  (corporate-tambola (Housie, live product))
  - https://github.com/FChecklist/corporate-bingo  (corporate-bingo)
  - https://github.com/FChecklist/corporate-luckydraw  (corporate-luckydraw)
  - https://github.com/FChecklist/corporate-game-core  (corporate-game-core (shared code))
  - https://github.com/FChecklist/corporate-home  (corporate-home (home site))
  - https://github.com/FChecklist/corporate-console  (corporate-console (admin))
Registry files for this product (ops-register, branch master):
  - https://github.com/FChecklist/ops-register/blob/master/projects/P05/CURRENT_STATUS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P05/KNOWN_ISSUES.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P05/NEXT_ACTIONS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P05/GAMES_STEP_TABLE.csv
  - https://github.com/FChecklist/ops-register/blob/master/portfolio/TESTING-COMMON-2026-12-17.md
Also read: https://github.com/FChecklist/ops-register/blob/master/ai-prompts/GUARDRAILS.md , VERSIONS.csv, tests.csv, audits.csv, PROJECTS.json in the same repo.
Live pages (open them if you can; say if you cannot):
  - https://housie.corporatetambola.com/version.json
  - https://luckydraw.corporatetambola.com/version.json
  - https://home.corporatetambola.com/version.json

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
Line 1: PROMPT ID: P05-001
Line 2: AI: ChatGPT | Model/version you are | Issue time copied: 2026-12-18 04:58 UTC | Your time: <UTC, AI-stated, unverified>
Then:
A. VERDICT: ten lines at most.
B. WHAT IS RIGHT: bullets.
C. FINDINGS: a table with columns: Finding ID (P05-001-F01, F02...), UTC time, Role (Auditor/Tester/Developer), File path or URL, Version or commit (if known), VERIFIED or GUESS, Severity (Critical / Major / Minor), Note (plain words).
D. SIMPLICITY CHECK: table of screen, pass/fail, why.
E. CUT / FREEZE / DEFER and OWNER DECISIONS.
F. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. Everything else is Minor.
