# Corporate Bingo 1.8.1, question marks: independent audit C on d3f10ed

- Repo FChecklist/corporate-bingo, branch bingo-question-marks, head **d3f10ed** (fix round 2 on b6bb55e, on c1f7dd2), base 1e7fb7e = origin/master, live 1.8.0. Worktree C:\ct\bgqm (read only; one throwaway probe file added and deleted, `git status` clean afterwards).
- Console: FChecklist/corporate-console, branch game-pack-question-marks, head **e53f51c** (base 0328e97 = origin/HEAD), worktree C:\ct\cpqm (read only).
- Nothing committed, nothing pushed, no deploy.
- Free RAM during the audit: 0.47 to 0.98 GB. Every test file was run alone with `bun test --isolate <file>`.

## What I checked

1. Read audits A and B, the full diff b6bb55e..d3f10ed and the touched helpers in zc.js: Q_LINK, Q_LINK_PATH, Q_PAIR, qClear, qSame, qDone, qSig, qMark, qWhy, badIn, startOf, saveStep step 1, serverField, focusFor, onField, syncForm and redraw. I also read zc-flow.js step 1 (same, mark, the oname oninput and save).
2. Smoke-tested through the repo's real page harness (real Worker, in-memory DB, harness clock 1 Oct 2026, 3:30 pm India time). I used one probe file, `apps/web/test/zz-probe-auditc.test.ts`, with 7 tests covering 24 states. It was deleted afterwards.
3. Real-browser check (Chromium, Browser pane): a minimal page using zc.js's exact onField pattern (replace the step's HTML when the mark state changes, then `focus()` and `setSelectionRange` inside try). I typed into it key by key, then ran a control with no redraw. The probe page was deleted afterwards.
4. Pack: compared the step-1 block, `whenProblems`, `same` and `mark` byte-for-byte across both repos. I checked MANIFEST hashes against git blobs, not just the working tree (no CRLF; core.autocrlf=false), and checked the localChanges note against the console source.
5. Rules: scanned every added line from 1e7fb7e to d3f10ed for "free", tick-box wording, price/₹, refund, seller, address and India. I checked each footer/site-shell change, and the version in version.json, package.json, apps/edge/package.json, releases.json, CHANGELOG and KNOWLEDGE.
6. Roles: role() only branches on "cohost"; the Host uses the same stepBody/saveStep as the Organizer. cohStep() calls no qMark/qWhy/badIn (grep), so the Co-host gets no marks and has no regression. Mobile: `.zc-lblrow` wraps (flex-wrap), the pill does not break (nowrap), and zc.css has no dark mode, so there is no contrast issue there.

## Earlier findings: fixed?

| Finding | Status at d3f10ed | Evidence |
|---|---|---|
| B1 Completed stays after a typed change (zc.js) | **fixed** | qSig compares cross keys plus the Completed state of every question in the step, before and after setP. Probe: typing over a saved name/date removes occ+oname / day+dayo Completed; retyping the saved value brings it back. Builder test B1/B3 green. |
| B1 zc-flow name typed after a good save | **fixed** | oninput redraws when `same("occ")` flips (zc-flow.js:435). flow-question-marks 4/4 and console 4/4 green. |
| B2 past day marked on the time | **fixed** | An own date before today gets the cross on dayo with "That day has already passed…", and focus goes to f-dayo. Probe: own date = today with a passed time still puts the cross on the time, which is correct. Past own date + empty time gives "Pick the time." first, then the dayo cross after the time is filled. |
| B3 Which day? Completed while the own date changed | **fixed** | Q_PAIR day/dayo, time/timeo, occ/oname. Probe dayTyped: day+dayo Completed both go. |
| B4 company name clears the colour cross | **fixed** | Q_LINK_PATH only for `brand.color`. Builder test B4 green. Probe: colour without a name puts the cross on "Company name"; typing a name clears it. |
| B5 a later day leaves "time has passed" | **fixed** | qClear: a day/dayo change removes a time/timeo cross only when it is MSG_PAST. Probe: today chip + own passed time, then a later chip: cleared. The "Pick the time." cross correctly stays. |
| B6 seconds refusal focuses the title | **fixed** | focusFor. Probe on a break (mid) of 700 s: cross mid.0, focus f-mid-0-s, "1 to recheck". Builder test covers op. |
| B7 broad size matcher | **fixed** | The regex is narrowed to three real server messages; all three exist in apps/edge (worker.ts:1495/2166/2176, credit.ts, pay.ts). |
| A F1-F13 | still fixed | All earlier probes are re-covered by the builder's 15 tests (green). No regression found. |

## Findings

1. **C1 Medium: typing into a saved own date or own time box on a desktop keyboard can enter a different date or time than the one typed.** This is new with d3f10ed's B1 fix. `onField` (zc.js:1495-1498) now redraws the whole step (`$app.innerHTML = …`, zc.js:1338) whenever the Completed state flips, then calls `focus()` on the new box. A date/time box gives no caret position, and Chrome puts focus back on the first segment, so the next keys go into the wrong segment. Real-browser reproduction (Chromium, same onField/redraw/focus sequence):
   - Saved date 20-12-2026. Click the day segment and type `1` `5`. Result: **05**-12-2026 (log: 2026-12-01, then 2026-12-05). Control without the redraw: 2026-12-15.
   - Saved time 10:30. Click the hour segment and type `1` `1` `4` `5`. Result: **14:05** (log: 01:30, 14:30, 14:05). Control: 11:45.
   - The result is a valid, future start, so Save accepts it and the game is saved at a time the Organizer did not type. It happens on the first key after a good save, and again when the saved value is retyped. The same redraw already ran in b6bb55e when a cross on dayo/timeo cleared after a refused Save. The B1 fix makes it hit every keyboard edit of a saved own date or time. Number (cap) and text boxes were not affected: the caret stays at the end in Chromium. Phone pickers set the whole value at once, so they are not affected. The happy-dom harness cannot show segment focus, which is why the green tests miss it.
   - Should: do not rebuild the box being typed in. Swap only the mark/line HTML in place (the `[data-qm]` span, the `qbad-*` line and the step heading count). Or, for `type=date`/`type=time`, update the marks on `change`/blur instead of `input`.
