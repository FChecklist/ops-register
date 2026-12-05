AUDIT: FAIL
# Corporate Lucky Draw 1.6.1: question marks audit, auditor D (independent), commit c27ee9b

- Repo FChecklist/corporate-luckydraw, branch luckydraw-question-marks, head **c27ee9b** (fix round 3 after audit C). Base d747ee4 (1.6.0, live).
- Method:
  - Read audits A, B and C, `git diff 435d8f6 c27ee9b`, `git diff d747ee4 c27ee9b` and all of `apps/web/public/zc.js` at c27ee9b. Read the server refusals the steps can reach (`validateCfg` brand/name, packages/beacon/src/config.ts:234-247; `checkDrawSettings` and `cleanPrize`, apps/edge/src/draw.ts:31-44).
  - **Function probes (page harness, real zc.js + control.js + consent.js, real Worker):** 15 probe tests in `zz-audit-qmE.test.ts` (11) and `zz-audit-qmE2.test.ts` (4), about 45 sub-step × combination runs, as Organizer and Host.
  - **Logic smoke (separate):** `qField`, `qReason`, `qNorm`, `keptOf`, `qDone` and the real `save()` client checks, lifted out of zc.js and run alone (`zz-audit-logicE.test.ts`): 10 `qReason` cases, 11 save-check rows, 13 server messages.
  - **Regression:** 26 test files, `bun test --isolate`, 2-4 files at a time, free RAM checked before each batch (never under 700 MB when run).
- Probe files lived only in `C:\ct\ld-audE` (detached worktree). Nothing committed or pushed. Worktree and junctions removed at the end. `C:\ct\ldqm` not touched (node_modules junctioned read-only).

## Verdict basis
FAIL, for one real defect against the owner rule "never a false Completed" (finding 1, Medium). It is not new in round 3 (the code path is the same since 53da43b) and was missed by audits A-C, but it is in the 1.6.1 feature itself.

- After a Save or Publish that the server refused **after part of it was already saved** (Publish refused on the e-mail after `save()` went through; or Next refused at `drawset` after `PATCH settings` went through), the page keeps the old server summary (`S.sum`).
- If the person then types an answer back to what it was at the last good Save, that question shows **"✓ Completed" while the server holds the other value**. Proven on name, size and brand name (probes F1-F4).
- Example (F1): name saved "Annual" (Completed). Changed to "Bonus". Publish refused for the e-mail (the server now has "Bonus"). Name typed back to "Annual": Completed shows; server name is "Bonus". If the person leaves now, the page told them a value is kept that is not.

Everything else asked for holds at c27ee9b:
- Audit C finding 1 (colour shown but not kept, silent drop) is **fixed**: the colour row always showed what the server keeps in every brand permutation tried; a colour with no name is always crossed (never dropped silently); a name with "No colour" is crossed; removing a saved brand shows "No colour" and "Brand removed.".
- Audit C findings 2-7 are fixed. No regression: every test failure seen is on the known pre-existing list.

## Checks table (Organizer unless said)

Key: OK = correct; FALSE OK = Completed on a value the server does not hold; SILENT = incomplete entry saved without mark/note.

