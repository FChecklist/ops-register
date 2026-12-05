# Corporate Lucky Draw 1.6.1: question marks audit, auditor F (independent), commit 89bc424

- Repo FChecklist/corporate-luckydraw, branch luckydraw-question-marks, head **89bc424** ("fix round 5 (audit E): Date and Time compare with the saved start"). Base feat/luckydraw-on-engine-2026-10-31 at d747ee4 (1.6.0).
- Method:
  - Read audits A to E, `git diff 1b0107d 89bc424` (zc.js, CHANGELOG, question-marks.test.ts), all of `apps/web/public/zc.js` at 89bc424, and the server's draft start time (`apps/edge/src/draw.ts:84`, `drawMs = roundMs(t.drawRound)`, the same source `formFromSum` uses).
  - **Probes:** 9 throwaway page-harness probes (real zc.js + control.js, real Worker, in-memory DB) in `apps/web/test/zz-probe-F.test.ts`, as Organizer and Host. Run once with `bun test --isolate` (free RAM 0.80 GB at the start). 9/9 pass. The file was deleted afterwards; `git status` in `C:\ct\ldqm` is clean. Nothing committed or pushed, no deploy.
  - **Regression, one file at a time, RAM checked before each (0.56-0.89 GB):** question-marks 33/33 (incl. E1-E5), cups-same-amounts 11/11, wording-guard 8/8, no-address 4/4, mark139 48/48, version-standard 3/3, owner-claims 21/21, cache-versioning 3/3, console-voice 5/5, branding 30/30, you-voice 4 pass / 1 fail ("what the server tells organizers and Hosts", the known pre-existing failure, also on d747ee4 per audits A-E).

## Verdict basis
PASS. Every finding from audits A to E is fixed or remains Low/Info by design. Round 5's five claims hold, by reading and by probes. No High or Medium found.

## Earlier findings: fixed / not fixed

