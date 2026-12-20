# PAY3-B6 audit - FChecklist/itservices-site PR 14 (v0.3.3, NOT deployed, NOT merged)

Status: COMPLETE (read-only; no edits, pushes, merges, deploys or PR comments)
Agent id: PAY3-B6 (independent read-only auditor)
Project: IT_SERVICES
Repo: FChecklist/itservices-site, PR 14, branch fix/its-order-race-dead-alert
Base: a11a5ec (master)
Head SHA verified with gh api pulls/14: fd01ef69adb21015d3d4f48b48e182d07ba8810b
Verdict: FAIL (2 Major, 11 Minor, observations listed separately)

## Verdict basis

Two Major findings, both on the payer-money path:
- M-1: a code comment added by this PR states a recovery path that does not exist (functions/_mnp.js:84).
- M-2: the deploy-window safety margin is presented as sufficient, but the base code it protects against has no timeout (migrations/0016 header, docs section 4, CHANGELOG, PR body).

Neither is a code defect in the new credit-order claim logic itself. The claim, takeover, timeout and rollback logic checked out (see "Verified" below).

## Major

M-1. Untrue mechanism in the sweep comment (payer money, missed-webhook payments)
- functions/_mnp.js:83-84: "If 25 or more such payments exist, this sweep may never reach the others; they are filed only by their own webhook."
- The statement is false. queueCredit is called only from the webhook handler (functions/_central.js:11, the line-95 call in the file) and from the sweep (functions/_mnp.js:87). functions/api/pay/reconcile.js:35 upserts payment rows but never calls queueCredit. A payment whose webhook never arrived has no "own webhook" path: the sweep is the only path that files it.
- Consequence: with 25 or more stranded payments (docs section 9; CHANGELOG.md:27 says they "can fill that limit"), every later missed-webhook payment is never filed and never credited. The comment tells a maintainer the opposite. The owner-facing status route (functions/api/pay/credit-outbox-status.js, via functions/_mnp.js:28-31) counts only credit_outbox rows, so an unfiled payment is not counted or alerted anywhere in code.
- Fix: state the real mechanism ("the sweep is the only path that files a missed-webhook payment; with 25 or more stranded rows it can starve") and make the owner-facing count include paid Moneypenny payments with no credit_outbox row.

M-2. The 2-minute deploy drain is presented as a safety bound, but it is not one
- migrations/0016_credit_order_claim_unique.sql:6 ("wait at least 2 minutes so requests on the old code can finish"); docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:51, :55-58, :95; CHANGELOG.md:28; PR body "Deploy order" section.
- Base functions/api/pay/credit-order.js:52 calls rzpFetch with no abort signal. functions/_lib.js:16-21 (unchanged by this PR) has no timeout. A pre-0.3.3 call that started before the deploy can therefore still be in flight after 2 minutes.
- Path: the index is applied (0016) while that old call is still in flight, and a 0.3.3 row for the same payment_ref exists or appears. The old call's base line 54 `INSERT OR IGNORE` is then silently dropped, but its order id has already gone to Moneypenny and the payer. The payer pays an order with no pay_order row, so the money is captured and never credited (docs section 9 path).
- The docs say the margin is sufficient and do not disclose that the old code has no bound. The consequence is not stated.
- Fix: state that 2 minutes is not a bound; require the owner to confirm (Cloudflare logs) that no pre-0.3.3 invocation is still running before applying 0016, or record the residual risk as accepted; re-run the duplicate finder immediately before applying 0016.

## Minor

m1. functions/_mnp.js:21-22 (last_error comment): lists only "Moneypenny's error code" and "refunded_or_disputed". Code also stores the HTTP status number (_mnp.js:69) and "unreachable" (_mnp.js:70). The value is Moneypenny's error CODE, capped at 80 characters (_mnp.js:69), not its error text.

m2. functions/api/pay/credit-outbox-status.js:12 ("the same constant-time comparison"): same() at functions/_lib.js:10 returns false early when lengths differ, so it is not fully constant-time. Overstated claim in a new comment (the run route at credit-outbox-run.js:28 uses the same helper).

m3. functions/api/pay/order.js:23 and :29: product is not trimmed or case-folded, so " moneypenny_credits" or "Moneypenny_Credits" passes the refusal and writes a row the unique index and the prior lookup (credit-order.js:78) do not cover. order.js authSite accepts any site key, so this matters only for a caller holding Moneypenny's key. The comment "the product is refused here" is true only for the exact string.

