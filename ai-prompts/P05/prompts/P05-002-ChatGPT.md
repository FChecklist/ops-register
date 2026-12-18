> ROUND 2 (2026-12-18 05:13 UTC, GitHub UTC). In round 1 some AIs could open only this one file and not the links inside it. So this version carries the registry evidence INSIDE this file and lists RAW file links for the code. If a link still does not open, say exactly which one, and judge only from what is inside this file. Do not invent anything you could not read.

# SELF-CONTAINED PROMPT P05-002 for ChatGPT: Games: Housie, Bingo, Lucky Draw (P05)

PROMPT ID: P05-002
STORED AT: ai-prompts/P05/prompts/P05-002-ChatGPT.md
YOUR REPLY WILL BE STORED AT: ai-prompts/P05/replies/P05-002-R-ChatGPT.md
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
Line 1: PROMPT ID: P05-002
Line 2: AI: ChatGPT | Model/version you are | Issue time copied: 2026-12-18 04:58 UTC | Your time: <UTC, AI-stated, unverified>
Then:
A. VERDICT: ten lines at most.
B. WHAT IS RIGHT: bullets.
C. FINDINGS: a table with columns: Finding ID (P05-002-F01, F02...), UTC time, Role (Auditor/Tester/Developer), File path or URL, Version or commit (if known), VERIFIED or GUESS, Severity (Critical / Major / Minor), Note (plain words).
D. SIMPLICITY CHECK: table of screen, pass/fail, why.
E. CUT / FREEZE / DEFER and OWNER DECISIONS.
F. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. Everything else is Minor.


## EVIDENCE COPIED INTO THIS FILE (registry files, cut at 6000 characters each)

### FILE projects/P05/CURRENT_STATUS.md
```
# P05 Games: current status

Date: 13 Dec 2026. Owner of this file: P05 Games session. Plain status; evidence is in the linked files. This replaces the 12 Dec first note, which is out of date.

## Live versions (per coordinator, 13 Dec 2026; the product repos hold the evidence)
- Home 2.6.6: live. Pages deployment bcf62a05 from commit 7e873b1 (tag v2.6.6). Rollback 7b6aebbf.
- Lucky Draw 1.6.9: live (claims device check made unconditional; Pages deployment 6c1a65a6). Rollback c119ec5f (1.6.8).
- Bingo 1.8.11: live (claim device rule, cache cb-game-v39 on zsw.js and autoupdate.js together). 1.8.10 was PR 31, merged 98d46fd.
- Housie 1.17.15: live.
- Console 0.4.17: live. Pages deployment 3e9a2b54 from commit d8abc5f (tag v0.4.17). Rollback f9b0b9ac (0.4.16).

## Games status
- D1 (device binding on pid-only writes) is closed on all three games: Bingo, Housie, Lucky Draw.
- Group C: 3 steps YES (46, 29, 38). The Bingo and Housie reviews add 25 and 34 as YES; see GROUP_C_REVIEWS.md.
- Games step status table: projects/P05/GAMES_STEP_TABLE.csv (59 owner-list steps). Steps 19, 28, 37 and 45 are recorded as NO owner (needs a browser walk with a test account or a form submit).

## Registers
- USB registers: Bingo in corporate-bingo PR 32 (merged); Common in corporate-game-core PR 2 (merged). Housie USB was done earlier (corporate-tambola PR 68).

## Owner items
- Bingo brochure.pdf: check that the old sentence is gone (owner item; not verified by the builder).
- Cloudflare JavaScript detections: kept ON (DEC-P05-014). Step 77 is recorded as NO, accepted by the owner.
- Housie wording constant: the money wording in apps/edge/src/console-words.ts differs from live Terms 2.3. Live Terms 2.3 is the source of truth (ops-register PR 161). A DEC row for this has not been assigned by the P05 builder.
- Tolerance window for cached clients: 4 hours recommended (owner decision).
- Lucky Draw: check that no live game is running before a deploy.

## Decisions
- DEC-P05-014: Cloudflare JavaScript detections kept ON.
- DEC-P05-015: Bingo wording option B (PR 29, merged; 1.8.10 in PR 31).
- DEC-P05-016: Lucky Draw cross-page cancel wording, option A (later release).
- DEC-P05-017: login rules per game.

## Follow-ups (not started)
1. Generator fixes for legal pages (Bingo; ops-register PR 167). make-legal-pages.mjs is disabled by design; the frags are the source.
2. Per-IP caps (D2) for claims, vote and over routes in Housie and Bingo.
3. Lucky Draw cross-page wording (DEC-P05-016) in a later release.
4. Bingo 1.8.12: remove the cached-client tolerance once the window has passed.
5. Lucky Draw form-error checks (steps 19, 28, 37, 45): owner browser walk, as above.

## Live versions, verified 13 Dec 2026 (replaces the older version lines above)
| Product | Version | Commit | Deploy id | Rollback |
|---|---|---|---|---|
| Lucky Draw | 1.6.10 | e9f87e0b8f6c | a0d50b57 | 6c1a65a6 (1.6.9) |
| Bingo | 1.8.12 | 2c7bb228ae14 | a1a55826 | 69616765 (1.8.11) |
| Housie | 1.17.15 | 601c23a4b96d | 78936a43 | fb156d39 |
Housie 1.17.16 (PR 69) and the reload fix (PR 71) are not deployed. The older Lucky Draw 1.6.9 and Bingo 1.8.11 lines are history.

```

