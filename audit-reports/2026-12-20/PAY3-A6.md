# PAY3-A6 audit report

- Auditor: PAY3-A6 (read-only). No runtime agent id was assigned to this session; the auditor id is PAY3-A6.
- Project: IT_SERVICES
- Repo: FChecklist/itservices-site
- PR: 14, open, mergeable, not merged. Title: fix(ITS): credit order claims, deploy order, dead-credit list (0.3.3, not deployed)
- Version: 0.3.3, change CHG-ITS-20261220-W3W4
- Base: a11a5ecef536c037046664207bddacba626024ac (equals master; master is 0 commits ahead or behind)
- Head SHA audited: fd01ef69adb21015d3d4f48b48e182d07ba8810b (verified with gh api pulls/14 and the git checkout)
- Head commit history: 12 commits from base. fd01ef6 changes only CHANGELOG.md (compare 85f6642...fd01ef6: +2 -1).

## Verdict: FAIL

Three Major findings, all untrue statements in text this PR adds: M-1, M-2, M-3. The code logic I checked is correct. The failures are in docs, CHANGELOG and test-coverage claims.

## What I verified

Code paths (functions/api/pay/credit-order.js, read in full):
- Single conditional takeover: UPDATE ... WHERE rzp_order_id=? AND created_ms=? AND status='claiming' (:86-88). Correct; only one of two repeat calls can win.
- Ownership-scoped DELETE: DELETE ... WHERE rzp_order_id=? AND status='claiming' (:131). Correct.
- Timer covers headers and body: AbortController signal (:117-118, :121), timer cleared only after rzpFetch returns or in catch (:127, :135). rzpFetch (functions/_lib.js:18) swallows body-read errors and returns {}; the reply-without-order-id check (:124) turns that into 502 via catch (:126-133). Correct.
- Non-unique INSERT errors rethrown (:105-107). Correct.
- Step-3 error logged (:145) and 502 (:151). Correct.
- Credit-row filter in prior lookup (:78, product='moneypenny_credits'). Correct.
- order.js refuses moneypenny_credits with 400 before any Razorpay call (functions/api/pay/order.js:29, before rzpFetch at :40). Correct.
- Migration 0016 is a valid partial unique index on (site, site_payment_ref) WHERE product='moneypenny_credits'. Index name matches the rollback DROP (pay_order_credit_ref_uq). 0003 has the non-unique index at line 4 as claimed.
- Base line refs: base credit-order.js:54 is INSERT OR IGNORE; :56 returns order.id; :44-47 is the prior lookup that returns repeat:true for any row. All correct.
- Retention (functions/_retention.js:8, retention.js:8, retention.js:3): WHERE has no claim exclusion; runs only with apply=1 and RETENTION_LIVE="1"; nothing in wrangler.toml schedules it. Correct.
- Claims are removed only by the own-call DELETE and by retention: I checked every DELETE/UPDATE on pay_order in the repo. Correct.
- Dead rows: deadRowsOf SELECT (functions/_mnp.js:24) lists 7 columns, no payer_email. credit-outbox-run.js:24-25 and status route match. 503 on dead_total > 0 (functions/api/pay/credit-outbox-run.js:30). Correct.
- CHANGELOG 0.3.2 section exists at head (CHANGELOG.md:50-57) and supports the 5-minute cron citation in credit-outbox-run.js:12. Earlier finding is cleared.
- version.json: released null, notes match. Correct.
- Nothing in the repo e-mails or reports on dead credit rows (grep of functions/).

Test file (test/credit-order-claim-dead-rows.test.js, 31 tests, 397 lines): read in full. Test names quoted in docs (section 4 line 57) match the real title. Docs SQL (section 5) is executed by a test (:236-240).

Deploy order and rollback: verified against code (see the Minor findings for the one unbounded assumption).

Stranded-payment section (docs section 9): the three SQL blocks were run against a SQLite 3.50.4 database built from the real migrations (Python sqlite3, no installs, not D1). Results: stranded finder returns only the unmatched payment; duplicate finder returns the pair; 0016 is refused while duplicates exist and applies after dedupe; DROP INDEX IF EXISTS pay_order_credit_ref_uq works. Every table and column exists (payment, pay_order, credit_outbox, ledger_issues as a view).

CI and tools:
- .github/workflows/ci.yml: permissions contents:read; persist-credentials false; no secrets referenced; ref input used only in with: (no shell injection). Action SHAs verified: checkout v4 = 11d5960a..., setup-bun v2 = 0c5077e5....
- tools/base-proof.sh: exits 1 unless split matches; titles matched literally. Verified 31 unique titles, no substring pairs (base-proof.sh:10 claim true).
- tools/mutation-check.sh: refuses dirty tree including untracked (git status --porcelain). Four sed mutations apply to the lines cited.
- Secrets and personal data: no keys in the diff (only SHA pins). E-mails in tests are example.com and other.in placeholders.

