AUDIT: FAIL
# Corporate Bingo 1.8.1, question marks: independent audit B on b6bb55e

- Repo FChecklist/corporate-bingo, branch bingo-question-marks, head b6bb55e (fix round 1 on c1f7dd2), base 1e7fb7e = origin/master, live 1.8.0.
- Console change reviewed too: FChecklist/corporate-console, branch game-pack-question-marks, head 6bf8d67 (read only, worktree C:\ct\cpqm).
- Auditor worktree C:\ct\bg-audB (detached b6bb55e), node_modules junctioned from C:\ct\bgqm. Removed at the end. Nothing committed or pushed. Builder worktrees not touched.
- Method: read audit A, the full diff c1f7dd2..b6bb55e and the touched code in zc.js / pack/zc-flow.js. Logic smoke-tested by reading each helper (qClear, Q_LINK, qShown, qDone, qMark, qWhy, badIn, serverField, startOf, saveStep, onField, syncForm; zc-flow whenProblems/mark/same/save) against every case. Function tested with 2 probe files (not committed) through the repo's real page harness (real Worker, in-memory DB) and a happy-dom flow harness: apps/web/test/audit-b-probe.test.ts and audit-b-flow-probe.test.ts.
- Roles: Organizer run live. Host uses the same stepBody/saveStep (role() only branches on "cohost"), so Organizer results apply to Host. Co-host gets cohStep(): no qMark/qWhy/badIn anywhere in it, save is markDone only: no marks, no regression (verified by grep: qMark/qWhy/badIn are used only in steps 1-4 builders and the section heading).

## Checks table (zc.js steps 1-4, Organizer/Host)

| # | Step / question | Combination | Result |
|---|---|---|---|
| 1 | all | open, before any Save | no cross: PASS |
| 2 | S1 own date + own time both empty | Save | dayo + timeo crosses, "2 to recheck", focus f-dayo (builder test, rerun green): PASS |
| 3 | S1 cloned game (day/time blank) | Save | code: startOf throws fieldErr(["day","time"]), both crosses, focus first day chip: PASS (code read) |
| 4 | S1 own date > 30 days | Save, then new date | cross on dayo, focus f-dayo, clears on new date: PASS |
| 5 | S1 own date in the PAST + preset time | Save | cross lands on "What time does it start?", focus on the 9 am chip; the date box has no mark; fixing the date leaves the time cross: **FAIL (B2)** |
| 6 | S1 today + past time chip | Save | time cross, focus time chip: PASS. Changing the day to tomorrow leaves the time cross until Save/time change: Low (B5) |
| 7 | S1 Other + empty / spaces name | Save | oname cross "Please write a name for your game.", not saved, focus f-oname; picking a preset occasion clears it: PASS |
| 8 | S1 good save, reopen | Completed on occ, oname, day, dayo, time: PASS |
| 9 | S1 after good save, type a new name / new date, no Save | "Completed" stays on occ/oname/day/dayo/time beside the changed, unsaved answer: **FAIL (B1)** |
| 10 | S2 cap "", "0", "-5", "1.5", "10001", "abc" | Save | cap cross, right line, "1 to recheck", focus f-cap, every case: PASS |
| 11 | S2 cap "1e3" | Save | saved as 1000 (a valid number): PASS |
| 12 | S2 saved twice | Completed stays, no cross: PASS |
| 13 | S2 after good save, type 200, no Save | "Completed" stays beside 200: **FAIL (B1)** (a chip click redraws and removes it) |
| 14 | S2 cats cross, invites off | heading count and cross go: PASS |
| 15 | S3 no prize ticked | one cross, one line, focus first prize box: PASS |
| 16 | S3 "You choose" bundle (ticks none) then Save | cross comes back, not saved: PASS |
| 17 | S3 Classic bundle after cross | clears, no duplicate id: PASS (builder test) |
| 18 | S4 name, no colour | cross on "Accent colour", focus first colour chip: PASS |
| 19 | S4 then type in the name box | colour cross goes though colour is still missing; Save puts it back: Low (B4) |
| 20 | S4 moment http:// link | server 400 mapped to that moment, focus link box: PASS |
| 21 | S4 opening seconds 20 | server 400 mapped to op.0, "1 to recheck"; focus goes to the title box, not the seconds box: Low (B6). Seconds 30 clears: PASS |
| 22 | S4 cross on op.0 then "How many?" = 0 | heading count goes (qShown): PASS |
| 23 | any step, server 500 / 409 | toast only, no cross, no false Completed: PASS (by design) |
| 24 | game A cross, Back, open game B | B clean; back to A clean (S.bad/S.saved reset in syncForm): PASS |
| 25 | older game (legacy quiet choices) | Completed via fBase only when the step is done on this device: PASS (code read) |