### FILE projects/P05/KNOWN_ISSUES.md
```
# P05 known issues

## Home site: browser blocks a Cloudflare script on every page (found 12 Dec 2026)
- Where: every Home page checked (/ and /games, desktop and phone size). Browser console: "Executing inline script violates the following Content Security Policy directive 'script-src 'self''."
- What the script is: not in our repo. It is Cloudflare's JavaScript detection bootstrap (it loads /cdn-cgi/challenge-platform/scripts/jsd/main.js; the inline code contains a per-request ray id, so its hash changes on every request). Cloudflare adds it at the edge; our Content Security Policy (from _headers) does not allow inline scripts.
- Visible effect: none seen. Pages render, links work, layout is fine. The effect is a console error and the bot-detection script not running.
- Why we cannot fix it in our code: a per-request hash cannot be pinned in the policy, and allowing inline scripts would weaken the policy. The clean fix is an owner decision on the Cloudflare zone (see BLOCKERS).
- Step 77 (browser console shows no errors on main pages): stays NO until the console is clean on the live site.
- Evidence: browser console messages on / (hash sha256-PhUI2...) and /games (hash sha256-SB1F...), 12 Dec 2026; live HTML from curl contains the injected block with "/cdn-cgi/challenge-platform/scripts/jsd/main.js".

## Lucky Draw 1.6.9 claims device check: cached phone scripts (found 12 Dec 2026)
- The 1.6.9 claim device check refuses a claim without the card's own device. An old cached client (before 1.6.9) would send claims without device and be refused after deploy.
- Facts: fixed script names (no hash); static JS Cache-Control max-age 14400 (4 h); service worker /zsw.js (CACHE cb-game-v36) pre-saves a fixed list and does not update on its own; autoupdate.js reloads a phone after a version change except during a running game; live pending-claims count not found (no read-only endpoint).
- Proposal: deploy only when no game is live; bump CACHE to cb-game-v37 in the same release; owner decision only for a time-limited tolerance (N hours, logged, removed in 1.6.10).
- Also open: the shipped card page does not load zgame.js (live 404), so it is not yet proven the claim client reaches phones at all.

## Bingo 1.8.10 follow-up: generators do not reproduce the committed pages (12 Dec 2026)
- The committed pages are the truth at deploy time. The generators do not run in the deploy, so this does not change what visitors see today, but a regeneration would bring back old wording.
- tools/make-legal-pages.mjs: DISABLED by design (it refuses to run; header comment says the pages are kept by hand). It still holds the old wording: line 130 "A sale stays as earned if the buyer cancels the game. We do not give refunds: ..." and the refund-policy.html entry ("there is no refund after payment").
- Real sources of the live pages: terms.html is kept by hand (apps/web/public/terms.html); refund-policy is hand-kept (apps/web/public/refund-policy.html) with its frag at tools/legal/refund-policy.frag.html (still says "There is no refund after payment", "Version 2.0"); terms frag tools/legal/terms.frag.html (clause 4.3 refers to the refund policy, no wording of its own).
- organizer-guide: written by two writers (apps/web/tools/make_site.py and the hand-kept apps/web/public/organizer-guide.html); the guide line "We do not give refunds. If you cancel a paid game before it starts..." is in both.
- apps/web/tools/make_site.py and site_shell.py regenerate page shells (head, header, footer); they carry the version footer (1.8.10 footers were updated by hand in 1.8.10).
- Follow-up (numbered, own release): (1) remove or fix make-legal-pages.mjs line 130 and the refund-policy entry; (2) update tools/legal/refund-policy.frag.html and terms.frag.html to the 1.8.10 wording; (3) decide one writer for organizer-guide; (4) make make_site.py reproduce the committed pages, checked by a CI diff.

```

