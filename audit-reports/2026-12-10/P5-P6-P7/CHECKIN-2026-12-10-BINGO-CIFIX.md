# Check-in record: Bingo claim check CI fixes (10 Dec 2026)
Nothing deployed. Branch fix/bingo-claims-and-cap-2026-12-10.

## Findings
- CI on c76cdde: typecheck passed; the each-file test job failed (6 files, 16 tests). Cause: claim-posting tests expected claims to be stored without a real completion; the new check refuses them. Also: a guide test (new 503 message had no guide entry) and a fairness rule (pickNumber used in a file without a fetchRound reference).
- Local: usecases 58 pass; guide 13 pass; fairness 6 pass. worker.test.ts was still running in the background at the check-in.

## Changes pushed (branch, reversible)
- Test-only seam (setClaimCheckForTests) in the four claim-posting test files: usecases, worker, phone-runtime (beacon), claim-hold-readers (web). The check has its own tests in claim-check-1-8-7.test.ts.
- Guide entry (apps/web/public/guide.js) for "The public numbers are not available right now".
- Provenance comment in apps/edge/src/claim-check.ts (randomness only via fetchRound-verified rounds).
- Head 72e6c9d. CI run 48613169524 queued on it.

## Gate status (not met for deploy)
- Audits PASS on c76cdde (A and B) were on the pre-test-fix head: the test-file, guide and comment changes are new code and need re-audit on 72e6c9d.
- CI green on 72e6c9d: not yet.
- Owner go-ahead for deploy: the owner approved deploy earlier, but before the CI failure. Needs a fresh yes once the gates pass.
- Rollback: live Bingo 1.8.5 deploy 71da1007 (rollback 1ef0bca5). Confirm before deploy.

## OWNER-NEEDED
1. Fresh deploy yes once CI and both audits pass on 72e6c9d.
2. Refused claims: keep silent drop or report to the phone (decision pending since 10 Dec).
