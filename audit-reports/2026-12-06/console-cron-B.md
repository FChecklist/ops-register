# CON-CRON-1 console cron sweep - AUDITOR B record (6 Dec 2026)

Repo FChecklist/corporate-console, PR #19, branch `con-cron-1`. Head audited: `4804c6f6760b178909d4a79ad642e3d18db1f7e8` (confirmed via `gh pr view 19 --json headRefOid`). Clone at `C:\ct\aud-concron-b`, checked out at the head. No code changed, nothing deployed, no secrets touched. Tests were not run (checks are by reading the source and test bodies). Builder record read for context: `C:\ct\ops-register\audit-reports\2026-12-06\console-cron-builder.md`.

## Step table

| # | Check | Answer | Proof |
|---|---|---|---|
| 1 | apps/cron has no reference to CONSOLE_SIGNING_KEY, SESSION_PEPPER or any D1 binding | YES | grep of `apps/cron/` for `CONSOLE_SIGNING_KEY\|SESSION_PEPPER\|d1\|D1\|binding\|database_id` returns nothing. `apps/cron/wrangler.toml` has no `[[d1_databases]]` and no secret bindings; its only `[vars]` are `CONSOLE_ORIGIN`, `CONSOLE_ALT_ORIGINS`, `TABLE_PREFIX`. `apps/cron/src/index.ts` contains no import statements. Its one secret is `CRON_SWEEP_TOKEN`, read as `env.CRON_SWEEP_TOKEN` (index.ts:8, :11). |
| 2 | apps/cron has a cron trigger | YES | `apps/cron/wrangler.toml:6-7`: `[triggers]` / `crons = ["30 18 * * *", "*/30 * * * *"]` |
| 3 | /cron/sweep compares the token in constant time | YES | `functions/_lib/cron-core.ts:24-32`: `sameToken()` SHA-256s both sides, then `for (...) d \|= p[i] ^ q[i]; return d === 0;`. Used at `cron-core.ts:41`: `if (!(await sameToken(got, want))) return fail(401, ...)`. |
| 4 | 503 when CRON_SWEEP_TOKEN unset, 401/403 on wrong token | YES | `cron-core.ts:37-38`: `const want = env.CRON_SWEEP_TOKEN \|\| ""; if (want.length < MIN_TOKEN_LEN) return fail(503, "off", "Not set up.");` (MIN_TOKEN_LEN = 32, line 21). Wrong or missing token: `cron-core.ts:41` returns 401 before any work runs. |
| 5 | /cron/sweep accepts only POST | YES | `cron-core.ts:35-36`: path must be `/cron/sweep`, then `if (req.method !== "POST") return fail(405, "method", "Not allowed.");`. Every other method is refused before the token check. |
| 6 | Test: a second sweep run does not double-return credits | YES | `tests/cron-sweep.test.ts:71-87`, test "CC-3 idempotent". Runs `hit()` twice and a later daily run, then asserts `refundCalls() === 1` (line 82), `refunds.length === 1` (line 83), account balance `5000` (line 84), and `pay_refund` row `state='returned', credits=5000` (line 85). |
| 7 | Test: a cancelled paid game is not revived | YES | `tests/cron-sweep.test.ts:89-112`, test "CC-4". Asserts the game stays `cancelled` after two sweeps (line 94). A second game cancelled and then set `scheduled` before a sweep gets `returned === 0`, `refundCalls() === 0`, and stays `scheduled` (lines 100-106). |
| 8 | Any log line prints the token or a secret | NO | Every log line near the token is listed. `apps/cron/src/index.ts:11` logs only the name `"CRON_SWEEP_TOKEN is not set"`. `index.ts:15` logs `status` only (a comment says "never the token"). `index.ts:16` logs counts (`purge`, `unpaidNotes`, `cancelCredit`). `index.ts:18` and `cron-core.ts:51` log a fault count and a message. None print the token value or any secret. |
| 9 | Version bumped, with a CHANGELOG entry | NO | `git diff --name-only 7d4eb037a9e4 HEAD` lists no `CHANGELOG.md`, `package.json` or `releases.json`. The version is still `0.4.7` in `package.json:3`, `releases.json:3` and the top of `CHANGELOG.md:6`. The PR does not change the version. (Step 9 is not part of the pass rule, but it is a real gap to fix before deploy.) |

## Verdict

Steps 1 to 7 are YES and step 8 is NO, which meets the pass rule. Step 9 is NO: the version was not bumped and no CHANGELOG entry was added. Fix that before any deploy.

AUDIT: PASS Head audited: 4804c6f6760b178909d4a79ad642e3d18db1f7e8
