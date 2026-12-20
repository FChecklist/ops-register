# PAY3-B3 audit report

- Agent id: PAY3-B3 (independent read-only auditor)
- Project: IT_SERVICES | repo FChecklist/itservices-site | PR 14 (OPEN, not merged, not deployed) | version 0.3.3 (CHG-ITS-20261220-W3W4)
- Head SHA (verified with `gh pr view 14`): 5671e660c76d569143a1d22da20372678137dddc
- Base SHA: a11a5ecef536c037046664207bddacba626024ac
- Branch: fix/its-order-race-dead-alert
- Note: the brief names `functions/api/pay/_mnp.js`; the file in the repo is `functions/_mnp.js`. Audited that file.

## Verdict: FAIL

Four Major findings (untrue statements, one of them on the payer-safety timeout path). CI evidence on the exact head is complete and reproduces. The payer-safety design is sound in the main paths; the defects are in what the code and docs say about the timeout and repeat paths.

## CI evidence on the exact head (5671e660)

| Run | Event | Result |
|---|---|---|
| 50613554588 | push | test job success |
| 50613556285 | pull_request | test job success |
| 50614163817 | workflow_dispatch (base_proof=true, mutation=true; started before this audit, not by me) | test 165 pass / 0 fail / 809 expect() / 11 files; base proof 8 pass / 19 fail of 27; mutation A 2 failing, B 3, C 1 (all DETECTED) |
| 50614988155 | workflow_dispatch, started by PAY3-B3 with ref=5671e660c, base_proof=true, mutation=true | all three jobs success; test 165/0/809/11 files; base proof 8/19 of 27; mutation A 2, B 3, C 1 (all DETECTED) |

Base proof (my run and 50613324480): 27 tests, 8 pass and 19 fail on a11a5ec. The 8 that pass on base are the repeat-returns-same-order test, the valid-order shape test, the failed-Razorpay-removes-claim test, the finished-order-has-no-claim test, the two different-amount 409 tests, the index-covers-credit-only test, and the ordinary game order test. The other 19 fail on base, as expected for the new behaviour. CHANGELOG runs 50613324480 (manual) and 50613172379 (push, da81972) re-read: 165/0, and for 50613324480 base 8/19 and A/B/C 2/3/1, all match.

