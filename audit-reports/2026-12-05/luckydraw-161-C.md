AUDIT: FAIL
# Corporate Lucky Draw 1.6.1: question marks audit, auditor C (independent), commit 435d8f6

- Repo FChecklist/corporate-luckydraw, branch luckydraw-question-marks, head **435d8f6** (fix round 2 after audit B). Base d747ee4 (1.6.0, live).
- Method:
  - Read audits A and B, `git diff 89b0689 435d8f6`, `git diff d747ee4 435d8f6`, and all of `apps/web/public/zc.js`.
  - Read the server refusals the six steps can reach: `PATCH settings` (worker.ts:2200-2229), `validateCfg` brand/opening/name (packages/beacon/src/config.ts:234-276), `checkDrawSettings` (draw.ts:34-45), `publish` (worker.ts:2041-2046), Co-host K5 gates (worker.ts:957, 967).
  - **Function probes:** 20 page-harness probe tests (real zc.js + control.js + consent.js, real Worker, in-memory DB) as Organizer, Host and Co-host. They covered about 60 sub-step × combination runs.
  - **Logic smoke:** the real `qField`, `qReason`, `qNorm`, `keptOf` and save() client-check source, lifted out of zc.js. Run over 29 server/client messages, 2 day/time cases, 8 `qReason` cases and a 15-row save-check matrix (brand × colour × "No colour" × prizes × size × winners).
  - **Regression:** 34 test files with `bun test --isolate`, 3-4 files at a time, with a free-RAM check before each batch (a batch was skipped and re-run later whenever free RAM was under 700 MB).
- Probe files: `apps/web/test/zz-audit-qmD.test.ts`, `zz-audit-qmD2.test.ts` and `zz-audit-logicD.test.ts`. They lived in the audit worktree `C:\ct\ld-audD` only. Nothing was committed or pushed. The worktree and its junctions were removed at the end. The builder worktree `C:\ct\ldqm` was not touched (only its node_modules were junctioned, read-only).

## Verdict basis
FAIL, for one real defect against the owner rule (finding 1, Medium):
- A brand colour the person chose, left with an empty company name, can still be **saved silently** as "no brand". There is no cross and no note, and the colour stays shown as chosen.
- This happens when the name was typed and then erased (on a new draw too, where there was no saved brand to remove).
- It contradicts the owner rule ("a wrong or incomplete entry must never save silently"). It also contradicts this round's own CHANGELOG line: "a chosen colour with an empty name is still marked".
- More generally, the colour row can show a colour as chosen while the server keeps no brand: after the name is emptied, after a refresh, and on every new draw before any tap. That happens although a "No colour" choice now exists and is the true answer.

Everything else the owner asked for holds:
- No false Completed was found anywhere.
- Every audit-B finding is fixed: the colour no longer blocks Save or Publish, the stale test is updated, the notes give real reasons, and the Co-host words have no tick box.
- No regression in the tests. Every failure seen is on the known pre-existing list.

## Table: sub-step × combination (Organizer unless said)

Key: OK = correct mark; SILENT = an incomplete entry saved with no mark or note; FALSE OK = Completed on a value not kept (none found).