### FILE projects/P05/NEXT_ACTIONS.md
```
# P05 Games: next actions from the Products flowchart gaps (12 Dec 2026)

Source: flowchart workbook Gaps sheet, product 1. Games (31 rows, box ids G**), exported to portfolio/FLOWCHART-GAPS-2026-12-12.csv. Each row gets one decision: CLOSED (with evidence), ALREADY TRACKED (existing checklist step), NEW, or OUT OF SCOPE.

Closed rows: none. No row has new evidence today that closes it. Rows already YES in the checklist are not reopened.

| Box | Severity | Decision | Evidence or step id | Owner needed |
|---|---|---|---|---|
| G06 | Critical | ALREADY TRACKED | Checklist 3, 4 (OWNER); 5, 6 (LATER). Owner: single console sign-in (BLOCKERS steps 3-4) | Yes |
| G13 | Critical | NEW (owner wording) | Checklist 61 (NO: mismatch). Owner: exact checkout consent wording (legal) | Yes |
| G17 | Critical | ALREADY TRACKED | Checklist 53 (design only). Owner: approve replayed-webhook test in a test environment | Yes |
| G23 | Critical | ALREADY TRACKED | Checklist 61 (same as G13). Owner: same wording choice as G13 | Yes |
| G31 | Critical | CLOSED | Evidence 12 Dec 2026: console 0.4.17 live (deployment 3e9a2b54, commit d8abc5f). curl: console /terms and /privacy return 302 to the Home terms page; Home /terms has id=privacy. | No |
| G02 | Major | NEW (no owner) | Checklist 1 (NO): no sign-in link on entry pages. Step P05-4: one sign-in link per entry page, browser check | No |
| G03 | Major | NEW (no owner) | Checklist 39 (NO); 22, 31 (YES menu). Step P05-5: Lucky Draw menu link to live host | No |
| G04 | Major | ALREADY TRACKED | Checklist 39 (NO), same fix as G03. Folded into P05-5 | No |
| G05 | Major | ALREADY TRACKED | Checklist 23, 32, 40, 2 (LATER). Owner: single console sign-in (same as G06) | Yes |
| G07 | Major | ALREADY TRACKED | Checklist 47 (signed-in check not run). Owner: approve signed-in balance check | Yes |
| G08 | Major | NEW (owner wording) | Checklist 56 (no message found). Owner: wording for not-enough-credits message; then build it | Yes |
| G09 | Major | ALREADY TRACKED | Checklist 55 (retry test). Owner: approve credit-deduction retry test | Yes |
| G12 | Major | ALREADY TRACKED | Checklist 49 (central service not read). Owner: approve a read of the central Moneypenny service | Yes |
| G19 | Major | ALREADY TRACKED | Checklist 60 (e-mail not tested). Owner: approve one test invoice e-mail | Yes |
| G25 | Major | NEW (no owner) | Checklist 9, 26, 43 (Partly). Step P05-8: write-route role check on every host write | Yes |
| G26 | Major | NEW (no owner) | Checklist 42, 43, 46 (Partly). Folded into P05-8 (input checks on every route) | Yes |
| G27 | Major | OUT OF SCOPE (R2) | Checklist 27, 36, 44 (LATER). Needs console read-back build (R2); not in this release | No |
| G33 | Major | ALREADY TRACKED | Checklist 67 (documented; job not tested). Owner: approve deletion-job test run | Yes |
| G36 | Major | NEW (no owner) | Checklist 70 (NO): corporate-tambola apps/server/src/index.ts:192 logs an e-mail. Step P05-7: remove the address from the log | No |
| G37 | Major | NEW (no owner) | Checklist 74 (Partly). Folded into P05-8 (rate-limit check on each open write) | Yes |
| G38 | Major | NEW (no owner) | Checklist 75 (NO): console and home CI red. Step P05-1 first: make the suite green on the release commit | No |
| G39 | Major | NEW (no owner) | Checklist 76 (Partly). CI typecheck and build on each release head (step P05-10) | Yes |
| G44 | Major | ALREADY TRACKED | Checklist 94 (OWNER). Owner: name the person who watches errors and uptime | Yes |
| G46 | Major | NEW (no owner) | Checklist 77 (NO): bingo CSP blocks the inline beacon. Step P05-2: fix CSP hash or remove the beacon | No |
| G11 | Minor | ALREADY TRACKED | Checklist 58, 63 (FX owner ruling). Owner: mixed-currency rule and test | Yes |
| G20 | Minor | ALREADY TRACKED | Checklist 47, 59, 60 (depends on G07). Owner: as G07 | Yes |
| G21 | Minor | ALREADY TRACKED | Checklist 58 (US$ flag). Owner: confirm when US$ is on; then test refusal | Yes |
| G30 | Minor | ALREADY TRACKED | Checklist 71 (e-mails not checked). Owner: approve one test e-mail for the mark | Yes |
| G40 | Minor | NEW (no owner) | Checklist 83 (NO): sitemap 404 on bingo, housie, luckydraw. Step P05-3: add sitemap.xml on the three sites | No |
| G41 | Minor | NEW (no owner) | Checklist 85, 87 (NO): changelog and VERSIONS.csv drift. Step P05-9: CHANGELOG and registry rows (registry merge by coordinator) | No |
| G43 | Minor | ALREADY TRACKED | Checklist 89 (YES), 90 (OWNER: rollback not tried). Owner: approve a rollback test or accept the written procedure | Yes |

## Step order for NEW rows with no owner

1. P05-1: console link to home /terms (G31) DONE by 0.4.17. G38: console CI green on d8abc5f. Home CI still red on the pre-existing break-it part 5 case (T21), open.
2. P05-2: CSP fix for the bingo beacon (G46)
3. P05-3: sitemap.xml on bingo, housie and luckydraw (G40)
4. P05-4: one sign-in link on each entry page, browser check (G02)
5. P05-5: Lucky Draw menu link to its live host (G03, G04)
6. P05-6: reserved
7. P05-7: remove the recipient e-mail from the dev outbox log (G36)
8. P05-8: write-route role check and rate-limit check on every open write (G25, G26, G37)
9. P05-9: CHANGELOG and registry rows for each release (G41)
10. P05-10: typecheck and build in CI on each release head (G39)

Each step needs its own product PR, a CI record in tests.csv, two audits and a release gate before deploy. None is started in this document.

## Added 13 Dec 2026: external audit evaluation and organizer fixes (see EXTERNAL-AUDIT-EVALUATION-2026-12-13.md and RCA-ORGANIZER-SAVE-2026-12-13.md)

11. P05-11: Housie step-1 reload restore and save feedback (item A): PR 71, failing reload test, fix, two audits, deploy, GATE O-LIVE on a demo draft. A failed save must show a clear error, never "Saved".
12. P05-12: Bingo draft that stays on Loading and the two disagreeing organizer views (items C and D): trace, failing test, fix, two audits, GATE O-LIVE.
13. P05-13: the two  ...[cut here; full file at the URL]
```

