# Corporate Lucky Draw 1.6.1: question marks audit, auditor E (independent), commit 1b0107d

- Repo FChecklist/corporate-luckydraw, branch luckydraw-question-marks, head **1b0107dfa17eae9685504873422651f4fe85fc41** (fix round 4 after audit D). Base feat/luckydraw-on-engine-2026-10-31 at d747ee4 (1.6.0).
- Method:
  - Read audits A, B, C and D, `git diff c27ee9b 1b0107d` (zc.js, CHANGELOG, question-marks.test.ts) and all of `apps/web/public/zc.js` at 1b0107d.
  - Read the server side the steps reach: `PATCH settings` (worker.ts:2200-2235, settings are written before `drawset` is checked), `cleanText` (packages/beacon/src/config.ts:161: name 60, opening title 80), `cleanPrize` (apps/edge/src/draw.ts:31: 80).
  - **Function probes:** 8 throwaway page-harness probes (real zc.js + control.js, real Worker, in-memory DB) in `apps/web/test/zz-probe-E.test.ts`, as Organizer and Host. Run with `bun test --isolate`, one file at a time, free RAM checked first (905-1047 MB). The file was deleted afterwards; `git status` in `C:\ct\ldqm` is clean. Nothing committed or pushed, no deploy.
  - **Regression:** question-marks (28/28), cups-same-amounts, wording-guard, no-address, mark139, version-standard, console-voice, cache-versioning, owner-claims, edge consent, branding, brand-ticket, you-voice. All pass except you-voice "what the server tells organizers and Hosts" x1, which is the known pre-existing failure (also fails on d747ee4, audits A-D).

## Verdict basis
FAIL, for one Medium: the round-4 fix for audit D finding 1 covers only the questions `keptOf` knows (name, size, winners, prizes, mode, brand, message). **Date and Time are not covered**, so the same false Completed still shows on them after a partly saved, refused Save or Publish (proven, probes E1 and E2).

Everything else asked for in round 4 holds (see the table below).

## Earlier findings: fixed / not fixed

| # | Finding | Status at 1b0107d | Proof |
|---|---|---|---|
| A1-A13 | (round 1) | Fixed as recorded in audit D; nothing regressed | question-marks 28/28 |
| B1-B7 | (round 2) | Fixed as recorded in audit D | question-marks, cups-same-amounts pass |
| C1-C7 | (round 3) | Fixed as recorded in audit D | R3-1..R3-6 pass |
| D1 | false Completed after a partly saved refused Save/Publish | **Partly fixed.** `failSave` now re-reads `/summary` into `S.sum` after any server refusal (not after a client refusal, where nothing was sent) and leaves the typed form alone. Fixed for name, size, brand name (R4-1..R4-4 pass). **Not fixed for Date and Time** (finding 1 below) | R4-1..R4-4, E1, E2 |
| D2 | "Brand removed." missing after a refused Publish | Fixed for the path in audit D (brand saved by Next, then a refused Publish, then the name erased: R4-4). Two side paths give no note (finding 3) | R4-4, E3, E5 |
| D3 | erasing a saved brand name to retype it drops the colour | Fixed: the colour stays on screen until Save; at Save an empty name with an untouched saved colour removes the brand and says "Brand removed." (R3-3, R4-5). One side path still drops it (finding 2) | R4-5, E4 |
| D4 | "cut to 79 characters" | Fixed: the note uses the field limit (`LIM`: prizes 80, message 80, name 60, brand name 40), which matches the server (`cleanPrize` 80, `cleanText` 60/80; a brand name over 40 is refused, not cut) | R3-4, code |
| D5-D6 | Info / carried | Unchanged, pre-existing or by design | - |

## Checks table (Organizer unless said)

| # | Step / question | Combination | Result | Proof |
|---|---|---|---|---|
| 1 | 1 Name | saved, changed, Publish refused (e-mail), typed back | no Completed (server holds the changed name) | R4-1 |
| 2 | 1 Name | saved, changed, Next refused at drawset, typed back | no Completed | R4-2 |
| 3 | 1 Name | changed and typed back to the saved value with no refusal | Completed again (correct) | E6 |
| 4 | 2 Size | 100 saved, 50 saved by a refused Save (winners 80), 100 again | no Completed | R4-3 |
| 5 | **3 Date** | D1 saved; D2 saved by a Save refused at drawset (winners 200); typed back to D1 | **FALSE Completed** on Date; server holds D2 (2026-10-06 vs shown 2026-10-04) | **E1** |
| 6 | **3 Time** | 11:00 saved; 12:00 saved by a Publish refused for the e-mail; typed back to 11:00 | **FALSE Completed** on Time; server holds 12:00 | **E2** |
| 7 | 5 Brand name | Acme saved, Beta saved by a refused Publish, typed back to Acme | no Completed; then erasing the name and Save gives "Brand removed." | R4-4 |
| 8 | 5 Brand | saved name erased and retyped | colour kept, saves Acme/red | R4-5 |
| 9 | 5 Brand | saved name erased, the same colour re-tapped, Save | crossed "Add the company name to use this colour." (not silent) | R4-5 |
| 10 | 5 Brand | brand typed on step 5, step 6 reached by the step chip (no Save), Publish refused (e-mail); then name erased, Save | server keeps Acme/red; Save is crossed "Add the company name…" instead of removing the brand (`colourTouch` still set) | E3 (finding 3) |
| 11 | 5 Brand | saved brand, name erased, winners `abc` (client refusal) | `save()` sets the colour to No colour before the client check refuses; nothing was sent, server still Acme/red. Name retyped "Acme", winners fixed, Save → crossed "Choose a colour for the company name." | E4 (finding 2) |
| 12 | 5 Brand | saved brand, name erased, winners 200 (server refusal at drawset) | brand removed by the partial save; row shows No colour (true) but no "Brand removed." then or after the fixed Save | E5 (finding 3) |
| 13 | game switch | draft A saved with a name, draft B opened | B shows no marks (marks are per page) | E7 |
| 14 | Host | Host link opens the draft | steps shown, same code path | E8 |
| 15 | mobile | zc.css 1.6.1 rules | `.zc-lblrow` wraps (`flex-wrap`), marks `nowrap`; no fixed widths. Logic only, not run in a browser | code |
| 16 | wording | new and changed strings in zc.js | no tick box / "Please tick", no address, no country, no money amount or currency, no "free" added; brand chips unchanged except "No colour" | grep of diff, wording-guard, no-address, owner-claims, mark139 pass |

