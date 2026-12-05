AUDIT: FAIL
# Corporate Lucky Draw 1.6.1: question marks audit, auditor A (independent)

- Repo FChecklist/corporate-luckydraw, branch luckydraw-question-marks, commit **53da43b**. Compared with base d747ee4 (1.6.0, live).
- Method:
  - Read the whole diff and all of `apps/web/public/zc.js`.
  - Listed every client check (`readStep`, `save`) and every server refusal the six steps can reach: `POST /api/z`, `PATCH settings` (worker.ts:2198-2225), `validateCfg` (packages/beacon/src/config.ts), `drawset` (`checkDrawSettings`, draw.ts:34-45) and `publish` (worker.ts:2020-2044).
  - Ran 20 function probes through the repo's own page harness, against the real Worker.
  - Ran 2 logic probes: `qField` over 32 real messages plus 4 day/time cases, and the `qDone` truth table.
  - Ran the regression files touching zc.js, versions and footers: 52 files.
  - Re-ran the site generator and compared footers.
- Probe file: `apps/web/test/zz-audit-qm.test.ts`, in the audit worktree only. It was not committed, and the worktree was removed afterwards.

## Verdict basis
This is FAIL against the stated criteria:
- **A false Completed shows** (findings 1, 2, 3).
- **A mark lands on a question whose shown answer is not the wrong one, and the person's entries are wiped** (finding 4).
- **Wrong entries are refused (or saved) with no mark on the question** (findings 5, 6, 7, 8).

What works:
- The core path the builder tested works: the right question is crossed, the step opens, focus moves, "N to recheck" shows, and the cross clears when the answer is typed again.
- No test regressed. Every failure seen also fails on d747ee4.

## Table: sub-step × combination

Key: OK = correct mark / no wrong mark; NO MARK = refused or silently changed with no mark; FALSE OK = Completed on a value that was not saved as shown; WRONG Q = mark on the wrong question or a wiped answer.