### FILE projects/P05/GAMES_STEP_TABLE.csv
```
step,step_text,unblocks,who,status,evidence,source
3,"Pick one login rule for all games: one console sign-in, or one per game (builder recommends one console sign-in later; keep per-game until R2).",Single sign-in for every game (R2 build),OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
4,Same decision as step 3: does one account work for every game?,Same as step 3,OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
11,"On your own phone and laptop, sign in to one game and confirm the code arrives and works.",Sign-in proof (step 11),OWNER does on device,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
15,Browser walk of the Home journey (builder runs the browser test; owner approves the run).,Home journey proof,BUILDER can do now,NO builder,Not closed yet: see batch note (Home browser walk / phone layout need browser or device; Housie CI not found on master head).,BLOCKERS.md owner list (59) as of 2026-12-12
16,"Rule: Home takes no input that is saved, so the 'bad input' check does not apply (yes or no).",Closes step 16 as not applicable,OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
17,"Rule: Home has no write, so the 'permission on every write' check does not apply (yes or no).",Closes step 17 as not applicable,OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
18,"Rule: Home does not store data, so the read-back check does not apply (yes or no).",Closes step 18 as not applicable,OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
19,Browser check of error messages on Home (builder runs it).,Home error messages,BUILDER can do now,NO owner (needs a browser walk with a test account or a form submit),,BLOCKERS.md owner list (59) as of 2026-12-12
20,Home automated test run on the live head (CI run).,Home test record,BUILDER can do now,YES,"Home CI job 'typecheck, build, link check, tests' success on 7e873b1 (live Home 2.6.6). Run 48945971297, job 150541754687. Same run: 'break it, part 5/6', 'break it and see red' and 'outside links answer' failed; owner should read them.",BLOCKERS.md owner list (59) as of 2026-12-12
21,"Phone-size layout check for Home (viewport tests, no real phone).",Home layout proof,BUILDER can do now,NO builder,Not closed yet: see batch note (Home browser walk / phone layout need browser or device; Housie CI not found on master head).,BLOCKERS.md owner list (59) as of 2026-12-12
23,Same decision: Bingo uses the console sign-in or its own?,Bingo sign-in through the console,OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
24,Bingo journey test run (CI).,Bingo journey record,BUILDER can do now,YES,"Bingo CI job 'each-file' success on bbd5a11 (1.8.11 head, run 49027528697, job 150803499833). Each test file is its own process; journey tests run inside it. Branch head, not master.",BLOCKERS.md owner list (59) as of 2026-12-12
25,Longer CI run for Bingo bad-input tests.,Bingo input checks,BUILDER can do now,YES,GROUP_C_REVIEWS.md (Bingo bad-input CI),BLOCKERS.md owner list (59) as of 2026-12-12
26,Longer CI run for Bingo permission checks.,Bingo permission checks,BUILDER can do now,YES,"Bingo CI job 'each-file' success on bbd5a11 (run 49027528697, job 150803499833). Permission tests run inside it. D1 device binding now shipped (1.8.11).",BLOCKERS.md owner list (59) as of 2026-12-12
28,Browser check of Bingo error messages.,Bingo error messages,BUILDER can do now,NO owner (needs a browser walk with a test account or a form submit),,BLOCKERS.md owner list (59) as of 2026-12-12
29,Bingo automated test run on the release head (CI).,Bingo test record,BUILDER can do now,YES,GROUP_C_EVIDENCE.md (CI test run recorded),BLOCKERS.md owner list (59) as of 2026-12-12
30,"On your own phone, open Bingo and check it works on a small screen.",Phone check for Bingo,OWNER does on device,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
32,"Same decision for Housie, and approve its sign-in test.",Housie sign-in through the console,OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
33,Housie journey test run (CI).,Housie journey record,BUILDER can do now,YES,"Housie CI run 49016955826 on head 601c23a4 (fix/p05-housie-d1-device-binding; the deployed 1.17.15 head per coordinator): job typecheck success (150769234859), job each-file success (150769235164). Each-file includes the permission tests.",BLOCKERS.md owner list (59) as of 2026-12-12
34,Longer CI run for Housie bad-input tests.,Housie input checks,BUILDER can do now,YES,GROUP_C_REVIEWS.md (Housie bad-input CI),BLOCKERS.md owner list (59) as of 2026-12-12
35,Longer CI run for Housie permission checks.,Housie permission checks,BUILDER can do now,YES,"Housie CI run 49016955826 on head 601c23a4 (fix/p05-housie-d1-device-binding; the deployed 1.17.15 head per coordinator): job typecheck success (150769234859), job each-file success (150769235164). Each-file includes the permission tests.",BLOCKERS.md owner list (59) as of 2026-12-12
37,Browser check of Housie error messages.,Housie error messages,BUILDER can do now,NO owner (needs a browser walk with a test account or a form submit),,BLOCKERS.md owner list (59) as of 2026-12-12
38,Housie automated test run on the release head (CI).,Housie test record,BUILDER can do now,YES,GROUP_C_EVIDENCE.md (CI test run recorded),BLOCKERS.md owner list (59) as of 2026-12-12
40,Same decision for Lucky Draw.,Lucky Draw sign-in through the console,OWNER decides,NO owner,,BLOCKERS.md owner list (59) as of 2026-12-12
41,Lucky Draw journey test run (CI).,Lucky Draw journey record,BUILDER can do now,YES,"Lucky Draw CI job 'each-file' success on e830b3e (1.6.9 head, run 48994470527, job 150696312057). Saved log: 181 test files ok, 0 fail. No separately named journey file in the log.",BLOCKERS.md owner list (59) as of 2026-12-12
42,Longer CI run for Lucky Draw bad-input tests.,Lucky Draw input checks,BUILDER can do now,YES,"Same Lucky Draw each-file run (job 150696312057): 181 ...[cut here; full file at the URL]
```

