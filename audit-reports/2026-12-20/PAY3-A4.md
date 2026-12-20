# PAY3-A4 audit report

- Auditor: PAY3-A4 (independent, read-only; no edits, push, merge, deploy or PR comment)
- Project: IT_SERVICES | Repo: FChecklist/itservices-site | PR 14 (fix/its-order-race-dead-alert)
- Version audited: 0.3.3 (CHG-ITS-20261220-W3W4, not deployed, not merged)
- Head SHA (verified with gh pr view / gh api): **3c770e9a6f77c7d49604f8b34452021be9ab1cdd**
- Base SHA: a11a5ecef536c037046664207bddacba626024ac (= current master tip)
- Commits in PR: 8 (f8d03dc ... 3c770e9)

## VERDICT: FAIL

Four Major findings (untrue statements the change adds or newly claims). Under the audit rule, any Major is a FAIL. The credit-order claim logic itself reads correctly against the code, and the CI evidence reproduces exactly. The failures are in CHANGELOG, docs, code comments, a migration header and a test name.

## Verification of the claimed fixes

| Claim from builder | Result |
|---|---|
| Reply without order id is a failure, goes to 502 and deletes own claim | TRUE. credit-order.js:118 check, :120-128 catch and DELETE with `rzp_order_id=? AND status='claiming'`. Caller's claim only. |
| 8 s timer covers reply headers AND body | TRUE. Timer at :112, signal passed to rzpFetch at :115; rzpFetch (_lib.js:17-18) swallows body error and returns {}; the :118 check turns that into a failure. |
| Single conditional takeover (compare and swap) | TRUE. credit-order.js:87-88 `WHERE rzp_order_id=? AND created_ms=? AND status='claiming'`; a losing caller re-reads (:89-92). |
| Step-3 record only if row still our claim | TRUE. :133 `AND status='claiming'` on our id; recorded=0 gives 502 with no overwrite (:135-139). |
| Prior lookup counts only credit rows | TRUE. credit-order.js:79. Base (a11a5ec) lacked the product filter. |
| order.js refuses moneypenny_credits with 400 before any Razorpay call | TRUE. order.js:28, before rzpFetch. |
| failed claim DELETE logged | TRUE, but see Major M1 on what the log text says. |
| migration 0003 non-unique index (0016 needed) | TRUE. migrations/0003_orders_keys.sql:4. |
| verify.js rejects claim_ ids | TRUE. verify.js:14 `^order_\w+$`; credit-verify.js routes through verify.js, so claim rows are unreachable from verify and credit-verify. |
| Retention cites | TRUE. _retention.js:8 (WHERE), retention.js:3 (not scheduled), retention.js:8 (apply + RETENTION_LIVE). No cron in wrangler.toml. |
| dead_rows fields, payer e-mail not selected | TRUE. _mnp.js:22-23 selects 7 columns, no payer_email. Test checks the e-mail is absent from the answer. |
| run route status codes unchanged | TRUE. Base and head both 503 on dead_total>0, else 200 (run route line 18 base, 29 head). |
| version.json | Valid JSON; version 0.3.3, released 2026-12-20 (matches CHANGELOG). |
| "local 808 count removed", "docs rewritten", "B2 untrue text" | No stale 808 or "always removed" wording found in changed files. |

## CI evidence (exact SHA 3c770e9a)

Job logs fetched per job (`gh api repos/.../actions/jobs/<id>/logs`). `gh run view --log` returned only 31 lines (SQLITE_BUSY tracking error), so the per-job endpoint was used.

| Run | Event | Head SHA | Result |
|---|---|---|---|
| 50617715968 | push | 3c770e9a | test success (mutation/base-proof skipped) |
| 50617719183 | pull_request | 3c770e9a | test success |
| 50617770958 | workflow_dispatch (base_proof, mutation) | 3c770e9a | all 3 jobs success; logs read: see below |
| 50617162235 | workflow_dispatch | f8cf43be (old) | base-proof 8 pass/19 expected: DOES NOT MATCH (as PR body states) |
| **50619532289 (my own dispatch, base_proof=true, mutation=true, ref=3c770e9a)** | workflow_dispatch | 3c770e9a | all 3 jobs success; identical numbers to 50617770958 |

Counts confirmed in logs:
- test: 168 pass, 0 fail, 822 expect() calls, "Ran 168 tests across 11 files" (11 .test.js files in test/). Matches.
- base-proof: 30 tests, 8 pass, 22 fail, "MATCHES THE EXPECTED SPLIT". The 8 passes are: repeat-after-first-call, valid-order shape, Razorpay-failure cleanup, finished-order-no-claim, claim different-amount 409, repeat different-amount 409, index-only-credit, game order still opens.
- mutation: A DETECTED 2 failing tests; B DETECTED 4; C DETECTED 2; D DETECTED 1. (Each failing test prints twice in the log; unique counts match the PR body.)
- The new test file has 30 `test(` cases (counted).

## Findings

### Major (all four make the verdict FAIL)

**M1. Untrue claim that a stuck claim clears after 2 minutes.** No code clears a claim on a timer. The takeover (credit-order.js:85-89) runs only when a later repeat call arrives. No cron exists (wrangler.toml has no triggers; retention is unscheduled, retention.js:3). A claim left by a failed DELETE or a DB failure after Razorpay answered stays until a repeat call after 2 minutes, or until retention (30 days, if ever switched on). Untrue statements:
- CHANGELOG.md:21 "leaves a claim for up to 2 minutes"
- CHANGELOG.md:11 "the claim stays until the takeover" (same false premise)
- docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:40 "A claim can stay up to 2 minutes if its DELETE fails..."
- docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:21 "the claim stays until the takeover"
- functions/api/pay/credit-order.js:125 "until the 2-minute takeover"
- functions/api/pay/credit-order.js:127 production log text "the 2-minute takeover will clear it" (operators reading logs will believe a self-heal that does not exist)
- test/credit-order-claim-dead-rows.test.js:358 test name "...the claim stays and the 2-minute takeover is the backstop"

