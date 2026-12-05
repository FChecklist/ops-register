# Currency + payment chain check, 5 Dec 2026 (read-only)

Investigator, Sonnet. No code, settings, payments or forms touched. Live GETs/POSTs with empty bodies only; D1 counts only.
Code read at: corporate-bingo 7b914ae, corporate-tambola 69921a7, corporate-luckydraw 5801eaa, corporate-console 0328e97 (main heads, shallow clones), moneypenny 393e466 (the live 0.4.2), itservices-site (C:\ct\its022) a3c1464.
Live: bingo 1.8.2 (432faccdf9b9), housie 1.17.5 (87ab860d2464), luckydraw 1.6.2 (cb2101d73b4f), console 0.4.7 (7d4eb037a9e4), Moneypenny /health, IT Services 0.2.2.

## A. Chain

| Step | Evidence | Result |
|---|---|---|
| Game pay button | bingo + luckydraw `GET /pay.html` -> 302 `https://console.corporatetambola.com/`; housie `/pay.html` -> 308 `/pay` -> 200 page that says "Payment for this game is made in your console" (corporate-tambola apps/web/public/pay.js:55) | OK |
| Game own-order routes refuse | live, all 3 games: `GET/POST /api/checkout`, `POST /api/payments/verify`, `POST /api/proforma` -> 410 with console link. Code: tambola apps/edge/src/console-adapter.ts:241-245 (`PAY_VIA_CONSOLE_BLOCKED`), luckydraw apps/edge/src/console-origin.ts:7-22 (`legacyPayGate`), bingo console-adapter.ts / console-pay.ts | OK |
| Console creates order | corporate-console functions/_lib/pay-core.ts:258-266: `/pay/pay` and `/pay/buy` call Moneypenny `POST /v1/game_pay/start` with **`currency: "INR"` hard-coded** (line 262); quote via `/v1/game_pay/quote` (line 246); payment window = Moneypenny `/payframe/` (line 172) | OK (INR only) |
| Moneypenny buy / hold / spend | moneypenny src/gamepay.js:147-172 `openOrder` buys the smallest pack covering the shortfall (`packFor`, setting `inr_packs`), accepts INR or USD (line 150), then reserve/capture on settle (gamepay.js:84, 137). Credits are **US-cent denominated**: settings.js:13 `credits_per_usd` def 100 ("one credit is one cent"); INR = fixed `inr_packs` (settings.js:19) else daily fx (settings.js:14-18) | OK |
| IT Services -> Razorpay | its022 functions/api/pay/credit-order.js: only Moneypenny's key (line 22); price list `DEFAULT_PACKS` (line 11) INR paise; currency passed to Razorpay `/orders` (line 49). Webhook: functions/_central.js HMAC-SHA256 on `x-razorpay-signature` (lines 12-13, 80), logs to `webhook_log` | OK in code |
| Webhook proof (D1 itservices-payments, view webhook_log_safe) | since 5 Dec 20:31 IST: **signature_ok=1: 0, signature_ok=0: 3** (all 3 site=moneypenny.corporatetambola.com, outcome "bad signature here"). All-time: ok=1: 3 (last 5 Dec 10:04 IST), ok=0: 137 | **BREAK/OPEN** |

### Breaks / bypasses / risks found
1. **Webhook signatures failing**: 3 of 3 webhooks since 20:31 IST failed the signature check (Moneypenny site). Either test pings with a wrong secret or the Razorpay webhook secret does not match IT Services' secret. Must be resolved before any real payment is relied on (memory item "Razorpay webhook signature_ok proof on the next real payment" still open).
2. **Legacy webhook still live**: `POST https://corporate-tambola.pages.dev/api/payments/webhook` -> 400 `{"error":"Bad signature."}` (served by its022 functions/corporate-tambola.js:3, "Old webhook address (may still be set in Razorpay)"). It is signature-checked, so not a bypass, but it is a second Razorpay entry point. Games' own `/api/payments/webhook` GET -> 404 (POST-only, kept on purpose for pre-switch payments).
3. No game or console path was found that opens a Razorpay order directly: games 410, console only talks to Moneypenny, only Moneypenny's key may call IT Services credit-order. Housie still allows `checkout.razorpay.com` in its CSP (housie 1.17.6 pending removes it).
4. Housie pay.js still holds the old pack screen when `viaConsole` is false (pay.js:57+); the server routes are 410 so it cannot complete.

## B. Currency today

