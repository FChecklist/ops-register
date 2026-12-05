AUDIT: FAIL

# Housie (Corporate Tambola) 1.17.4 - independent audit A

- Repo FChecklist/corporate-tambola, branch housie-1.17.4-occasions, head **6118309**. Compared with 525e9c4 (1.17.3, live).
- Auditor: independent (did not build it). Audit worktree C:\ct\h1174-audA (detached at 6118309), removed at the end. Nothing committed or pushed.
- Method: read the whole diff; read saveStepWork, setP, qDone/qMark/qWhy/badIn, lbl/grp, onField/chipClick, draw/redraw, quick screen, zc-flow step 1; probe tests through the existing harness (apps/web/test/harness.ts) for zc.js; a happy-dom probe for zc-flow.js; a direct import probe of ai-go.ts; then the existing suite files that touch this change.

## Counts

| What | Count |
|---|---|
| zc.js page states observed through the harness (Organizer, Host, Co-host; steps 1-4) | 49 |
| zc-flow.js step-1 page states observed | 12 |
| Pure `whenProblems` input combinations (6 occasions x 3 names x 6 day/time pairs x 4 zones) | 432 |
| ai-go.ts occasion keys checked (7 menu + 10 old) | 17 |
| Existing test files run (`bun test --isolate`) | 12 files, 248 tests: 4 new failures (regressions), 1 known failure, 1 load-only timeout that passes alone |

## Table: sub-step x combination (zc.js organizer page unless said)

Legend: "marked" = maroon "Please recheck" pill + line under that question; "OK" = right.

