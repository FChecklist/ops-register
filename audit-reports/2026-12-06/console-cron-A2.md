# CON-CRON-1 re-audit A2 (independent auditor, Sonnet medium), 6 Dec 2026
PR FChecklist/corporate-console #19, head 8f350572b94ecaa4054a4f092fa0a0dc81552168 (prior head 4804c6f FAIL A-M1, A-M2). Worktree C:\ct\aud-concron-a2; partner C:\work\g3\aud-concron-A2\r (git bundle, real `bun install`, 14 packages). Not deployed, no secret set, not merged.

(1) `git diff 4804c6f..8f35057`: 22 files, only CHANGELOG.md, config/SECRETS_NAMES.md, docs/{GO_LIVE_RUNBOOK,KNOWLEDGE,PAY_STEP_DEPLOY}.md, package.json, releases.json, tests/*. No functions/ or apps/ code change. PASS.
(2) Runbook 2.8: Worker holds no console key and no D1 ("Do NOT copy any of them"); one `openssl rand -hex 32` token piped via stdin to `pages secret put` and Worker `secret put`, `unset T`, never printed; 503 until set (>=32 chars); Pages before Worker. 2.2 adds a check that apps/cron/wrangler.toml has no d1/database_id. Grep of all .md: every `secret put` for CONSOLE_SIGNING_KEY/SESSION_PEPPER/MNP_* targets the Pages project only; SECRETS_NAMES marks them "never the cron Worker"; no D1 id line for the cron Worker. apps/cron/wrangler.toml has no D1 binding. A-M1 closed.
(3) 0.4.8 in package.json and releases.json (visible version derives from releases.json); CHANGELOG `## 0.4.8` entry present; release-0-4-8 test added. PR #20 (0.4.9) to rebase after. A-M2 closed.
(4) CC-8 falsified by me: replaced the `returned || reopened_after_return` branch in functions/_lib/cancel-credit.ts with `else if (false)` -> cron-sweep 7 pass 1 fail (CC-8). `git checkout -- functions` -> 8/8, tree clean (only untracked bun.lock). A-L1 closed.
(5) A-L2 rate limit not added (noted in CHANGELOG). Accepted as Low, 256-bit token; nothing to check for lockout/timing.

Tests on partner, one file at a time, --isolate: cron-sweep 8/8, cancel-credit 14/14, rules-410/retention-wording 9/9, deploy-dist 10/10, release-0-4-8 3/3, release-0-4-7 3/3.

Open Low: A-L2 (unauthenticated 401s not rate-limited) remains a note only.

AUDIT: PASS Head audited: 8f350572b94ecaa4054a4f092fa0a0dc81552168
