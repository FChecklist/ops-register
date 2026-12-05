# CON-CRON-1 console cron sweep - BUILDER record (6 Dec 2026)

Repo FChecklist/corporate-console, branch `con-cron-1` off live 0.4.7 head 7d4eb037a9e4. Head 4804c6f (commits 302fc1d + 4804c6f). NOT deployed; no live secret or Worker created. Deploy waits for 2 audits.

## Design chosen: (b), and why
- The console is a Cloudflare **Pages** project (`corporate-console`); Pages has no cron triggers, so option (a) (cron in the same Worker) is not possible.
- The old plan (apps/cron with a D1 binding running the code itself) needs CONSOLE_SIGNING_KEY + SESSION_PEPPER + MNP_KEY/MNP_SECRET copied into a second project. Pages secret values cannot be read back, so that means retyping secrets. Rejected.
- Chosen: the console gets one new route `POST /cron/sweep` (functions/cron/sweep.ts -> functions/_lib/cron-core.ts) that runs the existing, already-audited `returnCancelled` (+ on the daily run `purgeExpired` and `purgeOld`) with the console's own settings. The cron Worker `apps/cron` (name `corporate-console-cron`) now has NO D1 binding, imports nothing, and holds ONE secret: `CRON_SWEEP_TOKEN`. It POSTs `CONSOLE_ORIGIN/cron/sweep` with `Authorization: Bearer <token>`, `{"daily":true}` on the 00:00 IST cron, empty `daily:false` every 30 minutes.
- Route rules: POST only (405); token unset or < 32 chars -> 503 (route shut); wrong/missing token -> 401 before anything runs (no rate count used); token compared in constant time (SHA-256 of both sides, OR of byte differences, no length leak); at most 6 accepted calls per hour (`rate` table key `cron:sweep`) -> 429; output is counts only. Idempotency and "never revive" come from cancel-credit.ts (pay_refund 'returned' is final, card re-read before each refund, Moneypenny idempotency key); the sweep never writes a game's status.
- Separate token from the existing TICK_SECRET (/report/tick, GitHub Actions): narrow scope, one route each.

## Secret names (names only, `wrangler pages secret list`, production)
AI_CONTROL_KEY, ANALYTICS_KEY, CONSOLE_SIGNING_KEY, GOOGLE_CLIENT_SECRET, MNP_KEY, MNP_SECRET, ORGANIZER_SECRET, RESEND_API_KEY, SESSION_PEPPER. No CRON_SWEEP_TOKEN, no TICK_SECRET.
- CRON_SWEEP_TOKEN was NOT put yet: the Worker does not exist, and `wrangler secret put` on it would create it; putting it on Pages alone now would leave a value nobody can copy later. Deploy step (after 2 audits): generate once and pipe the same value to both, never printed, e.g. in bash: `T=$(openssl rand -hex 32); printf %s "$T" | npx wrangler@3 pages secret put CRON_SWEEP_TOKEN --project-name corporate-console; (cd apps/cron && printf %s "$T" | npx wrangler@3 secret put CRON_SWEEP_TOKEN); unset T`, then deploy Pages, then `wrangler deploy` apps/cron. Until the Pages secret exists the route answers 503 (safe).

## Tests (partner, C:\work\g3\bld-concron, bun install --frozen-lockfile, one file at a time, --isolate)
- tests/cron-sweep.test.ts (new): 7/7 pass. CC-1 refuses without token (6 bad header forms -> 401, 0 refunds, 0 rate rows); CC-2 503 when unset/short, GET 405; CC-3 run twice + later daily -> exactly 1 refund, 5000 credits; CC-4 cancelled game stays cancelled, a game reopened before the sweep gets 0 credits; CC-5 6/h then 429, next hour OK; CC-6 sameToken; CC-7 Worker has no console secret names, no imports, no d1 binding, and drives the real route end to end.
- Touched/neighbour files, all pass: cancel-credit 14/14, rules-410/retention-wording 9/9, table-prefix 7/7, smoke-auth 66/66, cancel-credit-limits 7/7, deploy-dist 10/10. Full suite NOT run (one-file rule; auditors may run more).

