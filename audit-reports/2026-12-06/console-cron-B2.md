# Auditor closed checks: console cron sweep, CON-CRON-1 (B2)

Repo: FChecklist/corporate-console, PR #19
Head audited: 8f350572b94ecaa4054a4f092fa0a0dc81552168
Method: static read of the checked-out head. Clone taken from the local worktree C:\ct\aud-concron-a2 (GitHub unreachable from this machine at the time). Nothing edited, deployed, merged or run against live services. No secrets set or printed.

| Step | Check | Answer | One-line proof |
|---|---|---|---|
| 1 | apps/cron holds no CONSOLE_SIGNING_KEY, SESSION_PEPPER or D1 binding (source and wrangler) | YES | `grep -rn CONSOLE_SIGNING_KEY\|SESSION_PEPPER\|MNP_SECRET apps/cron` returns nothing; `apps/cron/wrangler.toml` has no `d1_databases` block and its only secret is CRON_SWEEP_TOKEN |
| 2 | apps/cron has a cron trigger | YES | `apps/cron/wrangler.toml:7`: `crons = ["30 18 * * *", "*/30 * * * *"]` |
| 3 | /cron/sweep compares the token in constant time | YES | `functions/_lib/cron-core.ts:25-31` `sameToken`: SHA-256 both sides, then `d \|= p[i] ^ q[i]` with no early exit; called at line 41 |
| 4 | 503 when token unset, 401/403 on wrong token | YES | `cron-core.ts:38` `if (want.length < MIN_TOKEN_LEN) return fail(503, ...)`; `cron-core.ts:41` `if (!(await sameToken(got, want))) return fail(401, ...)` |
| 5 | /cron/sweep is POST only | YES | `cron-core.ts:36` `if (req.method !== "POST") return fail(405, ...)`; test at `tests/cron-sweep.test.ts:66` asserts GET gives 405 |
| 6 | Tests for no double return, no revival of cancelled game, 'returned' skipped | YES | no double return: `tests/cron-sweep.test.ts:71` (CC-3, second run asserts `returned` 0 at line 78); cancelled not revived: `:89` (CC-4, status stays `cancelled` at line 94, no credits at line 105); 'returned' skipped: `:151` (CC-8, `returned`/`due`/`faults` all 0 at line 160) |
| 7 | No log line prints the token or any secret | YES | every log in the sweep path is a fixed string, a count, or a status code (`apps/cron/src/index.ts:11,15,16,18`; `cron-core.ts:51`); no console call in cancel-credit, purge, pay-core or cron-core interpolates a key or token; the Worker logs `status` only on refusal |
| 8 | Version 0.4.8 in package.json and release files, CHANGELOG 0.4.8 entry mentions cron sweep | YES | `package.json:3` `"version": "0.4.8"`; `releases.json:3` `"version": "0.4.8"` with note naming `/cron/sweep`; `CHANGELOG.md:6` `## 0.4.8 - 6 Dec 2026` with line 9 `POST /cron/sweep` entry |
| 9 | No doc tells the deployer to put these secrets on the cron Worker | YES | hits reviewed: `docs/GO_LIVE_RUNBOOK.md:42` Pages/owner key generation, judgement: console only; `:102-103` `wrangler pages secret put` on project corporate-console, judgement: console only; `:111` says Do NOT copy them into the Worker, judgement: correct; `docs/KNOWLEDGE.md:11` names CONSOLE_SIGNING_KEY for the pubkey route, judgement: console only; `:74` says Worker holds none, judgement: correct; `:89` historical note that 0.4.8 removed the MNP copy, judgement: correct; `:93` Pages secret names, judgement: console only; `docs/PAY_STEP_DEPLOY.md:13` says do NOT copy, judgement: correct; `:14` Pages secrets, judgement: console only |
| 10 | GO_LIVE_RUNBOOK mentions CRON_SWEEP_TOKEN and says it is piped into both projects, not printed | YES | `docs/GO_LIVE_RUNBOOK.md:113` "Make ONE token at deploy, pipe it into BOTH places from stdin, never print it, never write it to a file or this repo"; `:117-118` `printf %s "$T" \| $W pages secret put CRON_SWEEP_TOKEN` and `(cd apps/cron && printf %s "$T" \| $W secret put CRON_SWEEP_TOKEN)` |

Result: 10 of 10 YES.

AUDIT: PASS Head audited: 8f350572b94ecaa4054a4f092fa0a0dc81552168
