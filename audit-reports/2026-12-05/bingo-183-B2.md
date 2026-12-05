# Corporate Bingo 1.8.3 - closed audit B2

Repo: FChecklist/corporate-bingo, PR #22
Head audited: 268abde9e97e35ead50f8efdb3816c6959bf6d11
Diff base: 22634f5
Checkout: C:\ct\aud-bingo183-b2 (clean, detached at the head above). No code changed. Clone needed two retries over the network before it succeeded.

| # | Check | YES/NO | Proof |
|---|---|---|---|
| 1 | Consent line "Version 2026-12-05" equals TERMS_VERSION 2026-12-05 | YES | Line shows `C.version`, set as the literal `"2026-12-05"` at apps/web/public/consent.js:5 and rendered at consent.js:32 (`<p class="cbc-ver">Corporate Bingo Terms, Version ${esc(C.version)}</p>`). Server constant: apps/edge/src/brand.ts:6 `TERMS_VERSION = "2026-12-05"`. Test apps/web/test/bingo-1-8-3.test.ts:14-20 asserts the two are equal. |
| 2 | autoupdate.js deletes every cb-game-* cache except the current one | YES | apps/web/public/autoupdate.js:17 `var GAME_CACHE = "cb-game-v35"`; line 20: `ks.filter(function (k) { return /^(ct-game-\|tb-app-)/.test(k) \|\| (/^cb-game-/.test(k) && k !== GAME_CACHE); })` then `caches.delete(k)`. |
| 3 | Service worker cache is cb-game-v35 | YES | apps/web/public/zsw.js:10 `const CACHE = "cb-game-v35";` |
| 4 | Zero razorpay host in any CSP | YES | `git grep -n -i razorpay -- apps/web/public/_headers pages/build.mjs` returns only pages/build.mjs:23, a code comment saying no page allows Razorpay's checkout script; no CSP string contains a razorpay host. Other CSP source apps/edge/src/people.ts:728 has no razorpay. Repo-wide, the host `checkout.razorpay.com` appears only in docs, CHANGELOG and releases.json text, never in a CSP or script src. |
| 5 | no-participant-payment.test.ts asserts no razorpay host | YES | apps/edge/test/no-participant-payment.test.ts:29: `expect(paycsp.replace(/; \/\/ .*$/, ";")).not.toMatch(/razorpay/i);` (PAYCSP parsed from pages/build.mjs). |
| 6 | One shared flag helper (exactly "1" = console on); own-order routes refuse on "1" | YES | apps/edge/src/pay-flag.ts:7-15: `if (v === "1") return "console";` (unset or "0" = own, anything else = closed); `payViaConsole` and `ownPayAllowed` derive from it. Own-order routes: apps/edge/src/pay.ts:436 `if (!ownPayAllowed(env) && req.method === "POST" && OWN_ORDER.test(p)) return json({ error: PAY_IN_CONSOLE, code: "pay-in-console" }, 410);`, and placeOrder refuses at pay.ts:71. |
| 7 | /api/payments/status returns viaConsole true for "1", null for an odd value | YES | apps/edge/src/pay.ts:435: `viaConsole: payFlag(env) === "closed" ? null : payViaConsole(env)`. "1" gives true; an odd value gives "closed" and therefore null. |
| 8 | No checkout.razorpay.com in any page script src | YES | `git grep -i "<script[^>]*razorpay"` over apps/web/public finds nothing; `checkout.razorpay.com` appears in no file under apps/web/public, pages or apps/edge/src except apps/edge/src/releases.json (release-note text). |
| 9 | Exact refund sentence present, with file:line | YES | apps/edge/src/console-words.ts:6 `MONEYPENNY_CREDIT_LINE = "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day."`. Same sentence also at apps/web/public/zc.js:730 and apps/web/public/index.html:107. |
| 10 | 1.8.3 consistent in version.json, package.json, releases.json, CHANGELOG top, visible version | YES (caveat) | version.json:4 `"version": "1.8.3"`; package.json:3 `"version": "1.8.3"`; apps/edge/package.json:1 `"version": "1.8.3"`; apps/edge/src/releases.json:3 `"version": "1.8.3"`; CHANGELOG.md:5 `## 1.8.3 (5 Dec 2026)`. Caveat: no static HTML page prints a version string. The version the game reports to the console (gameVersion) is taken from releases.json[0] at apps/edge/src/console-pay.ts:100, which is 1.8.3. Test apps/edge/test/version.test.ts enforces the match. |
| 11 | `git diff 22634f5..268abde --stat` touches only CSP files and tests | YES | Stat: apps/edge/test/bingo-1-8-3.test.ts, apps/edge/test/no-participant-payment.test.ts (tests); apps/web/public/_headers, pages/build.mjs (CSP). The CSP diff changes only the CSP lines (checkout.razorpay.com removed). |

Result: 11 of 11 YES.

AUDIT: PASS Head audited: 268abde9e97e35ead50f8efdb3816c6959bf6d11