## Findings

1. **Medium (FAIL): false Completed on Date and Time after a partly saved, refused Save or Publish.**
   - Where: `keptOf` (zc.js:146-152) returns `undefined` for `day` and `time`, so `qDone` (zc.js:154) only compares the field with `S.fBase`. The round-4 summary re-read in `failSave` (zc.js:61) therefore cannot help these two questions. The start time is written by `PATCH settings` before `drawset` can refuse, and by `save()` before Publish can refuse.
   - Reproduction E1: open a draft, step 3: Date = today+3, Time 11:00, Save and continue (Date shows Completed). Change Date to today+5. Step 4: winners 200 (size 100), Save → winners crossed; the server now holds today+5. Back to step 3, type the Date back to today+3 → **"✓ Completed"** on Date while the server keeps today+5.
   - Reproduction E2: Time 11:00 saved; change to 12:00; step 6: e-mail `nope`, Publish → e-mail crossed; server holds 12:00. Type Time back to 11:00 → **"✓ Completed"** on Time.
   - Fix: give `keptOf` day and time from `S.sum.startMs` (or `draw.drawMs`, the same source `formFromSum` uses), formatted as `YYYY-MM-DD` and `HH:MM` in local time, as `formFromSum` does. Add probes E1/E2.
2. **Low: a client refusal on another question can already change the brand colour row.** `save()` (zc.js:263) sets `f.brandColor = ""` for an erased saved-brand name *before* the client checks throw, even when another answer (e.g. winners `abc`) refuses the Save and nothing is sent. The row then shows No colour while the server still keeps Acme/red; retyping the name later gets "Choose a colour…" (the colour must be picked again). Marked, never silent. Fix: apply that line only once no client error is found (after the `bad.length` throw), or on a local copy. Proof E4.
3. **Low: "Brand removed." is not shown on two side paths, and one of them crosses instead of removing.**
   - (a) A brand saved only by a refused Publish (step 6 reached by the step chip, no Save) keeps `colourTouch = true` (only `qSaved` resets it). Erasing the name then gets "Add the company name to use this colour." instead of the round-4 removal. Marked, not silent; "No colour" then Save removes it with "Brand removed." Proof E3.
   - (b) A brand removed by a partly saved Save that the server refused at drawset (name erased + winners 200): after the re-read `hadBrand` is false, so neither that attempt nor the later good Save says "Brand removed." The row correctly shows No colour. Proof E5.
   - Fix idea: reset `colourTouch` in `failSave` when the re-read summary's brand colour equals the shown colour; for (b), set the note in `failSave` when the re-read shows the brand gone.
4. **Low: a second Save during the summary re-read.** `failSave` sets `S.busy = false` before the re-read finishes and before the page repaints, so the person can press Save again while nothing on screen has changed yet. If two re-reads then return out of order, `S.sum` can be an older snapshot. In the worst order this could show Completed on a value a later partial save changed. Needs a double press plus out-of-order network replies; logic only, not reproduced. Fix: set `S.busy = false` inside `after()`.
5. **Info (carried, pre-existing or by design):** Completed lost on refresh; none on step 6 or for empty optional answers; removing the brand at Publish gives no note (page moves to the game-day view); `role="alert"` re-announce; colour swatches have no `aria-pressed`; zc.js/zc.css cache and inline-style CSP; Co-host page stays on "Loading…"; tick-box words remain elsewhere (consent.ts, site.js, google.js), not in this branch's new code.

## Other checks
- **Version:** round 4 touches no version file; 1.6.1 consistent (version-standard, cache-versioning, mark139 pass). The CHANGELOG 1.6.1 line was extended to describe round 4; it says "Completed never shows on a value the server does not hold", which finding 1 contradicts for Date/Time.
- **worker.ts:** not changed in round 4.
- **Wording / owner rules:** no tick boxes or "Please tick" in new code; India-only rule untouched (no country or address strings); no rupee/money text in this change (nothing to check for the rupee sign); no brand-break change (step 5 text "There are no breaks in a Lucky Draw…" unchanged from 1.6.0).
- **Tests:** question-marks 28/28 (incl. R4-1..R4-5). The only failure seen in the regression files is the known you-voice one.

## What to fix to pass
1. Finding 1: compare Date and Time with what the server keeps (`keptOf` for `day`/`time` from `S.sum.startMs`), with probes for E1 and E2.
2. Optional (Low): findings 2-4.

AUDIT: FAIL
