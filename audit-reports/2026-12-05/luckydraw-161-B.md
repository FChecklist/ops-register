AUDIT: FAIL
# Corporate Lucky Draw 1.6.1: question marks audit, auditor B (independent), commit 89b0689

- Repo FChecklist/corporate-luckydraw, branch luckydraw-question-marks, head **89b0689** (fix round 1 after audit A), base d747ee4 (1.6.0, live).
- Method:
  - Read audit A, `git diff 53da43b 89b0689` and the whole of `apps/web/public/zc.js` at 89b0689.
  - Listed every refusal the six steps can reach: client `save()` checks; `PATCH settings` (worker.ts:2198-2227); `validateCfg` (packages/beacon/src/config.ts:234-273); `checkDrawSettings` (draw.ts:34-45); `publish` (worker.ts:2038-2044); `deny` (worker.ts:804).
  - **Function probes:** 11 page-harness probe groups (about 45 sub-step × combination runs) against the real Worker, Organizer, Host and Co-host.
  - **Logic smoke:** the real `qField` / `keptOf` / `qNorm` / `qDone` source, lifted out of zc.js. Run over 33 server and client messages and 12 `qDone` truth-table rows.
  - **Regression:** 36 test files with `bun test --isolate`, 1-3 files at a time, after a free-RAM check each time.
  - **Base comparison:** a d747ee4 worktree, to prove whether each failure is new.
- Probe files `apps/web/test/zz-audit-qmB.test.ts` and `zz-audit-logicB.test.ts` were in the audit worktree only. They were not committed. Both worktrees (`C:\ct\ld-audC`, `C:\ct\ld-audCb`) were removed afterwards.

## Verdict basis
FAIL, for one real regression against the owner rule's purpose, plus one branch-caused red test:
- **Finding 1 (High, regression).** Once any brand colour is tapped, the page will not save without a company name for the rest of that page visit.
  - The organizer can never remove a brand, or go on with no brand.
  - Save and Publish are both refused ("Add the company name to use this colour.") until the page is reloaded.
  - On d747ee4 the same steps save and publish.
- **Finding 2 (Medium).** `cups-same-amounts.test.ts` now fails because of this branch: a stale source-text test of the old silent clamp.

The core feature works:
- Every first-audit High is fixed: false Completed, wiped answers, and refusals or silent changes with no mark (see the section below).
- No other regression was found.

## Table: sub-step × combination (Organizer unless said)

Key: OK = correct mark; NO MARK = refused with nothing on the question; STUCK = a correct entry cannot be saved.