### FILE portfolio/TESTING-COMMON-2026-12-17.md
```
# Common testing update, last 60 days (18 Oct to 17 Dec 2026)

Collation of every test, audit and live check that the registry or GitHub Actions records for the window 18 Oct 2026 to 17 Dec 2026. Prepared on 17 Dec 2026 at the owner's request, from the registry, GitHub Actions run lists, saved audit reports and repo test records. No code was changed and no test was re-run by this collation. Every value is either copied from a named source or written as `unverified`.

Companion: the per-repository slice of this note is `docs/TESTING-HISTORY.md` in each product repo (listed in section 17). Structured rows for the same runs are in `tests.csv` (rows added 17 Dec 2026, `report_file` = this note).

## 1. Scope and method

- **Window.** 18 Oct 2026 to 17 Dec 2026. Registry dates are used as written. GitHub run times are UTC and were filtered by their UTC date; no IST conversion was applied. A run after 18:30 UTC on 17 Dec is 18 Dec IST and falls outside the window here.
- **Registry sources read.**
  - `tests.csv`: 110 rows in window. The earliest row is dated 20 Nov 2026, so the register holds no test rows for 18 Oct to 19 Nov. The effective registry window is 20 Nov to 17 Dec.
  - `audits.csv`: 324 rows in window, earliest 20 Nov 2026.
  - `releases.csv`: read for context only; release rows are not test rows and are not counted here.
- **GitHub sources.** `gh run list` for every repository named in `PROJECTS.json` (59 repository names), with `--limit 1000`. Runs are counted per repository and per workflow. Job-level detail was read only for the owner-named failing runs and the latest run of each key workflow.
  - Cap: `compliance-tracker` returned the full 1000 runs, and its oldest fetched run is 30 Oct 2026. Runs from 18 to 29 Oct 2026 for that repo were not fetched, so its in-window counts are a lower bound.
  - Transient failures: two repos (`corporate-console`, `vastu-draw`) failed on first fetch with a network error and were re-fetched successfully.
- **Audit report sources.** `C:\ct\audit-reports-p05`, `C:\ct\audit-reports-p07`, `C:\ct\audit-reports-p09`, `C:\ct\audit-reports-sumv`, `C:\ct\audit-reports-vd52` (68 files), and the registry folders `audit-reports/2026-12-13` and `audit-reports/2026-12-17`. The verdict in section 16 is the first PASS or FAIL word found in each file. Where no verdict line was found, the file is listed as `NO VERDICT LINE`; the file itself should be read before relying on it.
- **Layer labels.** Each registry row keeps its own `kind` text. In this note the layers are: unit (unit or node/bun test runs), integration (API, suite, relay, wiring), e2e (Playwright or the CI e2e job), browser/UI (UI pages in a browser), API (endpoint tests), security (CodeQL, secret scan, key scan), performance (budget or load), audit (independent auditor reports), live smoke (read-only checks against a live address). Where a layer is not recorded, it is marked `unverified`.
- **Flaky and reruns.** Flaky results are flagged only where the registry says so, or where a CI run is red and later green on the same code. GitHub re-run history is not exposed in `gh run list`, so reruns are not separately counted.
- **Not read.** Files cited by registry rows under `C:\ct\marketing-ledger\`, `C:\dev\s-c2\`, side-session notes and `projects/` notes were not opened. Their rows are recorded as cited, not verified.

## 2. Totals per product (window 18 Oct to 17 Dec 2026)

Counts come from the generated tables in this section. The P08 CI count includes `compliance-tracker` only for the runs it returned (1000 runs, cap reached, runs from 18 to 29 Oct not fetched), so the P08 CI figures are a lower bound. "CI runs" are all GitHub Actions runs in window for the product's repositories, on any branch. "Audit rows" are rows in `audits.csv` in window, mapped to a product by item name.

| Product | Registry test rows | of which live checks | Registry rows with FAIL in result | CI runs in window (all branches) | CI success | CI failure | CI cancelled or skipped | Audit rows (audits.csv) | Audit PASS | Audit FAIL |
|---|---|---|---|---|---|---|---|---|---|---|
| P01 | 3 | 0 | 1 | 1572 | 1131 | 378 | 63 | 1 | 0 | 1 |
| P03 | 3 | 0 | 2 | 16 | 16 | 0 | 0 | 0 | 0 | 0 |
| P04 | 7 | 3 | 2 | 177 | 157 | 20 | 0 | 31 | 24 | 7 |
| P05 | 36 | 9 | 4 | 1056 | 507 | 512 | 37 | 141 | 102 | 36 |
| P06 | 1 | 0 | 1 | 593 | 418 | 175 | 0 | 87 | 63 | 23 |
| P07 | 9 | 3 | 2 | 236 | 128 | 53 | 55 | 10 | 7 | 2 |
| P08 | 12 | 0 | 9 | 1309 | 707 | 485 | 117 | 4 | 4 | 0 |
| P09 | 9 | 1 | 1 | 38 | 29 | 9 | 0 | 35 | 25 | 8 |
| P10 | 26 | 6 | 5 | 674 | 623 | 51 | 0 | 15 | 5 | 3 |
| P11 | 4 | 0 | 0 | 124 | 123 | 1 | 0 | 0 | 0 | 0 |
| P13 | 0 | 0 | 0 | 31 | 26 | 5 | 0 | 0 | 0 | 0 |
| Other (proof-forge, monopoly, mom-app, veda-advisors, others) | 0 | 0 | 0 | 316 | 280 | 36 | 0 | 0 | 0 | 0 |
| UNMAPPED registry rows | 0 | | | | | | | | | |

## 3. P01 Daily marketing, marketing ledger, scheduler, ledger reports

- **Registry.** Daily marketing sender: 99 pass (0.4.0, c8db87b, 28 Nov), 86 pass (19e612a, 28 Nov), and 69 pass with two mutation checks (b4196c9, 27 Nov, auditor verdict FAIL on other Medium findings). Source: `tests.csv` rows 4 to 6.
- **CI, marketing-ledger.** 792 runs in window (592 success, 137 failure, 63 cancelled). Latest red runs on `main`:
  - `health-check` failed on 17 Dec 2026 at 15:00 UTC (SHA 65519a1f1) at step "Check sites".
  - `part1-probe` failed on 17 Dec 2026 at 08:40 UTC (SHA 646aa1682) at step "Run actions/upload-artifact@v4".
  - `watchdog-2030-ist` failed 27 of 29 runs in window.
- **CI, scheduler.** "Websites are up" failed 192 of 214 runs in window. Latest red run 17 Dec 2026 15:59 UTC (SHA d40940a8b), step "Check every website". "Payments ledger check" passed 215 of 216.
- **CI, ledger-reports.** 120 of 120 runs passed (report and backup jobs).
- **Gaps.** The `daily-marketing-activities` repo has no runs in window. No live-page test of the sender is recorded in window.

**Registry rows in window (`test ...[cut here; full file at the URL]
```

## CODE LINKS (raw, open each one)
- repo https://github.com/FChecklist/corporate-tambola (branch master). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/CHANGELOG.md
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/README.md
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/package.json
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/onepager/whatsapp-ad.html
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/control-worker/worker.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/packages/billing/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/packages/beacon/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/edge/src/v2-claims.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/helpdesk-approve.js
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/edge/src/approvals.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/edge/src/claimhold.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/claimnote.js
  - https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/packages/beacon/src/claim-text.ts
- repo https://github.com/FChecklist/corporate-bingo (branch master). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/CHANGELOG.md
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/README.md
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/package.json
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/tools/control-worker/worker.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/packages/billing/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/packages/beacon/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/web/public/helpdesk-approve.js
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/edge/src/claimhold.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/edge/src/claim-check.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/edge/src/approvals.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/web/public/helpdesk-approve.html
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/edge/src/domain-redirect.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/cron/src/index.ts
- repo https://github.com/FChecklist/corporate-luckydraw (branch feat/luckydraw-on-engine-2026-10-31). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/CHANGELOG.md
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/README.md
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/package.json
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/tools/control-worker/worker.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/packages/billing/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/edge/src/draw.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/packages/beacon/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/web/public/helpdesk-approve.js
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/edge/src/approvals.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/web/public/helpdesk-approve.html
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/edge/src/domain-redirect.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/cron/src/index.ts
- repo https://github.com/FChecklist/corporate-game-core (branch main). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/README.md
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/VERSION
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/package.json
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/tools/sim/luckydraw.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/packages/snakes/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/packages/tictactoe/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/packages/luckydraw/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/packages/luck/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/packages/wording/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/packages/core/src/luckydraw.ts
  - https://raw.githubusercontent.com/FChecklist/corporate-game-core/main/packages/ui/src/index.ts