m4. CHANGELOG.md:36 "Behaviour changes (complete list)": omits the new env var CREDIT_ORDER_TIMEOUT_MS (credit-order.js:69) and the new `claiming` row state (described under "What changed", CHANGELOG.md:8, but not in the list). Substantive changes are listed.

m5. CHANGELOG.md:54-60 rewrites the 0.3.2 entry in place: the original sentence that the Moneypenny cron "only writes a log line, and no owner e-mail or alert exists" and the PR #20 note were replaced with "UNVERIFIED", and a "corrected in 0.3.3" note was added. The webhook-filing fact it cites was already true in base (base functions/_central.js:95 calls queueCredit), so this is not a 0.3.3 correction. History should be appended to, not rewritten.

m6. docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:117-125 (stranded-payment finder): it sees only payments already in the `payment` table (created by the webhook, _central.js:95, or reconcile.js:35). A capture that neither path recorded is invisible. The output also omits payment.notes, which holds payment_ref and game_id (credit-order.js:115; stored by _central.js:44-50), so the owner cannot map a stranded row to a Moneypenny payment_ref from the output.

m7. docs section 4-5 and section 9 (docs:70-78, :133): no procedure for resolving duplicate pay_order rows so migration 0016 can pass; the finder output has no paid/unpaid column. Section 9 says "section 5 lists them" for paid duplicates, but section 5 does not check status.

m8. docs:43 (retention): accurate on what is deleted (unpaid orders with no payment row), but does not state the consequence: a late payment on a deleted recorded unpaid credit order is a stranded payment, which section 9's cause list does not mention. Retention is off by default (functions/api/pay/retention.js:8).

m9. test/credit-order-claim-dead-rows.test.js:812: comment "LIMIT: the first order is stray and unpaid; this code cannot prove that" asserts "stray and unpaid" as fact and then says it cannot be proven.

m10. docs:105 says base-proof.sh "exits 1 unless the split is 8 pass and 23 fail". The script takes the expected counts as arguments; the 8/23 requirement is enforced only by ci.yml:70.

m11. Line reference check: the sweep query is at functions/_mnp.js:85 (the LIMIT note is 83-84). Line 82 is the requeue UPDATE. No doc cites :82 for the sweep, so no false citation.

## Observations (pre-existing, not changed by this PR; relevant to payer safety)

- The repeat path does not compare game_id (base credit-order.js:46; head credit-order.js:80). A repeat with a different game_id returns the existing order with the first game_id.
- In the no-index window, `.first()` on duplicate credit rows (credit-order.js:78, no ORDER BY) returns an arbitrary row, so a repeat may return an order other than the one the payer paid.
- ?requeue=1 (credit-outbox-run.js:20; _mnp.js:82) re-sends rows that died after 5xx. Whether Moneypenny honours the idempotency key (`pay:<path>:<payment id>`, _mnp.js:67) is UNVERIFIED here.

## Deploy, rollback and sequence analysis (item a)

- Deploy 0.3.3, then index 0016 (documented order): protected only if M-2 holds.
- Index applied before the code is live: base line 54 INSERT OR IGNORE drops a row when a concurrent call exists, and the dropped order id is already with the payer (documented, docs:56).
- Old in-flight call outlives the drain: M-2 above (not documented).
- Migration fails on duplicates: index not created; 0.3.3 code keeps the race window. Resolution procedure missing (m7).
- Rollback after 0016 without DROP INDEX: base prior lookup (base credit-order.js:44-47) returns any row, including claim_ placeholders, as repeat:true. Payer gets an id that is not a Razorpay order (documented, docs:60).
- Rollback after DROP INDEX: window reopens and stuck claims remain (documented, docs:62).
- Takeover race: one conditional UPDATE wins (credit-order.js:86). The loser re-reads. Original call's step 3 changes 0 rows (line 140) and answers 502 with no id; its catch DELETE (line 131) matches only its own placeholder. No double credit from this path.
- Step-3 database failure after Razorpay answered: 502, claim stays, no id returned. Takeover after 2 minutes opens a second order whose first was never shown to anyone. Not stranded money.
- Failed claim DELETE: same as above (test line 358).

## Verified (true as stated)

