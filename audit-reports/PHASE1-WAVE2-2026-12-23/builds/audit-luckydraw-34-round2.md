AUDIT: PASS
Head audited: 6e7fd1428edbe3f62c819c9e5578e51b3ce79d33 (independent session)

PR 34, FChecklist/corporate-luckydraw, round 2. Base feat/luckydraw-on-engine-2026-10-31 at d6d23e7 (0 behind, 4 ahead). The PR head was confirmed as 6e7fd14 with `gh pr view` before reading. The round-1 head d5d3d04 is an ancestor of this head (one new commit on top, no force-push). Read: the whole PR diff (39 files), the round-2 delta d5d3d04..6e7fd14 (10 files), and the files at this exact head in the worktree C:\ct\build\w-ld-od (HEAD = 6e7fd14, clean; read only). Nothing was installed, built, run, pushed or commented.

## Findings

### Critical
None.

### Major
None.

### Medium
None.

### Minor
m1. The erase is not safe to repeat after a half-failure. `apps/edge/src/console-adapter.ts:160-167` (`purgePerson`) runs three separate statements in this order: delete the e-mail hash row, delete `consolemail/<org>`, delete `orgmail/<org>`. If the database fails after the first one, the request errors; when the console tries again, the hash row is already gone, so `acct` is null and the two sealed rows are never deleted. Rare (needs a database error between two statements), but it brings back the round-1 leftover in that case. Suggested: delete the two `kv` rows first, or put the three in one `env.DB.batch`.
m2. More than one e-mail hash can point at one account (`apps/edge/src/pay.ts:222` adds the address confirmed at payment). If the second person is erased and the account has no game, `purgePerson` removes `consolemail/` and `orgmail/` of the account although the first person's hash row stays. Nothing leaks (it deletes more, not less), and the game's own pay path is closed, so this is an edge only.
m3. The reminder path is tested by reasoning, not directly. `apps/edge/test/console-email-prefill.test.ts:69-77` checks `teamEmails` (result and credit mails) and `gameSummary` (pay link) directly, but not `remindUnpaid` / `orgEmail` (`apps/edge/src/worker.ts:484-492, 566-580`). By reading the code the claim holds: `orgEmail` reads only `orgmail/` and `contact/`, and the test proves no `orgmail/` row is made.
m4. `aikey/<org>` (the sealed lasting AI key, not an address) is still not deleted by the console erase when the account is removed. Round 1 suggested it "if present". This was so before the PR and is not an e-mail address.
m5. Round-1 Minor N2 is still open: `apps/web/public/zc.js:120-127` (`quickGo`) sets `S.quick=false; S.step=6` before `save()`; a first save that fails for a network or limit reason leaves step 6 with no draft.
m6. Round-1 Minor N3 is still open: `apps/web/public/zc.js:263-264` the step 6 summary still drops an empty place (`filter(Boolean)`), so a "No prize" place between two prizes is not shown there. What is stored and sent is right.
m7. Round-1 Minor N4 is still open: `apps/web/public/guide.js:182` still points the helper at `#f-prizes`, now a group `div`.
m8. Round-1 Minor N5 is still open: `apps/web/test/question-marks.test.ts:271, 332` set more than 80 characters into a box with `maxlength="80"`.
m9. Round-1 Minor N6 is still open: `apps/edge/src/releases.json` 1.7.0 has `"commit": "unverified"` (allowed; to be filled at release).
m10. Small text slips: the PR body's "Not verified" list still says the new edge test has 2 tests (it has 8); `CHANGELOG.md` OD-5 says an older typed prize "opens with each word as Other", while a word that is a usual prize is selected in the list (the PR body says it correctly). `apps/edge/src/draw.ts:43` still answers "remove a prize" (server text, not changed by this PR; the helper text was updated).

## Round-1 findings: fixed or not