| # | Step / question | Combination | Result | Proof |
|---|---|---|---|---|
| 1 | 5 Colour | new draw, nothing tapped | "No colour" shown (one chip on) | R3-1, E4 |
| 2 | 5 Colour | new draw, red, "A" typed and erased, Save | OK cross "Add the company name to use this colour.", focus f-bn, typing the name clears it | R3-1 (re-run) |
| 3 | 5 Colour | new draw, name only, Save | OK cross "Choose a colour for the company name."; a colour tap clears it; Save → Completed on both | E4 |
| 4 | 5 Colour | saved Acme/red, erase name, retype "Acme" | row shows No colour; Save crossed "Choose a colour…", focus on the first colour swatch (not "No colour"); server unchanged Acme/red; tap red → Save → Completed both | E1 (finding 3) |
| 5 | 5 Colour | saved Acme/red, tap blue, erase name | No colour shown at once; Save → server brand null, "Brand removed.", no Completed on colour; refresh shows No colour | E2 |
| 6 | 5 Colour | saved Acme/red, erase name, re-tap red, Save | OK cross (not silent), focus f-bn, "5 Brand and Breaks ✗ 1 to recheck"; name Beta clears cross and head; Save → Beta/red, Completed both; Save twice still Completed | E3 |
| 7 | 5 Colour | colour, no name, Publish from step 6 | OK refused, step 5 opens, focus f-bn; name typed → publishes | E5 |
| 8 | 5 Colour | saved brand, erase name, Publish | publishes, server brand null (no note: page goes to game-day view; Info) | E6 |
| 9 | 5 + 4 | brand erased + winners 200, Save | winners crossed; server brand already null (partial save); row No colour, no Completed; fix → "Brand removed." | E7 |
| 10 | 5 + 6 | brand added, Publish refused (e-mail), then name erased | colour stays red (stale summary), Save → cross (not silent); No colour → saved null but **no "Brand removed."** (finding 2) | E8 |
| 11 | 5 Brand name | `<>` + colour | OK brandName crossed "The brand name is 1 to 40 characters." | E9 |
| 12 | 5 Brand name | `<A>` + colour | saved "A", note "some signs…", Completed on name and colour | E9 |
| 13 | Host | erase name + colour → cross; No colour → saved null | OK | E11 |
| 14 | 1,2,3,4,5 | each answer retyped after Save (name, size, time, date, winners, prizes, brand name, message) | Completed → gone at once on all 8; still gone after a repaint | E10 |
| 15 | 1 Name | changed, Publish refused after save(), typed back | **FALSE OK** (finding 1) | F1 |
| 16 | 1 Name | changed + winners 200, Next refused at drawset, typed back | **FALSE OK** | F2 |
| 17 | 2 Size | chip 50 + winners 80 refused (size saved 50), chip 100 again | **FALSE OK** on 100, server 50 | F3 |
| 18 | 5 Brand name | Beta saved by refused Publish, typed back Acme | **FALSE OK**, server Beta | F4 |
| 19 | all | builder suite question-marks.test.ts (incl. R3-1..R3-6) | 23 pass | regression |
| 20 | logic | save() matrix: empty/empty passes; ""/colour → ADD_NAME; name/"" → Choose a colour; name/colour passes; `<>`/colour passes to server; size abc/10001, winners "", prize `<<>>`, empty day/time each crossed; two errors at once both listed | as intended | logicE |
| 21 | logic | qField: brand name, message, prizes, winners ×2, email, phone, 30-days, pack, start time → right question; brand colour list / "needs a name and a colour" / Co-host words → "" (top alert only, unreachable from chips) | 0 mismatches | logicE |
| 22 | logic | qReason: "Hi  there" spaces; "Hi  <there>" spaces and signs; AT&T signs; 70 A's cut to 60; "<"+70 A's signs and cut; 90-char prize cut to 80; prize with space at 80 → "cut to 79 characters" (finding 4) | all reasons true except the 79 wording | logicE |

Counts: 22 table rows (about 45 page runs); 15 probe tests (11 pass, 4 fail = finding 1); logic 34 cases; regression 26 files.

## Findings

1. **Medium (FAIL): false Completed after a partly saved, refused Save/Publish.**
   - Where: `failSave` (zc.js:51-60) reloads the summary only when `!S.sum`; the Publish path (zc.js:345-355) runs `save()` (which commits PATCH settings and drawset) then `publish`, and on a refusal never refreshes `S.sum`. Next also commits `PATCH settings` before `drawset` can refuse (worker, pre-existing, audit B 5). `qDone` (zc.js:150) then compares against the stale `keptOf` and the old `fBase`.
   - What happens: an answer changed and saved by the refused attempt, then typed back to its old value, shows "✓ Completed" although the server keeps the changed value (F1 name, F2 name, F3 size 100 vs server 50, F4 brand name Acme vs server Beta).
   - What should happen: never Completed on a value the server does not hold. E.g. in `failSave`, when the refusal came from the server (no `e.all`), re-read `/summary` into `S.sum` (without rebuilding `S.f`) before painting; or clear `S.done` for the steps whose answers differ from the fresh summary. Add probes F1-F4.
2. **Low: "Brand removed." missing after a refused Publish.** A brand saved by Publish's `save()` (Publish then refused) is not in the stale `S.sum`, so erasing the name does not switch the row to No colour (a Save crosses it instead — not silent), and the later removal shows no "Brand removed." (`hadBrand` read from the stale summary). Fixed by the same summary refresh as finding 1. Proof E8.
3. **Low (UX): erasing a saved brand name to retype it drops the chosen colour.** Backspacing the whole name sets the row to No colour; retyping the same name then needs the colour picked again (Save crosses "Choose a colour…"; focus goes to a swatch). Visible and marked, never silent or blocking a correct entry. Proof E1.
4. **Low (wording): a prize cut at 80 characters whose 80th character was a space is reported "cut to 79 characters".** `keptOf` now trims the kept line, so the length shown is 79. True of the shown text, odd against the 80 limit. Completed now shows (audit C 4 fixed).
5. **Info: removing the brand at Publish gives no "Brand removed." line** (the page moves to the game-day view). Server is correct.
6. **Info (carried, pre-existing/by design):** Completed lost on refresh, none on step 6, none for "No colour"/optional empty answers; `role="alert"` re-announce; colour swatches have no `aria-pressed` ("No colour" has it); zc.js/zc.css cache and inline-style CSP; Co-host page "Loading…" with no accept action on this site; tick-box words elsewhere (consent.ts, site.js, google.js).

## Earlier findings: fixed / not fixed

