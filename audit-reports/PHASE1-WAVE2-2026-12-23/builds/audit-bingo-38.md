AUDIT: PASS
Head audited: d1dd7f9784d1579d27ce3c96ebe1eed0491e7bac (independent session)

Target: FChecklist/corporate-bingo pull request 38, branch feat/ux-od-2026-12-23-bingo, base master 9bd855ce02818033b57b65bd9c8c093572fde397. Bingo 1.9.0 (minor). Round 1. Read-only audit: nothing pushed, commented, merged or changed.
How it was judged: the whole diff (40 files, +542 -49), the new file and new test read in full, the unchanged shared pack read where the new file hooks into it, the edge whoami and create-game handlers, the storage scanner and registry, and the CI run for this exact head. No install, build or local test run (RAM rule); no live check (not deployed).

## Findings by severity

### Critical
None.

### Major
None.

### Medium
M1. apps/web/public/zc-flow-quick.js:173 - the Quick start budget box says "Only you see this box." The box itself is not shown to players, but the plan made from it is saved as prize lines "... (worth up to <amount>)" (zc-flow-quick.js:85, 90; pack/zc-flow.js:127-133), and those lines are shown to players. The amounts add up to exactly the budget (zc-flow-quick.js:31-36), so players can work out the budget. The sentence is new wording to the organizer and reads as a privacy promise the product does not keep. The builder listed "amounts seen by players" as an owner decision, but this sentence ships now. Suggested: drop the sentence, or say plainly that each prize's amount is shown to participants. Behind ?flow=new only, so it does not block; the owner should decide before the new screens become the default.
M2. OD-3 reach. apps/web/public/zc-flow-quick.js:212-213 fills the day only in the new screens (?flow=new). The previous screens, which stay the default (zc-mode.js DEFAULT_NEW = false, unchanged), still start a new game the next day at 4 pm on India time (apps/web/public/zc.js:1145-1146, quickDefault, untouched). The builder's table says "BUILT (new screens)" for OD-3, but the owner-decision row names only "Reach of OD-1/OD-4". OD-6 was built for both screens; OD-3 was not. The owner should be told in plain words that OD-3 is not visible to anyone on the default screens. (Only the quickDefault path of the old screens was read; other old-screen new-game paths were not traced.)

