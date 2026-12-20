# PAY3-A3 audit report: IT_SERVICES PR 14 (version 0.3.3)

- Auditor: PAY3-A3 (independent, read-only; no separate agent id was issued to this run)
- Project: IT_SERVICES | Repo: FChecklist/itservices-site | PR 14 (NOT merged, NOT deployed)
- Audited head SHA: 5671e660c76d569143a1d22da20372678137dddc (confirmed by gh pr view 14 and by the local checkout)
- Base: a11a5ecef536c037046664207bddacba626024ac
- Round history: round 1 failed (stuck 'claiming' row); round 2 head 3fe96d3f failed (auditor B, 5 untrue statements); builder says fixed in 310afc4.
- Change ID: CHG-ITS-20261220-W3W4

## Verdict: FAIL

Reason: two Major findings (untrue statements the change adds or newly claims). Test results on the exact head are all green; the failures are in wording, not in the tests.

## Reproduction on the exact head (independent, GitHub-hosted runner)

Triggered `workflow_dispatch` on the PR branch with `ref=5671e660c76d569143a1d22da20372678137dddc`, `base_proof=true`, `mutation=true`. Run **50614163817**, all three jobs `success`. Logs saved in `/c/ct/audit-reports-pay/PAY3-A3-evidence/`.

| Job | Result on 5671e66 |
|---|---|
| test (`bun test test/`, job 156177033434) | **165 pass, 0 fail, 809 expect() calls, 11 files** (12.99 s) |
| base-proof (job 156177033413) | 27 tests run alone against a11a5ec: **8 pass, 19 fail** (matches builder) |
| mutation (job 156177033170) | A claim-ownership removed: **2 fail**; B stale takeover disabled: **3 fail**; C Razorpay timer removed: **1 fail** (all DETECTED) |

Timing: mutation A ran 10:36:03.6 to 10:36:15.3 (about 12 s), B to 10:36:41.8 (about 26 s), C to 10:36:56.5 (about 15 s). The "within 3 s" bound is the Razorpay test's own assertion (test file lines 150-159, `toBeLessThan(3000)`), not the whole run. The earlier runs on the head are also green: push 50613554588 and pull_request 50613556285 (test job only; the proof and mutation jobs are gated to workflow_dispatch).

Note: the CHANGELOG cites run 50613324480 for the base proof and mutations. That run was on head **da81972**, not 5671e66. The diff da81972..5671e66 touches only CHANGELOG.md and docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md, so the tested code is identical. The numbers still apply, and the dispatch above confirms them on the exact head.

## Claim logic (checked in code at the head)

- Claim before Razorpay, unique index, INSERT OR IGNORE change count: credit-order.js:97-99. PASS.
- Stale-claim takeover is one conditional UPDATE (compare on old placeholder and created_ms and status='claiming'): credit-order.js:81-85. PASS.
- Step-3 record checks status and the claim id, so a takeover makes the first call's UPDATE match 0 rows and it returns 502 "do not retry": credit-order.js:122-128. PASS.
- Refused claim DELETE matches only the caller's own claim id: credit-order.js:116. PASS.
- Razorpay timer: AbortController with 8 s default (credit-order.js:65, 107-108), signal passed to rzpFetch (credit-order.js:110), and rzpFetch spreads init into fetch (_lib.js:16-18). PASS. Timer cleared on both paths (112, 119).
- order.js refuses product `moneypenny_credits` with 400 before any Razorpay call: order.js:28 (Razorpay call at order.js:39). PASS.
- Retention: `_retention.js:8` WHERE has no claim exclusion, so a stuck claim (no payment row, older than 30 days) would be deleted once live. The CHANGELOG says this accurately. The endpoint is dry-run unless RETENTION_LIVE=1 (retention.js:8), and retention.js:4 says "NOT scheduled yet". PASS with the wording issue in m3.
- Repeat reply: base credit-order.js:47 and head credit-order.js:78 have the same shape, plus `repeat: true` on both. Base also had the 409 mismatch check (base line 46, head line 77). The CHANGELOG statement "Valid and repeat replies keep their shape and codes" is TRUE.
- Dead-row list: `_mnp.js:23` SELECT omits payer_email; LIMIT 20; fields match the CHANGELOG list. TRUE.
- Status route: `credit-outbox-status.js:16` same key check as run route (404 on wrong or missing key), no writes. TRUE.
- Migration 0003 index is non-unique (`migrations/0003_orders_keys.sql:4`), as the 0016 header says. TRUE.
- Duplicate-finder and stuck-claim SQL in the doc (section 2 and 3) match the index scope and claim status values. TRUE.