| # | Step / question | Combination | Result | Proof |
|---|---|---|---|---|
| 1 | 1 Name | normal, saved | OK Completed; still Completed after a second Save | builder T1/T3, B8 |
| 2 | 1 Name | `<<>>` | OK: field emptied, note "Not saved: signs alone…", no Completed | builder T7 |
| 3 | 1 Name | refresh after Save | no mark (Completed is memory only; not false) | B8 refresh |
| 4 | 2 Size | -5, abc, 0, empty | OK cross "whole number, 1 or more"; entry kept; aria-invalid + describedby | builder T2 |
| 5 | 2 Size | 2.7, 1e3, १०० (Devanagari digits) | OK cross; the server keeps its old size | B3 |
| 6 | 2 Size | 10001, 99999 | OK cross "10,000 people or fewer"; nothing saved | B3 |
| 7 | 2 Size | " 50 ", 0100, 1, 10000 | OK saved 50/100/1/10000, Completed, field shows the saved number | B3 |
| 8 | 2 Size | below the IDs already listed (409) | OK cap crossed (logic: "people already on the list" → cap) | logic |
| 9 | 2 Size | pack limit (402, paid draft only) | NO MARK (top alert only) - Low, carried | logic |
| 10 | 2 Size | demo game > 10 | maps to cap (logic). A demo is never a draft, so not reachable in the steps | logic, B2 |
| 11 | 2 Size | after the cross, a different chip / the same value | cross clears only when the value changes | B5 |
| 12 | 2 Size | lowered below the saved winners | winners crossed and step 4 opens. The size **is** saved (PATCH runs before drawset), so the server holds 50 people / 80 winners. Same on base. Publish re-saves and is refused until fixed | B11 (+ base) |
| 13 | 3 Date | empty | OK day crossed (Save pressed on step 4) | builder T2 |
| 14 | 3 Time | today, already past | OK time crossed "Pick a start time in the future." | B9 |
| 15 | 3 Time | cross on time, fixed by changing the date | cross stays until the next Save, then Completed on both | B9 |
| 16 | 3 Date | 45 days ahead (existing draft, and a new draw) | OK day crossed; the new draw is not stuck on Loading | builder T4 |
| 17 | 3 Date | 400 days ahead | OK day crossed. Time keeps Completed beside it (time unchanged and saved) | B9 |
| 18 | 3 Date | after the paid window | maps to day (logic) | logic |
| 19 | 3 Mode | chips | mode error maps to mode (logic). No wrong value is possible from the chips | logic |
| 20 | 4 Winners | empty, 0, abc, -3, 2.7, " " | OK cross; never saved as 1 | builder T6, B4 |
| 21 | 4 Winners | 1001 | OK cross "up to 1000 winners" | B4 |
| 22 | 4 Winners | 101 with size 100 | OK cross "more winners than…" | B4, builder T1 |
| 23 | 4 Winners | 007 / 5 | saved 7 / 5, Completed; Completed again after Save twice | B4 |
| 24 | 4 Prizes | more prizes than winners | maps to prizes (logic, audit A P12) | logic |
| 25 | 4 Prizes | a line of signs only, a line over 80 characters | saved as "Watch, , XXXX…(80)". Field shows it, note shown, no Completed. **The note's reason is wrong** (Low) | B6 |
| 26 | 4 Winners | new draw, 200 before the first Save | OK: answers kept, winners crossed | builder T3 |
| 27 | 5 Brand name | `&&&` (existing draft and new draw) | OK brandName crossed; a new draw keeps its answers, not stuck | builder T5, B8 |
| 28 | 5 Brand name | `AT&T` | saved "ATT", field shows ATT, calm note, Completed on the real value | builder T7 |
| 29 | 5 Colour | picked, no name | OK crossed "Add the company name to use this colour." | builder T1 |
| 30 | 5 Colour | picked + name saved, **then the name cleared to remove the brand** | **STUCK**: every Save and Publish is refused until reload. Base saves it | **B1, B1n (+ base)** |
| 31 | 5 Colour | new draw, colour tapped by mistake, no brand wanted | **STUCK: cannot Publish**. Base publishes | **B1n (+ base)** |
| 32 | 5 Message | `A` | OK message crossed; the brand-name cross gone | builder T5 |
| 33 | 5 Message | "Hi  there" | saved "Hi there", Completed + note "some signs cannot be used". **Wrong reason** (Low) | B6 |
| 34 | 5 Brand + message | typed before the first Save of a new draw | OK saved and Completed | builder T3 |
| 35 | 6 E-mail | nope / empty | OK email crossed, focus f-email | B7 |
| 36 | 6 Mobile | 12345 / abc / +352 621 123 | OK phone crossed, focus f-phone. **No "undefined"** | B7 |
| 37 | 6 Both wrong | nope + 12 | only e-mail marked (the server stops at the first). Low, pre-existing | B7 |
| 38 | any | two client errors at once (size abc + winners empty) | OK both crossed; "1 to recheck" on step 2 and step 4; step 2 opens; focus f-cap | B5 |
| 39 | any | a cross fixed on another step | cleared at the next Save | builder T8 |
| 40 | Host | winners abc, then 3 | OK cross, then Completed; role pill "Host" | B10 |
| 41 | Co-host | opens the draft | no steps; page shows "Please tick the box to continue." + "Loading…" (boot/load code not changed by this branch; Info) | B10 |
| 42 | any | unmatched server words (busy, network, closed, started, Host/Co-host deny, "Check the details", id-kind lock) | no mark, top alert only (the id-kind lock no longer maps to e-mail) | logic |

