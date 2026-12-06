# Audit B (closed YES/NO) - corporate-console PR 23 (release/0.4.11)

- PR: https://github.com/FChecklist/corporate-console/pull/23
- Head verified: 61187d2598f473ae00cdec5fd08a2142149201ff (matches `git rev-parse HEAD`)
- Fresh clone: C:\ct\aud-console-b0411b (clone made with --no-checkout, `core.autocrlf false` set, then checkout). A first attempt checked out before setting autocrlf; it was discarded and re-cloned.
- `bun install --frozen-lockfile`: 14 packages installed, no lockfile error.
- Audit date: 2026-12-06 (UTC 05:02 at start)

## Answers

1. YES - 0.4.11 in package.json (line 3), releases.json (line 3), CHANGELOG.md (line 6, "## 0.4.11 - 6 Dec 2026"), docs/KNOWLEDGE.md (line 3 and section 2o, line 71).
2. YES - releases.json 0.4.11 releasedAt = 2026-12-06T04:10:00.000Z (before 05:00Z).
3. YES - public/screens/ui.js: openGame(ctx,g,"pay") -> payGame -> ctx.api.payLink -> api.js own("/pay/link") (POST, line 28 default method). payGame never calls handoff; openGameOnce (the only handoff caller) is reached only for non-"pay" targets.
4. YES - home.js line 60 and mygames.js line 62 both call openGame(ctx,g,"pay") (mygames target comes from status.js line 71, `target: "pay"`), so both take the same payGame path.
5. YES - billing.js line 58 "Copy link for finance" calls api.payLink, which posts to /pay/link.
6. YES - every USD match in public/ is a code value (api.js:181, currency.js:5,11, pay-link.js:10, billing.js:12,37) or a comment (api.js:177, boot.js:104, currency.js:1,3,7). Visible label is "US$" (currency.js:6, billing.js:37, pay-link.js:10).
7. YES - billing.js line 46 renders NO_REFUND (line 9: "...comes back as Moneypenny Credits, valid for 365 days...") and PAYEE (line 10: "Payment is taken by IT Services by Rajat Agarwal through Razorpay...") as #bill-payee.
8. YES - no razorpay host in public/ (only the PAYEE prose word at billing.js:10); build.mjs CSP is built from config/games.json payframeOrigins = https://itservices-rajat-agarwal.pages.dev only; config/games.json diff vs base and vs parent is empty.
9. YES - ui.js: sessionStorage.setItem(PAY_EMAIL_KEY, ctx.email) with PAY_EMAIL_KEY = "cg-pay-email"; api.js payLink body is { game, eid, item, currency? } with no email field.
10. YES - `bun test tests/release-0-4-11.test.ts`: 10 pass, 0 fail, 74 expect() calls, exit 0.
11. YES - all 7 present in tools/mutations/: c0411-currency-not-saved.json, c0411-pay-email-not-filled.json, c0411-pay-error-silent.json, c0411-pay-goes-to-game.json, c0411-paylink-asks-game.json, c0411-paylink-no-currency.json, c0411-sw-cache-old.json.
12. YES - public/sw.js:8 `const CACHE = "console-shell-v3"`; index.html:14-15 and signin.html:9-10 use `?v=4`.
13. YES - tests/release-0-4-11.test.ts:160 test named "SW1: ..."; tools/mutations/c0411-sw-cache-old.json exists.
14. YES - PR changes 45 files, all under the corporate-console repo (public/, tests/, tools/mutations/, CHANGELOG.md, docs/KNOWLEDGE.md, package.json, releases.json). No .env, credential, or game-repo files. Path names containing "game" are gamesbar and game-related test/mutation files inside this repo.

## Result

PAYLOOP-B PASS (all YES)
