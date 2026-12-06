# Console 0.4.12 deploy (clubbed with 0.4.11), 6 Dec 2026

- Deployed version: 0.4.12 (includes 0.4.11). Commit e8bd4dd5bd1a = audited head 46d79d17212acbdc83b88f7244385ac311056848 + one release-stamp commit (releases.json only, one line, `git diff --stat` 1 file 1 line).
- New deployment id: 8a5b4cf6-ecea-4ac3-84b7-c54b2ef8c4e2 (Production, branch main).
- Rollback id (read from the live Cloudflare Pages list and confirmed by live /version.json = 0.4.10 before deploying): 0b7e2328-2a7c-4487-9db7-384207c58bce (0.4.10, commit ee88e7d). Not used; console is not broken.
- Audits: console-0412-A2.md and console-0412-B2.md, both PASS on 46d79d1.
- Fresh clone C:\ct\dep-console-0412, core.autocrlf=false before checkout, HEAD verified 46d79d1 before stamping.

## Timings (UTC)
- 07:23 clone (GitHub was unreachable for a few minutes first, retried) | 07:25:13 check-dist refused: release time 05:15Z older than 30 min | 07:25:18 stamped 07:25:18.051Z (12:55 IST), committed e8bd4dd, pushed to release/0.4.12 | 07:26 live build + check-dist fresh | 07:27-07:30 full suite | 07:30:42-07:31:34 wrangler pages deploy (wrangler via npx, not on PATH) | live checks to ~07:34 | PR 24 merged by gh CLI (the GitHub MCP tool returned 403 Resource not accessible by integration).
- Tests: 90 files, each `bun test --isolate <file>`, 1542 pass, 0 fail, no timeouts.

## Live checks (console.corporatetambola.com)
| Check | Result |
|---|---|
| /version.json | PASS: 0.4.12, env live, commit e8bd4dd5bd1a, 12:55 IST, 0.4.11 listed below it |
| Create Step 1 Choose your game, 3 radio cards, none ticked | PASS by source: served screens/create.js carries "Choose your game" and the hint; audited tests assert order and no checked. Not seen rendered (needs sign-in) |
| My games chips All / Next and Current / Completed / Draft | PASS by served screens/mygames.js ("Next and Current" present); not rendered |
| Billing "Copy Payment Link" | PASS by served screens/billing.js (2 hits); not rendered |
| sw.js | PASS: console-shell-v4 |
| Security headers | PASS: CSP, x-frame-options DENY, nosniff, referrer no-referrer, permissions-policy present; razorpay in CSP: 0 |
| POST /auth/begin with no game | NOT VERIFIED as 400: signed out it answers 401 signed_out first (403 csrf without x-console). The 400 choose_game is covered by the audited tests |
| POST /pay/link | PASS (route answers): 401 sign_in signed out, with x-console and same origin; empty body, no payment or link created |
| Game /api/checkout and /api/payments/verify | PASS: 410 on housie, bingo, luckydraw (6 of 6) |
| / and /changes | 200 and 200; /auth/me signedIn:false 200 |

## Not verified
Any signed-in screen (needs the owner's sign-in code; none typed). Rendered look of Create, My games, Billing, Home. A real Pay/payment (none made). Audit lows L1-L4 stay open as accepted.