| # | Step / question | Combination | Client / server check | Result |
|---|---|---|---|---|
| 1 | 1 Game / Name | empty | none (optional) | no mark ever (neither Completed nor cross). Acceptable |
| 2 | 1 Name | `<<>>` | server strips `<>` and deletes the name | **FALSE OK**: Completed on `<<>>`, server name = none (P9) |
| 3 | 1 Name | normal, saved | - | OK Completed (builder test + P16) |
| 4 | 1 Name | reload after Save | - | no Completed after refresh (state not read from server) (P16) |
| 5 | 2 People / cap | chip 10..10000 | - | OK |
| 6 | 2 cap | typed `-5` | readStep keeps -5; save sends `max(1,…)`=1 | **FALSE OK**: Completed beside field showing -5, server limit 1 (P2) |
| 7 | 2 cap | typed `abc` / `0` / empty | readStep falls back to old cap | **NO MARK**: silently reverts, "Saved." (P3b) |
| 8 | 2 cap | typed 99999 (maxlength 5) | clamped to 10000 | silently clamped; field then shows 10000. No mark |
| 9 | 2 cap | below the IDs already listed, Save pressed on step 4 | server 409 "limit cannot be lower…" | OK: cap crossed, step 2 opens, focus f-cap, "2 People ✗ 1 to recheck" (P13) |
| 10 | 2 cap | after cross, click the **same** chip again (no change) | qClear on click | cross clears although answer unchanged (P13) |
| 11 | 2 cap | pack limit (402 "Your pack allows up to…") | server | NO MARK (qField ""). Only for a paid draft, rare |
| 12 | 2 ID list (paste/upload) | empty / invalid IDs | client + server | no question mark at all (top alert / note only) |
| 13 | 2 Host / Co-host name, e-mail, mobile | wrong e-mail / mobile | server | no question mark (top alert only, `S.err`) |
| 14 | 3 Time / Date | empty | client fieldErr("day") | OK day crossed (builder test) |
| 15 | 3 Date | in the past | server "Pick a start time in the future." | OK day crossed, focus f-day (P10a) |
| 16 | 3 Time | today, past time | same message | OK time crossed (P10b) |
| 17 | 3 Time | empty | client fieldErr("time") | OK (P10c) |
| 18 | 3 Date | 40 days ahead, existing draft | server TOO_FAR "…at most 30 days ahead…" | **NO MARK**: top alert only, step not opened (P4) |
| 19 | 3 Date | 40 days ahead, **new** draw (first Save) | server TOO_FAR on create | **NO MARK and page stuck on "Loading…"**: steps vanish (P7). Pre-existing flow, unmarked |
| 20 | 3 Date | after paid window | AFTER_PAID_WINDOW "Pick a date on or before…" | NO MARK (logic) |
| 21 | 3 Date/Time | cross on Time, fixed by changing Date | qClear only for changed key | cross on Time stays until next Save |
| 22 | 3 Mode | chips | server mode error unreachable from UI; regex maps it | OK (logic) |
| 23 | 4 Prizes / winners | 200 with cap 100 | server "more winners than…" | OK (builder test); stays crossed after cap raised on step 2 (P15) |
| 24 | 4 winners | `-3` | server "whole number, 1 or more" | OK winners crossed (P11) |
| 25 | 4 winners | 1001 | server "up to 1000 winners" | OK (logic) |
| 26 | 4 winners | empty / `0` / `abc` | readStep `|| 1` | **NO MARK**: saved as 1, Completed (P3) |
| 27 | 4 winners | `2.7` | floor → 2 | silently changed |
| 28 | 4 prizes | more prizes than winners | server | OK prizes crossed, focus f-prizes (P12) |
| 29 | 4 winners | **new draw**, 200 winners before first Save | create OK, drawset refused, load() rebuilds form | **WRONG Q**: cross on winners but field now shows `1`, typed prize "Watch" wiped (P8) |
| 30 | 5 Brand name | `&&&` | server "brand name is 1 to 40 characters" | **NO MARK** (P5) |
| 31 | 5 Brand name | `AT&T` | server strips `&` → "ATT" | **FALSE OK**: Completed on "AT&T" (P9) |
| 32 | 5 Brand colour | colour picked, brand name empty | client sends `brand: null` | **FALSE OK**: Completed on colour, server brand null (P1) |
| 33 | 5 Brand name/colour/message | typed on a **new** draw before first Save | create does not send brand/message; load() rebuilds form | **entries wiped**, colour reset to default with Completed (P8b) |
| 34 | 5 Message | `A` (1 letter) | server "short message or title" | **NO MARK** (P6) |
| 35 | 6 Check / e-mail | `nope` | server "valid email address" | OK email crossed (P14a) |
| 36 | 6 mobile | `12345` | server | OK phone crossed, words "too short" (P14b) |
| 37 | 6 mobile | `+352 621 123` | server: cleanPhone ok but <10 digits | phone crossed, line reads "Please confirm a valid mobile number. **undefined**" (P14c) |
| 38 | 6 e-mail + mobile | both wrong | server stops at first | only e-mail marked; mobile marked on next Publish |
| 39 | 6 e-mail/mobile | valid, publish fails later | - | never shows Completed (S.done[6] never set) |
| 40 | 6 consent | missing | "Please tick the box…" | no match → top alert only. Unreachable from UI (consent.js always sends) |
| 41 | any | unmatched server words (busy, network, draw closed, game started, draft limit, Host/Co-host denied, "Check the details") | qField "" | no mark, message still shown at top. OK |
| 42 | any | id-kind lock "…Employee or Email ID." | regex `/e-?mail/` | **WRONG Q** (logic): mapped to the step-6 e-mail question. Not reproduced from UI |
| 43 | any | Save twice, unchanged | S.busy guard; qSaved again | OK |
| 44 | any | wrong on step 4, Save on step 3 | - | OK: step 4 opens (builder test 2, P13) |
| 45 | Host role | opens draft, winners 200, Save | same flow | steps visible to Host; winners crossed correctly (P17) |
| 46 | Co-host role | Save | server deny message | no match → top alert only (logic) |
| 47 | reload | after crosses / after Save | - | all marks vanish (crosses: fine; Completed: lost) |

Counts:
- 47 sub-step × combination rows.
- 20 function probes (all ran).
- 32 server/client messages plus 4 day/time cases through `qField`.
- 8 `qDone` truth-table rows.
- Regression: 52 test files.

## Findings

1. **High: false Completed on Brand colour.** zc.js:210 sends `brand: f.brandName ? {...} : null`, and zc.js:101 (`qDone`) only compares with `fBase`.
   - What happens: a colour picked with no brand name is not saved, yet the colour shows "✓ Completed".
   - What should happen: no Completed (or a cross saying a brand name is needed for the colour).
   - Proof: P1, marks `brandColor:OK`, server `brand` = null.
2. **High: false Completed on a negative size.**
   - Cause: readStep (zc.js:194) keeps `-5`, and save (zc.js:210) sends `Math.max(1, …)` = 1.
   - What happens: the field shows -5 with Completed, the server limit is 1, and step 6 reads "up to -5 people".
   - Proof: P2.
3. **Medium: Completed on values the server changed.**
   - Name `<<>>` is saved as no name; brand `AT&T` is saved as "ATT".
   - `fBase` is the typed form, not what the server kept.
   - Proof: P9.
4. **High: on a new draw, a refused or partial first Save rebuilds the form from the server.**
   - Cause: `load()` with `S.fLoaded` unset, at zc.js:329, called from `failSave`/`next`.
   - What happens in case A (P8):
     - The cross lands on "Number of winners", but the field now shows the server default `1` and the typed prizes are gone.
   - What happens in case B (P8b, successful first Save from step 5):
     - The brand name and message are wiped.
     - The colour is reset to the default and shown as Completed.
   - What should happen: keep the person's answers (call `qSaved`/marks against the typed form, or set `S.fLoaded` before the first `load`).