Not verified: the CHANGELOG line about a local run giving "808 expect()" (local bun not used, per brief). Cross-repo claims (Moneypenny PR #20, "Moneypenny ignores repeats", Moneypenny's live inr_packs, the housie price table) cannot be verified from this repo.

## Findings

### Major

**M1. Header claims a repeat returns the same order while the first call runs or after it finished. Untrue.**
`functions/api/pay/credit-order.js:20`. A repeat during a first call slower than about 5 s gets HTTP 409 (lines 91, 101; test at `test/credit-order-claim-dead-rows.test.js:180`). After a first call that failed (claim deleted at line 116), a repeat opens a NEW order. The same header's own LIMIT (lines 9-10) contradicts the sentence. Rewrite to the limits.

**M2. Docs "Behaviour changes (complete list)" says game orders are untouched. Untrue.**
`docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:34` (item 9, under the heading at line 24). `functions/api/pay/order.js:25-28` now refuses `product = moneypenny_credits` with HTTP 400. The same doc lists that refusal at line 97, and CHANGELOG line 15 and PR body item 5 list it, so the doc is internally inconsistent. Fix item 9 and add the refusal to the list.

**M3. The 8-second Razorpay timeout does not always yield "502, claim removed". Payer-safety defect, and the docs and PR body say otherwise.**
Mechanism (read from code, not run locally):
- `functions/_lib.js:18`: `const data = await r.json().catch(() => ({}));`. If Razorpay sends 2xx headers and the 8 s abort fires while the body is still arriving, the body read rejects, is swallowed, and `rzpFetch` returns `{}`. `r.ok` is true, so line 19 does not throw.
- `functions/api/pay/credit-order.js:110-118`: the catch block (and its claim DELETE) is not entered. Line 119 clears the timer and `order.id` is undefined.
- Lines 122-123: the step-3 bind of `undefined` either throws (caught, `recorded = 0`) and returns 502 at line 128 with the claim left in `claiming` (no DELETE on this path), or writes NULL.
- Result: the Razorpay order may exist and is unrecorded; the claim stays for 2 minutes, then a repeat opens a second order. The payer gets no order id, so no double charge at the payer, but the payer is stranded for up to 2 minutes and the stated limit list does not name this path.
- Statements that are untrue for this path: `docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:12` ("A timeout is treated like a refusal: the claim is removed"), `:28` (item 3), CHANGELOG line 10 and line 15 ("A Razorpay refusal or timeout removes the claim"), PR body behaviour item 3 ("...fails with HTTP 502 and the claim is removed").
- Test gap: `test/credit-order-claim-dead-rows.test.js:150-164` hangs before headers. No test covers a body stall, and no mutation covers it. Fix: treat a body-read failure as an error on the order route (for example, throw when `order?.id` is missing, or stop swallowing the JSON error in `_lib.js:18` for this call), then add a test.
- Caveat: how D1 treats an `undefined` bind was not verified here.

**M4. "The claim row is deleted/removed" is untrue when the DELETE itself fails. Untrue wording; low impact.**
`functions/api/pay/credit-order.js:116`: `.catch(() => {})` swallows a DB error on the claim DELETE. Then the claim stays for 2 minutes and the payer gets 409s on retry. The statements that say the claim is removed: `credit-order.js:113` comment, `docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:29` ("the claim row is deleted before the 502 is returned"), CHANGELOG line 15, PR body. Add the qualifier (or retry the DELETE) and record the database-failure case in the limits.

### Minor

**m1. Contradiction between the run-route header and CHANGELOG.** `functions/api/pay/credit-outbox-run.js:20-22` (head) now says whether the Moneypenny cron writes a log is "NOT verified". The base comment (lines 12-14) said it writes a log line, and CHANGELOG line 31 (0.3.2 entry, same file) still says "the Moneypenny cron only writes a log line". Pick one statement and make both match.

**m2. Overstated reasoning in the placeholder comment.** `functions/api/pay/credit-order.js:70`: "verify (which needs "order_...") never matches it". `functions/api/pay/credit-verify.js:17` does a plain lookup by `razorpay_order_id` with no prefix check. The true claim is narrower: a signed Razorpay order id never equals a `claim_` id.

**m3. Prior lookup is not scoped by product.** `functions/api/pay/credit-order.js:75` (`WHERE site=? AND site_payment_ref=?`, no product filter). A row of another product under the same site and ref would be matched. Plan mismatch then gives 409 rather than a wrong order, so the harm is a blocked payer. Reachability not verified (order.js is only reachable with a site key that can write under MNP_HOST).

**m4. "Stray and unpaid" asserted, then disclaimed.** `functions/api/pay/credit-order.js:9-10` and PR body line 6: "The first order is stray and unpaid, but this code cannot prove it". The first half is stated as fact. Drop "and unpaid" or state it as an inference.

**m5. Mutation script message contradicts its logic.** `tools/mutation-check.sh:25` says the run "counted as detected only if a test failed cleanly", but `overall=1` (line 26) counts it as a failure. Reword the message.

**m6. CI citations point at the superseded head.** CHANGELOG line 26 and the PR body CI section cite da81972 as "same head". Head 5671e660 has its own green runs (table above). Cite them.

**m7. Test gap for M3.** Covered under M3. No test for a body-read stall; no mutation for the body path.

### Security review (d)

- `.github/workflows/ci.yml`: `actions/checkout` pinned to 11d5960a326750d5838078e36cf38b85af677262 and `oven-sh/setup-bun` to 0c5077e51419868618aeaa5fe8019c62421857d6. Both resolved (gh API) to the upstream v4 and v2 commits. Top-level `permissions: contents: read`. `persist-credentials: false` on every checkout. No `secrets.*` reference anywhere.
- Dispatch inputs (`ref`, `base_proof`, `mutation`) are used only in `with:` (checkout ref) and `if:` conditions, never in a `run:` shell. No injection path. The base-proof job runs the script from the chosen ref; acceptable because dispatch needs write access and the job has no secrets.
- `tools/base-proof.sh`: static escaping of titles, `timeout 60` per test, no secrets. Counts are exact (27).
- `tools/mutation-check.sh`: static sed expressions (each verified to change the file, else reported invalid); file restored by `git checkout`. Message issue is m5.
- Informational: the checkout action logs a Node 20 deprecation warning (run log). Not a finding for this PR.

### Secrets and personal data (e)

- No credentials, keys or tokens in the changed files. Only test stand-ins: `test_secret_value`, `whsec_test`, `mnp-purchase-secret`, `recon-key` (`test/credit-order-claim-dead-rows.test.js:23`).
- Every e-mail in the changed files is `example.com` or `other.in` (test fixtures). No phone-number-like strings.

### Other checks (a)

- Migration 0016 header (`migrations/0016_credit_order_claim_unique.sql:2-6`): the mechanism (existing non-unique index from 0003, `INSERT OR IGNORE` change count, partial index on `moneypenny_credits`) is accurate. Verified 0003 index and the partial condition.
- `functions/_mnp.js` header (lines 6-9): accurate. The dead-row list (`deadRowsOf`, lines 21-23) selects no payer e-mail; the push path (`deliverCredit`, line 66) does send it.
- `static/version.json` notes: accurate, and it says "Not deployed".
- CHANGELOG 0.3.3 entry: accurate except the items above (lines 10, 15, 26).
- Retention (`docs` line 96, `functions/_retention.js`, `functions/api/pay/retention.js:8`): dry run unless `apply=1` and `RETENTION_LIVE==="1"`; no cron in `wrangler.toml`. Statement is accurate.
- Duplicate finder SQL and the `apply` path (docs section 2): correct and tested against real migrations (test lines 223-240).

### Payer safety (b)

- Takeover is one conditional UPDATE (`credit-order.js:83`); a second taker sees 0 changes and re-reads. Tested (test:127).
- An original call that finishes after a takeover fails its step-3 UPDATE (`rzp_order_id` changed) and returns 502 without overwriting the new claim (lines 122-128). Correct.
- The DELETE on error matches only its own placeholder (line 116). Correct, except M4.
- Duplicate Razorpay orders: the limit is stated (header 9-10, docs 17-20, CHANGELOG 6), except the body-stall path (M3) and the "same order comes back" overclaim (M1).
- 8 s timeout: correct for headers and body-less stalls; wrong for body stalls (M3).

## Unverified / incomplete items (not counted as findings)

- Razorpay behaviour for stray orders (stated as unverified in the docs).
- D1 binding of `undefined` (see M3 caveat).
- Moneypenny-side claims (PR #20, "ignores repeats", live price lists).
- The local-run count of 808 expect() calls (local bun not used).

## Cleanup

Shallow clone at `C:\ct\pay3-b3` (repo under `/c/ct/pay3-b3/repo`) deleted after this report. No PR comment, push, merge or deploy was made. Only the repo's own `workflow_dispatch` was triggered (run 50614988155).
