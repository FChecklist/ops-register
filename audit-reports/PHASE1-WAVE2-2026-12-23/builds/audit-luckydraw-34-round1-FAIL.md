AUDIT: FAIL
Head audited: d5d3d0451058d858533444ccaee16981395958ca (independent session)

PR 34, FChecklist/corporate-luckydraw, base feat/luckydraw-on-engine-2026-10-31 at d6d23e7 (ancestor of the head, 3 commits, no force-push seen). PR head confirmed with `gh pr view` before and after reading. Judged from the diff, the worktree C:\ct\build\w-ld-od (read only) and CI; nothing was installed, built or run locally.

## Findings

### Critical
None.

### Major
M1. The new stored e-mail address is not removed when the console erases the person. `apps/edge/src/console-adapter.ts:116` now writes `kv orgmail/<org>` (the sealed address) for every account made through the console sign-in. The erase hook in the same file, `apps/edge/src/console-adapter.ts:152` (`purgePerson`, called by `POST /api/console/purge-email`, `apps/edge/src/console-bridge/bridge.ts:166-173`), still deletes only the `organizer_email` hash row (and only when the account has no game). It does not delete `orgmail/<org>`. After "Close my account" in the console the keys are revoked and the hash row is gone, so the sealed address is left behind with nothing pointing at it and no later job that removes it (the only deletes of `orgmail/` are the game's own close-account route, `apps/edge/src/worker.ts:1391`, and the test-data cleaner, `apps/edge/src/test-data.ts:50`). `docs/CONTRACT_V1.md:60` promises that purge-email "Removes this person's e-mail and role rows". Before this PR a console-made account kept no address at all, so the purge left nothing; this PR makes the leftover the normal case for the main sign-in route. (The same gap already existed for accounts made at the game's own sign-in and later purged from the console; the PR widens it, and does not fix it.) No test covers purge after OD-6. Fix asked for: `purgePerson` also deletes `orgmail/<org>` (and `aikey/<org>` if present) for the account it removes, with a test that signs in through the console, purges, and finds no `orgmail/%` row.

### Medium
D1. Undeclared side effects of keeping the address: it is not used only for the prefill. For a console-made account the sealed address is now read by every place that reads `orgmail/` first:
- `apps/edge/src/credit.ts:54` (`teamEmails`): the result mail (`apps/edge/src/draw.ts:222` onward) and credit mails go to the console address, ahead of the address typed at publish. The field label in `apps/web/public/zc.js:265` still says "Your e-mail (the result is sent here)"; if the organizer changes the prefilled address, the result now goes to the console address, not the typed one (before this PR a console-made account had no `orgmail`, so the typed address was used). The same already holds for accounts made at the game's own sign-in.
- `apps/edge/src/worker.ts:571` (`remindUnpaid`): an unpublished draft of a console-made account now gets the 24 hour, 2 hour and 30 minute "payment pending" mails (before: no address known, no mail). With Quick start one tap makes a draft dated three days ahead, so an abandoned Quick start now leads to up to three mails.
- `apps/edge/src/worker.ts:526` (new-use alert), `apps/edge/src/people.ts:458`, `apps/edge/src/rights.ts:143`, `apps/edge/src/worker.ts:493`: these mails now reach the console address before any publish.
- `apps/edge/src/paysummary.ts:30` and `:45` (`payLinkGame`, served by `apps/edge/src/pay.ts:448` to anyone holding a pay-link token): `organizer.email` now shows the console sign-in address in place of the address typed at publish.
All of these go to, or show, the organizer's own proven address and match what accounts made at the game's own sign-in already do, so this is not a leak to a new party; but the builder's note and the CHANGELOG describe OD-6 as a prefill only. The owner should know and accept this (or the read sites should be left as they were for console-made accounts).

### Minor
N1. Prize list is not word-for-word the Bingo list. `apps/web/public/zc.js:26` has "Gift voucher" and "Dinner or restaurant voucher"; corporate-bingo (worktrees C:\ct\build\w-bingo-fix and w-bingo-od, `apps/web/public/zc.js:131`) has "Gift card" and "Restaurant gift card". The other eight entries match; no cash in either. CHANGELOG says "the same list".
N2. `apps/web/public/zc.js:119-127` (`quickGo`): `S.quick=false; S.step=6` is set before `save()`. If the first save fails for a reason not tied to a field (network, 429, 503), the page stays on step 6 with no draft and the Quick start screen does not come back. The error is shown and the step bar works, so nothing is lost.
N3. `apps/web/public/zc.js:264`: the step 6 summary line still drops empty places (`filter(Boolean)`), so "Smart watch, (No prize), Team trophy" reads "Smart watch, Team trophy" there. What is stored and sent is right.
N4. `apps/web/public/guide.js:182` still points the helper at `#f-prizes`, which is now a group `div`, not a field that takes the cursor. The page's own `qFocus` (`zc.js:219`) handles prizes correctly.
N5. `apps/web/test/question-marks.test.ts:271` and `:332` set a value longer than 80 characters straight into the Other box, which has `maxlength="80"`; a person cannot type that any more. The server shortening they check is still real and still exercised.
N6. `apps/edge/src/releases.json` 1.7.0 has `"commit": "unverified"` (allowed by the owner's rule; to be filled at release).

## Decision table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| OD-1 | BUILT | CONFIRMED | `zc.js:108-127, 387, 400-402, 496`: `?new=1` and "Make a new draw" open Quick start; one question (chips, 100 chosen, no typed field); `quickGo` fills the name "Lucky Draw", keeps `formFromSum({})` defaults (ID list only, date +3 days, auto, 1 winner, no brand), saves the draft, opens step 6 with the step bar; "Set up step by step instead" opens step 1 untouched; `demo=1` does not set `S.quick`. 4 tests in `apps/web/test/owner-decisions-1-7-0.test.ts` drive the real page against the real Worker and check the stored summary; they cannot pass on d6d23e7. See N2. |
| OD-1-budget | OWNER-DECISION | NEEDS OWNER | The reason is right: prizes are words with no value (`apps/edge/src/draw.ts:31-44`), one entry per person, price by size only; a budget or ticket count has nothing to act on. But OD-1 says "three answers only" and G1 names tickets and budget, so the owner must record that Lucky Draw has one answer (option A) before merge. |
| OD-5 | BUILT | CONFIRMED | `zc.js:225-255, 262, 322, 335, 356`: one row per winner, `select` with No prize, 10 usual prizes, Other; typed box (max 80) shown only for Other; rows follow the winners number. Server untouched: `prizes` is still a list of words in place order and `""` was already accepted and handled (`draw.ts:42, 96, 219`; `z.js:47`). Older typed prizes load as Other with their words (test OD5-2, saved back unchanged). Other left empty gives "Please recheck" and no request (test OD5-3 checks the summary stays empty). 3 tests, real page and Worker. See N1, N3, N4. |
| OD-6 | BUILT | WRONG | The write itself is sound: `console-adapter.ts:112-118` uses the same `sealText` (AES-GCM, `pii.ts:29`) and the same `kv orgmail/<org>` key as the game's own sign-up (`worker.ts:785`), stores the `normEmail` form, `INSERT OR IGNORE` so a later console sign-in never replaces it, nothing logged, only `whoami` for a master key returns it (`worker.ts:1215-1218`), shared bridge code untouched, mobile stays typed. 2 tests fail before and pass after and check the value is sealed and not replaced. But the erase path was not extended (M1) and the wider use of the address was not declared (D1). |

## Other checks
- Tests changed (item 4): `apps/web/test/question-marks.test.ts`, 9 lines replaced, none removed. Each old `type("#f-prizes", ...)` became Other plus the same words on the same place; every `?new=1` opener now clicks "Set up step by step instead" first; line 120 gained a check (`#f-pz-0` is `__other`); line 378 types winners 2, fills two prizes, then winners 1, which reaches the same "two prizes, one winner" state the old text box gave. No assertion weakened or removed.
- Payment, price, seller identity, legal text, TEST_MODE, switches (item 5): no change. `apps/edge/src` changes are only `console-adapter.ts` (OD-6), `releases.json` and the footer version in `site-shell.gen.ts`. 23 HTML pages differ only by "1.6.11" to "1.7.0"; `zsw.js` only by cache name v39 to v40. No `pay.ts`, `worker.ts`, `packages/`, workflow or config change.
- Secrets and personal data in the diff: none (test addresses are `od6@demo-test.invalid` and the existing `[address redacted]`).
- Wording rules: no "I / my", no "Rs", no new tick box or Accept button in the added text; the Devanagari mark is untouched.
- Privacy text: `apps/web/public/terms.html` and `trust.html` say only the Organizer and Hosts have an e-mail address on file, and that taking part needs none; the 24-hour deletion rule is about participants' data and is not touched by this PR. Keeping the organizer's own address sealed is consistent with those words; the erase gap (M1) is against the console contract's purge promise.
- Version (item 6): 1.7.0 dated 2026-12-23 in `version.json`, `package.json`, `apps/edge/src/releases.json`, `CHANGELOG.md`, `docs/KNOWLEDGE.md`, every page footer and `site-shell.gen.ts`; marked not merged and not deployed.
- CI (item 7): run 51313958722, `pull_request`, head d5d3d0451058d858533444ccaee16981395958ca, conclusion success. Checks that ran: `typecheck` pass (12s), `each-file` pass (1m34s). No other check ran or is listed.

## Not verified
- The totals "184 files, 2433 pass, 0 fail" and that the version-stamp test passed inside `each-file`: the job log could not be read from this machine (only the job conclusions were read).
- The before-state failures (4/4, 2/2 "fail on d6d23e7"): judged from the code, not run.
- Real-browser behaviour (the tests use the repo's page harness): the `hidden` plus `display:none` Other box, focus after Other, 1000 rows at 1000 winners, 44 px chips on a phone.
- The prize list on corporate-bingo's default branch (compared with two local Bingo worktrees only; a GitHub code search timed out).
- Whether a pay link can still be made while payment is taken in the console (affects how far `organizer.email` in D1 is seen).
- The full Privacy and Data text (the page text is one very long line; only the sentences about e-mail addresses and the 24-hour rule were read).
- Nothing was deployed or checked live.