- fd01ef6 touches only CHANGELOG.md (+2 -1). Head SHA matches gh api.
- Index name pay_order_credit_ref_uq is the same in migration 0016 line 16, docs section 4 line 62, and the test line 382 (DROP INDEX). Partial unique index is standard SQLite; D1 acceptance was NOT tested here (tests run on bun:sqlite; no D1 access).
- Base line 54 INSERT OR IGNORE and base lines 44-47 (no product filter; any row returned as repeat) match the docs.
- Migration 0003 index is non-unique (0003:4).
- Docs section 5/6/9 SQL: all tables and columns exist (payment, pay_order incl. site_payment_ref and product, credit_outbox columns per 0015:7-20, ledger_issues paid_twice_for_one_site_payment in 0008/0011). All statements are SELECT-only.
- Stranded-payment mechanics: captured -> status 'paid' (_central.js:39); queueCredit returns queued:false when no pay_order row (_mnp.js:45-47); reconcile.js:31 does not flag it; reconcile.js:54 lists paid duplicates.
- 8 s limit covers headers and body: rzpFetch swallows body errors (_lib.js:18); the order-id check (credit-order.js:124) turns that into a failure; the claim is deleted (:131). Covered by test line 344 and mutation D.
- order.js:29 refuses before any Razorpay call (test line 330).
- Credit-row filter on the prior lookup (credit-order.js:78) and the unique-violation-only catch (line 107; other errors rethrown).
- Step-3 failure logged (credit-order.js:145).
- Dead-row SELECT excludes payer_email (_mnp.js:24; test line 257).
- Retention runs only with apply=1 and RETENTION_LIVE=1 (retention.js:8); wrangler.toml has no triggers.
- Status and run routes return 404 on wrong or missing key; status route sends nothing (test line 319).
- Test titles: 31 unique; no title is a substring of another (checked by script over the file). 8 tests pass on base: repeat-after-first, answer shape, failure removes claim, no claim_ after success, different-amount 409 (x2), index covers credit only, order.js game order.
- Pinned actions: 11d5960a... is actions/checkout v4 and 0c5077e5... is oven-sh/setup-bun v2 (compare = identical).

## CI on the exact head (item e)

- Push 50627663309 on fd01ef69: success. Pull request 50627666733: success.
- Builder dispatch 50627709962 (ref=head, base_proof=true, mutation=true): test job 169 pass, 0 fail, 828 expect() calls, 11 files; base-proof 31 tests, 8 pass, 23 fail, "MATCHES THE EXPECTED SPLIT"; mutations A 2 failing, B 4, C 2, D 1, all DETECTED. All three jobs success. Confirmed from job logs.
- My own dispatch run 50629789093 (ref=fd01ef69adb21015d3d4f48b48e182d07ba8810b, base_proof=true, mutation=true): all three jobs success. test 169 pass, 0 fail, 828 expects, 11 files; base-proof 8 pass, 23 fail, MATCHES; mutations A 2, B 4, C 2, D 1, all DETECTED. Reproduces the builder's counts.
- 85f6642 manual run 50627193555: success; same counts as CHANGELOG.md:46 (test 169/0/828/11; base 8/23; A2 B4 C2 D1). Push 50627155524 and PR 50627160986: success.
- Earlier failed runs on 03496fe (50620808025, 50620813643, 50620839097): conclusion failure as the PR body says. I did not inspect their logs.
- Note: while listing dispatch runs I also saw run 50629515189 on the same SHA. It is not mine and I did not open or read it.

## Security and secrets (items f, g)

- ci.yml: top-level permissions contents: read; persist-credentials: false on every checkout; no secrets referenced; `inputs.ref` and boolean inputs are used only in `with:` and `if:`, not in run: shell text (no injection); no pull_request_target. Nothing deploys or merges.
- base-proof.sh and mutation-check.sh: fixed arguments from ci.yml; sed patterns match the target lines (credit-order.js:109-118, 124 as stated); mutation-check refuses a dirty tree including untracked files (git status --porcelain); each mutation is restored by git checkout.
- Diff secrets scan: only test fixtures (test_secret_value, whsec_test, rzp_test_abc, mnp-purchase-secret, example.com addresses, and typed.in.card.window@other.in). No real key, token or personal data.

## Not checked / limits

- D1 acceptance of the partial index was not tested (no D1 access, no local bun by instruction).
- Moneypenny behaviour (its idempotency, its cron, its manual credit) is UNVERIFIED here, as the docs state.
- Live Pages deploy state and the live database were not inspected.
- The 0.3.3 test-job failure reasons on 03496fe were not inspected.
