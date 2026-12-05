# Corporate Bingo 1.8.1, question marks: independent audit D on d4b7c35

- Repo FChecklist/corporate-bingo, branch bingo-question-marks, head **d4b7c35c7893ef7a131559b57d76d94dff731ae6** (fix round 3 on d3f10ed, b6bb55e, c1f7dd2), base 1e7fb7e = origin/master, live 1.8.0. Worktree C:\ct\bgqm (read only: one probe file added and deleted, `git status` clean afterwards).
- Console: FChecklist/corporate-console, branch game-pack-question-marks, head **e53f51cae0d59484a53e62c4eb578d573460a842**, worktree C:\ct\cpqm (read only, clean).
- Auditor: independent of the builder and of audits A, B and C. Nothing committed, nothing pushed, no deploy.
- Free RAM during the audit: 0.8 to 1.37 GB. Every test file was run alone with `bun test --isolate <file>`. The browser was closed after each run (no headless Chromium left running).

## What I checked

1. Read audits A, B and C, and the full round-3 diff d3f10ed..d4b7c35 (zc.js +20/-8, zc.css +1, MANIFEST note, CHANGELOG, question-marks test +55). Then I read the helpers it touches: qDone, qSig, qMarkIn/qMark (the `data-qmw` holder), qWhy (`data-qb`), qPatch, qHeadIn/secHtml (the `data-qhead` holder), onField, draw/redraw (lastHtml), setP/qClear/Q_LINK/Q_PAIR/qShown/badIn, saveStep step 1 and the catch/focus code.
2. **Real-browser keystroke check (Chromium 1243 headless shell, from the installed Playwright).** I ran a local server: the real Worker with an in-memory DB, and apps/web/public at d4b7c35 served as is, so the real zc.html, zc.js and zc.css were used. Playwright pressed real keys into the real page. Each key sequence was then repeated on a plain `<input type=date|time>` box with the same size and value and no script (control). The engine's date format was dd-mm-yyyy and the time format hh:mm.
3. Logic probes through the repo's page harness, in one throwaway file `apps/web/test/zz-probe-auditd.test.ts` (3 tests, 97 expects, all pass; deleted afterwards). After every typed change, the screen as patched in place (marks, every `.zc-qbad` line, every step heading) was compared with a full redraw of the same step. I also checked that there was no orphan (no line without its cross, no cross without its line) and that the typed box is the same element.
4. Pack: compared the step-1 block (`/* ---- Step 1 ---- */` to Step 2) and `whenProblems` byte for byte (sha256) in both repos. I checked all 9 MANIFEST sha256 against the git blobs at d4b7c35 (not the working tree).
5. Rules: scanned every added line from 1e7fb7e to d4b7c35 for free / tick / ₹ / refund / seller / address / India / rupee. I checked the version in every place and that the occasion list is unchanged.

## Earlier findings: fixed?

| Finding | Status at d4b7c35 | Evidence |
|---|---|---|
| A F1-F13 | still fixed | Builder's question-marks 18/18 (covers A's probes), probes below; no regression |
| B1 Completed stays after a typed change | still fixed | qSig still decides; qPatch now swaps the marks in place. Real Chromium: Completed goes on the first changed key and comes back on the key that restores the saved value (date, time, name, cap) |
| B2 past own date marked on the time | still fixed | Probe: past own date gives `dayo` cross "That day has already passed…"; typing a new time keeps it; a later date clears it. Real Chromium: focus lands on f-dayo, cross goes on the first changed key |
| B3-B7 | still fixed | Probes: today + passed own time, then a later own date: the timeo cross and line go and the heading goes to the circle. Brand name typed keeps "Pick an accent colour". Link and seconds crosses on op.0 clear in place |
| **C1** (Medium) typing into a saved own date/time redraws the step and sends keys to the wrong segment | **fixed** | onField no longer calls redraw: `if (had !== qSig(...)) qPatch()`. qPatch only rewrites `[data-qmw]` holders, removes `.zc-qbad[data-qb]` lines whose cross has gone, and rewrites `[data-qhead]`. The input is never touched. **Real Chromium, real zc.js, 10 key sequences, every one MATCHES the control box exactly, and the box stayed the same element with focus after every key** (table below) |
| **C2** (Low) back to the saved preset occasion shows no Completed | **fixed** | qDone filters Q_PAIR through qShown. Builder test C2 green. It is safe, not just shown: saveStep sends `f.occ` as the name when a preset is chosen, and startOf uses the chip day/time when a chip is chosen, so a hidden own box is really not saved |
| **C3** (Low) MANIFEST note "7 of 9" | **fixed** | The note now says "against the console source, origin HEAD 0328e97, 8 of 9 files differ; only confirm.js is equal" and records C4 as known |
| **C4** (Info, 1.8.0) new-flow date redraw | not changed, as stated | Unchanged pack/zc-flow.js (no diff d3f10ed..d4b7c35). Recorded in MANIFEST.localChanges. Acceptable: optional ?flow=new path, pre-existing, same code in the console source |
| C5 / B9 (Info, 1.8.0) "Saved." strip beside a cross | not changed | pre-existing |

