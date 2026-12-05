# Corporate Bingo 1.8.2 - independent audit A (5 Dec 2026)

- Auditor: Claude Sonnet 5.5 (medium), did not build it. Audit only: no product commit, push, merge or deploy.
- PR: https://github.com/FChecklist/corporate-bingo/pull/21, head 55a2a6997406daaf7993ab5d8c31b9497c6264db, base live 1.8.1 d4b7c35.
- Code read in C:\ct\aud-bingo182-a. Tests on the partner, fresh clone C:\work\g3\aud-bingo182-A (proxy 3128 up), real `bun install --frozen-lockfile`, `bun test --isolate`, one file at a time.

## Goal checks
| Check | Result |
|---|---|
| PAY_VIA_CONSOLE=1, /api/payments/status viaConsole | PASS (wrangler.toml "1"; status route returns viaConsole/consoleOrigin; edge console-only test) |
| Cancelled console-paid game never revivable, any flag | PASS: `reopenGame` refuses 409 `console-credit` via `hasConsolePayment` (entitlement payment_id `console:%`) before any flag check; cancelPreview returns canReschedule false. Console payments write no `payment` row, so `creditFromPayment` makes no own credit for them (no double refund). |
| Pay mode "unknown" until status answers | PASS (web console-only test, pay.js/site.js/zc.js) |
| Own-order / direct Razorpay routes refuse under flag | PASS: `OWN_ORDER` 410 in payRoute + `placeOrder` throws + `legacyPayGate` (BINGO_PAY_ROUTES now also /pay, /paylink, /paytest pages, credit routes). Webhook kept on purpose (records money already paid). |
| No checkout.razorpay.com loader on pages | PASS (no html/js under apps/web/public references it) |
| Refund sentence exact | PASS on index, terms, guide, trust (1 exact match each) and AI manifest |
| sw cache bump, switch questions Completed, ?flow=new | PASS (cb-game-v34; web test) |
| Free up to 10 | PASS (free-launch 18/18; nav "Free up to 10 people") |
| Wording on changed lines | PASS: no we/our/us, no Rs (now ₹), US$ used, "address" hits are web addresses only |
| Versions 1.8.2 | PASS: version.json, package.json, apps/edge/package.json, releases.json top, CHANGELOG |

## Tests (partner, head)
console-only-1-8-2 edge 20/20, web 7/7; console-bingo edge 26/26, web 10/10; cancel 29/29; credit 29/29; pay-via-console 10/10; console-pay-off 1/1; console-paid 11/11; pay 58/58; paylink 19/19; paypages 5/5; free-launch 18/18; wording-guard 12/12; wording-1-5-2 3/3; console-voice 26/26.

Pre-existing: ai-mail 13/1 fail on head AND base (same test); google-signin 10/20 fail on head AND base. cache-versioning: head first run 2/1 fail, base 3/0, head re-run 3/0 -> flaky build step on the partner, not a regression (L4).

## Falsify
Removed the `OWN_ORDER` 410 line from apps/edge/src/pay.ts on the partner -> edge console-only 19 pass / 1 fail ("no own order while the console takes the payment (fail closed)"). Restored with git checkout; tree clean (only my _audrun.ps1 helper untracked).

## Findings
- **M1 (Medium) TERMS_VERSION / terms version not bumped.** terms.html refund clause changed (own credit -> Moneypenny Credits), but the page still says "Version 2026-11-01, 1 November 2026" (data-version too), and `CONSENT_VERSION = TERMS_VERSION` ("2026-11-01", brand.ts) is what consent_log stores. From deploy on, one version id maps to two different terms texts: consent records cannot show which refund terms a person saw, and the customer-visible version/date line is wrong. Fix: new TERMS_VERSION/date (brand.ts + terms page + make-legal-pages.mjs, game-core copy if used), update consent/terms tests.
- L1 Old own-paid credit texts (NO_REFUND_LINE, legacy cancel mail branch, zc.js creditnote/movecant, billing invoice text): Low. Reached only for games with a real own `payment` row (paid before the flag); for those the old text is still true (they hold own credit). Console-paid games take the new Moneypenny branch.
- L2 autoupdate.js clear() lacks `cb-game-`: Low. zsw.js v34 installs with skipWaiting and its activate deletes every other `cb-game-*` cache, and autoupdate reloads; at most one stale load. Add `cb-game-` next round.
- L3 `_headers` CSP still allows checkout.razorpay.com: Low (no loader; tighten later).
- L4 cache-versioning flaky on partner (see above).
- L5 US$ gap = OWNER item; PDF rule S0394 out of scope; zc-flow.js fix must be copied into the console source before the next vendor-pack; console 0.4.7 must really refund as Moneypenny Credits. Tracking only.

AUDIT: FAIL M1 Head audited: 55a2a6997406daaf7993ab5d8c31b9497c6264db