| Round-1 finding | Verdict | Evidence at 6e7fd14 |
|---|---|---|
| M1 (Major): purge left the sealed address | FIXED | `console-adapter.ts:118` now writes `consolemail/<org>`, not `orgmail/`. `console-adapter.ts:160-167`: `purgePerson` looks up the account, deletes the hash row when no game is left, always deletes `consolemail/<org>`, and deletes `orgmail/<org>` when the account was removed. `worker.ts:1396` (account close) and `test-data.ts:50` (test-data cleaner) delete `consolemail/` too. The bridge route (`console-bridge/bridge.ts:167-175`) is unchanged and calls it. Tests: 5 in `console-email-prefill.test.ts:81-126` drive the real `POST /api/console/purge-email` with a signed assertion and read the `kv` table: 1.7.0 account with no game (no `consolemail/`, no `orgmail/`, no hash row), pre-1.7.0 account with `orgmail/`, pre-1.7.0 account with nothing kept, account close, account with a game (prefill copy gone, mail address and account kept as before). These exercise the code path, not a wording string; on d5d3d04 the purge tests cannot pass (the address was under `orgmail/` and nothing deleted it). See m1 for the remaining robustness note. |
| D1 (Medium): the address was used for mails and the pay link | FIXED | A search of the head finds one read of `consolemail/`: `consoleEmail` at `worker.ts:480-482`, called only at `worker.ts:1222` (`GET /api/whoami`, master key of that account, and only after `orgEmail` gave nothing). `credit.ts:54` (`teamEmails`), `paysummary.ts:30`, `worker.ts:486` (`orgEmail`, used by the reminder, new-use alert, `people.ts:458`, `rights.ts:143`) still read only `orgmail/` and `contact/`. The only page code that uses the whoami address is `zc.js:139` (the e-mail field at Check and publish); `site.js:274` reads only `kind`. Test `console-email-prefill.test.ts:69-77`: before publish no organizer address for mails; after publish the typed address is used for mails and shown (masked) on the pay link. Now also declared in the PR body, `CHANGELOG.md`, `docs/RETENTION.md:12`, `docs/PRIVACY_AND_LIFECYCLE.md:80`, `docs/KNOWLEDGE.md`. See m3. |
| N1: two prize labels differed from Bingo | FIXED | `zc.js:25` holds the ten labels; compared with corporate-bingo `master` `apps/web/public/zc.js:131` (fetched now): the same ten labels, same order, word for word. The test now checks the whole list in order (`owner-decisions-1-7-0.test.ts:93`). |
| N2 quickGo step order | NOT FIXED (still Minor) | m5 |
| N3 step 6 summary drops "No prize" | NOT FIXED (still Minor) | m6 |
| N4 guide.js points at a group div | NOT FIXED (still Minor) | m7 |
| N5 test sets more than maxlength | NOT FIXED (still Minor) | m8 |
| N6 releases.json commit unverified | NOT FIXED (still Minor, allowed) | m9 |

The builder claimed only M1, D1 and N1 as fixed; that claim is true. N2 to N6 were not claimed.

## Decision table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| OD-1 | BUILT | CONFIRMED | `zc.js:108-127, 387, 395, 400-402, 496`: `?new=1` and "Make a new draw" open Quick start; one question (chips, 100 chosen, no typed field); `quickGo` fills the name, keeps the defaults (ID list only, date three days ahead, starts by itself, 1 winner, no brand), saves the draft and opens step 6 with every step in the step bar; "Set up step by step instead" opens step 1 untouched; `demo=1` does not set Quick start. 4 tests on the real page against the real Worker read the stored summary; they cannot pass on d6d23e7. Unchanged since round 1. See m5. |
| OD-1-budget | OWNER-DECISION | NEEDS OWNER | The reason is right (prizes are words with no value, one entry per person). The owner's standing default is option A (keep one answer); it should be recorded against G1 before merge. Not a hidden fix and not a hidden spec change. |
| OD-5 | BUILT | CONFIRMED | `zc.js:183-186, 225-255, 262, 322, 335, 355`: one row per winner, dropdown with No prize, the ten Bingo labels, Other; the typed box (max 80) shows only for Other. Server untouched: `prizes` is still a list of words in place order and an empty word was already accepted (`draw.ts:41-44, 96`). Older typed prizes load and save back unchanged; Other left empty is marked and nothing is sent. 3 tests, real page and Worker. See m6, m7. |
| OD-6 | BUILT (option 2) | CONFIRMED | Stored: `consolemail/<org>`, sealed with the same `sealText` as every other address, `INSERT OR IGNORE` (never replaced), nothing logged. Read: whoami only, own master key only, only when nothing else is known. Deleted: console erase, account close, test-data cleaner. Shared bridge not touched. Mobile stays typed. 8 tests through the real routes. Round-1 M1 and D1 are fixed. See m1 to m4. |

