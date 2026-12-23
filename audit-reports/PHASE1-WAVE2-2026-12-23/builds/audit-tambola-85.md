AUDIT: PASS
Head audited: 5f580c47334348da78664326303e5d4d07f129c8 (independent session)

Repo FChecklist/corporate-tambola, pull request 85 "Housie 1.17.18: no confirmation tick boxes", base master 7c936a3f7b1ff4897a856817f04fc454ccc84caa. PR state OPEN, MERGEABLE. Head confirmed with `gh pr view 85 --json headRefOid`. Method: full `gh pr diff` (1070 lines, 39 files) read end to end; the builder worktree C:\ct\build\tickbox-housie (clean, at the same head) read only, for my own searches. Nothing installed, built, pushed or commented.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. apps/web/public/zc.js:370 (not changed by this PR, missed). The console help text "What does a person do with it?" still tells the Organizer that a guest will "tick the two boxes and press Join". The join page has no boxes, and this PR itself changed the join step from "Tick the boxes" to "Read the note". The new guard does not see it: TICK_ASK in apps/web/test/no-tickbox-confirmations.test.ts:71 matches "tick the/both/a box(es)" but not "tick the two boxes". So the test named "no screen asks anyone to tick a box" passes while one shown text still describes ticking boxes. Fix: reword the line (for example "read the note and press Join") and widen TICK_ASK.
2. apps/web/public/helpdesk-accept.js:59-60 (not changed, not listed in the results CSV or the open owner questions). The Help Desk permission page shows "By tapping Allow you agree to the five points above." with the buttons "Allow" and "Not now"; pressing Allow sends consent: true. This is an agree-style button of the same kind as "Accept the Co-host role", which this PR did turn into Continue. It is outside the stated scope (console and join flows) and it is a real two-way choice, so I do not count it as a failure of this PR, but it needs an owner answer and the guard cannot see it (AGREE at test line 62 has no "Allow" and no "you agree"). NEEDS OWNER: keep Allow / Not now, or change to a plain line plus Continue.
3. apps/web/test/no-tickbox-confirmations.test.ts, guard strength (same family as the Bingo and Lucky Draw guards, somewhat better):
   - Lines 92-100: the scan is line by line and an allow-list entry clears the whole line when its marker is on it. Allowed lines are long (zc.js:1132 is 852 characters, zc.js:1178 is 768, zc.js:1693 is 672, console.js:608 is 608). A new confirming tick box added on one of those lines would pass. Counting controls per marker, or matching each control tag, would close this.
   - Line 56 CHECKBOX: misses an unquoted `type=checkbox`, `role="checkbox"`, `role="switch"` and a type set through a variable. None exists today (I searched), so no live miss.
   - Line 62 AGREE is case sensitive and has no "Allow", "Agree" alone, "you agree" or "I acknowledge". Line 71 TICK_ASK misses "tick the two boxes" (finding 1) and "tick the agreement" (guide.js:541, dead code).
   - Lines 116-134 (console Start, End game, Delete everyone): source-string pins only. No test loads console.js, presses Continue and checks that Start game now appears, or presses the sheet button and checks the call. There was no DOM test for these console.js flows before either, so nothing was weakened, but the proof for three of the ten FIX rows is wording and string shape, not behaviour.
   What is good: comments are stripped first, every sub-folder is scanned, stale allow-list entries fail the test (line 100), each allow-listed agree sentence must still exist (line 107), and the flows with real pages (check-in, both pauses, cancel, Co-host) are exercised in the DOM by the updated existing tests.

