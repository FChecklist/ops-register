# Audit B: Corporate Bingo 1.8.2

Repo: FChecklist/corporate-bingo, PR #21
Head audited: 432faccdf9b9c4400500251e404cf57f0545ea2f
Diff range: 55a2a69..432facc
Method: read-only greps and reads in a fresh local clone (C:/ct/aud-bingo182-b). No code changed. No deploy, no merge, no partner laptop.

## Step table

| # | Check | Result | Proof (file:line) |
|---|-------|--------|-------------------|
| 1 | Terms page visible version 2026-12-05 and TERMS_VERSION = 2026-12-05 | YES | `apps/web/public/terms.html:34` `<article class="legal-doc" data-version="2026-12-05">` with `<p class="version">Version 2026-12-05, 5 December 2026</p>`; `apps/edge/src/brand.ts:6` `export const TERMS_VERSION = "2026-12-05";` |
| 2 | `git diff 55a2a69..432facc --stat` lists only terms/version files and tests | YES (judgment note) | 11 files: 5 test files (`apps/edge/test/account.test.ts`, `branding.test.ts`, `consent.test.ts`, `terms.test.ts`, `apps/web/test/pages.test.ts`) and 6 non-test files: `apps/edge/src/brand.ts`, `consent-text.json`, `consent.ts`, `apps/web/public/consent.js`, `apps/web/public/terms.html`, `vendor/game-core/packages/wording/src/documents.ts`. The consent files are the Terms-acceptance code, so they count as terms files. Note: `consent.ts` has a logic change (accepts `PREVIOUS_TERMS_VERSIONS` for old consents), not only a version bump. Flagged for the reviewer's awareness, not a failure. |
| 3 | No `checkout.razorpay.com` script src in customer html/js (excl. tests) | YES (no loader) | No `<script>` tag and no dynamic loader for `checkout.razorpay.com` under `apps/web/public`, `packages`, or `apps/edge/src`. Only hit is a CSP string in `pages/build.mjs:22-23`: `PAYCSP` adds `https://checkout.razorpay.com` to `script-src` for the payment page. That is an allowance, not a loader. |
| 4 | Payments status returns `viaConsole` true when `PAY_VIA_CONSOLE` is "1" | YES | `apps/edge/src/pay.ts:434` `... viaConsole: env.PAY_VIA_CONSOLE === "1", consoleOrigin: ...` inside `GET /api/payments/status` |
| 5 | Own-order and direct-Razorpay routes refuse when `PAY_VIA_CONSOLE` is "1" | YES | `apps/edge/src/pay.ts:435` `if (env.PAY_VIA_CONSOLE === "1" && req.method === "POST" && OWN_ORDER.test(p)) return json({ error: PAY_IN_CONSOLE, code: "pay-in-console" }, 410);` where `OWN_ORDER` (`pay.ts:426`) covers `/api/checkout`, `/api/proforma`, `/api/payments/(test|paytest|verify)`, `/api/paylink/<48 hex>/checkout`. Also `apps/edge/src/pay.ts:70` `placeOrder` throws `PAY_IN_CONSOLE` when the flag is "1". `placeOrder` is the only order creator (callers at `pay.ts:516` and `pay.ts:573`). |
| 6 | Exact refund sentence present | YES | `apps/web/public/terms.html:34` contains the full sentence verbatim (grep -F). Same wording also in `apps/edge/src/console-words.ts:6` (`MONEYPENNY_CREDIT_LINE`) and `apps/web/public/zc.js:730`. |
| 7 | Service-worker cache name changed from "cb-game-v33" | YES | New name `cb-game-v34`: `apps/web/public/zsw.js:10` `const CACHE = "cb-game-v34";`. Test `apps/web/test/console-only-1-8-2.test.ts:26` records that it was v33. |
| 8 | Version 1.8.2 in package.json (or version file) and in the visible version string | YES | Source: `package.json:3` `"version": "1.8.2"`; `apps/edge/package.json:1` `"version": "1.8.2"`; `version.json` `"version": "1.8.2"`. Visible: `apps/edge/src/releases.json:3` `"version": "1.8.2"` (top entry), served as `current` by `apps/edge/src/worker.ts:913` and reported as `gameVersion` by `apps/edge/src/console-pay.ts:99`. `CHANGELOG.md:5` `## 1.8.2 (5 Dec 2026)`. |
| 9 | Customer-facing html has no "we", "our", "us" (excl. tests and legal pages) | YES (no pronoun hits) | Case-sensitive search of every `apps/web/public/*.html` found zero "we"/"our"/"us" pronouns. Only "US" as country or currency appears, which is allowed: `index.html:4,8,9,10,92,110`; `pricing.html:4,8,9,38,40`; `brochure.html:37`; `trust.html:30`. |

## Findings

- Severity Low: step 3's CSP allowance (`pages/build.mjs:22-23`) permits Razorpay Checkout on the pay page. No loader exists, so this is not a failure, but it is a standing allowance a future change could use.
- Severity Low: step 2's `consent.ts` change is a logic change (accepts previous Terms versions), not only a version bump. Recommend the reviewer confirm the `PREVIOUS_TERMS_VERSIONS` behaviour is intended.
- No failing step.

## Result

Steps 1, 2, 4, 5, 6, 7, 8 are YES. Step 3 shows no loader. Step 9 has no pronoun hits. Verdict: PASS.

AUDIT: PASS Head audited: 432faccdf9b9c4400500251e404cf57f0545ea2f