| # | Role / step / question | Combination | Right question marked? | Wrong question marked? | Cross clears on change? | Completed only when truly saved? | Result |
|---|---|---|---|---|---|---|---|
| A0 | Org / 1 / all | fresh game, before any Save | no marks | none | - | no Completed | OK |
| A1 | Org / 1 / occasion | Save with nothing picked | occ marked, "1 to recheck" | none | - | - | OK (focus not moved, F7) |
| A2 | Org / 1 / occasion | pick a chip after the cross | - | none | yes, at once | - | OK |
| A3 | Org / 1 / all | good Save, reopen | - | none | - | Completed on occ, day, time, own time | OK |
| A4 | Org / 1 / occasion | change occasion after save, not saved | - | none | - | occ Completed removed; others stay (unchanged) | OK |
| A4c | Org / 1 | saved twice | - | none | - | Completed back | OK |
| A5 | Org / 1 / day (own date 2020-01-01) | past date | **time** marked, not day | **yes (F4)** | - | - | FAIL |
| A5b/c | Org / 1 / own date | date typed to the future, then redraw | - | - | **no, cross stays (F3)** | - | FAIL |
| A6 | Org / 1 / time (own time, today) | time passed today | time marked | none | - | - | OK |
| A6b | Org / 1 / own time | later own time typed + redraw | - | - | **no (F3)** | - | FAIL |
| A7 | Org / 1 / day | 45 days ahead, unpaid | day marked | none | - | - | OK |
| A7b | Org / 1 / own date | near date typed + redraw | - | - | **no (F3)** | - | FAIL |
| A8 | Org / 1 / day + time | both empty (the state of "Create a new game like this one") | **no mark at all**, no "to recheck" | - | - | - | FAIL (F1) |
| A8b | Org / 1 / time | day set, time empty | **no mark** | - | - | - | FAIL (F1) |
| A8c | Org / 1 / day | time set, own date box empty | **no mark** | - | - | - | FAIL (F1) |
| A9 | Org / 1 / Other name | "Others" with no name, Save | saved, no mark on the name | - | - | occ not Completed after the save | see F9 |
| A9b | Org / 1 | older game "Diwali party" | Others chip on, name box "Diwali party", name kept on re-save | none | - | - | OK |
| A9c | Org / 1 | game named exactly "Other" | loads as Others with an empty name; re-save **wipes the name** (summary has no name) | - | - | - | FAIL (F9, also in 1.17.3) |
| A10 | Org / 1 | server 409 / 400 / 500 after a good form | toast only, no question marked; no stale cross | none | - | no false Completed | OK for 409/500; 400 about a field gets no mark (F8) |
| A11 | Org / 1 | cross on game A, then "back" and open game B in the same tab | - | **B shows "Please recheck" on its occasion though B has one and was never tried** | - | - | FAIL (F5) |
| B1 | Org / 2 / own number | 0 | cap marked, input focused | none | - | - | OK |
| B1b | Org / 2 / own number | typed 180 after the cross | - | - | **cross stays on screen until something redraws (F6)** | - | FAIL |
| B1d | Org / 2 / own number | 20000 | cap marked | none | - | - | OK |
| B2 | Org / 2 / size chips | paid for 100, chip 250 tapped | mark and line drawn **inside a hidden box**; only toast + "1 to recheck" visible; focus sent to a hidden input | - | - | - | FAIL (F2) |
| B3 | Org / 2 / who can they invite | invites on, no kind picked | cats marked | none | yes | - | OK |
| B3c | Org / 2 | good save, reopen | - | none | - | Completed on cap, spd, tix, rnd, per, cats | OK |
| C1 | Org / 3 / prizes | nothing ticked, Save | **no question marked**; only "1 to recheck" + toast | - | - | - | FAIL (F2) |
| C1b | Org / 3 / prizes | one prize ticked after the cross | - | **the newly ticked prize's "How many winners?" (twice) now shows "Please recheck - Tick at least one prize."** | **no** | - | FAIL (F2) |
| C1c | Org / 3 | good save, reopen | - | none | - | Completed on hs | OK |
| D1 | Org / 4 / moment link | http:// link | **no mark** (toast only) | - | - | - | FAIL (F1) |
| D2 | Org / 4 / moment seconds | 5 seconds | **no mark** | - | - | - | FAIL (F1) |
| D3 | Org / 4 / moment message | one letter | **no mark** | - | - | - | FAIL (F1) |
| D4 | Org / 4 | opening 90+90 s (second beyond the 1-ticket limit) | saved, correct | none | - | - | OK |
| E1 | Host / 1 | published game with no name: Save | occ marked, "1 to recheck" | none | - | - | OK |
| E2 | Co-host | open the console | no organizer marks shown, no errors | none | - | - | OK |
| Q | Org / quick-make screen | past time / no prize | errors go to the one box at the foot, no question marks (screen reachable only with ?quickform=1) | - | - | - | note (F10) |
| Z1 | zc-flow / 1 | Save with nothing | occ + when marked | none | - | - | OK (no heading count, no focus: F11) |
| Z2 | zc-flow / 1 | occasion picked, NOT saved | - | - | yes | **"Completed" shown on occasion with nothing saved** | FAIL (F3b) |
| Z3 | zc-flow / 1 | day and time picked, NOT saved | - | - | yes | **both "Completed", nothing saved** | FAIL (F3b) |
| Z4 | zc-flow / 1 | Others, no name | occ marked "Please type a name for your game." | none | - | - | OK |
| Z5 | zc-flow / 1 | name typed after the cross | - | - | **no (F6)** | - | FAIL |
| Z6 | zc-flow / 1 | everything right, server 400 / 500 at first Save | message only, no marks | - | - | - | OK |
| Z7 | zc-flow / 1 | a cross first, then fixed, server 400 / 500 | - | - | - | **both "Completed" while the server refused** | FAIL (F3b) |
| Z8/Z9 | zc-flow / 1 | good save; reopen; change occasion without saving | - | - | - | **still "Completed" after the change** | FAIL (F3b) |
| P | zc-flow pure `whenProblems` | 432 combinations | every empty occasion says "Please choose the occasion."; every Others + blank/space name says the name line; valid sets (26) give no problem; no message misfiled between occ/when | - | - | - | OK (accepts names not in the list, e.g. "Diwali party" - not reachable from the page) |
| AI | ai-go OCCASION_MENU / OCCASIONS | 7 menu keys, 10 old keys, unknown key | all menu keys exist, codes and labels unique, old keys still accepted, unknown key falls back to "other" | - | - | - | OK; wording note F12 |

## Existing tests (bun test --isolate, a few files at a time, free RAM checked before each run)

| Files | Result |
|---|---|
| question-marks-1-17-4, zc-flow-step1, idiotproof-console-frame | 25 pass, 1 fail = known "the same moment is shown on the clocks of other zones" |
| edge ai-go, ai-enablement, release-1-11-2 | 37 pass, 2 fail: known "public Trust page and llms.txt"; "owner's mailbox name" timed out under load (15.6 s) and passes when the file is run alone (15/15) - not a regression |
| pages.test.ts | 143 pass, 0 fail |
| idiotproof-steps-1-2, idiotproof-steps-3-4, zc-flow-step2, zc-flow-scenarios | 27 pass, **4 fail** - see F0. The same two idiotproof files with the 1.17.3 web code (apps/web/public from 525e9c4) pass 21/21. |

## Findings