Counts:
- 42 table rows.
- 11 probe groups, about 45 page runs.
- 33 messages through `qField`: 0 mismatches. Three soft rows: pack limit unmapped; brand colour list unmapped (unreachable); "At most 1 brand moment" maps to message.
- 12 `qDone` rows, all as intended.
- 36 regression files.
- 2 base re-runs (B1/B1n and B11; cups and you-voice).

## Findings

1. **High (regression; owner rule "never save silently / never a false Completed" is met, but a correct entry can no longer be saved): the brand colour flag never resets.**
   - Where:
     - zc.js:313 sets `S.f.colorPicked = true` on any colour tap.
     - zc.js:237 refuses every Save while `colorPicked && !brandName`.
     - Nothing ever clears the flag, and there is no "no colour" chip.
   - What happens:
     - (a) On an existing draft with a saved brand, the organizer clears the company name to remove the brand. Every Save and Publish is refused with "Add the company name to use this colour." Picking the default colour does not help. The server keeps the old brand.
     - (b) On a new draw, a colour tapped by mistake makes Publish impossible without inventing a company name.
     - The only way out is reloading the page, which a person will not guess.
   - What should happen:
     - A colour with no name must still never show Completed (that part is right).
     - But the organizer must be able to go on with no brand. Some options:
       - a "No brand" or no-colour choice;
       - clear `colorPicked` when the name is deliberately emptied after a saved brand;
       - mark the colour once with the note and then let a second Save through as "no brand";
       - flag only when the colour differs from the default.
   - Proof:
     - B1b/B1c: marks `brandColor:bad`, top alert, and the server brand still `{Acme,#B3261E}`.
     - B1n: Publish refused, the page stays on step 5.
     - The same probe on d747ee4 saves and publishes (step 6 / day view).
2. **Medium (caused by this branch): `apps/web/test/cups-same-amounts.test.ts` "the typed size is capped at the same number, in the field and when saving" fails.**
   - It asserts the old clamp source (`Math.min(MAX_SIZE, Math.floor(Number(v("f-cap")))` and two `Math.min(MAX_SIZE, f.cap)`), which the fix round removed on purpose (audit A finding 7).
   - Passes on d747ee4 and 53da43b; fails on 89b0689 (0 of each string present).
   - The behaviour the test protects still holds: no size above 10,000 is ever saved (B3: 10001 and 99999 are crossed, the server keeps 100).
   - Fix: update the test to assert the new cross ("10,000 people or fewer", nothing saved).
3. **Low: the calm note gives a wrong reason.** zc.js:69 always says "some signs cannot be used here, so they were left out". It also says this when:
   - the server only joined double spaces ("Hi  there" → "Hi there"; Completed and the note both show);
   - the server cut a prize at 80 characters (draw.ts:31).
   - A prize line of signs only is saved as an empty prize for that place ("Watch, , XXX…").
   - The field honestly shows the saved value and there is no false Completed, so this is wording only.
4. **Low (carried from audit A 8):** the pack-limit refusal (402 "Your pack allows up to N people…", worker.ts:2221) maps to no question. It shows only the top alert. Paid drafts only.
5. **Low / Info (pre-existing, same on d747ee4): a refused Save can be partly saved.**
   - PATCH settings (worker.ts:2227) commits before drawset is checked.
   - Lowering the size below the saved winners saves the new size while the page shows a refusal and a cross on winners (server 50 people / 80 winners).
   - It cannot be published that way, because Publish re-runs Save.
6. **Low (carried from audit A 10-12, by design or unchanged):**
   - A cross whose cause was fixed elsewhere stays until the next Save.
   - Completed is lost on refresh; step 6 never shows Completed.
   - `role="alert"` lines are re-announced on each repaint.
   - For the mode chips, focus goes to the first chip.
   - After a date cross, Time keeps Completed beside it (true per field).
