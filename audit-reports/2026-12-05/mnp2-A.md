AUDIT: PASS
Head audited: 7936165ed2a6efea3891fb4913cc60629dd48950 (independent session, auditor A)

Scope note: this PR is the Moneypenny Worker (API, invoice engine, docs), not a website. There are no static pages. The "HTML" check applies to the invoice page template (src/invoice/render.js:119-123: lang="en", charset, viewport, title) and the logo SVGs (role="img", aria-label, title in src/invoice/logos.js). No base branch ref exists in this clone (only mnp-paid-path), so I audited the files at the head directly.

## Tests
- `node --test test/*.test.js` (= `bun test` script): 398 pass, 0 fail, 26 files. Matches the report.
- `node scripts/scan-words.js`: "Word scan clean."
- Tree clean after all planted breaks (`git status --short` empty).

## Round-1 findings re-checked
- MEDIUM rupee sign (was gamepay.js:49): FIXED. `fmtInr` at src/settings.js:228, used at src/gamepay.js:49 and src/gate.js:99-100. grep of all tracked non-test files for `Rs`/`INR` followed by a number: no hits. test/rupee.test.js RS3 guards it.
- LOW "free plan" in wrangler.toml: FIXED. "free" appears only in the two "no free" rule lines (docs/INVOICE-API.md:95, docs/INVOICE-SPEC.md:62) and "free text" SQL comments (migrations/0002_gate_fx.sql:4 and its generated copy), none user-facing.
- LOW Rs 1 test pack: FIXED. `inr_test_pack` is null by default, accepts only one pack at exactly 100 paise; `inr_packs` and the real table are unchanged. Covered by IC22 and IC24 (these also failed under my planted break).
- LOW health ping unguarded: FIXED, IC25 fails when the ping check is removed (B3 below).
- LOW invoice lookup unguarded: FIXED, IC26 exists. The double-confirm guard is also covered by the existing "one payment id can be used once" test.

## Brief requirements
- Rail contract: src/itservices-rail.js sends POST /api/pay/credit-order with header `x-site-key` and body {site, payment_ref, mp_order_ref, credits, amount_minor, currency, payer_email, game_id?}; INR only; reply amount/currency mismatch is refused (itservices-rail.js:49-58). Callback routes `/v1/game_pay/payment_confirmed` and `/v1/rail/confirm` (purchase key, paid_at) both exist (api.js:55, 195) and are tested (IC10, IC23).
- /health: rail.ok true only when configured, ping answers ok and the key probe is accepted; 30 s cache. src/api.js:294-309, worker.js:21 (`railFromEnv`). IC16-IC19, IC25.
- Invoice engine issued once per payment at creditPurchase (src/wallet.js:179). Idempotency covered by IC11/IC26.
- docs/GO-LIVE-PAID-PATH.md: secret names only, no values; ITS_BASE_URL/ITS_SITE/ITS_SITE_KEY and MNP_BASE_URL/MNP_KEY_ID/MNP_KEY_SECRET, match table, deploy order, rollback, Rs 1 test with `{"100":100}` all present. Razorpay only; payee IT Services by Rajat Agarwal.
- Version: package.json 0.4.1, CHANGELOG 0.4.1 entry, go-live doc and STATE say 0.4.1. contract openapi "version" 1.0.0 is the API version, not the build, and is consistent.
- Rules: no secrets found (regex scan for rzp keys, PEM, long hex); no address or city words; no "free"; rupee sign used. E-mail addresses present are product mailboxes only (corporatetambola.com, townhall-records.com, projexa-ai.com, rajatsir.com).

## Planted breaks (mine; each reverted with `git checkout -- src`)
1. Wrong site-key header name in itservices-rail.js: FAIL (IC1, IC5, IC7-IC12 and more).
2. Rail amount/currency mismatch check disabled (`if (false)`): FAIL (IC8).
3. /health forced `rail:{ok:true}` in api.js: FAIL (IC16, IC17, IC18, IC19, IC25).
4. `fmtInr` emitting "Rs " instead of the rupee sign: FAIL (GL1, default currency name, IC24, RS1, RS2, RS3).
5. `claimPaymentRef` removed in creditPurchase (double-credit risk): not caught by the 5 focused files, but caught by the full suite ("one payment id can be used once across purchases and order cash", 1 fail). See LOW-1.

## Findings
- LOW-1 test/itservices-contract.test.js, test/invoice.test.js: removing the payment-ref claim (src/wallet.js:~172) is not caught by the contract/invoice tests, only by one test elsewhere (the ledger-level duplicate test). A double confirm is still stopped by another layer in practice; the guard is just thin at that layer.
- LOW-2 docs/GO-LIVE-PAID-PATH.md:19: the live IT Services does not send `paid_at`, so invoices are dated at receipt. This is documented (section 9); acceptable.
- OWNER-1: the live IT Services head (a3c1464) was not available in this audit environment (no functions/api/pay/credit-*.js found on disk). I could not independently check the rail against the live code; only against the builder's stand-in (test/fake-itservices.js). The builder also states this was not re-read in round 2. The owner's Rs 1 live test is the final proof. IT Services must accept `CREDIT_PACKS {"100":100}`.
- OWNER-2: everything in the go-live doc only the owner can do (site key, purchase key, secrets, `inr_packs`, catalogue, rate, removing `MNP_STATUS_OPTIONAL`, per-product bound keys, the Rs 1 test).

No HIGH or MEDIUM defects remain.