2. **C2 Low (missing, never false): returning to the saved preset occasion shows no Completed.** Saved "Holiday party". Pick "Other" and type a name, then pick "Holiday party" again. The occasion shows no Completed, because Q_PAIR also requires the hidden `oname` to match what was saved. Probe: presetToOther and backToPreset `["day:ok","dayo:ok","time:ok"]`. The same applies to day/time chip↔own box round trips where the hidden box was edited. Should: in qDone, count a pair part only while it is on screen (qShown).
3. **C3 Low: the MANIFEST localChanges note is slightly inaccurate.** It says "7 of 9 files differed before 1.8.1". Against the console source (origin/HEAD 0328e97), **8 of 9** Bingo 1.8.0 pack files differed (only confirm.js was equal); 7 is the count against the old manifest hashes (the last re-vendor). At d3f10ed, 8 of 9 differ. The rest of the note is true: the hashes are the files in this folder, the step-1 code is byte-identical, and the console has "Published, free game", "It is a free game" and "Free game" plus a Pay step. Should: say "8 of 9 differ from the console source today".
4. **C4 Info (pre-existing 1.8.0, not caused by 1.8.1):** zc-flow.js:440 redraws on the date box's `change` with the same refocus, so the new flow's date box can also lose its segment while typing on desktop. The new flow is optional (?flow=new) and this code is unchanged by 1.8.1.
5. **C5 Info (pre-existing, audit B's B9):** after a refused Save of a step that was done earlier, the step strip still reads "Saved. You can change it any time." next to the cross. Not changed by 1.8.1.

## Probe results (zz-probe-auditc, 7 pass)

| Case | Marks / focus | Result |
|---|---|---|
| own date = today + 10:00 (passed) | time:bad, focus first time chip, "1 to recheck"; a later own date clears it | PASS |
| today chip + own time 09:00 | timeo:bad, focus f-timeo; a later chip clears it | PASS |
| own time emptied | timeo:bad "Pick the time."; a new day keeps it | PASS |
| past own date + empty own time | timeo:bad only; after the time is filled: dayo:bad, focus f-dayo | PASS |
| Other name saved, typed over, retyped | occ+oname ok → gone (focus kept) → back | PASS |
| own date typed over, retyped; time chip → Other → back | day+dayo gone → back; time gone → back | PASS |
| preset occasion → Other + name → preset | occasion Completed missing | C2 |
| colour without name; type name | brand:bad, focus f-brand-name; clears | PASS |
| brand saved, name typed over | brand Completed goes, focus kept | PASS |
| break 700 s | mid.0:bad, focus f-mid-0-s, "1 to recheck" | PASS |

## Tests run (one file at a time, `bun test --isolate`)

- web: question-marks 15/15, flow-question-marks 4/4, wording-guard 12/12, customer-words 7/7, mark139 56/56, no-address 4/4, price-table 11/11, version-stamp 4/4, games-standard-1-8-0 17/17, setup-choices 3/3, console-voice 26/26
- edge: version 2/2
- console repo tests/flow-question-marks.test.ts at e53f51c: 4/4
- Total 165 pass, 0 fail.

## Pack, version and rules

- Step 1 of zc-flow.js (`/* ---- Step 1 ---- */` to Step 2), `whenProblems`, `same` and `mark`: byte-identical in Bingo d3f10ed and console e53f51c. Both carry `.zc-qbad`/`.zc-qm` CSS.
- MANIFEST.json: all 9 sha256 match the git blobs at d3f10ed.
- Bingo's zc-flow.js has no "free game" wording for customers. The only "Free" words for customers are "Published, Free up to 10 people" and the pill "Free up to 10 people". The two "free game" hits are code comments that were already in 1.8.0. A full re-vendor from the console would bring the banned wording back, and the note says so.
- 1.8.1 is the same in version.json, package.json, apps/edge/package.json, releases.json (top entry), CHANGELOG (top heading), KNOWLEDGE, site-shell.gen.ts and 22 page footers. Each footer/shell change is only "1.8.0, released 2 Dec" → "1.8.1, released 5 Dec".
- No new tick-box or "Please tick" wording. "Tick the prizes" / "Tick at least one prize" is the existing prize list, not consent. No address, India-only text unchanged, no ₹/price, refund, seller or payment change, and no brand-break change. The occasion list (OCC) is unchanged in zc.js and zc-flow.js.

## Why FAIL

C1 is Medium: since d3f10ed, an ordinary desktop keyboard edit of a saved own date or own time can produce, and then save, a start time the Organizer did not type. This is proven in a real Chromium engine with zc.js's exact sequence. Every audit A/B finding is fixed and no test regressed. The fix is local: update the marks in place, or redraw date/time boxes on change instead of input.

AUDIT: FAIL