- **Cups 2,872 / 4,872 / 7,882 are NOT in any code** (grep of all 4 game/console repos and Moneypenny: 0 hits). Memory `pricing-three-cups-2026-11-23.md` marks it SUPERSEDED 3 Dec: "prices are the unchanged table; cups are 100/250/500 at table prices".
- **Live price table (INR + US$ already shown)**: corporate-tambola apps/web/public/common.js:104 `TB.PACKS = [[100, 2399, 34], [250, 3499, 51], [500, 4699, 67], [750, 5899, 84], [1000, 7099, 101], [2500, 11799, 169], [5000, 17699, 253], [10000, 29499, 421]]` ("Mirror of packages/shared/src/pricing.ts"). Live housie /pricing and home /pricing show "₹2,399 / US$34 ... ₹29,499 / US$421". Bingo and Lucky Draw /pricing show INR only ("Small ₹2,399, Medium ₹3,499, Large ₹4,699"), though bingo apps/web/public/pricing.html:40 and tools/brochure-print.html:76 carry US$ 34..421.
- The US$ figures equal the credit face value (3400 credits = US$34, Moneypenny 1 credit = 1 cent). So a **US$ list FOUND** — but it is a credit-derived list, not an owner-ruled US$ price.
- Games already guess currency in the browser by time zone, not IP: common.js:106 `TB.guessCurrency` (Asia/Kolkata -> INR, else USD).
- **Moneypenny**: credits are USD-cents; INR only via fixed `inr_packs` (exact list, no fx) or daily fx. USD path exists in code (gamepay.js:150, gate.js:54-57 `priceMinor`). Live `/health`: `{"ok":false,...,"fx":{"state":"stale","as_of":"2026-12-04T10:46:27.684Z"}}` — stale fx pauses non-pack INR orders (convert.js:36 for conversions; settings.js:18); a USD order needs no fx (credits/100).
- **IT Services**: order.js:14 and credit-order.js:27 accept `"INR"|"USD"` and pass the currency to Razorpay (credit-order.js:49, order.js:27), **but credit-order.js:32 refuses anything not INR** (`cur !== "INR" ... "amount does not match the pack price"`). So the Moneypenny->IT Services credit path is INR-only today.
- **Razorpay international**: no evidence it is enabled. ops-register REG-PENDING-BY-PRODUCT.csv:111 "PayPal for international payments not evidenced". D1 pay_order: INR 22, USD 1 (site corporate-tambola.pages.dev, status "created", never paid) — a USD order was created once on the old path; that is not proof international cards are accepted.
- **IP country**: zero uses of `request.cf.country` / `CF-IPCountry` in all 6 repos.

## C. Smallest safe design (one chain, no code yet)

1. **Console decides currency**: console pay-core reads `request.cf.country` (IN -> INR, else USD) as the default, the host may switch (a toggle on the pay screen, stored in the console session), and passes `currency` to `/v1/game_pay/quote` and `/v1/game_pay/start` instead of the hard-coded `"INR"` (pay-core.ts:262). The order row keeps its currency (Moneypenny purchase_order.currency already exists).
2. **Moneypenny**: keep one credit unit (US cents) — no second wallet. Add a fixed `usd_packs` setting mirroring `inr_packs` so a US$ pack is an exact list price, not fx-derived; `priceMinor` (gate.js:54) uses it for USD. Balances stay in credits, so no per-currency wallet is needed; a refund returns credits (already the rule), currency-neutral.
3. **IT Services**: credit-order.js:11/32 — add a USD pack list (`CREDIT_PACKS_USD`) and accept USD when the pack and amount match it; currency already flows to Razorpay (line 49). Webhook unchanged.
4. **Games**: no payment change; only the pricing pages (bingo/luckydraw add US$ column, or show the console's list).
5. Files: corporate-console functions/_lib/pay-core.ts (+ pay screen JS); moneypenny src/settings.js, src/gate.js, src/gamepay.js (quote `in`/currency), tests; its022 functions/api/pay/credit-order.js (+ test); games pricing.html/common.js only if US$ figures change.
6. Risks: Razorpay rejects USD unless international is enabled (order create or card failure); webhook signature failures (above) must be fixed first; GST/export-of-service invoice wording for US$; fx drift if US$ and INR lists are set independently; IP country is wrong behind VPN (hence host switch); refund-as-credits of a US$ buyer later spent in INR at a different implied rate.

## Owner must decide
1. The US$ price per size (keep the credit-derived US$34/51/67/... or new figures) — not invented here.
2. Whether Razorpay international payments are enabled on the account (owner checks the dashboard).
3. GST / invoice wording for US$ (export of service, LUT or not).
4. Refund credit currency: confirm credits stay currency-neutral (one unit), or fix them to the paying currency.
5. Which list is live: the 8-size table (₹2,399...) or the 2,872/4,872/7,882 cups.

## Webhook signature RCA (5 Dec 2026, investigator)

- Where "bad signature here" comes from: IT Services itself, verifying Razorpay's `x-razorpay-signature` with `env.RAZORPAY_WEBHOOK_SECRET` (its022 `functions/_central.js`, `handleRazorpayWebhook`: `const ok = !!env.RAZORPAY_WEBHOOK_SECRET && same(await hmacHex(env.RAZORPAY_WEBHOOK_SECRET, raw), sig)`; on failure it records `"bad signature here"`). Not a Moneypenny internal HMAC: "Moneypenny" in the rows is only the `site` column (moneypenny.corporatetambola.com, from the order notes). Entry point `functions/api/pay/webhook.js` only calls this.
- Secret names on Pages project itservices-rajat-agarwal (production): `RAZORPAY_WEBHOOK_SECRET` (the only Razorpay webhook secret). Production deploy 2ccb7fce (commit a3c1464) was from ~08:00 IST, before the owner's change; the new value from the file had never been put into IT Services' env.
- The 3 failed rows are one payment, pay_U8Du8AbkkJXMER (order_U8DpWMhsB2ILwS, Rs 1): order.paid + payment.captured at 15:03 IST, payment.authorized at 20:44 IST (a Razorpay re-delivery of the same payment, not a new purchase). No event id was stored (rzp_event_id null), so retry vs new cannot be proved beyond this.
- Fix done: `RAZORPAY_WEBHOOK_SECRET` set from C:\Users\Dell\.moneypenny\razorpay-webhook-secret.txt (trimmed, 40 chars, piped, never printed). Direct-upload deploys cannot be retried, so the same commit a3c1464 was rebuilt (build.py, clean tree) and deployed. Old deploy 2ccb7fce-7e51-461e-a098-9ea530b071a1, new deploy 78019549 (https://78019549.itservices-rajat-agarwal.pages.dev). No code change.
- Proof: the next Razorpay event in `webhook_log_safe` shows signature_ok=1. If it still shows 0, the Razorpay dashboard value differs from the file (owner to re-paste the same value in both).