| # | Finding | Status at 89bc424 | Proof |
|---|---|---|---|
| A1-A13 | round 1 | Fixed as recorded in audits D and E; no regression | question-marks 33/33 |
| B1-B7 | round 2 | Fixed (B5, the server's partial save, is pre-existing; its screen effect is now handled by the re-read) | question-marks, cups-same-amounts |
| C1-C9 | round 3 | Fixed / Info unchanged | R3-1..R3-6 pass |
| D1 | false Completed after a partly saved refused Save/Publish | **Fixed for every question**, Date and Time included (`keptOf` day/time from `draw.drawMs || startMs`, zc.js:162) | R4-1..R4-4, E1, E2, F2, F6, F7 |
| D2/D3/D4 | brand note, colour kept while retyping, 80 limit | Fixed | R3-3, R4-4, R4-5 |
| E1 (Medium) | false Completed on Date and Time | **Fixed** | E1, E2 (builder), F2 (Date via refused Publish), F6 (Time as Host via refused Save) |
| E2 (Low) | client refusal changes the colour row | **Fixed**: `removing` is decided before the client checks and applied only after `bad.length` is clear (zc.js:276-280) | E4 |
| E3 (Low) | "Brand removed." missing on side paths | **Fixed**: (a) `fresh()` resets `colourTouch` when the shown colour is the saved one (zc.js:69); (b) `fresh()` sets the note and `S.brandGone` when the re-read shows the brand gone; `qSaved` repeats it on the next good Save (zc.js:70, 84) | E3, E5, F8 |
| E4 (Low) | second Save during the re-read; stale reply | **Fixed**: `S.busy = false` moved inside `after()` (zc.js:58); request counter `S.sumSeq` (zc.js:64-66) | F1 (probe), code read |
| E5 | Info carried | Unchanged, pre-existing or by design | - |

## Round 5 claims checked

1. **Date and Time compared with the server's saved start.** `keptOf("day"/"time")` formats `d.drawMs || s.startMs` in local time exactly as `formFromSum` does. The start round is `ceil` to a 3-second boundary, so a minute typed as HH:MM:00 always reads back as the same HH:MM; F3 saved 23:59, 00:00 (next day) and 12:31 and got Completed on both Date and Time each time (no false negative). E1/E2 and F2/F6 show no Completed after typing back over a value the server changed.
2. **A Save refused by the page's own checks leaves the colour row alone.** `if (e && e.all) return;` skips the re-read (nothing was sent) and `removing` is applied only after the client checks pass. E4 passes.
3. **"Brand removed." on both side paths.** E3 (brand saved only by a refused Publish, then name erased: removed, with the note) and E5 (removed by a partly saved Save refused at drawset: row shows No colour and the note) pass.
4. **Save blocked during the re-read, and the request counter.** Probe F1 holds the `/summary` GET after a server refusal (winners 200): two more presses of Save send no second `PATCH settings` (count stays 1); after the reply the cross shows, and a corrected Save goes through (count 2). The counter: each `fresh()` takes `seq = ++S.sumSeq` and drops a reply whose `seq` is no longer current. With Save blocked, no second `fresh()` can start while one is pending, so the counter is a second guard that cannot be reached today (logic read, no probe possible without a second overlap path).
5. **CHANGELOG line.** The 1.6.1 line's new sentences match the code: the questions listed are exactly those `keptOf` covers; e-mail and mobile never show Completed (step 6 is never set in `S.done`); "Save stays blocked until that reply is shown"; "an older reply never replaces a newer one"; "A Save the page itself refuses sends nothing and leaves the colour row as it was"; both "Brand removed." side paths. Accurate.

## Checks table (Organizer unless said)

| # | Step / question | Combination | Result | Proof |
|---|---|---|---|---|
| 1 | 4 Save | refused by the server, Save pressed twice more during the re-read | blocked, one PATCH only; then a good Save works | F1 |
| 2 | 3 Date | D+3 saved; D+6 saved by a Publish refused for the e-mail; typed back to D+3 | no Completed on Date; Time unchanged keeps Completed | F2 |
| 3 | 3 Date/Time | 23:59, 00:00, 12:31 saved | Completed on both each time | F3 |
| 4 | 3 Date | past date (D-2) | cross on Date "Pick a start time in the future."; server keeps D+3 11:00; typed back to D+3 shows Completed (true: server holds it) | F4 |
| 5 | 3 Time | today, 06:00 (past) | cross on Time, same words; nothing saved | F5 |
| 6 | 3 Time, **Host** | Host link; 11:00 saved; 12:00 saved by a Save refused at drawset (winners 200); typed back to 11:00 | no Completed (server 12:00) | F6 |
| 7 | 3 Mode | auto saved; manual saved by a refused Publish; chip set back to auto | no Completed (server manual) | F7 |
| 8 | 5 Brand | Acme/red saved; blue then red re-tapped; Save refused at drawset; name erased; Save | brand removed (the shown colour is the saved one, so it counts as untouched), "Brand removed." path | F8 |
| 9 | 4 | winners `abc` + a prize line `<>`: "2 to recheck"; fix one: "1 to recheck"; fix both: heading gone; no Completed before a good Save | correct | F9 |
| 10 | 1-5 | empty / wrong / partial / too long / retyped old values / colour permutations | covered by the builder suite (33 tests, incl. all probes of audits A-E) | question-marks |
| 11 | game switch | marks live in the page state of one `?e=` draft; opening another draft is a new page load | no marks carried (code unchanged since audit E row 13) | code, E7 |
| 12 | mobile | zc.css not changed in round 5; `.zc-lblrow` wraps, marks `nowrap` | as audit E (logic only, not run in a browser) | code |

## Findings

1. **Info: the request counter guards a case that cannot happen today.** Only `fresh()` bumps `S.sumSeq`; `load()` (after a good Save or Publish) writes `S.sum` without it. Safe now because Save is blocked during the re-read and draft pages do not poll (`setInterval` skips drafts). If a later change adds another path that writes `S.sum` while a re-read is pending, bump `S.sumSeq` there too.
2. **Info: after a refused attempt that saved a new Date/Time/answer, leaving that new value on screen shows no Completed until the next good Save** (`fBase` still holds the last good Save). Never a false Completed; the next Save clears it.
3. **Info: text typed into a field while the re-read is in flight is replaced at the repaint** (the re-read is one short GET; the same was true in round 4). Not new.
4. **Info (carried, pre-existing or by design):** Completed lost on refresh; none on step 6 or for empty optional answers; removing the brand at Publish moves to the game-day view with no note; `role="alert"` re-announce; colour swatches have no `aria-pressed`; zc.js/zc.css cache and inline-style CSP; tick-box words elsewhere (consent.ts, site.js, google.js), not in this branch's new code; you-voice server-words test fails on base too.

## Other checks
- **Wording / owner rules:** round 5 adds no customer text (only code comments and the existing "Brand removed."). Across d747ee4..89bc424 no tick box or "Please tick" in new code (the only "tick box" in added lines is a code comment saying there is none); the page footers change only "1.6.0" to "1.6.1" and the date, and still say India only, with no address; no money or rupee text in this change (nothing to check for the rupee sign); step 5 "There are no breaks in a Lucky Draw…" unchanged, no brand-break change.
- **Version:** round 5 touches no version file; 1.6.1 consistent (version-standard, cache-versioning, mark139 pass).

AUDIT: PASS