| # | Finding | Status at c27ee9b | Proof |
|---|---|---|---|
| A1 | false Completed on colour with no name | Fixed | E2, E4, R3-1 |
| A2 | false Completed on -5 | Fixed | builder A2, logic |
| A3 | Completed on server-changed values | Fixed (note + kept value) | E9, builder A7 |
| A4 | refused first Save of a new draw wiped answers | Fixed | builder A3 |
| A5 | >30 days / paid window unmarked; Loading stuck | Fixed | builder A4, logic |
| A6 | brand name / message refusals unmarked | Fixed | E9, builder A5 |
| A7 | empty/0/abc/2.7/99999 changed silently | Fixed | logic matrix, builder |
| A8 | Email regex over-match; pack limit | Fixed / mapped (unreachable in steps) | logic |
| A9 | "undefined" under Mobile | Fixed | builder |
| A10 | cross clears without change / outlives fix | Fixed (chips change-only; ADD_NAME cross now clears on typing the name) | E3 |
| A11 | Completed lost on refresh; none on step 6 | Not changed (Low, by design) | - |
| A12 | aria-invalid / describedby | Fixed | builder |
| A13 | info items | Unchanged, pre-existing | - |
| B1 | colour flag never resets (cannot remove brand / publish) | Fixed (flag removed; No colour; erase name removes) | E2, E6, E11 |
| B2 | stale cups-same-amounts test | Fixed (passes) | regression |
| B3 | note gives wrong reason | Fixed (all reasons listed) | logic, R3-5 |
| B4 | pack limit unmapped | Mapped; unreachable in steps | logic |
| B5 | partial save on refusal | **Not fixed (pre-existing)** — and its UI consequence is finding 1 | F2, F3, E7 |
| B6 | carried lows | Unchanged | - |
| B7 | Co-host tick-box words | Fixed in worker.ts | consent tests |
| C1 | colour shown but not kept; silent drop | **Fixed** | rows 1-10 |
| C2 | focus to "No colour" after colour cross | Fixed (name for ADD_NAME; first swatch for "Choose a colour") | E1, E3, E5 |
| C3 | colour cross stays after typing the name | Fixed | E3, R3-1 |
| C4 | 80-char prize ending in space: no Completed | Fixed (wording nit, finding 4) | R3-4, logic |
| C5 | qReason names one reason only | Fixed | logic, R3-5 |
| C6 | "payment covers up to" dead pattern | Removed | diff |
| C7 | TOO_FAR JSDoc misplaced | Fixed | R3-6 |
| C8-9 | Info / carried | Unchanged | - |

## Other checks
- **Version 1.6.1 consistent:** version.json, package.json, CHANGELOG, KNOWLEDGE.md, releases.json, site-shell.gen.ts; "Version 1.6.1" in all 22 page footers, no 1.6.0 left. version-stamp, version-standard, cache-versioning, mark139 pass. Round 3 touches no version file; CHANGELOG 1.6.1 line updated for rounds B and C.
- **worker.ts (round 3):** comment move only (JSDoc back above TOO_FAR). No behaviour change.
- **Wording:** new/changed strings "No colour", "Brand removed.", "Choose a colour for the company name.", "Add the company name to use this colour.", note reasons joined with "and". Plain, you-voice, no address, India-only rule respected, no "free" added, no tick box. wording-guard, no-address, owner-claims, partner-notice pass.
- **Accessibility:** words not colour only; aria-invalid/describedby on the colour group; focus now goes to the control that fixes the cross; "No colour" has aria-pressed (swatches still do not: Info).
- **Behaviour change to note (intended by owner rule):** a brand name typed with no colour chosen is now refused with a cross (1.6.0 saved it with the default colour). The builder updated its own tests accordingly; branding/brand-ticket/param-config pass (234).
- **Regression (26 files, `--isolate`):** question-marks (23), cups-same-amounts, console-voice, consent, you-voice, wording-guard, version-stamp, version-standard, cache-versioning, mark139, no-address, owner-claims, partner-notice, releases, setup-choices, console-free-arrival, id-invite-pages, customer-text-1-6-0, games-standard-1-6-0, go-live, branding, brand-ticket, param-config, people, consent-pages. Failures, all known pre-existing: Log in/checkout → home and console ×1; brochure round 3 ×1; go-live CSP ×4; you-voice server words ×1. No new failure.

## What to fix to pass
1. Finding 1: after any server refusal of Save or Publish, refresh `S.sum` from `/summary` (keeping the person's form) so `keptOf` is current, and make sure no question whose kept value differs shows Completed. Add probes for F1-F4 (each: Completed must not show, or the server must hold the shown value). This also fixes finding 2.
2. Optional (Low): keep the chosen colour while a saved brand name is only being retyped (e.g. reset to No colour only at Save time when the name is still empty, with "Brand removed."); report the 80 limit in the cut note.
