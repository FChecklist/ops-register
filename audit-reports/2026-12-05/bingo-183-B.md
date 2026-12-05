# Audit B: Corporate Bingo 1.8.3 (PR #22)

Repo: FChecklist/corporate-bingo. Head audited: 22634f5e885977ba5ddccb02ad7f472fb6372fae. Base for diff: 432facc.
Auditor: Haiku 5.5 (medium), closed checks, read-only. No product code changed. Partner laptop not used.

| Step | Answer | One-line proof |
|---|---|---|
| 1. Consent line says "Version 2026-12-05"; TERMS_VERSION = 2026-12-05 | YES | `apps/web/public/consent.js:5` `C.version = "2026-12-05"`; `consent.js:32` renders `Corporate Bingo Terms, Version ${esc(C.version)}`; `apps/edge/src/brand.ts:6` `TERMS_VERSION = "2026-12-05"`. |
| 2. autoupdate.js clears every `cb-game-*` cache except the current one | YES | `apps/web/public/autoupdate.js:17` `var GAME_CACHE = "cb-game-v35"`; `autoupdate.js:20` `return /^(ct-game-\|tb-app-)/.test(k) \|\| (/^cb-game-/.test(k) && k !== GAME_CACHE)` then deletes the matches. |
| 3. Service worker cache is cb-game-v35 | YES | `apps/web/public/zsw.js:10` `const CACHE = "cb-game-v35";`. |
| 4. _headers and CSP files contain no "razorpay" | NO (literal) | `checkout.razorpay.com` is absent from every CSP (`pages/build.mjs:22` CSP, `:23` PAYCSP = CSP; `apps/web/public/_headers` has none). The literal word "razorpay" still appears: `pages/build.mjs:22` connect-src and frame-src `https://api.razorpay.com`; `_headers:19` and `:24` `https://api.razorpay.com` and `https://lumberjack.razorpay.com`. |
| 5. One flag helper, only exact "1" = console; own-order routes refuse when "1" | YES | `apps/edge/src/pay-flag.ts:8` `if (v === "1") return "console";` (everything else is own or closed); `apps/edge/src/pay.ts:71` `if (!ownPayAllowed(env)) throw new Error(PAY_IN_CONSOLE);`; `pay.ts:436` `if (!ownPayAllowed(env) && req.method === "POST" && OWN_ORDER.test(p)) return json({...}, 410);`. |
| 6. /api/payments/status: viaConsole true for "1", null for odd value | YES | `apps/edge/src/pay.ts:435` `viaConsole: payFlag(env) === "closed" ? null : payViaConsole(env)`; "1" gives payViaConsole true, "true" gives "closed" so null. |
| 7. No `checkout.razorpay.com` in a page script src | YES | Repo-wide grep: only in CHANGELOG, releases.json text, docs/KNOWLEDGE.md and tests; not in `apps/web/public/*` or `pages/build.mjs` script/CSP output. |
| 8. Exact refund sentence present, file:line | YES | Exact sentence (grep -F) at `apps/edge/src/worker.ts:840`, `apps/edge/src/ai-facts.ts:17`, `apps/edge/src/ai-link.ts:147`, `apps/edge/src/console-words.ts:6`, `apps/web/public/terms.html:34`, `apps/web/public/trust.html:32`, `apps/web/public/guide.html:37`, `apps/web/public/index.html:107`. |
| 9. 1.8.3 in version.json, package.json, releases.json, CHANGELOG top, visible string | YES | `version.json:3` "1.8.3"; `package.json:3` "1.8.3"; `apps/edge/src/releases.json:3` "1.8.3" (top entry); `CHANGELOG.md:5` "## 1.8.3 (5 Dec 2026)"; visible: `apps/web/public/index.html:118` and `apps/edge/src/site-shell.gen.ts:18` "Version 1.8.3, released 5 Dec 2026". |
| 10. Stray tool path gone from consent test comment | YES | At 432facc `apps/edge/test/consent.test.ts` carried a `snip.exe` Windows path in the M1 test comment; at HEAD line 252 is `// the schema is created on first use by the worker; make sure the table exists` with no path (diff shows the replacement). |
| 11. `git diff 432facc..HEAD --stat` touches only the listed areas plus tests | YES | 45 files: flag readers `apps/edge/src/{pay,pay-flag,console-pay,console-origin,lifecycle,worker}.ts` (patch shows only the flag-helper swap, no logic change beyond it); version strings in `apps/web/public/*.html`, `version.json`, `package.json`, `apps/edge/package.json`, `releases.json`, `site-shell.gen.ts`; CSP/cache in `pages/build.mjs`, `_headers`, `autoupdate.js`, `zsw.js`; `consent.js`; `CHANGELOG.md`; `docs/KNOWLEDGE.md`; tests. |

Steps answered YES: 1, 2, 3, 5, 6, 7, 8, 9, 10, 11. Steps answered NO: 4.

## Notes for the owner (not audit steps, no code changed)

- Step 4 is a wording gap. The intent (checkout.razorpay.com gone from CSPs) is met. The literal "no razorpay" is not, because the pay pages still allow `api.razorpay.com` and `lumberjack.razorpay.com`. Decide whether the step should read "no checkout.razorpay.com" or whether those connect/frame hosts should also be removed.
- Possible test contradiction, read only, not run: `apps/edge/test/no-participant-payment.test.ts:28-29` asserts `PAYCSP` contains `https://checkout.razorpay.com`. `pages/build.mjs:23` now sets `PAYCSP = CSP`, which has no checkout host. `apps/edge/test/bingo-1-8-3.test.ts:52-55` asserts the opposite. One of these will fail at HEAD. Not run here (no install step in scope).

## Verdict

Steps failing: 4 (literal wording, see above).

AUDIT: FAIL 4 Head audited: 22634f5e885977ba5ddccb02ad7f472fb6372fae
