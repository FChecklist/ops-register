AUDIT: PASS
Head audited: ce0944e8ae9fc5c27a66908e4abf265ae28e6206 (independent session)

Repo: FChecklist/itservices-site (project IT_SERVICES, the central payment service). PR 15, draft, open, base master a11a5ecef536c037046664207bddacba626024ac, one commit, built by an Anthropic cloud session. Tests-only pull request. Audited 2026-12-23 by reading the diff and the route code at the exact head. The auditor ran no install and no test.

## Test evidence: there is NO CI on this repo

- `gh pr checks 15`: "no checks reported". The check-runs API for the head returns 0 runs and 0 statuses. The repo has no `.github/` folder at this head or on master. So nothing automatic ran, and no required check exists.
- The green result therefore rests on two things only: the author's report in the PR body, and the partner-laptop run. The auditor did not run the suite.
- Author's report (PR body): master 138 pass, 0 fail, 10 files; this branch 180 pass, 0 fail, 12 files.
- Independent partner-laptop run (reported to this audit by the coordinator; fresh clones, `bun test`; the auditor did not see the raw log):
  - master a11a5ec: 124 pass, 4 fail, 128 tests, 10 files.
  - PR head ce0944e8: 166 pass, 4 fail, 170 tests, 12 files.
  - The same 4 tests fail on both: the payment window, the payment test page has no tick box, the 139 mark on every page, and owner wording (we/our/us, erase, free, Rs).
  - Cause as reported: the partner laptop has no Python, so `build.py` cannot build the git-ignored `dist/` folder those tests read ("Python was not found").
  - Reading: 166 minus 124 = 42, so all 42 new tests pass and nothing new fails. The 4 failures are environmental and are NOT caused by this PR: they fail the same way on master, and this PR touches no file those tests read.
- The author's 138 to 180 came from a machine that had Python. The difference of 42 is the same in both runs.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. `test/webhook-safeguards.test.js:80`, `:88`, `:289` (and the status-200 line at `:101`). Three tests pin the same "a wrong signature is passed on to the website, not refused here" behaviour as the "TODAY:" test at `:63`, but their names do not start with "TODAY:". They are "the website's own refusal is what the caller gets", "every kind of wrong signature is treated the same" and "an unverified message whose website is down also answers 502". If the owner later decides central must refuse a wrong signature, these three fail together with the labelled one, and nothing in their names says they pin today's design. Suggested: prefix them "TODAY:" or add one comment line. Not a blocker: the file header (`:3`) says all tests describe today's behaviour.

### Minor
1. `test/webhook-safeguards.test.js:63, 120, 140, 169, 204, 304`. The six "TODAY:" tests are clearly named and each says in plain words what is risky. None carries a line such as "when this is fixed, change this test to expect X". A later fixer learns it from the name only. Wording is clear enough; a pointer would be better.
2. No `CHANGELOG.md` or version entry for this change. Tests-only, no behaviour change, so low weight; earlier entries in this repo do record test changes.
3. Test counts differ between the two machines by 10 on each side (author 138 and 180; partner 128 and 170 tests in total). The delta of 42 agrees. The 10 are most likely tests that only exist when `dist/` is built; not confirmed.
4. `test/webhook-safeguards.test.js:12-13`, `test/reconcile-fill-in.test.js:10`. The tests use real website host names (`corporate-bingo.pages.dev`, `rajat-agarwal-startup-coach.pages.dev`, and `corporate-tambola.pages.dev` at `:207`). These are public host names already seeded in `migrations/0001` and `0006`, they are needed to match the seeded `site` rows, and every webhook address is rewritten to `https://hook.invalid/...` before each test (`:26`). No call can reach them. Information only.
5. PR body claims not checkable from the repo: the 13 hand-made breakages of the code ("12 of 13 caught, the 13th now caught") and "a naive write-first fix fails 19 of 27". Taken as the author's statement only.
6. Not covered, and the PR body says so: disputes and settlements (`upsertDispute`, `upsertSettlement`), reconcile paging and `claims`. Also not covered and not mentioned: a body over 100 KB (413) and a body that is not JSON. Outside the 5 gaps.