| # | Step / question | Combination | Result | Proof |
|---|---|---|---|---|
| 1 | 1 Name | normal; new draw, typed before the first Save from step 5 | OK Completed on step 1 after the save | D12 |
| 2 | 1 Name | tabs / double spaces "Annual\t\tday" | saved "Annual day", note "extra spaces were joined", Completed on the kept value | D11d |
| 3 | 1 Name | `<<>>` | note "Not saved…", no Completed (builder T7) | builder |
| 4 | 2 Size | 0 then chip 100 | cross cleared by the chip (value changed), saved 100 | D13 |
| 5 | 2 Size | -5/abc/0/empty, 10001/99999, " 50 ", 1e3 | OK cross / saved as in audit B (logic matrix confirms) | builder, logic |
| 6 | 2 Size | pack limit 402 | maps to cap (logic); **not reachable in the steps**: a game with a pack is not a draft, so the page shows the game-day view | D9, logic |
| 7 | 3 Time | today 09:00 (past) | OK time crossed "Pick a start time in the future.", focus f-time | E5 |
| 8 | 3 Time | emptied | OK time crossed "Pick the date and time of the draw." | E5b |
| 9 | 3 Date | >30 days, after paid window | maps to day (logic); builder T4 | logic |
| 10 | 3 any | refresh after a cross | no marks at all (not false) | E5 |
| 11 | 4 Winners | abc + colour without name, Publish from step 6 | OK both crossed; step 4 opens, "4 Prizes ✗ 1 to recheck" and "5 Brand and Breaks ✗ 1 to recheck", focus f-winners | D6 |
| 12 | 4 Prizes | a line of only a backtick | OK crossed "…a line of signs alone cannot be saved." | D10a |
| 13 | 4 Prizes | `<Watch>`, `&&&`, blank and space-only lines, a 90-character line with a space at 80 | saved "Watch, &&&, A…A␠". Note: "some signs cannot be used here, so they were left out; it was cut to 80 characters" (true). No Completed on the first save (kept value ends in a space; finding 4). Completed after the next Save | D10b-d |
| 14 | 5 Brand name | `McDonald's` | saved "McDonalds", note "some signs…", Completed on name and colour | D11a |
| 15 | 5 Brand name | "Big   Co" | note "extra spaces were joined" | D11b |
| 16 | 5 Message | `<A` | OK message crossed "Give each brand moment a short message or title." | D11c |
| 17 | 5 Colour | saved Acme/red, tap No colour, Save | OK crossed "Choose a colour for the company name."; server keeps Acme/red. Focus lands on the "No colour" chip (finding 2) | D1 |
| 18 | 5 Colour | then tap red again, Save | OK saved; Completed on colour and name | D1 |
| 19 | 5 Colour | red picked, no name, Save | OK crossed "Add the company name to use this colour." Focus on the "No colour" chip (finding 2) | D5, R2-1d |
| 20 | 5 Colour | after that cross, type the name | the colour cross stays until Save (finding 3); Save → saved Acme/purple, Completed on both, also after Save twice; refresh shows purple, no mark | D5 |
| 21 | 5 Colour | No colour, then name, then a colour | OK saved Acme/orange, Completed | E4 |
| 22 | 5 Colour | saved brand, name emptied, then a **different** colour | OK crossed "Add the company name…" | E3 |
| 23 | 5 Colour | new draw, tap red, type "A" and erase it, Save | **SILENT**: saved, no cross, no note; server brand null; red still shown as chosen (finding 1) | D2 |
| 24 | 5 Colour | saved Acme/red, tap blue, empty the name, Save | brand removed (intended), **but blue stays shown as chosen**, no note (finding 1) | E1 |
| 25 | 5 Colour | saved Acme/red, empty the name, re-tap the same red, Save | brand removed silently; red shown as chosen; after refresh #0B3D91 is shown as chosen, "No colour" not selected (finding 1) | D3 |
| 26 | 5 Colour | new draw, nothing tapped, Save | brand null (correct, no Completed), but #0B3D91 is shown as chosen and "No colour" is not (finding 1) | E2 |
| 27 | 5 Colour | new draw, red tapped then No colour, Publish | publishes (builder R2-1c) | builder |
| 28 | 5 Brand | new draw, name + colour, first Save from step 5 | saved Acme/#AD1457, Completed on both | D12 |
| 29 | 6 E-mail + mobile | nope + 12 | e-mail crossed, focus f-email; then mobile crossed "…That is too short for a mobile number." (no "undefined"); then publishes | E6 |
| 30 | Host | colour without name → cross; No colour + empty name → saved; role pill "Host" | OK | D7 |
| 31 | Co-host | before accepting | page: "Welcome! Your Co-host role just needs to be accepted first. Once it is, this page opens for you." + "Loading…". No tick box | D8 |
| 32 | Co-host | after accepting | "A Co-host can invite people and pay. Ask the Organizer or a Host for anything else." + "Loading…" (unchanged boot/load; Info) | D8 |
| 33 | any | 29 server/client messages through `qField` | 0 mismatches against the question each is about. Unmapped (top alert only): colour-list / "needs a name and a colour" (unreachable from the chips), id-kind lock, game started, busy, network, deny, Co-host words, tick box | logic |

Save-check matrix (logic, real source):

| brand name | colour | picked | result |
|---|---|---|---|
| empty | default | no | passes, brand null |
| empty | red | yes | "Add the company name to use this colour." |
| empty | No colour | - | passes |
| Acme | No colour | - | "Choose a colour for the company name." (server requires a colour, config.ts:244, so this never blocks a save the server would take) |
| Acme | red / default | any | passes |

Counts:
- 33 table rows (about 60 page runs) and 20 probe tests, all run.
- 29 messages, 8 reasons and 15 check rows in the logic smoke.
- 34 regression files.

## Findings