5. **High: no mark for a date more than 30 days ahead.**
   - Cause: TOO_FAR (worker.ts:279) is not matched by `qField` (zc.js:398 only knows "start time|day and time|date and time").
   - What happens on an existing draft: only the top alert shows, and the step is not opened (P4).
   - What happens on a new draw: the page also gets stuck on "Loading…" with no steps (P7). Cause: `eid` is set before the create call (zc.js:205), then `load()` 404s. This is pre-existing, but now there is no mark either.
   - The same gap applies to AFTER_PAID_WINDOW.
6. **Medium: no mark for brand-name and message refusals.**
   - "The brand name is 1 to 40 characters." (P5) and "Give each brand moment a short message or title." (P6) are both unmatched.
   - Only the top alert shows; the step does not open and focus does not move.
7. **Medium: empty or wrong number answers are saved silently, with Completed.**
   - Winners: empty, `0` or `abc` becomes 1 (zc.js:197).
   - Size: `abc`, `0` or empty reverts to the old value (zc.js:194). `2.7` becomes 2, and 99999 becomes 10000.
   - No "Please recheck" appears. Owner requirement: "if some wrong or incomplete entry made or chosen it should work".
   - Proof: P3, P3b.
8. **Low: the regex over-matches "Email".**
   - The id-kind lock message "…different kind of Employee or Email ID." maps to the step-6 e-mail question (logic probe).
   - The pack-limit (402) refusal maps to nothing.
9. **Low: "undefined" is shown to the person.**
   - worker.ts:2043 appends `.why` even when `cleanPhone` was ok, so the line under Mobile reads "Please confirm a valid mobile number. undefined" (P14c).
   - Pre-existing server text, now shown under the question.
10. **Low: a cross can clear without a change, or outlive the fix.**
    - Clicking the same size chip clears the cap cross though the answer is unchanged (P13).
    - Fixing "more winners than people" by raising the size leaves the winners cross until the next Save (P15).
    - Fixing a past time by changing the date leaves the time cross until the next Save.
11. **Low: Completed is lost on refresh and never shown for step 6.**
    - `S.done` is memory only (P16).
    - E-mail and mobile can never show Completed.
    - Questions with no check never show any mark: ID list, Host and Co-host fields, family invite chip.
12. **Low: accessibility.**
    - Words are present, not colour only (OK). Contrast: white on #0B2F6B and #7A1F2B, and #7A1F2B text, all pass.
    - Focus moves to the crossed question (OK).
    - But inputs get no `aria-invalid` and no `aria-describedby` to `qbad-*`, so a screen reader on the field does not hear what to fix.
    - `role="alert"` lines are re-announced on every repaint.
    - For the mode chips, focus goes to the first chip, not the chosen one.
13. **Info (pre-existing, not 1.6.1):**
    - `zc.js`/`zc.css` are not versioned and are cached for 1 hour (`_headers`). For up to an hour a person may get the new JS with the old CSS, so the marks would be unstyled.
    - The `/zc.html` CSP `style-src 'self'` blocks the page's many inline `style=` attributes. The 1.6.1 code itself adds none.
    - The server word "Please tick the box to continue." conflicts with the no-tick-box rule; it cannot be reached from this UI.

## Other checks
- **Version records agree on 1.6.1:** version.json, package.json, CHANGELOG, releases.json (newest row), KNOWLEDGE.md, site-shell.gen.ts and all 22 page footers. Only "Version 1.6.1, released 5 Dec 2026" appears; no 1.6.0 footer is left.
- **Footers vs generator:** `python -I apps/web/tools/make_site.py` writes exactly the same footer line in all 23 places (zero footer diffs).
  - The generator differs elsewhere, but these differences are pre-existing and not in 1.6.1:
    - index.html "Participants" becomes "Players".
    - index.html drops the all-sizes table and cups.js.
    - pricing.html changes its script tags.
    - helpdesk, partner and signin gain one blank line.
  - Files were restored right after the check.
- **Wording:** new strings are "Completed", "Please recheck", "N to recheck". There is no address, no country other than India, and no "free" wording. The CHANGELOG and releases text are plain.
- **Tests:** 52 files were run with `--isolate`, a few at a time. Failures:
  - "the website's Log in and its checkout go to home and to the console" (games-standard-1-6-0): known pre-existing.
  - "round 3 … brochure source" (customer-text-1-6-0): known pre-existing.
  - you-voice "what the server tells organizers and Hosts" (1) and go-live "the console page: what its CSP allows" (4): **these also fail on d747ee4** (re-run in a base worktree). They are not regressions, but they were not on the known list.
  - ai-link "Trust page and llms.txt": failed once and passed on rerun at 53da43b. This is flaky; it may have been caused by my generator run touching files during that window.
  - question-marks.test.ts: 2/2 pass.

## What to fix to pass
Findings 1, 2 and 4 (false Completed, wiped answers), findings 5 and 6 (add patterns or a server `field` for TOO_FAR/AFTER_PAID_WINDOW, brand name and message), and finding 7 (cross instead of silently defaulting empty, 0 or non-numbers). Add a probe test for each.
