# PAY3-A2 audit report

- Auditor id: PAY3-A2 (read-only; no merge, push, deploy or live call)
- Repo: FChecklist/itservices-site, PR 14 (fix/its-order-race-dead-alert), project IT_SERVICES
- Audited head (verified with gh and in the clone): 3fe96d3f598715306e6641f641d1321416bd6826
- Base: a11a5ecef536c037046664207bddacba626024ac (ancestor of head, verified)
- Prior round: 9e8d0e6 FAILED (M1, M2, minors). Other auditors' reports were not read.
- Machine: bun lock was held by another party (created 12:01); waited, acquired it at 12:47:13 (my own mkdir), released it with rmdir at the end. Disk ~1.5 GiB free and RAM 631-767 MB during runs. Clone C:\ct\pay3-a2-its removed after the audit; the working tree was restored clean before removal.

## Results

| Check | Result |
|---|---|
| New test file on head (`bun test test/credit-order-claim-dead-rows.test.js`) | 27 pass, 0 fail |
| Full suite on head (`bun test test/`) | 165 pass, 0 fail, 11 files (808 expect calls) |
| Base proof on a11a5ec (each new test run alone, same file copied onto base) | 8 pass, 19 fail (test 11, the hung-request test, killed by 90 s timeout) |
| Mutation 1: claim-ownership check removed | 2 fail: "the claim-ownership check..." and "the unique index refuses a racing claim..." (25 pass) |
| Mutation 2: stale-claim takeover disabled (`if (false)`) | 3 fail: "a STALE claim...", "two calls find the same stale claim...", "the database fails after Razorpay opened the order..." (24 pass) |
| Mutation 3: Razorpay timeout timer removed | Run does not finish: killed at 120 s with exit 124 and no pass/fail summary. The test "never answers gives up after the timeout" hangs instead of failing cleanly |

All mutations were reverted with `git checkout` and the tree was verified clean after each.

## Verification of the three fixes (code reading plus tests)

1. **Stale takeover (M1).** The takeover is a single conditional UPDATE keyed on the old placeholder, its created_ms and status='claiming'. Two repeats cannot both win, and the loser re-reads a now-fresh claim and waits. Verified by reading the code and by test 13 (two calls, one order).
   - Race with the original call finishing: the original's step-3 UPDATE matches on the old placeholder, so after a takeover it affects 0 rows and returns 502 without overwriting the takeover's row. The original's DELETE on failure also matches only its own placeholder. No DB corruption found. The result is a second Razorpay order (the stated limit). This specific interleaving (original completes its write-back after takeover) is not tested; Minor.
   - Takeover when the first call already created a Razorpay order: covered by the "database fails after Razorpay opened the order" test; the behaviour matches the documented limit.
   - Timeout path: rzpFetch spreads `init` into fetch, so the abort signal reaches the request (confirmed in `functions/_lib.js`). A timeout deletes only the caller's own placeholder. It cannot delete a valid row, and a timed-out call cannot leave a claim behind (the catch runs DELETE). A body-read abort after Razorpay has answered does delete the claim; that is the documented ambiguous-error limit.
2. **Timeout (8 s).** The timer is cleared on success and in the catch. Verified by mutation 3 (the test hangs without it) and by the 50 ms test on head (passes).
3. **order.js refusal.** The check runs before any Razorpay call and returns 400. No caller of `/api/pay/order` with product `moneypenny_credits` exists in this repo; callers in other repos are unknown. Ordinary game orders still work (test 27 passes on head and on base).
4. **Migration 0016.** A partial unique index on (site, site_payment_ref) with `WHERE product='moneypenny_credits'`, valid SQLite syntax. The test harness applies it after all earlier migrations. INSERT OR IGNORE respects the partial index for credit rows only. Tested in in-memory SQLite, not on live D1.

## Claim-by-claim check (CHANGELOG 0.3.3, docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md, PR body)

Confirmed true:
- 27 new tests; 165 full-suite pass; 11 files.
- Mutation claim "removing the claim-ownership check makes 2 tests fail": true (2 fail, as stated).
- Base proof "8 pass, 19 fail": true.
- "A first call slower than about 5 seconds gives a concurrent second call HTTP 409": true (test 13; wait loop is 20 x 250 ms).
- "5.6 s first call -> 409, one order": true (test 13).
- Stated limits (ambiguous Razorpay error, stale takeover, DB failure after Razorpay opened the order, retention): consistent with the code and tests. Retention is unchanged in this PR (`functions/_retention.js`) and can delete a stuck claim after 30 days once switched on; this is stated as a limit and the job is not switched on.
- Dead rows: no payer e-mail is selected by `deadRowsOf` (verified in `functions/_mnp.js`); `last_error` holds only a short Moneypenny error code (80 chars max) or `refunded_or_disputed`. Test asserts no e-mail in output.
- Status route: same key check and 404 for wrong, missing or unset key (test 23 passes).
- The "not a push alert" statements match the code: nothing sends an e-mail.

Not independently verifiable here (Minor, not counted):
- "Before 0.3.3 a hung call never ended" (docs section 1, item 3): base had no timeout; the strength of "never" is unverified.
- The code comment that AbortSignal.timeout did not fire in Bun 1.3.14: not re-run.
- "No console screen shows the dead count" (docs section 5): not checked against the console code.
- PR body: "the test that asserted a stuck claim stays stuck is replaced" refers to the prior round's test file, which I did not compare.

No untrue claim of Major weight found.

## Findings

Critical: none.
Major: none.

Minor:
1. The timeout test hangs rather than fails when the timer is removed (mutation 3 killed at 120 s, no summary). A CI run would sit until the job times out. Suggest a per-test timeout argument or an explicit race with a short timer in the test.
2. Code comment in `functions/api/pay/credit-order.js` says a live first call "has always finished well before" 2 minutes. The D1 calls before and after Razorpay have no timeout, so this is an assumption, not a guarantee. A slow-but-live first call could be taken over (the CAS keeps the DB consistent, but a second Razorpay order would result). Wording should say "normally" or the limit should be added to the docs.
3. The existing `prior` lookup (`SELECT * FROM pay_order WHERE site=? AND site_payment_ref=?`) does not filter by product. Pre-existing in the base; a game row sharing the same site and payment_ref could be returned as a credit repeat. Not introduced by this PR; noted for the owner.
4. A test for the race where the original call's step-3 write-back runs after a takeover is missing (code path is correct on reading).
5. INSERT OR IGNORE also silently ignores non-unique constraint violations (SQLite semantics); those would surface as a 409 "still being set up" after about 5 s. Not tested; unlikely with the current schema.

## Notes on process

- Earlier in the run I briefly wrote a stray copy of the base file to C:\ct\ outside the clone and deleted it at once.
- `git show` in this environment truncated large outputs; I used `git cat-file -p` for the file contents and the PR body (saved in scratchpad).

VERDICT itservices-site 3fe96d3f598715306e6641f641d1321416bd6826: PASS