### Minor
m1. zc-flow-quick.js:193 comment says step 1 is saved "exactly as the pack saves it", but it sends callSeconds 12 where the pack sends G.callSeconds (undefined for Bingo; pack/zc-flow.js:479). The server turns a missing value into 12 when the 12-second rule is on (apps/edge/src/worker.ts:1546), so the result is the same there; with that rule off the pack's own step 1 would be refused and the Quick start would not. Harmless, comment not exact.
m2. zc-flow-quick.js:225 - after the CI fix the file calls GET /api/whoami every time the new screens load, also with no sign-in (one refused request, caught). The fix is honest (the file reads no sign-in key; the pack's own call helper adds the header), only a wasted call.
m3. zc-flow-quick.js:94 vs :29 - the budget check refuses a typed currency sign (regex allows digits, commas, dots, spaces) although num() accepts one; the person sees "Please type your total budget" with a valid-looking "₹10000". Also a decimal comma (1.000,50) is read as 1.
m4. zc-flow-quick.js:113-115 - every switch to Manual with a valid budget writes the plan over the tick list again, so hand edits made in Manual are lost after Auto -> Manual; and Manual's own currency choice is overwritten by the planner's on the next plan (line 87). Unsaved until Save, same class as the tick list today.
m5. zc-flow-quick.js:51 - "three days ahead" is now + 72 hours read in the zone; in the hour after midnight just before a clocks-back change this gives two days ahead. Rare; no effect in India.
m6. zc-flow-quick.js:118, 162 - "(Popular) (Recommended)" on two options that nobody has used yet; "Popular" cannot be true on day one. The builder says this is ported from Housie; the Housie source was not read (see Not verified).
m7. zc-flow-quick.js:166 - while the size list is loading, each redraw starts another ai-manifest request, and the redraw when it arrives rebuilds the budget box (focus lost once). Same pattern as the pack's step 2.
m8. apps/web/test/bingo-1-8-3.test.ts:36 - stale comment "Seeded with v38" kept next to the v42 seed. apps/web/test/bingo-1-8-4.test.ts:104 - version check widened from 1.8.x to 1.8.x or 1.9.x; reasonable for a minor release, not a weakening of what the test is about (pack manifest).
m9. version.json releasedAtIST stays 2026-12-23T12:00:00+05:30, the same hand-written time as 1.8.13 (CI for this head ran about 16:40 IST); apps/edge/src/releases.json:5 commit is "unverified" (same as the 1.8.13 entry). Known placeholder pattern, pinned by the tests.
m10. apps/web/test/ux-od-1-9-0.test.ts - the new-screen tests run the pack without the page's CTK bridge (plain sessionStorage), and no test loads the real /zc.html?flow=new with all scripts in page order; the old-screen OD-6 test does use the real page and the real worker. Sample contact values in the test are example data.

## Checks asked for, with the answer
- Old flow unchanged: yes. On /zc.html without flow=new the pack returns before it sets ZFLOW.state (pack/zc-flow.js:362, 976), so the new file stops at line 67: no draw, no network call, only window.ZBQUICK defined. The only old-screen change is one line in zc.js:1862 (OD-6).
- Payment, price, seller, legal wording, TEST_MODE, switches: none touched. Edge source changes are releases.json (new entry) and site-shell.gen.ts (version stamp only; seller and GST sentence identical). zc-mode.js unchanged, DEFAULT_NEW = false and NEW_SCREENS_ENABLED = true as before. The size list shows the pack's existing price labels, unchanged.
- Shared pack and tambola repo: pack/ not in the diff; a test also checks the pack holds none of the new names. No tambola change in this PR.
- Tick boxes / Accept buttons: none added. The new controls are radio-style buttons, selects and text boxes; Manual reuses the pack's existing tick list.
- Wording rules: no "I / my", no "Rs", rupee sign used, US$ label for USD, no India-as-nation wording in the new file.
- Tests: none deleted; 4 test files changed (+246 -17): one new file, version/cache pins moved to 1.9.0 / cb-game-v42, one regex widened (m8). New tests exercise the code (before/after with and without the new file, the real request bodies, the server's validateCfg, the real worker for the old screens), not only strings.
- Storage registry and storage-notice test: honest. apps/web/storage-registry.json and the scanner are unchanged; the new file reads localStorage cb-cur (already listed, console use named) and the cb-ipcur cookie (read only); it writes nothing itself. The CI fix removed the file's own read of the sign-in key instead of hiding it from the scanner.
- Version stamps: 1.9.0 in version.json, package.json, apps/edge/package.json, releases.json (top), CHANGELOG.md, KNOWLEDGE.md, site-shell.gen.ts, 22 public pages, docs/TEST_HANDOFF.md; cb-game-v42 in zsw.js and autoupdate.js together. No stray 1.8.13 stamp left (remaining hits are history and comments).
- Nothing prefilled that must stay typed: the mobile number is not filled by this PR in either screen (tests assert empty). The e-mail is filled only when empty and only from the Organizer's own whoami answer (worker.ts:1209-1212 gives an e-mail to the Organizer kind only, so a Host's box stays empty). In the old screens the value is used only at Publish (zc.js:1582-1590).
- CI on this exact head (run 51318021380, event pull_request, head d1dd7f97...): typecheck pass, each-file pass (files=195 pass=2668 fail=0), zgame-source pass. These are the only three check runs on the commit. The master branch has no branch protection, so no check is formally "required"; all that ran are green. No skipped checks.
- Force-push: no force-push event on the PR; three linear commits (41e8462, 785c005, d1dd7f9).
- Secrets / personal data: none in the diff.

## Table
| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| OD-1 Quick start | BUILT (new screens) | CONFIRMED | Three questions only (zc-flow-quick.js:158-183); one press makes POST /api/z + two settings PATCHes with the pack's own builders, marks steps 1-4 done, opens step 5; all five pills enabled; "Step by step" calls the pack's untouched step 1. Tested with real request bodies. |
| OD-3 three days ahead, 4 pm, device zone | BUILT (new screens) | CONFIRMED, NEEDS OWNER on reach | Code and tests right for the new screens (lines 41-52, 212-213); the default old screens still start tomorrow 4 pm India time (M2). |
| OD-4 prize planner | BUILT (new screens) | CONFIRMED | Splits add to 100, amounts add to the budget, saved through the pack's buildRewards (same shape), accepted by validateCfg; Manual is the pack's tick list. Wording issue M1. |
| OD-6 e-mail at Publish | BUILT (both screens) | CONFIRMED | New screens: step 5 wrapper fills only an empty box and feeds the pack's own listener, so Publish sends it; old screens: zc.js:1862. Mobile stays typed. Tested in both. |
| Reach of OD-1/OD-4 | OWNER-DECISION | CONFIRMED | DEFAULT_NEW = false unchanged; correct to leave to the owner. Should also name OD-3 (M2). |
| OD-4 amounts seen by players | OWNER-DECISION | NEEDS OWNER | Right to raise; but the "Only you see this box" sentence already ships (M1). |
| CI fix d1dd7f9 | FIX | CONFIRMED | One file, 1 line in, 2 out; storage scanner untouched; all checks green on this head. |

## Not verified
- The Corporate Housie planner source (corporate-tambola zc-flow-prizes.js) was not read, so "Housie-style" wording and the split percentages were not compared with it.
- No browser run of the real /zc.html?flow=new (CTK bridge, minified build, CSP); judged from code and CI only. Not deployed, so no live check.
- Other new-game paths of the old screens besides quickDefault (for M2).
- The registry (ops-register) rows and the database version row for 1.9.0 are outside this PR and were not checked.
- The owner's original OD-1/3/4/6 text was not available; the wording in the task was used.