## What was judged

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| Scope: only two test files changed | claimed | CONFIRMED | Diff and compare API list exactly 2 added files (`test/reconcile-fill-in.test.js` +173, `test/webhook-safeguards.test.js` +313), 0 deletions, 1 commit ahead, 0 behind. Nothing under `functions/`, `migrations/`, no package file (the repo has none; only `bunfig.toml`, untouched), no workflow file (none exist). No existing test edited, so no assertion weakened. |
| Test counts 27 + 15 = 42 | claimed | CONFIRMED | Counted in the diff: 27 `test(` in the webhook file (7 + 5 + 9 + 6), 15 in the reconcile file. |
| Gap 1: wrong webhook signature | covered, 7 tests | CONFIRMED | Calls the real `onRequestPost` of `functions/api/pay/webhook.js` (which calls `handleRazorpayWebhook` in `_central.js`). Signature is made independently with `node:crypto`. A control test (`:55`) shows a right signature files the payment, so the wrong-signature tests can fail. Asserts: nothing in `payment` or `refund`, log row `signature_ok = 0`, `raw_body` NULL, only 12 characters of signature kept, exact bytes passed on, 400 for missing or blank header, "no secret configured here". Matches `_central.js:80-91, 102`. |
| Gap 2: same event id twice and `event_seen` | covered, 5 tests | CONFIRMED | `:140` sends one event twice through the real route: `event_seen` stays at 0 rows, one payment row, website called twice, two log rows. `:153` inserts a row by hand and proves the read side at `_central.js:94` answers `duplicate`. The defect (read, never written) is correctly described; the `event_seen` column names match `migrations/0009:25`. |
| Gap 3: refund webhook | covered, 9 tests | CONFIRMED | Real route, real `upsertRefund` (`_central.js:69-75`). Asserts the full `refund` row, `refunded_minor`, sums of part-refunds, no double count on repeat, status moving forward, never going down, orphan refund, entity with no id. |
| Gap 4: failed pass-on gives 502 | covered, 6 tests | CONFIRMED | Stand-in website throws; asserts status 502, body `site unavailable`, payment still filed, log `pass-on failed` / 502 (`_central.js:107-109`). Also a 500 handed back, the retry after 502 reaching the website, and the "database down gives 200" defect. |
| Gap 5: reconcile fee and refund fill-in | covered, 15 tests | CONFIRMED | Calls the real `onRequestPost` of `functions/api/pay/reconcile.js`. Only Razorpay's list answers are stand-ins. Asserts database rows: `fee_minor`, `tax_minor`, `reconciled_ms`, `refunded_minor`, `refund` rows, a second run writing nothing (marker on `updated_ms`), fee never wiped, mismatch reported and not overwritten, 502 with no `recon_run` row. Matches `reconcile.js:26-48`. |
| Tests exercise real handlers, not mocks | claimed | CONFIRMED | Both files import the route modules directly. The database is in-memory SQLite built from the real migration files (`test/d1-sqlite.js`, unchanged). The only replaced thing is `globalThis.fetch`. No handler, helper or SQL is mocked, except one deliberate fault in the last webhook test (`:306`, a `prepare` that throws for one query). |
| "TODAY:" tests: wording and later breakage | 6 tests | CONFIRMED, with Medium 1 and Minor 1 | Names are plain and say what is wrong today. A correct `event_seen` fix (write after a 2xx pass-on) would break only the one "TODAY: event_seen is never written" test; the other dedupe-related tests (`:153`, `:213`, `:279`) keep passing and guard the right fix. The confusing case is the wrong-signature design: 3 unlabelled tests would break too (Medium 1). |
| No real key, secret, personal data, e-mail or payment id | claimed | CONFIRMED | Values are plainly fake: `test_webhook_secret`, `test_key_secret`, `test_recon_key`, `rzp_test_abc`, `some_other_secret`, `pay_TEST1`, `order_TEST1`, `rfnd_TEST1`, `rfnd_A`, `evt_*`. No e-mail address, phone number, UPI id, name of a payer, live key or token anywhere in the diff. Host names: see Minor 4. |
| No network calls to Razorpay or MoneyPenny | claimed | CONFIRMED | `fetch` is replaced in `beforeEach` in both files; any address other than `hook.invalid` or `razorpay.invalid` is recorded and throws, and `afterEach` asserts the list of such calls is empty. Reconcile sets `RAZORPAY_BASE_URL` to `https://razorpay.invalid/v1`, which `functions/_lib.js:13` honours. No `RESEND_API_KEY`, so `_testmail.js:31` returns before any mail call; the test sites are neither the IT Services host nor the Moneypenny host, so `sendTestReceipt` and `queueCredit` are never reached. `.invalid` cannot resolve. |
| "bun test 138 to 180, 0 fail" | claimed | NEEDS OWNER (to note, not to decide) | Not reproduced as stated on the partner laptop (166 pass, 4 fail, environmental, same 4 on master). The +42 with no new failure is confirmed there. No CI exists to settle it. |
| PR body findings 1 to 6 (defects pinned, nothing fixed) | reported | CONFIRMED by reading | Each matches the code: `_central.js:94` (read only), `:88-91` (pass on unverified), `:84` (no secret), `:101-102` (lookup failure gives 200), `:27` (`ev?.id` from the body), `:85-87` (site from payment or order notes only). These are real open items for the owner; this PR only records them. |

## Not verified

- The suite was not run by the auditor (brief: no installs, no tests). Pass counts come from the PR body and from the partner-laptop result as relayed by the coordinator; the raw partner log was not read.
- The author's claimed 138 and 180 with 0 fail on a machine with Python: not reproduced by anyone independent.
- Why the totals differ by 10 between the two machines (Minor 3).
- The author's 13 hand-made breakages and the "19 of 27" statement (Minor 5).
- That a blank signature header (`" "`) reaches the handler as an empty string under Bun; read as correct from the Fetch rules, and the partner run passing supports it.
- Whether each website re-checks the Razorpay signature itself (code not in this repo). The safety of "pass on unverified" depends on it.
- Live behaviour: nothing deployed, no live Razorpay delivery, so `webhook_log.rzp_event_id` being NULL in production (PR finding 5) stays unconfirmed.
- Registry rows (`tests.csv`, `releases.csv`, versions) for this change: not part of this PR, not checked.