## pack/zc-flow.js step 1 (?flow=new)

| # | Combination | Result |
|---|---|---|
| 26 | before Save | no marks: PASS |
| 27 | Save blank | when cross only, focus zf-date, no false occ Completed: PASS |
| 28 | valid, not saved / 409 refused | no Completed: PASS |
| 29 | Other + spaces name | occ cross, focus zf-oname; typing clears: PASS |
| 30 | 40 days ahead | when cross, focus zf-date: PASS |
| 31 | Other zone, unknown zone name | when cross, focus zf-zone2: PASS |
| 32 | good save, change time (redraw) | Completed goes: PASS |
| 33 | good save, then TYPE a new name, no Save | "Completed" stays on the occasion (oninput redraws only while `tried`, and `tried` is false after a good save): **FAIL (B1)** |
| 34 | copy of a game (makeCopy) | state.done reset, no stale Completed: PASS (code read) |
| 35 | dark mode | .zc-qbad #ffb3b3 on #101a30 about 11:1: PASS |

## Tests run (bun test --isolate, a few files at a time, free RAM 0.85-1.05 GB)

- question-marks, flow-question-marks, edge version, version-stamp: 19 pass, 0 fail
- setup-choices, console-voice, wording-guard, wording-1-5-2: 44 pass, 0 fail
- customer-words (alone): 7 pass, 0 fail
- mark139, no-address, games-standard-1-8-0, price-table: 88 pass, 0 fail
- owner-text, cache-versioning, web console-bingo, edge console-bingo, publish-blank, bridge-copy: 50 pass, 0 fail
- Total 208 pass, 0 fail. Console repo tests/flow-question-marks.test.ts at 6bf8d67: 3 pass, 0 fail (no files changed).

## Version, wording, pack

- 1.8.1 in version.json, package.json, apps/edge/package.json, releases.json top entry, site-shell.gen.ts, 22 page footers; no 1.8.0 left in public pages. CHANGELOG/KNOWLEDGE updated.
- New words ("Completed", "Please recheck", "N to recheck", "Please write a name for your game.", "Pick the day.", "Pick the time.") have no address, no tick-box consent wording, no new "free" wording. "Tick the prizes" / "Tick at least one prize" is the existing prize checklist, not consent.
- Occasion list unchanged in zc.js and zc-flow.js (no OCC line in the diff; Bingo pack OCC = console OCC).
- Accessibility: words plus glyph (glyph aria-hidden in zc.js), role="alert" line, focus moved to the control. Not linked with aria-describedby (Info).
- MANIFEST: hashes put back to the 1.8.0 values (they are the console source of the last re-vendor, not these files) plus a `localChanges` note. No test checks the pack hashes.

## Findings