## Workflow and scripts security (`.github/workflows/ci.yml`, `tools/base-proof.sh`, `tools/mutation-check.sh`): PASS

- Top-level `permissions: contents: read` (ci.yml:30-31). No job sets write.
- No `pull_request_target`. Triggers: push, pull_request, workflow_dispatch only.
- Actions pinned by full SHA: checkout `11d5960a326750d5838078e36cf38b85af677262` (v4) and setup-bun `0c5077e51419868618aeaa5fe8019c62421857d6` (v2). I confirmed both SHAs against `gh api repos/.../commits/v4` and `/v2`.
- `persist-credentials: false` on every checkout. No secrets referenced anywhere. No artifacts, no deploy.
- Shell injection: `inputs.ref` and `github.sha` appear only in `with: ref:` (ci.yml:39, 54, 78), never in `run:`. `inputs.base_proof` and `inputs.mutation` appear only in `if:` (48, 72). The `run:` lines are fixed strings (45, 66, 69, 84).
- mutation-check.sh exits with `$overall` (line 33) and fails if a mutation is not applied or not detected (lines 17-27). PASS.
- Minor design point on base-proof.sh: see m6.

## Findings by severity

### Critical: none

### Major (2)

**M1. credit-order.js:20 is untrue for 0.3.3 (changed from base line 8).**
Text: "Safe to call twice with the same payment_ref: the same Razorpay order comes back while the first call is running or after it finished."
- While the first call is still running after about 5 s, the repeat gets HTTP 409 and no order (credit-order.js:87, 91, 101). That contradicts "while the first call is running".
- After a stale-claim takeover (credit-order.js:81-85), the repeat opens a NEW Razorpay order. The statement is false for that case, and the file's own header (lines 9-11) and the CHANGELOG say so.
- The PR changed this sentence, so the new wording is the builder's claim.
Fix: "A repeat call gets the same order if the first call has recorded it; while the first call is still running it waits about 5 s then gets 409; a stale-claim takeover or an ambiguous Razorpay error can open a second order (see limits)."

**M2. functions/_mnp.js:8 says "No e-mail or message is sent by this file."**
- The same file's deliverCredit (_mnp.js:66, via signedPost at line 37) sends a signed HTTP POST containing `payer_email` to Moneypenny. The header itself admits this in lines 8-9 ("still reads payer_email ... and sends it to Moneypenny in the signed request").
- So the categorical "no message" is untrue as written. The intended meaning is "no owner alert or e-mail". Judgement: a reviewer could downgrade this to Minor if the owner reads "message" as "owner alert", but the text as written is untrue and was added by this PR (header block is new in the diff).
Fix: "This file sends no e-mail and no owner alert. Its push to Moneypenny carries the payer e-mail (see deliverCredit)."

### Minor (7)