**F0 - High - test regressions (4).** `apps/web/test/idiotproof-steps-1-2.test.ts:57`, `:71`, `:144` and `apps/web/test/idiotproof-steps-3-4.test.ts:157` fail on 6118309 and pass on 525e9c4.
- The three step 1-2 tests never pick an occasion, so Save now stops at "Please choose the occasion." and the step 1 heading says "1 to recheck". The tests were not updated for "nothing picked" (other files were).
- The step 3-4 test "the red refusal goes as soon as a prize is ticked" fails for a real reason: the "Tick at least one prize." cross does not go when a prize is ticked (F2). This existing test independently proves F2.
- Proof: runs above; `git checkout 525e9c4 -- apps/web/public` in the audit worktree, same files 21/21 pass, restored to 6118309.

**F1 - High - checks that give NO question mark (errors not tagged with a field).** Only `occ`, `time`, `day`, `cap`, `cats` and `hs` use `fieldErr`. These still use a plain `Error`, so only the toast at the foot shows. No maroon pill, no line under the question, no "N to recheck", and no scroll or focus to the question:
- `zc.js:1834` `startOf()`: "Pick the day and the time." (and its "time is still missing" / "day is still missing" variants). This is exactly what a game made with "Create a new game like this one" hits, because its date is never copied (pages.test.ts:1782 path). It should point to `day` when the date is missing and to `time` when the time is missing. Probe A8/A8b/A8c.
- `zc.js:1862-1874` `brandCheck()`: link not https, not a YouTube link, a one-letter message, seconds outside 15-120/600, openings over 120 s, too many things during the game. These should point to the moment's own question (`op`/`mid`/`cl`, or `opN`/`midN` for the count rules). Probe D1/D2/D3.
- Server refusals (400/409/500) never mark a question. That is acceptable for "game has started" or a server error, but a 400 about a field (for example the name) shows only the toast. Probe A10.

**F2 - High - step 3 "Tick at least one prize" marks no question, and later marks the wrong one and does not clear.** `zc.js:1890` throws `fieldErr("hs")`, but "hs" is drawn only by `grp("hs.<k>.n")` inside the *active, ticked* prize box (`houseBox`, `zc.js:498`).
- With nothing ticked, nothing on the page carries the mark: the heading says "1 to recheck" but no question does (C1).
- Ticking a prize goes through the `[data-hc]` handler (`zc.js:2037`), which sets `h.on` directly and never calls `setP`, so `S.bad.hs` stays.
- The newly ticked prize's "How many winners?" (and the typed-number box) then shows "Please recheck - Tick at least one prize." although a prize is ticked: the wrong question, and a cross that does not clear (C1b). Bundle chips (Classic/Simple/Rich) do not clear it either (they clear `bundle`, not `hs`).
- Should be: a mark and line on "Tick the prizes. Each one says how to win." (`zc.js:511`), cleared by any tick or bundle change.

**F2b - High - step 2 paid-size refusal is drawn inside a hidden box.** With a paid pack of 100 and the 250 chip chosen, `fieldErr("cap")` (`zc.js:1889`) puts the mark and line in `lbl("f-cap")`, which sits in the "own number" div, and that div is `hidden` when a chip size is chosen (`zc.js:458`). The person sees only the toast and "1 to recheck". Focus is sent to the hidden input. The size chips label (`<span id="gl-cap">`, `zc.js:459`) has no `qMark` at all, so the size question also never shows "Completed" unless an own number is used. Probe B2. Should be: mark and line on "How many people at most?".

**F3 - High - typing a corrected date or time does not clear the cross, even after a redraw.** Step 1 errors are filed under `day`/`time` (`zc.js:1888`), but the typed boxes are `dayo`/`timeo`. `setP` (`zc.js:221`) deletes only `S.bad[path top]`, which is `dayo`/`timeo`. So after "Pick another date"/"Other time", fixing the typed value leaves "Please recheck" and the old line in place until the next Save. Probes A5b/c, A6b, A7b. Should be: `day`/`dayo` and `time`/`timeo` clear each other.
- Side effect the other way: tapping the already-chosen "Pick another date"/"Other time" chip calls `setP` and clears the cross although nothing changed.

**F3b - High - zc-flow.js shows a false "Completed".** `pack/zc-flow.js:420-421`: once `form.tried` is set, every question with no current problem shows "Completed", whether or not it was saved. Proved:
- occasion "Completed" after picking it with nothing saved (Z2);
- both questions "Completed" with nothing saved (Z3);
- both "Completed" while the server refused the Save with 400/500 (Z7);
- still "Completed" after the answer changed following a save (Z9).
Should be: "Completed" only for the answer as last saved (compare with what was sent, as zc.js `qDone` does).

