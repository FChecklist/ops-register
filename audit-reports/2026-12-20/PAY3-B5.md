# PAY3-B5 read-only audit: IT_SERVICES, FChecklist/itservices-site, PR 14, version 0.3.3

Auditor label: PAY3-B5 (independent, read-only). Agent id: not supplied by the harness.
Head SHA audited: 919d5c418d640deca0a580299f318d3f99bf27e8 (verified with gh pr view 14; branch fix/its-order-race-dead-alert)
Base SHA: a11a5ecef536c037046664207bddacba626024ac
PR state at audit: open, not merged, not deployed.
Scope: 13 files, +889/-22.

## VERDICT: FAIL

There are Major findings (below), so the verdict is FAIL. Nothing was merged, deployed, pushed or commented on.
One claim is not checked: PR body says earlier failing runs 50620808025 / 50620813643 / 50620839097 failed on one deploy-window test that was fixed in 919d5c4. I did not fetch those runs, so that claim is NOT VERIFIED.

## CI (d): reproduced on the exact head SHA
- My own dispatch run 50624229914 (ref = 919d5c4, base_proof=true, mutation=true): all jobs success.
  - test: 169 pass, 0 fail, 828 expect() calls, 11 files.
  - base-proof: 31 tests, 8 pass, 23 fail; "MATCHES THE EXPECTED SPLIT".
  - mutation: A 2 failing, B 4, C 2, D 1; all DETECTED.
- The PR's manual run 50621202118 shows the same numbers (job logs 156199043474, 156199043661, 156199043753).
- Push run 50621183809 and PR run 50621188391 are on the head SHA and succeed, but base-proof and mutation were skipped in both.
- I also saw an unrelated extra dispatch run (50622700770) in the run list. I did not inspect it.
- Pinned actions verified: actions/checkout 11d5960a... is tag v4; oven-sh/setup-bun 0c5077e5... is tag v2 (ci.yml:37, :41).

## (a) Money safety under deploy and rollback orders

Confirmed claim (the builder is right about the mechanism):
- Base credit-order.js:44 looks up the prior row with no product filter; :54 inserts with INSERT OR IGNORE after Razorpay; :56 returns order.id.
- If migration 0016 exists when 0.3.2 inserts a second row for one payment_ref, the insert is silently ignored, and that Razorpay order id reaches the payer unrecorded.
- verify.js:16-17 returns 404 for an unknown order. _mnp.js:45-46 returns queued:false, so no credit is pushed.

Safe order, as documented: 0.3.3 without the index (credit-order.js:98 plain INSERT; test "with the unique index absent and both prior lookups hidden", test file line 381) records both orders, so nothing is lost. Duplicates are then caught by the finder, and migration 0016 refuses to apply if any remain (migration line 9; test line 225). The recommended order is therefore safe for lost orders.

Findings on money stranding:
- MAJOR A1. A payment captured on a stranded order is not "unrecorded" in the ledger. The webhook still calls upsertPayment (_central.js:95), so a paid payment row exists, but queueCredit finds no pay_order and nothing is credited. reconcile.js:31-40 treats it as a known payment, so it is not listed as unassigned and not alerted. The docs (CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md section 4, line 54) say only "no credit is delivered" and give no detection or recovery step. The doc needs to say this and give a recovery step.
- MAJOR A2. No rollback procedure is documented (docs sections 4 and 7 are silent). Two cases strand money or block payers:
  - Rolling back to 0.3.2 after 0016 is applied (or on any partial deploy, such as a preview or staging Pages deployment still on 0.3.2 against the same D1) recreates the race in A1.
  - Rolling back to 0.3.2 at any time: base credit-order.js:44-47 returns any existing row as repeat:true with its rzp_order_id. A stuck claim_ row is returned as orderId "claim_...". 0.3.2 has no takeover, so that payment_ref is blocked permanently. Razorpay rejects the fake id, so no money is taken, but the payer cannot pay.
- MAJOR A3. Two recorded orders for one payment_ref, if the payer pays both, means two credits (queueCredit is per payment id, _mnp.js:41-51). Reconcile flags paid_twice in ledger_issues, but the docs (section 4, line 56) say only "the owner decides which order stays" and do not cover refunds or double credit.
- Migration rollback (DROP INDEX) reopens the no-index window, which the docs describe as safe for recorded orders. The docs should say so. Minor.
- MAJOR A4 (pre-existing, not changed here, but this change creates the class of row it affects). _mnp.js:82 selects missing paid payments with LIMIT 25 and no ORDER BY. Stranded payments with no pay_order row stay in that set on every sweep. If 25 or more exist, they can starve the sweep for legitimate payments. The run route passes limit 25 (credit-outbox-run.js:28).