1. **Medium (FAIL): a chosen colour with an empty name can save silently, and the colour row can show a colour the server does not keep.**
   - Where:
     - zc.js:326: any input that leaves `f-bn` empty sets `S.f.colorPicked = false`, with no condition that a saved brand existed. The shown `brandColor` stays as it was.
     - zc.js:248: the check needs `colorPicked`.
     - zc.js:260: sends `brand: null`.
     - zc.js:96: `formFromSum` shows `COLORS[0]` as chosen when the server has no brand.
     - zc.js:174: "No colour" is "on" only when `brandColor` is empty.
   - What happens:
     - (a) On a new draw, the person taps red, starts the name, erases it, and presses Save. It goes through with no cross and no note. The server keeps no brand, but the red chip stays selected. Step 6 does not mention the brand (D2).
     - (b) With a saved brand, the person taps another colour and empties the name. The brand is removed (intended), but the new colour stays shown as chosen (E1, D3).
     - (c) After a refresh, or on any new draw, the first colour is shown as chosen while nothing is saved, and "No colour" is not selected (D3, E2).
   - No false Completed appears in any of these (keptOf returns null), but the owner rule "never save silently" is broken in (a), and in (a)-(c) the shown answer is not what the server kept.
   - What should happen: whenever the page will save "no brand", the colour row shows "No colour".
     - Emptying the name could set `brandColor = ""` too.
     - `formFromSum` could use `""` when the server has no brand.
     - Or, if the colour is to be kept on screen, a note under it after Save, such as "No brand saved: a colour needs a company name."
     - Then (a) is either marked or visibly "No colour". (A name with "No colour" already asks for a colour, so a correct save is never blocked.)
   - Proof: probes D2, D3, E1, E2 (see table rows 23-26).
2. **Low (a11y): after a colour cross, focus goes to the "No colour" chip.**
   - Cause: `qFocus` (zc.js:163) picks the first button in the group, which is now "No colour".
   - For "Add the company name to use this colour." the control to fix is the name field. Pressing Enter or Space on the focused chip chooses "No colour", which drops the colour.
   - For "Choose a colour…" focus lands on the one choice that keeps the error.
   - Proof: D1 (focus = "No colour"), D5.
3. **Low: the colour cross stays after the person types the name it asks for.**
   - Typing in `f-bn` clears only the brandName mark; the brandColor cross goes at the next Save (D5).
   - This is the same class as audit B's carried item, but here the cross's own instruction was followed.
4. **Low: a prize cut at 80 characters that ends in a space gets no Completed after the first Save.**
   - Cause: `cleanPrize` trims before `slice(0, 80)` (draw.ts:31), so the kept text can end in a space. `qNorm` trims each line, so `qDone` never matches.
   - The note and its reason are right, and there is no false Completed. The next Save sends the trimmed line and Completed shows (D10b-d).
5. **Low (wording): `qReason` names only one reason when both happened.**
   - "Hi  <there>" → "some signs…" (spaces also joined).
   - A demo name prefix would read as "some signs…"; this is unreachable in the steps.
   - Logic smoke.
6. **Info: the paid-pack size refusal is now mapped to the size question, but it cannot be reached in the six steps.**
   - A game with a pack is not a draft, and the page shows the game-day view (D9).
   - The extra pattern "payment covers up to" matches no server text.
   - Harmless; the CHANGELOG line overstates it.