7. **Info (pre-existing):**
   - A Co-host opening the console sees "Please tick the box to continue." and "Loading…" with no steps. That is tick-box wording against the no-tick-box rule; zc.js boot/load is unchanged by this branch.
   - Audit A item 13 (zc.js/zc.css cache, CSP inline style) is unchanged.

## First-audit findings: fixed / not fixed

| A# | Finding | Status at 89b0689 | Proof |
|---|---|---|---|
| 1 | false Completed on colour with no name | **Fixed**: colour has no Completed and is crossed when picked without a name. The fix brought in new finding 1 | builder T1, logic "brand null" = false |
| 2 | false Completed on -5 | **Fixed** | builder T2, B3 |
| 3 | Completed on values the server changed | **Fixed**: the field shows the kept value, with a note; Completed only on the kept value (note wording: finding 3) | builder T7, B6, logic |
| 4 | new draw refused first Save wipes answers | **Fixed** (S.fLoaded set; eid only after create; first Save sends everything) | builder T3, B8 |
| 5 | >30 days / after paid window not marked; new draw stuck on Loading | **Fixed** | builder T4, B9, logic |
| 6 | brand name / message refusals not marked | **Fixed** | builder T5, B8 |
| 7 | empty / 0 / abc / 2.7 / 99999 silently changed | **Fixed** (size and winners) | builder T2/T6, B3, B4 |
| 8 | "Email" regex over-match; pack limit unmapped | **Over-match fixed**; pack limit **not fixed** (Low) | logic |
| 9 | "undefined" under Mobile | **Fixed** | B7 (+352 621 123 → no "undefined") |
| 10 | cross clears without change / outlives fix | **Fixed** for chips (only on a real change); outliving now ends at the next Save (by design) | B5, builder T8, B9 |
| 11 | Completed lost on refresh; none for step 6 | Not changed (Low, by design) | B8 |
| 12 | no aria-invalid / describedby | **Fixed**; re-announce and mode-chip focus not changed (Low) | builder T2, B5 |
| 13 | info items | unchanged, pre-existing | - |

## worker.ts change (mobile message)
- One line: worker.ts:2043.
- It now appends `" " + why` only when `why` exists. No other behaviour changes: same status 400, same check order, same prefix text.
- Safe and minimal. `param-config` (193 pass), `cancel`, `you-voice` (same 1 known failure as base) are green otherwise.

## Other checks
- **Version 1.6.1 consistent:** version-stamp, version-standard, cache-versioning and mark139 all pass. CHANGELOG 1.6.1 entry updated for the fix round. No version file changed in the fix round.
- **Wording:**
  - New strings: "Please type the number of people as a whole number, 1 or more, for example 100."; "Please choose 10,000 people or fewer." + BIGGER; "Please type the number of winners as a whole number, 1 or more."; "Add the company name to use this colour."; the two notes.
  - No address. India-only rule respected. No "free" wording (only the existing "Free up to 10 people" button). No tick boxes added.
  - wording-guard, no-address and owner-claims pass.
- **Accessibility:**
  - Words, not colour only.
  - aria-invalid + aria-describedby on wrong inputs and chip groups (role=group); notes use role=status.
  - Focus moves to the crossed control (B5, B7).
  - Contrast as in audit A (pass).
- **Regression (36 files, `--isolate`).** Failures:
  - Log in/checkout → home and console (known);
  - brochure round 3 (known);
  - go-live CSP ×4 (known);
  - you-voice server words ×1 (known; re-run on d747ee4: same failure);
  - **cups-same-amounts ×1 (new, caused by this branch: finding 2)**.
  - All else passes, including question-marks.test.ts 10/10.

## What to fix to pass
1. Finding 1: let the organizer go on with no brand after a colour was tapped, without ever showing a false Completed on the colour. Add a probe for each: (a) remove a saved brand; (b) a new draw with a colour tapped then no brand, then Publish.
2. Finding 2: update the stale cups-same-amounts test to the new cross behaviour.
3. Optional (Low): fix the note wording for space or length changes.