## (b) Payer safety in the code

Verified as stated:
- Takeover race: one conditional UPDATE (credit-order.js:82-84); test "two calls find the same stale claim" passes.
- Original call finishing after a takeover: its step-3 UPDATE matches zero rows (:136), so it returns 502 with no order id. No path returns two order ids to the payer.
- 8 s limit covers headers and body: :114 timer, rzpFetch swallows body errors (_lib.js:18), reply without order id throws (:120). Timer cleared on every path (:123, :131).
- 502 path deletes only its own claim (:127, WHERE rzp_order_id=claim).
- Non-unique INSERT errors are rethrown (:103); step-3 error is logged (:141).
- order.js refuses moneypenny_credits at order.js:29, before any Razorpay call.
- Prior lookup filters product (:74). This is a behaviour change: a game row with the same payment_ref no longer blocks a credit order (test line 371). The migration header says that is intentional.

Findings:
- MAJOR B1. credit-order.js:35 says "Nothing else clears a claim (no sweep, no cron)". This is untrue. The call's own DELETE (:127) clears a claim, and retention clears claims when switched on (_retention.js:8, retention.js:8). The docs (section 3, line 43) contradict the comment.
- MINOR B2. Docs section 3 line 42 says "A payer is not charged twice by this code path". It is hedged, but the stray-order payment question is UNVERIFIED and the statement should say so.

## (c) Comments, docs, test names, log texts: checked against code

Verified as true: credit-order.js:19-23, :69 (verify.js:14), :70, :110 (notes and amount match base :50-52), :112, :118-120, :124-128, :146-147; credit-outbox-status.js:12 (same 404 and constant-time compare; same() at _lib.js:10); credit-outbox-run.js:13 (no caller; wrangler.toml has no cron); test header line 9; mutation-check.sh line 9; docs section 2 table; CHANGELOG lines 8-10, 13, 16-23 line refs; credit-verify.js:19 (order_payer_email is the stored e-mail, so credit-order.js:23 is right); base-proof.sh:9 (31 titles, no substring pairs, checked with Python).

Untrue statements, all counted as Major per the brief:
- MAJOR C1. credit-outbox-run.js:16 "A second call retries every pending row that is due". The due query has LIMIT 25 (_mnp.js:85), and the run route passes 25 (credit-outbox-run.js:28). Only up to 25 rows per call.
- MAJOR C2. base-proof.sh:7 "on a commit without the 0.3.3 timeout, one test never ends". Contradicted by the base run log (job 156199043661): the two timeout tests (test file lines 152 and 344) end FAIL in about 3014 ms, because of the Promise.race guard.
- MAJOR C3. docs section 4 line 55 cites "test 'deploy window: the 0.3.3 code WITHOUT migration 0016 loses no recorded order'". That is the describe title (test file line 380). The test inside is line 381, titled "with the unique index absent and both prior lookups hidden ...". PR body repeats the describe title.
- MAJOR C4. Wrong line reference: the refusal is at order.js:29; order.js:28 is a comment. Affects docs section 1 table, CHANGELOG line 11, and the PR body.
- MAJOR C5. test file line 277 comment "beforeEach filed one order, which is still pending": beforeEach only writes a pay_order row (status created), not a credit_outbox row, so "pending" is wrong.
- MAJOR C6. static/version.json:2 gives 0.3.3 "released":"2026-12-20" while the notes say "Not deployed". Contradictory and untrue for "released".
- MINOR C7 (fact is right). _mnp.js:21 "can never leak" holds for the answers shown (deadRowsOf is the only path, and the status and run routes use it).

## (e) Security: ci.yml and tools/*.sh
- Top-level permissions: contents read; checkouts use persist-credentials false; no secrets referenced.
- Dispatch inputs are used only in with.ref, not in run: scripts, so no shell injection.
- base-proof.sh and mutation-check.sh: arguments are fixed, the test-title grep is quoted, git checkout restores the file. Nothing unsafe found.
- Note: any workflow_dispatch user with write access can choose any ref to run. This is the expected maintainer power, not a finding.

## (f) Secrets and personal data
- No secret patterns found in the 13 changed files (no live keys, webhook secrets, PEM blocks or user paths).
- E-mails in tests are fixtures (example.com and typed.in.card.window@other.in in test file lines 30, 32). Low risk.
- No personal names in the diff.

## Summary of Major findings to fix before any merge decision
A1 (stranded payment visible but never credited or alerted), A2 (no rollback procedure; 0.3.2 blocks claim_ rows), A3 (double-payment and double-credit not covered), A4 (sweep starvation, pre-existing), B1 (credit-order.js:35 untrue), C1 to C6 (untrue comments, test-name and line-reference errors, version.json wording).