### Minor
1. tools/sim2/scenarios/ui/s06-lifecycle.mjs:27 still asserts `t.check("Submit is disabled until the box is ticked", await c.page.isDisabled("#cancel2"))`. The button is now Continue and never disabled, so this simulation check will report a failure on its next run. tools/sim2/scenarios/ui/s05-pay.mjs:135 keeps the same stale label (it ends in `|| true`, so it cannot fail). Not part of CI.
2. apps/web/public/z.js:222 and 225: join step 1 now says "Read the note", but in a demo game the K4 note is not drawn (`DEMO ? "" : CBConsent.html("K4")`), so step 1 points at nothing there. The old "Tick the boxes" had the same gap.
3. apps/web/public/guide.js:42: the help card for "Please confirm your name and your mobile number" now points at `#ckname`, which is disabled until Edit is pressed. guide.js:145: it points at `[data-cbc]`, a note block, not an input. Whether the guide's focus helper handles a disabled or non-input target was not traced.
4. Dead or stale leftovers, no behaviour effect: z.js:971 and 978 still keep okN / okM in the saved check-in state; z.js:1124 comment "the button stays off until both boxes"; site.js:200 comment "after the Terms box" and site.js:208 `k.querySelector("input")` (there is no input); google.js:49 comment "needs the Terms box ticked first"; zc.js:1723 comment "ticks the K5 box first"; guide.js:526 and 541 "tick the agreement" branch can no longer fire; console.js:856-857 comment says the sheet button "calls sheetYes then clears it" but this override does not clear it; test helpers still named tickAndYes (gameday-pages.test.ts:77) and tickAgree (pages.test.ts:1251).
5. apps/edge/src/releases.json:5 `"commit": "unverified"`. This matches the two entries below it, so it is the repo's own convention; noted only.
6. Branch master has no GitHub branch protection (API answer: "Branch not protected"), so typecheck and each-file are required by team rule, not enforced by GitHub.
7. Commit trailers: all five commits end with the requested `Co-Authored-By: Claude Sonnet 5.5` line. Nothing to correct.

## The eight questions

1. CHECK-IN (z.js:999-1030). The card still shows the name and the mobile number in their own labelled fields with Edit buttons, then one plain line directly under them: "Check that your name and mobile number above are correct. If one is wrong, press Edit and correct it. Pressing Submit confirms both." The intro line above also says "Check your name and mobile number". Submit sits below, after the 4-digit code. The request sends confirmName: true and confirmMobile: true plus the same pid, device, code and any edited name or mobile as before. The server rule is untouched (apps/edge/src/checkin.ts:101 still refuses when either confirmation is missing; no file under apps/edge/src changed except releases.json). The person must still type the 4-digit code shown on their own page, so Submit is never a bare click. What is lost is only the two separate ticks, which is exactly what the owner chose to remove. No real safeguard lost. The DOM test idiotproof-player-pages.test.ts:105-110 exercises it against the real Worker.
2. END GAME and DELETE EVERYONE (console.js:852-855, 1275-1282, confirmSheet at 97-102). Each still opens a sheet with a title question, the consequence in words ("This ends the game for everyone...", "...This cannot be undone."), a red button of its own ("End game", "Delete everyone") and a separate way out ("Keep going", "Cancel"). The irreversible call is made only from the red sheet button. Not a bare click. The POST /end {} and erase {type:"all"} calls are unchanged.
3. CANCEL A GAME (zc.js:1015-1019, 2211-2217). All three steps remain: step 1 "Yes, go to the 2nd confirmation", step 2 plain line plus Continue, step 3 "Yes, <name> is cancelled". Only step 3 posts, with { confirmations: 3 }. pages.test.ts:1145-1150 now also checks that nothing is sent after Continue, and line 1728 pins the posted body.
4. MISSED BOXES OR AGREE BUTTONS. My own search of apps/web/public (all .js and .html except vendor) for checkbox controls, radio, role=checkbox/switch, "I agree", "I understand", "I accept", "I confirm", "Accept", "Understood", "Allow", "tick": every remaining tick box is one of the 15 listed choices; no confirmation tick box is left. Two wording items were missed: Medium 1 (zc.js:370) and Medium 2 (helpdesk-accept.js "Allow").
5. GUARD TEST. See Medium 3. The allow-list of 15 is honest: I read each control (console.js:525, 606, 608, 1214; zc.js:566, 1051, 1132, 1178, 1504, 1693; zc-flow-tambola.js:161; pack/zc-flow.js:575, 829, 845; pack/runbar.js:56). Each one picks data or records a state (select people, select prizes, rehearsal guests, bring the people list, Prize given / handed over, hide names from an AI helper, link shared). None gates a button as an acknowledgement.
6. NOT MENTIONED BY THE BUILDER. No change to pay.ts, pay.js, paykit.js, payfields.js, consent.js, any .html page, legal or refund text, prices, seller identity, TEST_MODE or switches (git diff base..head on those paths is empty; apps/edge/src changes only releases.json). No secrets, e-mail addresses or phone numbers added (searched the added lines). New on-screen text speaks as "you"; no "I / my", no "Rs", no new use of India, the Devanagari mark is untouched (it appears only in the unchanged part of the zsw.js comment). Version is consistent: package.json, releases.json top entry, CHANGELOG, two pinned version tests, phone cache ct-game-v54. Assertions in the 10 updated tests: each removed assertion was tied to the removed box (button disabled until ticked, box unchecked) and was replaced by the opposite fact plus the new line and button text; several were strengthened (exact text instead of a pattern in idiotproof-player-pages.test.ts:105; "nothing sent before Yes" in board-pages.test.ts:153; "Continue sends nothing" in pages.test.ts:1150; "Understood" now forbidden in audit-web-2026-12-23.test.ts:47). wp03-device.test.ts replaced the "ticking clears the red line" case with the same promise for typing the code, run against the real handler. None weakened beyond the specification change the owner ordered. The sign-in text "New here? Press the button again and your organizer account is created at once." matches the flow (first press returns consent-required, the note appears, second press creates the account).
7. CI. `gh pr checks 85`: typecheck pass (11 s), each-file pass (13 min 25 s). `gh run view 51370628157`: event pull_request, headSha 5f580c47334348da78664326303e5d4d07f129c8, conclusion success. Both checks ran on the exact head. No other check ran.
8. TRAILER. Correct on all five commits.