- **m1. CHANGELOG 0.3.3 "Tests" paragraph: "A local run on the same code earlier also gave 165 pass ... (808 expect() calls; the CI count is 809)."** The disclosure is there, but the local run has no SHA, no environment, and no reason for the 1-call difference. The audited head's CI gives 809 (run 50614163817). Either remove the local claim or give its SHA and cause.
- **m2. credit-order.js:106 "An earlier test run with it did not end; that cause was not isolated."** A historical claim with no run ID anywhere in the repo. The wording also changed between commits (310afc4 diff shows "did not fire" in an earlier version). Cite the run or remove.
- **m3. CHANGELOG 0.3.3 and PR body: "It is not switched on."** Not verifiable from the repo (the live RETENTION_LIVE value is not in code). The repo supports only "not scheduled in this repository" (retention.js:4). Reword.
- **m4. PR body line 2 (headline): "the second call waits for the first and gets its order."** Contradicted by the PR's own "Slow first call" bullet (409 after about 5 s). Reword to match.
- **m5. credit-order.js:75 prior lookup is not scoped by product.** `SELECT * FROM pay_order WHERE site=? AND site_payment_ref=?` also matches non-credit rows. Migration 0016's header says game orders may reuse a payment_ref. Effect is latent: a game row with the same site and ref on the Moneypenny host would give the credit call a 409 (plan and amount would not match), never a wrong order. Add `AND product='moneypenny_credits'`, or document why not.
- **m6. tools/base-proof.sh (last lines) always exits 0.** The base-proof job shows `success` while 19 of 27 tests fail (run 50613324480 and my run 50614163817). The numbers are honest in the CHANGELOG, but a green check reads as "proof passed". Assert the expected 8/19 split, or say in ci.yml that green means "ran".
- **m7. Run references.** CHANGELOG 0.3.3 says the manual run 50613324480 is "(same head)" when it ran on da81972. The CHANGELOG itself names da81972 for the push run, so it is traceable. Clarify that the code is identical to 5671e66 and that the dispatch was re-run on 5671e66.

### Observations (not findings against this PR)

- credit-outbox-run.js:16 "Moneypenny ignores repeats": a claim about another repo, unverifiable here. It predates this PR (added in 0.3.2 at a11a5ec), so it is not a 0.3.3 finding.
- A workflow named "pt27 linux check (temporary, deleted after use)" (id 429935439) is still `active` in the repo. It is not part of PR 14. The owner may want to delete it (I did not touch it).

## Honest-statement checks (round 2 items)

1. version.json notes: TRUE. Includes both limits and says "this repository sends no alert". (The phrase "share one order (migration 0016 unique index)" attributes the mechanism to the index; the claim logic is in code. Acceptable.)
2. credit-order.js 2-minute comment (lines 9-11, 33-37): TRUE. DB calls have no time limit, and the takeover opens a new order.
3. AbortSignal comment (line 106): UNVERIFIED historical claim (m2).
4. Migration 0016 header: TRUE, incl. the non-unique 0003 index, INSERT OR IGNORE change count, and the duplicate-row failure.
5. _mnp.js "no payer e-mail" claim: the phrase is gone; the dead-row SELECT omits payer_email (`_mnp.js:23`). TRUE, but see M2 for the new header sentence.

## 808 vs 809 expect() count

The CI count on the audited head is 809 (dispatch run 50614163817, job 156177033434), and the CHANGELOG states 809 as the CI number. The text discloses a local count of 808 but gives no SHA or cause, so it is honest in direction but unexplained (m1). The local figure is unverifiable under this audit, so it should not stand unsupported.

## Items not checked

- Moneypenny's side of the claim (repeat handling, Worker cron): out of this repo; unverified.
- Live D1 state (duplicate rows, stuck claims): read-only SQL in the doc was not run; no access was requested.
- Razorpay's real behaviour on timeout: unverified until live, as the docs state.

## Evidence

- Logs: `/c/ct/audit-reports-pay/PAY3-A3-evidence/job-test-156177033434.log`, `job-base-proof-156177033413.log`, `job-mutation-156177033170.log`
- Dispatch run: https://github.com/FChecklist/itservices-site/actions/runs/50614163817
- Head files read: `functions/api/pay/credit-order.js`, `functions/api/pay/order.js`, `functions/_mnp.js`, `functions/api/pay/credit-outbox-run.js`, `functions/api/pay/credit-outbox-status.js`, `functions/_lib.js`, `functions/_retention.js`, `functions/api/pay/retention.js`, `migrations/0016_credit_order_claim_unique.sql`, `test/credit-order-claim-dead-rows.test.js`, `.github/workflows/ci.yml`, `tools/base-proof.sh`, `tools/mutation-check.sh`, `CHANGELOG.md`, `static/version.json`, `docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md`, PR 14 body.
- Base comparison: base credit-order.js (saved copy `/c/ct/pay3-base-real.js`, since removed).

No PR comment, push, merge or deploy was made. The only remote action was the workflow_dispatch run listed above.