Effect: an owner or operator may treat a stuck claim as self-clearing. Combined with the "do not retry" text at credit-order.js:139 (see m1), a payer attempt can stay blocked with no one acting.

**M2. Wrong cross-reference in the migration header.** migrations/0016_credit_order_claim_unique.sql:9-10 says the duplicate finder is in docs "section 2". It is in section 5 (docs:208-222). Section 2 is "What a repeat call gets". This is the pre-apply safety note for a migration that fails on existing duplicates, so a wrong pointer here matters.

**M3. Wrong cross-reference in code comment.** functions/api/pay/credit-order.js:39 says the stated limit is in "CHANGELOG 0.3.3, docs section 5". The limits are in docs section 3 (docs:37-47). Section 5 is the duplicate finder.

**M4. CHANGELOG 0.3.2 entry asserts an unverified fact as fact.** CHANGELOG.md:45 (0.3.2 entry, edited by this PR) reads "the Moneypenny cron only writes a log line, and no owner e-mail or alert exists (the log-line claim is not verified in this repository). The comment and this entry now say so." The first clause asserts the cron behaviour as fact; the parenthetical says it is unverified; the claim "this entry now say so" is false as written. The PR's own credit-outbox-run.js:20-22 and PR body line 17 say unverified. Moneypenny's cron is not in this repository.

### Minor (do not change the verdict, but should be fixed)

- m1. credit-order.js:139 tells the caller "do not retry" after the DB-record failure. The code permits a repeat after 2 minutes (takeover). The guidance conflicts with the code. No charge occurs, since no order id reached the payer, but the attempt can stay blocked.
- m2. credit-order.js:134 `catch (e) { recorded = 0; }` swallows the step-3 DB error with no log, while the DELETE failure is logged (:127). Inconsistent; the only trace is the 502 text.
- m3. functions/api/pay/order.js:28 refuses product moneypenny_credits. Nothing in this repository shows that Moneypenny does not call /api/pay/order with that product. CHANGELOG item 6 does not say this was checked. Cross-repo, unverified.
- m4. PR title "concurrent credit calls share one order" overstates. After about 5 s a repeat gets 409 (no order). A takeover or an ambiguous Razorpay error can open a second order. The PR body says so; the title does not.
- m5. docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:155 says every statement is either cited to file:line or marked UNVERIFIED. Several (for example the section 3 2-minute sentences, and section 4) are neither.
- m6. test/credit-order-claim-dead-rows.test.js:107 "the placeholder never looks like a Razorpay order id" only checks rows present after a successful call. The name overclaims.
- m7. tools/mutation-check.sh:22 runs `git checkout -- functions/api/pay/credit-order.js` after each mutation. On a dirty local checkout this discards uncommitted edits to that file. The usage line says "clean checkout" only.
- m8. (Pre-existing, not changed by this PR, out of scope.) functions/api/pay/credit-outbox-run.js:12-13 states as fact that Moneypenny's Worker cron calls this route. Not verifiable from this repository.

## Payer-safety and claim-logic analysis

- No path returns two Razorpay order ids to a payer. In the stale-takeover race (first call alive after 2 min), the first call's step-3 UPDATE matches zero rows and returns 502; only the takeover's order is returned. The unrecorded first order is stray and was never shown to the payer.
- Razorpay failure (refusal, timeout, reply without id): claim deleted, retry opens one order. Tested (mutation C and the body-stall test).
- Ambiguous Razorpay error (order created, reply lost): claim deleted, retry opens a second order. Stated as a limit; the payer never saw the first id.
- DB failure after Razorpay answered: claim stays; payer gets 502 and no order id; not charged. Recovery needs a repeat call after 2 minutes (see M1, m1).
- Double charge: not found in the analysed paths. Stray orders are unpaid unless someone holds their id.

## Security review of workflow and tools

- ci.yml: top-level `permissions: contents: read`; no pull_request_target; no secrets used; `persist-credentials: false` on every checkout.
- `inputs.ref` and `github.sha` appear only in `with:` blocks, never in `run:`. No script injection.
- Pins: actions/checkout 11d5960a326750d5838078e36cf38b85af677262 matches the v4 tag; oven-sh/setup-bun 0c5077e51419868618aeaa5fe8019c62421857d6 matches the v2 tag; Bun 1.3.14 release exists (2026-05-13).
- base-proof.sh and mutation-check.sh: no eval; test titles passed as regex after escaping; exit codes checked. The one hazard is m7 above.
- Secret scan of the diff: no key-like strings (test fixtures only: test_secret_value, whsec_test, mnp-purchase-secret, recon-key).
- The unrelated workflow 'pt27 linux check' was not touched.

## Limits of this audit
- Nothing was run against live Razorpay, Moneypenny or the D1 database. No bun was run locally (per instruction).
- Cross-repo claims (Moneypenny cron, Moneypenny callers of order.js) were not verifiable here.

## Actions taken
- Triggered one workflow_dispatch on the head SHA: run 50619532289 (base_proof and mutation on). Result matches the builder's CI.
- Shallow clone at /c/ct/pay3-a4 was used for reading only and is removed at the end of this audit.