## Table

| point_id | builder outcome | my verdict | one-line reason |
|---|---|---|---|
| REG-S0299 console Start | FIX | WEAK TEST | Code right (one line in "you", Continue then Start game now, POST /start {} unchanged); proof is source-string pins only, no DOM run of console.js. |
| REG-S0299 console End game | FIX | WEAK TEST | Sheet says it in words and its own red button confirms; call unchanged; string pins only. |
| REG-S0299 console Delete everyone | FIX | WEAK TEST | "This cannot be undone." in the sheet, own red button, erase call unchanged; string pins only. |
| REG-S0299 check-in | FIX | CONFIRMED | Fields shown, plain line before Submit, both confirmations still sent, server rule unchanged; DOM test against the real Worker. |
| REG-S0299 board Pause | FIX | CONFIRMED | Bold line, Yes confirms, DOM test checks no input, the line, and that nothing is sent before Yes. |
| REG-S0482 pause and check-in box sizes | FIX | CONFIRMED | The 24 px and 22 px boxes and their CSS are gone; the PR 83 size scan still passes in CI. |
| REG-S0299 console Pause (askSure) | FIX | CONFIRMED | Bold line #zcsurenote, Yes enabled, DOM tests in gameday-pages and idiotproof-steps-7-10. |
| REG-S0299 Cancel step 2 | FIX | CONFIRMED | Three steps remain, Continue at step 2, only step 3 posts confirmations: 3; DOM tests. |
| REG-S0299 Co-host role | FIX | CONFIRMED | Button says Continue, K5 payload and record unchanged; DOM test checks one K5 row. |
| REG-S0299 wording | FIX | WEAK TEST | Listed texts are fixed, but zc.js:370 "tick the two boxes" was missed and the guard pattern cannot see it (Medium 1). |
| REG-S0299 payment consent K3 | ALREADY-OK | CONFIRMED | consent.js unchanged; K3 is the only sentence drawn; no tick box. |
| REG-S0299 choice tick boxes | OWNER-DECISION | CONFIRMED | All 15 are real choices or state marks, not acknowledgements; right to ask. |
| REG-S0299 recorded consent sentences K1 K2 K4 K5 K6 | OWNER-DECISION | CONFIRMED | Never drawn (C.html reads only K3); changing them changes the recorded proof; right to ask. |
| REG-S0299 server text "Please tick the box to continue." | OWNER-DECISION | CONFIRMED | apps/edge/src/consent.ts:47 is server code outside this PR; shown only on an out-of-date page; right to ask. |
| (not in CSV) helpdesk-accept.js "Allow" | none | NEEDS OWNER | Agree-style button with "By tapping Allow you agree..."; not changed, not listed, not guarded (Medium 2). |

## Not verified
- I did not run any test. "8 fail, 2 pass on base; 10 pass on head" is the builder's figure; I confirmed only that CI is green on the exact head.
- The each-file job log was not read line by line; I relied on its pass status and the run's head SHA.
- No browser run: the look of the new lines on a phone (spacing, wrap, contrast of .zckok, .bpnote, #startNote) is not checked.
- How the guide's focus helper treats a disabled field or a non-input target (Minor 3).
- Whether the Hindi layer shows the new check-in and join lines in Hindi; lang/hi.js has no entry for the old or the new lines, so this looks unchanged, but it was not run.
- The simulation and load scripts under tools/ were read, not run.
- The registry rows (ops-register) and any database version row for 1.17.18 are outside this PR and were not checked.