## Falsification (mutate, run cron-sweep.test.ts, `git checkout -- functions`, tree clean after each)
- M1 token check -> `if (false)`: CC-1 and CC-7 FAIL.
- M2 rate limit 6 -> 1e9: CC-5 FAIL.
- M3 only the 'returned' skip branch removed: all pass (survived: the claim `state IN ('due','void')` and the `state='due'` update still block a second refund - layered guard, noted).
- M5 all three exactly-once guards removed: CC-3 FAIL (refund count 1 -> more).
- M4 cancelledBeforeStart accepts any status: CC-4 FAIL (reopened game would get credits).

## Open / blockers
- PR https://github.com/FChecklist/corporate-console/pull/19 (head 4804c6f, pushed after a network retry).

## Fix round 1 (6 Dec 2026, builder Sonnet medium)
Head 8f350572b94ecaa4054a4f092fa0a0dc81552168 (commits cfc9842 + 8f35057 on con-cron-1, PR #19). Not deployed, no secret set, not merged.
- **A-M1 fixed.** docs/GO_LIVE_RUNBOOK.md 2.2: database id goes into `wrangler.toml` only, plus a check that apps/cron/wrangler.toml has no d1/database_id. 2.8 rewritten: the Worker holds NO console key and NO database (CONSOLE_SIGNING_KEY/SESSION_PEPPER/MNP_KEY/MNP_SECRET copy removed); ONE CRON_SWEEP_TOKEN `openssl rand -hex 32`, piped from stdin to `pages secret put` and the Worker's `secret put`, never printed, `unset T`; deploy Pages, then the Worker; 503 until set. Same fix in docs/KNOWLEDGE.md (new 2l, 2k deploy line), docs/PAY_STEP_DEPLOY.md, config/SECRETS_NAMES.md (CRON_SWEEP_TOKEN row; signing key/pepper Pages only). tests/deploy-dist.test.ts runbook-order test updated to the new steps + asserts no console-key `$W secret put` and no sed into apps/cron/wrangler.toml.
- **A-M2 fixed.** 0.4.8 in package.json + releases.json (version.json/visible version come from it); CHANGELOG `## 0.4.8` entry (route, token, 503 default, deploy order); KNOWLEDGE header "for version 0.4.8,"; release-0-2-2..0-4-7 tests shifted by one; new tests/release-0-4-8.test.ts.
- **A-L1 fixed.** CC-8 in tests/cron-sweep.test.ts: a 'returned' game made due again -> returned/due/faults 0/0/0, zero Moneypenny calls of any kind, pay_check next > 1 h (6-hour watch, not the lease); reopened afterwards -> fault, state reopened_after_return, still 1 refund. Falsified on partner: M3 (`returned` branch -> `else if (false)`) -> CC-8 FAIL (7 pass 1 fail); `git checkout -- functions`, tree clean.
- **A-L2 not done (noted in CHANGELOG):** no few-line existing pattern for counting refused calls without letting wrong tokens burn the real 6/h budget; 256-bit token.
- Tests (partner C:\work\g3\bld-concron-r1\r, git bundle, `bun install --frozen-lockfile`, one file at a time, --isolate), at 8f35057: cron-sweep 8/8, cancel-credit 14/14, retention-wording 9/9, deploy-dist 10/10, release-0-4-8 3/3, 0-4-7 3/3, 0-4-6 4/4, 0-4-5 3/3, 0-4-4 3/3, 0-4-3 3/3, 0-4-2 6/6, 0-4-1 4/4, 0-4-0 4/4, 0-3-2 4/4, 0-3-1 4/4, 0-3-0 4/4, 0-2-2 5/5. Full suite not run.