CI runs (all verified with gh run view --log / gh api):
- Head push run 50627663309: success, event push, head fd01ef6.
- Head pull_request run 50627666733: success.
- Head dispatch 50627709962 (base_proof=true, mutation=true): test 169 pass, 0 fail, 828 expect(), 11 files; base-proof 31 tests, 8 pass, 23 fail, MATCHES; mutation A 2, B 4, C 2, D 1, all DETECTED.
- My own dispatch on the head SHA, run 50629515189 (ref=fd01ef69..., base_proof=true, mutation=true): all three jobs success; same counts as above (169/0/828/11; 8/23 MATCHES; A2 B4 C2 D1 DETECTED).
- 85f6642 runs 50627155524 (push), 50627160986 (pull_request), 50627193555 (dispatch): success; same counts.
- Earlier failing runs on 03496fe: 50620808025, 50620813643, 50620839097 exist and failed; the test job of 50620839097 failed on the deploy-window test; base-proof of 50620839097 showed 8 pass / 22 fail (the expected split was 8/22 at that commit).
- CI job 156199043661 (cited in base-proof.sh:8) exists: base-proof job of run 50621202118 on 919d5c4, success.
- Per-title base-proof: 8 PASS, 23 FAIL; both timeout tests FAIL on base (base-proof.sh:7 claim true).

## Findings

### Major

M-1. Untrue test-coverage claim: the step-3 compare has tests.
- Where: docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:46 ("the step-3 compare ... have tests but no mutation"). Same claim in spirit at CHANGELOG.md:26 ("Other guards have tests but no mutation").
- Evidence: the step-3 compare is the WHERE clause at functions/api/pay/credit-order.js:140 with the zero-changes branch at :148-151. No test in test/credit-order-claim-dead-rows.test.js makes that UPDATE change zero rows. The only test touching that path, :167-181, forces a thrown exception at the UPDATE (:170), which hits the catch, not the compare. No test lets a takeover happen while the first call is still in Razorpay.
- Fix: add a test (first call hangs or is slow, a repeat takes over after 2 minutes, first call's step 3 changes 0 rows, expect 502 and the second call's row kept), or remove the "have tests" wording.

M-2. Wrong issue name in new docs.
- Where: docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:133 says reconcile.js:54 lists the payment_ref "as `paid_twice` in `ledger_issues`".
- Evidence: the issue value is paid_twice_for_one_site_payment (functions/api/pay/reconcile.js:54, migrations/0008_abc_ledger.sql:62, migrations/0011_payment_test.sql:66). An owner filtering on 'paid_twice' gets zero rows.
- Fix: replace with paid_twice_for_one_site_payment.

M-3. Untrue pointer: CHANGELOG does not hold the head's counts and run IDs.
- Where: docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:108 ("The counts for the current head and their run IDs are in the pull request description and in CHANGELOG.md, 0.3.3").
- Evidence: CHANGELOG.md:46 gives run IDs and counts for 85f6642 only. The head run IDs 50627663309, 50627666733 and 50627709962 appear only in the PR body (grep: 0 matches in CHANGELOG.md and the docs).
- Fix: say "the pull request description" only, or add the head run IDs to CHANGELOG.md.

### Minor (not individually a FAIL, but fix before merge; the reviewer may upgrade under the strict rule)

m-1. Overstated wording in a new comment: "its claim is never released".
- Where: functions/api/pay/credit-order.js:43.
- Why: lines 35-41 and docs:37 say a repeat after 2 minutes takes the claim over, which is a release. The accurate statement is that the hung call never deletes its own claim.

m-2. The 2-minute deploy wait is an assumption, not a guarantee.
- Where: docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:51 and :95; migrations/0016_credit_order_claim_unique.sql:6; PR body deploy order.
- Why: the wait is justified as "so requests on the old code can finish". Base credit-order.js (line 52, the rzpFetch call, no signal) and the base rzpFetch have no time limit, so an old-code request can outlast 2 minutes and then INSERT OR IGNORE after the index is applied, which drops the row silently (the exact risk the rule exists to prevent). Say the wait assumes in-flight old-code requests finish within 2 minutes.

m-3. Citation imprecision.
- Where: CHANGELOG.md:8 cites ":74" for "waits for the first". Line 74 is the WAIT constant; the wait loop is :76-95.

### Nits
- tools/base-proof.sh:8 cites a CI job that ran on 919d5c4, not on this head. The citation is accurate as a historical reference; say which commit if kept.

## Not verified (cannot be checked from this repository)
- Live deploy state (0.3.0 is documented as live; the repo says it is UNVERIFIED).
- Moneypenny's handling of repeats and of two deliveries for one payment_ref (documented as UNVERIFIED; correct).
- Razorpay behaviour for a payment on a stray order (documented as UNVERIFIED; correct).
- D1-specific SQL behaviour: the docs SQL was checked on SQLite 3.50.4, not on D1.

## Actions taken
- Read-only on the PR: no edits, pushes, merges, comments or deploys.
- Triggered one workflow_dispatch run (50629515189) on the head SHA, as allowed.
- Shallow clone /c/ct/pay3-a6 used for line checks; deleted afterwards along with temp files in /c/ct.
- Did not touch the unrelated workflow "pt27 linux check". Did not run bun locally.