### Real Chromium results (real zc.js at d4b7c35; saved own date 20-12-2026, own time 10:30)

| Sequence (click on the first part, then keys) | Page values after each key | Control | Same box + focus | Completed after each key |
|---|---|---|---|---|
| date: `1` `5` (day 20 → 15) | 2026-12-01, **2026-12-15** | same | yes | no, no |
| date: `2` `0` (day 15 → 20, the saved value) | 2026-12-02, **2026-12-20** | same | yes | no, **yes** |
| date: `1` `1` ← `1` `2` | …-11, -11, -01, -12 | same | yes | no |
| date: → → `2` `0` `2` `6` (year) | 0002…, 0020…, 0202…, 2026-12-20 | same | yes | …, **yes** |
| date: → ↑ ↓ | -01-20, -12-20 | same | yes | no, **yes** |
| time: `1` `1` `4` `5` | 01:30, 11:30, 11:04, **11:45** | same | yes | no |
| time: `1` `0` `3` `0` | 01:45, 10:45, 10:03, **10:30** | same | yes | …, **yes** |
| time: ↑ ↓ → ↑ ↓ | 11:30, 10:30, 10:30, 10:35, 10:30 | same | yes | no, yes, yes, no, yes |

This is audit C's exact case, re-run on the real file: before the fix, typing `1` `5` gave 05-12-2026 and `1` `1` `4` `5` gave 14:05. Now they give 15-12-2026 and 11:45, the same as a plain box. End to end: I typed 11:45 key by key, pressed Save (PATCH 200) and reloaded. The server returned 20 Dec 2026 11:45 am, the value typed. More real-key checks: in the name box, `s` then Backspace makes occ+oname Completed go and come back, and Home + `x` leaves the caret at 1. In the cap box, after a refused 0, Backspace removes the cross, the `#qbad-cap` line and "1 to recheck" in place, the circle comes back, and `1` `5` `0` gives 150 in the same focused box. Past own date refused: focus f-dayo, the cross goes on the first changed key, and focus is kept. Mobile 375 px: the "1 to recheck" heading pill and the "Please recheck" pill lay out correctly (the holders are `display:contents`), with no sideways scroll.

### In-place patch vs full redraw (harness probe, all equal, no orphans)

| Permutation | Result |
|---|---|
| Other, empty name, Save → type a name | the oname cross, line and heading go: patch = redraw |
| own date + own time both empty → "2 to recheck"; type the date (partial) | the dayo cross and line go, the timeo cross and line stay, "1 to recheck": patch = redraw; emptying the date again: patch = redraw |
| past own date → type a new time / a later date | the dayo cross stays / goes: patch = redraw |
| today + passed own time → a later own date | the timeo MSG_PAST cross and line go, heading shows the circle: patch = redraw |
| good save → type over oname, dayo, timeo, empty dayo, then retype the saved value | Completed goes (pair members too) and comes back exactly as at the save: patch = redraw = the screen just after the save |
| cap "0", "-5", "1.5", "10001", "", "abc" → 150 | each cross, line and heading go: patch = redraw |
| cap saved → 200 → 150 | the cap Completed goes and comes back; tix/spd/rnd Completed unaffected |
| cap cross → open step 1 → back to step 2 → fix | the cross survives step switching; the fix clears it in place |
| brand name without colour → type the name | the brandcolor cross stays: patch = redraw |
| colour without name → type the name | the brand cross goes: patch = redraw |
| moment link http:// → https://; seconds 20 → 30 | the op.0 cross, line and heading go: patch = redraw |

