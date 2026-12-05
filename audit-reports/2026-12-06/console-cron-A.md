# CON-CRON-1 console cron sweep - independent AUDIT A (6 Dec 2026)

Auditor: Claude Sonnet 5.5 (medium), did not build it. PR FChecklist/corporate-console#19, branch con-cron-1, head 4804c6f6760b178909d4a79ad642e3d18db1f7e8, base 7d4eb03 (0.4.7). Read in C:\ct\aud-concron-a; tests on partner C:\work\g3\aud-concron-A\r (git bundle, `bun install --frozen-lockfile`, one file at a time, `--isolate`). Nothing deployed, no secret set, nothing merged.

## Tests (partner, one at a time)
- tests/cron-sweep.test.ts 7/7 pass; tests/cancel-credit.test.ts 14/14; tests/rules-410/retention-wording.test.ts 9/9.

## My own falsifications (cron-sweep.test.ts; `git checkout -- functions` after each, tree clean)
- A1 `sameToken` -> always true: CC-1, CC-6, CC-7 FAIL (red).
- A2 drop the `< MIN_TOKEN_LEN` 503 gate: CC-2 FAIL (red).
- A3 drop the POST-only 405 line: CC-2 FAIL (red).

## Judgement
(1) /cron/sweep - OK. 404 for any other path, 405 non-POST, 503 when token unset or < 32 chars, Bearer token compared via SHA-256 digests + OR of byte differences (constant time, no length leak), 401 before any DB/rate work, then 6/hour rate key `cron:sweep` -> 429. Only returnCancelled + (daily) purgeExpired/purgeOld are reachable; body only toggles `daily`. Output is counts only.
(2) Idempotency - OK. Claim `UPDATE ... state IN ('due','void') AND next_ms<=?` / `INSERT OR IGNORE` (one row per game, 'returned' final), card re-read before refund, Moneypenny idempotency key; CC-3/CC-4 cover double run and revive. The sweep never writes game status. Only rows whose next_ms is due are touched.
(3) Worker - OK. apps/cron has no D1 binding, no imports, only CRON_SWEEP_TOKEN + CONSOLE_ORIGIN; logs status code / counts only, never the token. Schedule `30 18 * * *` (00:00 IST, daily:true) + `*/30` (daily:false); at 18:30 UTC both fire together - safe because of the claim lease; 3 calls in that hour, under the cap of 6.
(4) Builder's surviving mutation = M3 (only the 'returned' skip branch removed). Not a live money gap: the claim's `state IN ('due','void')` cannot pick a 'returned' row, and Moneypenny's idempotency key is a third layer; M5 (all guards removed) does go red. Rated Low (A-L1): add a test that removes the claim guard alone too, so each layer is proven, not just the bundle.

## Findings
- **A-M1 (Medium) GO_LIVE_RUNBOOK.md still describes the old design and would mislead the deploy.** Section 2.8 tells the deployer to `wrangler secret put CONSOLE_SIGNING_KEY`, `SESSION_PEPPER`, `MNP_KEY`, `MNP_SECRET` on the cron Worker (exactly the secret copy this PR exists to avoid) and never mentions CRON_SWEEP_TOKEN; lines 64-65 still `sed` a database_id into apps/cron/wrangler.toml and say "both lines must show the id", which now fails. Fix: rewrite 2.8 to the builder record's token step (same value piped to Pages + Worker, never printed; deploy Pages before the Worker) and drop the apps/cron database_id lines.
- **A-M2 (Medium) No version bump and no CHANGELOG entry.** package.json stays 0.4.7 and CHANGELOG.md has no CON-CRON-1 entry, though this changes deployed behaviour (new route, Worker rewritten). Owner rule: no deploy without a bump + notes. Fix: 0.4.8 (or the next free number) + entry naming the route, the token, the 503 default and the new deploy order.
- A-L1 (Low) see (4).
- A-L2 (Low) 401s are not rate-limited (rate is counted only after auth). Fine with a 256-bit token; note only.

Verdict: FAIL on A-M1, A-M2. Code and security design are sound; fixes are docs + version only.

AUDIT: FAIL A-M1,A-M2 Head audited: 4804c6f6760b178909d4a79ad642e3d18db1f7e8