**F4 - Medium - a past date marks the time question, not the day.** `zc.js:1888`: any `!(ms > now)` is `fieldErr("time", …)`. With own date 2020-01-01 the wrong answer is the day, but "time" is marked and focused (A5; the builder's own test `question-marks-1-17-4.test.ts` asserts this). Should be: `day` when the date is before today, `time` only when the date is today.

**F5 - Medium - the crosses follow the person into another game in the same tab.** `S.bad` is never reset when the game changes (`zc.js:1657` syncForm new-form branch, and the resets at `:1920`, `:2004`, `:2015`, `:2318`, `:2326` clear `unsaved`/`touched` but not `bad`). Game B, never tried and with its occasion already set, showed "Please recheck: Please choose the occasion." and "1 to recheck" (A11). Should be: `S.bad = {}` wherever `S.unsaved = {}` is reset.

**F6 - Medium - a cross on a typed box stays on screen after the answer changes.**
- zc.js: `onField` (`zc.js:1975`) clears `S.bad` but does not redraw, so the pill, the line and "N to recheck" stay until something else redraws (B1b; gone after a redraw, B1c).
- zc-flow: `zf-oname` `oninput` (`pack/zc-flow.js:425`) does not redraw either (Z5).
- Affects own number, game name, own date/time, brand name and moment texts.

**F7 - Medium - focus does not stay on a chip question.** In the catch (`zc.js:1907`) focus goes to the first chip button, but `saveStep`'s `finally { redraw() }` (`zc.js:1879`) rebuilds the page, and `draw()` keeps focus only for INPUT/TEXTAREA. After a failed Save, focus is on `<body>` for occasion/day/time/cats (A1, A5, A7, B3). Scrolling happens before the rebuild. zc-flow never moves focus at all. Owner asked "page scrolls/focuses the wrong question".

**F8 - Low - duplicate ids.** `qWhy` writes `id="qbad-<top>"` once per drawn control, so `qbad-hs` appears twice in one prize box (C1b), and `op`/`brand` repeat the same way. The scroll/focus code takes the first one. Invalid HTML, and screen readers hear the same `role="alert"` line more than once.

**F9 - Low (also in 1.17.3) - "Others" with no name saves with no mark, and a game named exactly "Other" loses its name.**
- `zc.js:1888` sends `name: ""` for Others with an empty box. The "no name yet" note shows, but no mark.
- A game whose saved name is "Other" loads as Others with an empty name box (`zc.js:205`). Re-saving step 1 wipes the name: the summary had no name after the save (A9c).
- zc-flow refuses the same input ("Please type a name for your game."), so the two flows disagree.

**F10 - Low - quick-make screen (?quickform=1) shows no question marks.** `quickSave` (`zc.js:1931-1932`) uses plain errors in `#qk-err`. No link leads there any more, so this is low.

**F11 - Low - zc-flow step heading has no "N to recheck"** (zc.js has it; the order says the step heading shows it). Z1: heading stays "1. Date and time".

**F12 - Low - wording, AI link.** `ai-go.ts:35`: the last menu item is labelled "Corporate event", not "Other"/"Others (you can name it)" as in the owner's list. Everything else matches the owner's order. Old keys are still accepted; an unknown key falls back to "other".

## Checked and fine
- Occasion lists in zc.js and zc-flow.js match the owner's order exactly. "Other" shows as "Others (you can name it)". Nothing is picked for a new or nameless game. Older names keep their name under Others (A9b).
- AI link offers exactly the six online occasions plus other, in order. Old keys work.
- Wording: no "free" added (only the existing "Free up to 10 people"), no address, India time only, no tick boxes added.
- Marks use words ("Completed" / "Please recheck") with an aria-hidden symbol, so colour is not the only signal. Colours #0B2F6B / #7A1F2B with white text.
- No console or page errors in any probe run (errors = 0).
- Version records agree on 1.17.4: package.json, releases.json (top entry), CHANGELOG, docs/KNOWLEDGE/20-RELEASE-1.17.4.md and the README row. releases.json still carries the placeholders "time set at deploy" / "this release", to fill at deploy.
- Co-host: no organizer marks, no errors. Host: same marks as the Organizer.

## Verdict
FAIL on 6118309. Every one of these is a real failure under the owner's own test:
- wrong or incomplete entries with no clear mark: F1, F2, F2b;
- a mark on the wrong question: F2, F4;
- crosses that do not clear: F2, F3, F6;
- crosses on a game never tried: F5;
- false "Completed" in the new flow: F3b;
- 4 test regressions: F0.