The patch cannot leave a stale mark, for these reasons. (a) qPatch runs whenever qSig changes. qSig covers every S.bad key and the Completed state of every question in the typed field's step, and the marks and heading depend only on those plus qShown. qShown changes only by chips (occ/day/time/inv/opN), and chips always do a full redraw. (b) Typing can only remove crosses (qClear); a cross is only added by Save, which redraws. So removing lines, never adding them, is complete. (c) `lastHtml` is not updated by qPatch. A later redraw whose view equals lastHtml is skipped, but in that case the state is the same as at lastHtml, so the patched DOM is the same too. Any other state differs, so it redraws. (d) The removed `return` now lets the `hs …dirty`, link-note, bmcount and quick-summary lines run after a mark change. Before, they were skipped. This is harmless, and slightly more correct. The CSS check found no child-combinator rule on `.zc-qm`/`.zc-st` that the holders could break.

Roles: Host = Organizer code (role() branches only on "cohost"). cohStep contains no qMark/qWhy/badIn (0 matches), and qPatch finds no holders there: no marks, no regression.

## Tests run (one file at a time, `bun test --isolate`)

- web: question-marks 18/18, flow-question-marks 4/4, wording-guard 12/12, customer-words 7/7, no-address 4/4, price-table 11/11, version-stamp 4/4, games-standard-1-8-0 17/17, setup-choices 3/3, console-voice 26/26, mark139 56/56
- edge: version 2/2
- console repo tests/flow-question-marks.test.ts at e53f51c: 4/4
- Probe zz-probe-auditd: 3/3 (deleted)
- Total 168 pass, 0 fail (plus 3 probe tests).

## Pack, version and rules

- Step-1 block sha256 b2293f4c… and `whenProblems` sha256 f14310cf… are identical in Bingo d4b7c35 and console e53f51c. Bingo's pack zc-flow.js/css did not change in round 3.
- MANIFEST.json: all 9 sha256 match the git blobs at d4b7c35. The localChanges note is now accurate (8 of 9, C4 recorded, "free" wording risk recorded).
- Version 1.8.1 appears in version.json, package.json, apps/edge/package.json, apps/edge/src/releases.json (top entry, 2026-12-05) and the CHANGELOG top heading, and in 22 page footers ("1.8.1, released 5 Dec"). No "1.8.0, released" is left in the public pages.
- Added lines: no new tick-box or consent wording ("Tick at least one prize" / "Tick the prizes" is the existing prize list). No address. India-only text unchanged (the footer lines differ only in the version). The ₹ line "A game for 10 people or fewer is ₹ 0: nothing to pay." is unchanged text; only its label row got the mark. No price, refund, seller, payment or brand-break change. No new "free" wording. The occasion list definition is unchanged in zc.js and zc-flow.js.

## Findings

1. **D1 Info (pre-existing, from round 1):** after "both own boxes empty" (both lines say "Pick the day and the time."), filling only the date leaves the time's line still saying "Pick the day and the time." until the next Save. The cross itself is right (time is still empty). Only the words are a little stale. Not a false mark, and not caused by round 3.
2. **D2 Info:** a game's "done" state is per device (as noted in audit B row 25). In a fresh browser profile a saved step shows no Completed until it is saved on that device. Missing, never false. Unchanged.
3. **D3 Info (carried):** C4 (new-flow date redraw, from 1.8.0) and C5/B9 ("Saved." strip beside a cross) are pre-existing and documented. No action for 1.8.1.

No High, Medium or Low findings at d4b7c35.

## Why PASS

Every finding from audits A, B and C is fixed or (C4) is deliberately left and documented. C1 is proven fixed in a real Chromium engine with the real zc.js: 10 keyboard sequences on the saved own date and time give exactly the same values as a plain box. The box is never rebuilt or loses focus, and Completed follows the typed value key by key. A keyboard-typed time was saved and read back as typed. The in-place patch equals a full redraw in every permutation probed, with no orphan lines or wrong counts. The tests pass (168/168), the pack code matches the console branch, and version and rules are consistent.

AUDIT: PASS
