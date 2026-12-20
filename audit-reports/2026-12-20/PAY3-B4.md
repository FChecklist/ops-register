# PAY3-B4 audit report (read-only)

- Auditor: PAY3-B4 (independent, read-only; no edits, pushes, merges, deploys or PR comments)
- Project: IT_SERVICES | Repo: FChecklist/itservices-site | PR 14 (open, mergeable clean, not draft)
- Head SHA verified (gh api pulls/14): 3c770e9a6f77c7d49604f8b34452021be9ab1cdd (matches brief; branch fix/its-order-race-dead-alert)
- Base: a11a5ecef536c037046664207bddacba626024ac (master). Diff: 13 files, +841 / -18.
- Version under audit: 0.3.3 (CHG-ITS-20261220-W3W4), not deployed, not merged.

## VERDICT: FAIL

Major findings exist (below). Per the brief, any Major = FAIL. The code logic that was checked (claim, takeover, timeout, reply-without-id path, order.js refusal, outbox status route) is largely sound; the failures are untrue statements and one deployment-sequencing hazard.

## CI evidence on the exact head (verified from logs)

- Push run 50617715968: test job success (event push).
- PR run 50617719183: test job success (event pull_request).
- Manual run 50617770958 (workflow_dispatch, ref=3c770e9, base_proof=true, mutation=true): test success, base-proof success, mutation success.
  - test log: " 168 pass / 0 fail / 822 expect() calls / Ran 168 tests across 11 files". Matches the builder.
  - base-proof log: "BASE-PROOF TOTAL: 30 tests, 8 pass, 22 fail (expected 8 pass, 22 fail)" and "MATCHES THE EXPECTED SPLIT". Per-test list checked: the 8 passing on base are regression guards (repeat returns same order, response shape, claim-free finished order, mismatch 409, game order still opens, etc.); the 22 failures are the new behaviour (claim, 409, takeover, timeout, DB refusal, dead rows, status route, order.js refusal, game-row-blocks). Consistent with a real test of the fixes.
  - mutation log: A "DETECTED, 2 test(s) failed"; B "DETECTED, 4"; C "DETECTED, 2"; D "DETECTED, 1". Matches PR body.
- My own dispatch: run 50619601032 (workflow_dispatch, ref=3c770e9a6f77c7d49604f8b34452021be9ab1cdd, base_proof=true, mutation=true). RESULT: success (test 168 pass / 0 fail; base-proof 8 pass / 22 fail, MATCHES; mutation A 2, B 4, C 2, D 1, all DETECTED). Matches run 50617770958.
- The run list also shows another workflow_dispatch run 50619532289 on the same SHA; it is not mine and was not inspected.
- pinned actions: actions/checkout 11d5960a326750d5838078e36cf38b85af677262 (= tag v4) and oven-sh/setup-bun 0c5077e51419868618aeaa5fe8019c62421857d6 (= tag v2) verified via GitHub API. Bun pinned 1.3.14 (ci.yml:43, :64, :83).

## Findings by severity

### MAJOR (each one = FAIL)

