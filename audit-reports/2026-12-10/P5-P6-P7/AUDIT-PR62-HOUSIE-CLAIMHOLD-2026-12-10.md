# Audit record: corporate-tambola PR 62, Housie claim-hold 1.17.12 (10 Dec 2026)
Record: AUD-P5-PR62-2026-12-10. Project CORP_TAMBOLA (Housie). Head audited: 1fabf1656fab0034c6a936283faa88170609f8e0 (exact head, matched).
Verdict: **FAIL (both audits). Not deployed. Rollback id not needed yet (no deploy).**

## Audit A (adversarial, falsify), FAIL
Blockers:
1. The phone fix is not in the shipped bundle. `apps/web/public/zgame.js` still contains the old `cleanHolds` with `slice(0,40)`. `build:zgame` was not run and `pages/build.mjs` only copies files. Phones with 41+ holds would disagree with the server. The new tests read source only, not the bundle.
2. Release record placeholders: `apps/edge/src/releases.json` 1.17.12 has `"commit": "this release"` and `"releasedAtIST": "10 Dec 2026; time set at deploy"`.
Should-fix:
3. Removing the caps makes hold growth unbounded (one D1 kv row re-parsed on every poll; pauseShifts cost grows with holds squared). Remaining limits: MAX_HOLD_ROUNDS = 20 per hold, one open hold at a time. Need a sane cap on the server and phone, or proof the claim endpoint has rate limiting.
4. Test threshold loosened in `apps/edge/test/claim-hold-modes-1-17-3.test.ts` from < 0.1 to < 0.35 with no derivation.
Notes: the release-test index shifts are correct; behaviour at 0/1/20/21/40/41/100+ holds is correct in source; new test fails on old code (source-level).
Not verified: no tests run (RAM); claim endpoint not read.

## Audit B (yes/no checklist), FAIL
- Items 1-7 YES (head matches; server save has no slice; cleanHolds loop has no slice in source; version 1.17.12; CHANGELOG entry; new test file present; threshold changed 0.1 to 0.35).
- Item 8 YES: placeholder "this release" present.
- Item 9 NO: no count cap on holds after the fix.
- Item 10 NO: only `each-file` and `typecheck` passed on this head; no tests check passed.

## Gate result
Deploy gate requires 2 PASS on the exact head plus a rollback id recorded first. Result: 0 of 2 PASS. Housie 1.17.11 stays live (deploy 5958a622, rollback 68a39cdd). Housie claim-hold fault after 20 holds remains open.

## Required before re-audit
1. Rebuild and commit `apps/web/public/zgame.js` (and check `build:control`); add a guard test that the built bundle does not contain `slice(0,40)`.
2. Replace placeholders in releases.json and CHANGELOG with real values at deploy time or mark `unverified`.
3. Add an explicit hold-count cap, the same on server and phone, or document the rate limit with its source.
4. Justify the 0.35 threshold with a measured share, or tighten it.
5. Get a passing test run on the new head (GitHub Actions), recorded in tests.csv.
6. Then re-run Audit A and Audit B on the new head SHA. Do not reuse this verdict.