## Other checks (whole PR, afresh)
- Files: 39. Outside code and tests: 22 HTML pages differ only by "1.6.11" to "1.7.0" (checked line by line: every removed line equals its added line apart from the version); `zsw.js` only the cache name v39 to v40; `site-shell.gen.ts` only the footer version (seller line and legal links identical).
- Payment, price, seller identity, legal text, TEST_MODE, switches: no change. `pay.ts`, `credit.ts`, `paysummary.ts`, `console-bridge/`, `packages/`, the workflow and wrangler files are not in the diff. `worker.ts` changes are three: the new `consoleEmail` reader, the whoami fallback, and one more key in the account-close delete. `PAY_VIA_CONSOLE: "0"` appears only inside the new test's own environment, as in 5 other existing test files.
- Tests not weakened: `apps/web/test/question-marks.test.ts` (16 added, 11 removed): each old typed prize became Other plus the same words on the same place; each `?new=1` opener takes "Set up step by step instead" first; one check was added (`#f-pz-0` is Other); the "two prizes, one winner" case still reaches the same server refusal. No assertion removed. In round 2 the OD-6 test file was rewritten from 2 to 8 tests; the two old checks (sealed, not replaced, whoami gives the address) are kept under the new key. No other existing test file changed.
- Secrets and personal data in the diff: none. Test addresses are made-up fixtures (one on a `.invalid` domain, one existing example fixture); no phone number of a real person; no key or token.
- Wording rules on added customer text: no "I / my", no "Rs", no new tick box or Accept button, no rupee change; the Devanagari mark is untouched. ("Close my account" appears only in a code comment and an existing docs row, naming the console's button.)
- Stored data shape: `prizes` unchanged; no migration; `consolemail/` is a new `kv` key only, listed in both retention documents.
- Version: 1.7.0, dated 2026-12-23, in `version.json`, `package.json`, `apps/edge/src/releases.json`, `CHANGELOG.md`, `docs/KNOWLEDGE.md`, every page footer and `site-shell.gen.ts`; marked not merged and not deployed. `version-stamp.test.ts` passed in CI (4 pass).
- CI on this exact head: run 51318149202, event `pull_request`, head_sha 6e7fd14, conclusion success. The job log shows the checkout "Merge 6e7fd14 into d6d23e7". Checks that ran: `typecheck` pass (13 s), `each-file` pass (1 m 7 s): 184 files, 2439 pass, 0 fail, 0 files failed. In that log: `console-email-prefill.test.ts` 8 pass, `owner-decisions-1-7-0.test.ts` 7 pass, `question-marks.test.ts` 33 pass, `version-stamp.test.ts` 4 pass, and `privacy`, `retention`, `data-map`, `account`, `console-contract`, `wording-guard`, `customer-text-1-6-0` all pass. No other check exists in the workflow (`.github/workflows/ci.yml` has these two jobs only); the base branch has no branch protection, so "required" here means these two by the owner's rule.

## Not verified
- The before-state failures (OD-1 4 of 4, OD-5, OD-6 5 of 8 on d5d3d04) were judged from the code, not run.
- Real-browser behaviour at 360 px and 1280 px (the tests use the repo's page harness): the hidden Other box, focus after Other, 1000 rows, 44 px targets on a phone.
- The live console: the OD-6 tests sign the console assertion with a test key; the real console's purge call was not exercised.
- Whether any live account has more than one e-mail hash (m2).
- The full public Privacy page text was not re-read line by line in round 2 (no HTML text changed apart from the version).
- Nothing was deployed or checked live.