7. **Info: the doc comment for TOO_FAR now sits above `COHOST_ACCEPT_FIRST`.** The new const was inserted between the JSDoc and its const (worker.ts:278-281). Cosmetic.
8. **Info (pre-existing, outside this branch's change):**
   - The Co-host page stays on "Loading…" before and after accepting. No page in `apps/web/public` calls `/api/org/role/accept`, so "Once it is, this page opens for you" has no action on this site.
   - "Please tick the box to continue." still comes from consent.ts:41 (K1/K2/K5 accept route) and site.js:141/192 and google.js:50. guide.js:130 matches it.
   - The R2-7 test guards worker.ts only.
9. **Carried Low/Info (unchanged, by design or pre-existing):**
   - Completed is lost on refresh, and step 6 never shows Completed.
   - Mode chips focus the first chip.
   - `role="alert"` lines are re-announced on repaint.
   - A refused Save can be partly saved (audit B 5).
   - zc.js/zc.css cache and the inline-style CSP (audit A 13).
   - Colour swatch buttons have no `aria-pressed` (the new "No colour" chip has it).

## Earlier findings: fixed / not fixed

| # | Finding | Status at 435d8f6 | Proof |
|---|---|---|---|
| A1 | false Completed on colour with no name | Fixed (no Completed on colour without a kept brand) | D2, E2, logic |
| A2 | false Completed on -5 | Fixed | builder T2, logic |
| A3 | Completed on server-changed values | Fixed; notes show the kept value | D11, D10 |
| A4 | new draw: refused first Save wiped answers | Fixed | D12, builder T3 |
| A5 | >30 days / paid window unmarked; Loading stuck | Fixed | builder T4, logic |
| A6 | brand name / message refusals unmarked | Fixed | D11c, builder T5 |
| A7 | empty/0/abc/2.7/99999 changed silently | Fixed | logic matrix, builder T2/T6, R2-2 |
| A8 | Email regex over-match; pack limit unmapped | Over-match fixed; pack mapped (unreachable in the steps, Info 6) | logic, D9 |
| A9 | "undefined" under Mobile | Fixed | E6b |
| A10 | cross clears without change / outlives fix | Fixed for chips; outliving ends at next Save (by design); see finding 3 | D13, D5 |
| A11 | Completed lost on refresh; none on step 6 | Not changed (Low, by design) | E5, D5 |
| A12 | aria-invalid / describedby | Fixed; new focus nit (finding 2) | D1 |
| A13 | info items | Unchanged, pre-existing | - |
| B1 | colour flag never resets; cannot remove brand / cannot publish | **Fixed**: No colour, name-emptying and Save reset it. Save and Publish go through (D1, D6, D7, E4, R2-1a/b/c). The reset is too broad (finding 1) | D1, D6, E1 |
| B2 | stale cups-same-amounts test | Fixed (passes; now asserts the cross and no `Math.min(MAX_SIZE`) | regression |
| B3 | note gives wrong reason | Fixed (spaces / cut / signs, per prize line); mixed-case nit (finding 5) | D10, D11, R2-3 |
| B4 | pack limit unmapped | Mapped; unreachable in steps (Info 6) | D9 |
| B5 | partial save on refusal | Unchanged, pre-existing | - |
| B6 | carried lows | Unchanged | - |
| B7 | Co-host "Please tick the box" | Fixed for the Co-host gates in worker.ts (D8); other tick-box words remain elsewhere (Info 8) | D8 |

## worker.ts change
- Two Co-host K5 gates (worker.ts:957, 967) now return `COHOST_ACCEPT_FIRST`. Code, kind, version and status 400 are unchanged.
- consent.test.ts updated to match.
- consent, you-voice (the same 1 known failure as base: consent text "I agree…") and wording-guard pass otherwise.
- The words use the you-voice and passive form. No "we/our/us", no tick box, no address.

## Other checks
- **Version 1.6.1 consistent:**
  - "Version 1.6.1" in all 22 page footers + site-shell.gen.ts.
  - version-standard, cache-versioning and mark139 pass.
  - version-stamp P12 (real build) failed once while free RAM was about 700 MB, then passed alone (4/4), with `bun pages/build.mjs` exit 0. That is environment, not the branch.
  - The round-2 diff touches no version file; the CHANGELOG 1.6.1 entry describes round 2.
- **Wording:**
  - New strings: "No colour", "Choose a colour for the company name.", "Please write each prize in letters or numbers: a line of signs alone cannot be saved.", the three note reasons, and the Co-host line.
  - India-only, no address and no free wording (only the existing "Free up to 10 people" button). No tick boxes in anything this branch changed.
  - no-address, owner-claims, wording-guard and partner-notice pass.
- **Accessibility:**
  - Words are shown, not colour only.
  - The "No colour" chip has `aria-pressed`.
  - aria-invalid and describedby work on the colour group (role=group).
  - There is a focus nit (finding 2).
- **Regression (34 files, `--isolate`):** question-marks (all 17 pass), cups-same-amounts, console-voice, consent, you-voice, wording-guard, version-stamp, version-standard, cache-versioning, mark139, no-address, owner-claims, partner-notice, releases, setup-choices, console-free-arrival, id-invite-pages, customer-text-1-6-0, games-standard-1-6-0, guide, go-live, branding, brand-ticket, param-config, clone, hostlink, terms, demo-pages, stop-control, consent-pages, no-bingo-phrases, worker, people, ai-link. Failures, all known and pre-existing:
  - Log in/checkout → home and console ×1;
  - brochure round 3 ×1;
  - go-live CSP ×4;
  - you-voice server words ×1.
  - No new failure.

## What to fix to pass
1. Finding 1: make the colour row always show what will be kept.
   - When the name is emptied, also set the colour to "No colour".
   - Show "No colour" when the server has no brand (`formFromSum`), or else note after Save that no brand was saved.
   - Add probes for D2, E1 and E2: after Save, `on` = "No colour" (or the note is shown), and the server brand is null.
2. Optional (Low): focus the name field for "Add the company name…", and a colour swatch (not "No colour") for "Choose a colour…". Clear the colour cross when a name is typed.