1. **B1 High (owner rule "never a false Completed"): a typed answer changed after a good save keeps "Completed".** zc.js:1491 onField redraws only when the number of crosses changes, so typing in a box whose question shows Completed (cap, oname, dayo, timeo, brand name, moment boxes) leaves the dark blue "Completed" beside the new, unsaved value. The 5 s refresh (zc.js:1860) is skipped while the box has focus, so it stays as long as the person is in the box, and up to 5 s after. pack/zc-flow.js:435: oninput redraws only `if (form.tried)`, and line 467 sets `tried = false` after a good save, so a name typed after a save keeps "Completed" on the occasion until some other redraw. This is the same class audit A rated High (F10 row 29). Should: in onField, also redraw (keeping focus/caret, as now) when the question's Completed state changes (e.g. compare `qDone(top)` / the mark html before and after setP); in zc-flow, redraw on name input when `form.saved && state.done[1]` too (same fix in the console repo). Proof: probes s2.typed200.noSave `["cap:ok",...]` with box value "200"; s1.typedName.noSave and s1.typedDate.noSave `["occ:ok","oname:ok","day:ok","dayo:ok","time:ok"]`; f.typedName.noSave `["occ:ok","when:ok"]` with oname "Changed".
2. **B2 Medium: a past own date is marked on the time question.** zc.js:1402 throws MSG_PAST on `time`/`timeo` for any start in the past. With "Pick another date" and a past date typed (the date box's `min` does not stop typing), the cross and focus go to "What time does it start?" (9 am chip); the date box gets no mark; "Which day?" keeps "Completed" (day is still "other", which was saved); fixing the date does not clear the time cross. The CHANGELOG says a wrong own date is marked on that box. Should: when the chosen date (own or chip) is before today, throw on the date key (`dayo`/`day`) with a date message, and keep MSG_PAST on the time only for a same-day past time; or link `dayo`/`day` to clear the time cross (Q_LINK). Proof: s1.pastDate `{"marks":["occ:ok","day:ok","time:bad"],"focus":"time=09:00"}`, s1.pastDate.fixDate still `time:bad`.
3. **B3 Low: "Which day?" shows Completed while the own date box below it holds a changed, unsaved date** (qDone compares `day` = "other" only). Folded into B1/B2's fix: treat day+dayo (and time+timeo) as one answer for Completed.
4. **B4 Low: typing the company name removes the "Pick an accent colour" cross** though no colour is picked (Q_LINK brand -> brandcolor, zc.js:211). Save brings it back, nothing saves wrong. Should: clear brandcolor only on `brand.color` / logo change. Proof: s4.nameNoColour.typeName `marks: []`, resave `["brandcolor:bad"]`.
5. **B5 Low: today + past time chip, then a later day chip:** the time cross stays (now wrong) until Save or a time change. Proof: s1.todayPastChip.changeDay `time:bad`. Saving works.
6. **B6 Low: a refused opening/break length focuses the title box, not the seconds box** (focus is the first control after the moment's line, zc.js:1421). Proof: s4.seconds20 focus `f-op-0-t`.
7. **B7 Info: serverField's step-2 rule `/participants|people/` (zc.js:1385) is broad**: "Pick at least one kind of guest people may invite." would be put on the size question. Unreachable today (the page refuses empty kinds first). Step-4 logo refusals are put on "Company name" (logo has no mark of its own).
8. **B8 Info: refusals the page cannot place (500, 409, unknown 400) are a message at the top only**, no cross, no Completed. Acceptable; release notes say so.
9. **B9 Info (pre-existing 1.8.0, zc.js:1006): after a refused Save of a step done earlier, the step's strip still reads "Saved. You can change it any time."** next to the cross.
10. **B10 Info: zc-flow never shows Completed for a game opened by link (?e=)** because form.saved is empty there. Missing, never false.

## F13 judgement (pack copy)

- The step-1 block (`/* ---- Step 1 ---- */` to Step 2) and `whenProblems` are byte-identical in Bingo b6bb55e and console 6bf8d67, and both carry the same test. So a later re-vendor from the console (once 6bf8d67 is merged there) keeps the marks. The `localChanges` note in MANIFEST is true and useful.
- The rest of Bingo's zc-flow.js is NOT the console source (about 1,000 lines differ: Bingo's 1.8.0 local wording "Published, Free up to 10 people", "UTC" zone labels, fallback prices, no Pay step; the console has "Published, free game" and "It is a free game"). This divergence is from 1.8.0, not new. Remaining risk: a full re-vendor would bring back console wording that breaks the only-"Free up to 10 people" rule and drop Bingo's other 1.8.0 edits; and until 6bf8d67 is merged in the console repo, a re-vendor from console master would drop the marks. Safe for this release with those two conditions written down (they are, in MANIFEST.localChanges, except the "free" wording risk, which should be added to the note or TEST_HANDOFF).

## audit A findings: fixed / not fixed

| A | Status | Note |
|---|---|---|
| F1 empty day/time no mark | fixed | own boxes and chips, both when both empty |
| F2 typed date/time cross does not clear | fixed | key is now the typed box; Q_LINK clears chip/box pairs. New related defect B2 (past own date) |
| F3 Other with no name saves | fixed | refused with oname cross |
| F4 bundle does not clear prizes cross, duplicate id | fixed | one cross, one id |
| F5 colour cross on name | fixed | own brandcolor key, focus first colour (B4 Low remains) |
| F6 heading count with nothing to fix | fixed | qShown + inv clears cats/per |
| F7 server refusals no mark | fixed for known 4xx (link, YouTube, needs link, seconds, size, brand) | 500/409 stay top message (Info) |
| F8 cross on another game | fixed | S.bad/S.saved reset per game |
| F9 Completed missing after save | fixed | S.saved snapshot |
| F10 false Completed in zc-flow | fixed for the listed cases | NOT fixed for a name typed after a good save (B1) |
| F11 typing name keeps cross | fixed | redraw while tried |
| F12 no focus / dark contrast | fixed | focus moves; #ffb3b3 about 11:1 |
| F13 pack edited locally | addressed | same edit in console branch + MANIFEST note; residual risk above |

## Why FAIL

B1 is a false "Completed" beside a changed, unsaved answer, in both zc.js (typed boxes) and zc-flow.js (name), the exact owner rule and the same class audit A rated High. B2 puts the cross and focus on the wrong question for a past own date and contradicts the CHANGELOG. Everything else from audit A is fixed and no existing test regressed (208 + 3 pass). B1 and B2 are small, local fixes (redraw rule in onField/zc-flow oninput; date-vs-time key in saveStep step 1).
