AUDIT: PASS
Head audited: fac93b8fe54b1fa7abc01350461d17c78168f621 (independent session, auditor B)

Scope: Moneypenny repo (a Worker/API, not a website: no HTML pages, no version.json or footer; "version" = package.json 0.4.0 = top CHANGELOG entry 0.4.0; no other version string in src). Checked against ../BRIEF.md, diffed vs 1a1cec7 and 3f09172. No tracked file edited, nothing committed (tree clean at the end).

## Tests
- `bun test`: 391 pass, 0 fail (25 files). The "internal error no such table" lines come from tests that break storage on purpose.
- `MNP_DB=do node --test test/itservices-contract.test.js`: 23 pass, 0 fail.
- `npm run scan` (word scan): clean.

## Brief requirements
1. Merge: game-pay-chain merged with master work (payee, FX, invoice engine) kept; 9 conflicts each explained in REPORT.md section 1. Two migrations numbered 0005 (fx_max_age_24h, game_pay) explained and safe (runner keys on file name; audit3 test lists all six). Met.
2. Contract: src/itservices-rail.js sends x-site-key, body {site, payment_ref, mp_order_ref, credits, amount_minor, currency INR, payer_email, game_id}; checks answered amount and currency; USD refused before any call; permanent refusals (400/401/403/404/409/422) become dead letters at once. Fake IT Services (test/fake-itservices.js) refuses unknown or inactive site and wrong key (401) and pack not on list or wrong price (400). Met. Call-back route: live IT Services uses /v1/game_pay/payment_confirmed without paid_at; Moneypenny accepts both that and /v1/rail/confirm, and uses paid_at when sent. Disclosed, correct.
3. /health: rail.ok true only if configured (railFromEnv needs all three ITS_*), ping ok:true, and the key probe returns 400; 30 s cache; src/gate.js:270 never reports stub or not_configured as working when requireRate (deployed Worker, src/worker.js:21 sets requireRate true). Met.
4. Invoice engine intact; issued in railConfirm -> creditPurchase (src/gate.js:255) once per payment. Met.
5. docs/GO-LIVE-PAID-PATH.md: secret names only (ITS_BASE_URL, ITS_SITE, ITS_SITE_KEY; MNP_BASE_URL, MNP_KEY_ID, MNP_KEY_SECRET, CREDIT_PACKS ...), matching table, site registration, deploy order, rollback, Rs 1 test. No secret values, no address. Met.
6. Version 0.4.0 plus CHANGELOG. Met.

## Findings
- LOW: docs/GO-LIVE-PAID-PATH.md (many lines, e.g. section 7) writes "Rs 1" rather than the rupee sign. The brief's rules say rupee sign. The repo's RULES.md and the brief's own text also use "Rs", so I treat it as cosmetic.
- LOW: CHANGELOG.md 0.4.0 says "22 new" tests and "390"; the real figures are 23 new and 391 (REPORT.md has them right).
- LOW: wrangler.toml:1 comment says "free plan", and src/admin.js:60 and src/contract.js:23 contain "free". All three are pre-existing (not in the diff) and are code comments or an API summary, not customer-facing text. The word scan is clean. The owner may want them reworded.
- LOW: Rs 1 test deviates from the brief's CREDIT_PACKS {"100":100}. The deviation is justified: src/settings.js:152-153 refuses a price outside 40-160 paise per credit, so the document uses 2 credits = Rs 1 (test IC22). OWNER: confirm that, or decide to lift the guard.
- LOW: a test does not catch "refusing rail reports ok" on its own; the deployed-stub guard in src/gate.js:270 is a second layer, and the builder disclosed it. Fine.
- OWNER: issue the site key and the purchase key; set the secrets and variables; set inr_packs, the catalogue and the rate; remove MNP_STATUS_OPTIONAL and set MNP_STATUS_URL; schedule the sweeps; run the Rs 1 test; confirm the live IT Services head a3c1464 behaves as the contract (only a copy was read). Check which Moneypenny version is live (the chain's dark deploy 8893855d vs master).
- Not applicable: HTML validity, alt text, contrast (no web pages in this repo).

No HIGH or MEDIUM defect found. Note that the gate also needs the other audit (this brief says two independent PASS).

## Planted breaks (each applied, tests run, then `git checkout -- src`; tree clean afterwards)
1. Health probe returns true whatever IT Services answers: FAIL caught by IC17.
2. Rail sends the key under the header name x-sitekey: FAIL, at least 8 tests (GA1, IC1, IC5, IC7-IC11).
3. Amount cross-check on the opened order removed (amount mismatch): FAIL caught by IC8.
4. railFromEnv picks the real rail with only ITS_BASE_URL set: FAIL caught by IC20.
5. USD no longer refused before the call: FAIL caught by IC6.
6. Double confirm: gate "already paid" short-circuit in railConfirm (src/gate.js:227) disabled: FAIL 6 tests (B3, GB5, buy credits, invoice once, IC9, IC23), so a second confirm would otherwise credit or invoice twice.