M1. Untrue stuck-claim time bound and recovery (the brief's "failed claim DELETE" item).
- CHANGELOG.md:21 "A failed claim DELETE, or a database failure after Razorpay answered, leaves a claim for up to 2 minutes".
- docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:40 "A claim can stay up to 2 minutes ...".
- docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:5 says "Every statement below is a fact about the code at the cited file:line, or it is marked UNVERIFIED" - not true for :40.
- functions/api/pay/credit-order.js:127 logs "the 2-minute takeover will clear it"; :124-125 comment "the claim stays until the 2-minute takeover"; PR body repeats both.
- Code facts: the takeover (credit-order.js:85-89) runs only inside a repeat call's loop. Nothing else removes a claim. No sweep is scheduled (functions/api/pay/retention.js:3 "NOT scheduled yet"); the retention SQL (functions/_retention.js:8) only deletes rows older than 30 days and only with RETENTION_LIVE=1 (retention.js:8). The credit-outbox status route (credit-outbox-status.js) counts only credit_outbox states, not pay_order status 'claiming', so stuck claims are invisible without the manual SQL in docs section 6.
- Impact: a claim persists until a repeat call arrives after 2 minutes, which can be never. "Up to 2 minutes" and "will clear it" are false statements the change adds.

M2. Overstated "share one order" (the PR title and the headline claim).
- PR title and body Summary: "concurrent credit calls share one Razorpay order while the first call runs".
- CHANGELOG.md:8 "Concurrent calls with the same credit payment_ref share one Razorpay order while the first call runs".
- static/version.json:1 notes: "concurrent calls with the same payment_ref share one Razorpay order while the first call runs".
- Contradicted by the code and docs: credit-order.js:20-22 and :91, :95 (repeat gets HTTP 409 with no order after about 5 s), and docs section 2 row "still running after about 5 s -> HTTP 409, no order" and CHANGELOG limit "A first call still running after about 5 seconds makes a concurrent repeat answer HTTP 409". When the first call takes longer than 5 s, the repeat shares nothing.

M3. Workflow and script comments say "three mutation checks"; there are four.
- .github/workflows/ci.yml:7 "the three mutation checks"; :26 input description "Also run the three mutation checks"; :84 step name "Three mutation checks".
- tools/mutation-check.sh:30-33 runs four (A, B, C, D); the script header and docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:91 say four; the PR body says four.

M4. Deployment-sequencing hazard that the docs do not state (payer-safety).
- docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:52-53: apply migration 0016 (step 3), then deploy the 0.3.3 code (step 4). The docs say "do not deploy before step 3" but do not say the reverse window is unsafe.
- In the window, the live code is still the base code. Base credit-order.js (a11a5ec) inserts after Razorpay with "INSERT OR IGNORE" and does not check the change count (base line 54). A concurrent second call therefore gets a second Razorpay order, the unique index silently refuses its row, and the payer receives that unrecorded order id.
- Afterwards the payer's verify call finds no pay_order row (functions/api/pay/verify.js:17 returns 404 "unknown order for this site"), and queueCredit (functions/_mnp.js:45) finds no order, so no credit is delivered for money Razorpay captured. Before the index, both rows would have been recorded.
- Not mentioned in the CHANGELOG, docs or PR body. Needs either "apply migration and deploy together" or a stated window.

### MINOR (not FAIL on their own; fix recommended)

m1. credit-order.js:23 (pre-existing text, not added by this PR): "credit-verify and the webhook report this one, never one typed into the card window later". The webhook stores the Razorpay-reported e-mail (functions/_central.js:50 p.email ?? null) and verify.js:27 prefers p.email. The credit push itself uses the stored e-mail (functions/_mnp.js:45-48, :66), so no payer leak. Sentence is untrue; not introduced by 0.3.3.
m2. credit-order.js:101-105: INSERT OR IGNORE hides every insert failure, not only the unique refusal. A non-unique failure (e.g. a NOT NULL) loops 20 times and returns 409 "still being set up", a misleading message.
m3. credit-order.js:139 tells the payer "do not retry" when Razorpay did open an order and only the database record failed; the claim then blocks retries for up to 2 minutes (or forever without a repeat, see M1).
m4. PR body and docs list duplicate-order paths but do not name the step-3 database failure (credit-order.js:133-139) as a duplicate path; it is covered only indirectly by the takeover.
m5. PR body cites "database calls have no time limit (credit-order.js:85-89, :133-139)". The claim INSERT (:101) and the prior SELECT (:79) also have no limit; the citation is incomplete.
m6. functions/api/pay/credit-outbox-run.js:15 "a second call finds nothing new to send from this route's own rows": due pending rows are retried on a second call (deliverCredit runs for next_ms<=now). Overstated.
m7. tools/mutation-check.sh:28 counts any failing test, including a crash or a hung run with a summary, as DETECTED. No distinction between a guard test and a broken file.
m8. Mutations cover four guards only. Not covered by any mutation: order.js refusal (order.js:28), prior-row product filter (credit-order.js:79), step-3 compare-and-set (credit-order.js:133), status route key check (credit-outbox-status.js:17), dead-row e-mail exclusion (_mnp.js:23). Tests exist for most of these, but a mutation would not catch their removal.
m9. tools/base-proof.sh:19 uses bun test -t (substring match). Checked: 30 titles, all unique, none contained in another, so no miscount today. Fragile for future titles.
m10. functions/api/pay/order.js:28 now refuses product moneypenny_credits with 400. Whether any other caller (Moneypenny) still sends that product is UNVERIFIED in this repo; a caller would break.
m11. CHANGELOG.md 0.3.2 entry was edited in place (the "Corrected in this version" bullet). Earlier release notes were rewritten; prefer a new entry.

## Security review of CI and tools (d)

- .github/workflows/ci.yml: top-level permissions contents: read (:31); no secrets; persist-credentials: false on every checkout; no pull_request_target; actions pinned to full SHAs that match v4/v2 tags. Inputs (ref, base_proof, mutation) reach only `with:` and `if:` expressions, never a shell line; run lines are static (:45, :70, :85). Base checkout pinned to a11a5ec (:59). No finding.
- tools/base-proof.sh: exit 1 unless the counts match (:26-29), as the brief says. Takes only fixed arguments from the workflow. No finding beyond m9.
- tools/mutation-check.sh: sed expressions are literals; restores the file with git checkout after each run; exits 1 for not applied, not detected, or no summary (:17-27, :34). See m7.

## Secrets and personal data (e)

- Scan of 802 added lines: no live keys, tokens, private keys, passwords or personal names. Test secrets are placeholders (test_secret_value, whsec_test, mnp-purchase-secret, recon-key). E-mail addresses are fictional fixtures (example.com, other.in). No finding.

## Comment and doc accuracy checks (a) that held

- credit-order.js:40 CLAIM_STALE_MS, :43 timeout, :74 wait 20x250 ms, :79 product filter, :112 timer, :118 order-id check, :120-127 delete-own-claim, :133-139 step-3 compare-and-set: all match the code.
- functions/_lib.js:18 swallow of body-read error: matches the comment.
- functions/_mnp.js:23 deadRowsOf column list excludes payer_email: matches. _mnp.js:24-25 and the run-route comments are accurate. The run route returns 503 when dead_total > 0 (credit-outbox-run.js:29): matches.
- functions/api/pay/verify.js:14 rejects non-"order_" ids: matches credit-order.js:72-73.
- migrations/0003_orders_keys.sql:4 non-unique (site, site_payment_ref): matches docs section 1. Migration 0016 header: matches.
- Duplicate-finder SQL in docs section 5 carries the markers the test reads (test:236-240): matches.
- Test count: 30 tests (matches PR body; new tests at :343-377 are the three PAY3-B3-labelled additions; the label refers to another auditor's report ID and is a note-only issue).

## Tests: would they fail without the fixes? (c)

- Mutations A, B, C, D each fail at least one test (CI evidence above). Base proof 8/22 with credible failing causes. Consistent with the claim that the tests guard the change, subject to m8.
- Hostile point: test at test/credit-order-claim-dead-rows.test.js:358 ("the 2-minute takeover is the backstop") encodes the M1 claim as a passing assertion. Tests do not check the stuck-claim time bound against a real sweep, so they cannot catch M1.

## Update: my own dispatch run 50619601032

- workflow_dispatch on 3c770e9a6f77c7d49604f8b34452021be9ab1cdd (base_proof=true, mutation=true): conclusion success; jobs test, base-proof, mutation all success.
- test: 168 pass, 0 fail, 11 files (log). base-proof: 8 pass, 22 fail, MATCHES. mutation: A 2, B 4, C 2, D 1, all DETECTED.
- Informational: the run log shows an Actions annotation that actions/checkout v4 runs on Node 20 (forced to Node 24). Not a payer issue; the pinned SHA is still a valid v4 release.

## Scope notes

- Another workflow_dispatch run on the same SHA (50619532289) appeared in the run list; not inspected.
- The unrelated workflow "pt27 linux check" was not touched.
- No edits, pushes, merges, deploys or PR comments were made. Only the two workflow_dispatch runs above were triggered.
- Scratch clone /c/ct/pay3-b4 deleted after the audit (see final step).
