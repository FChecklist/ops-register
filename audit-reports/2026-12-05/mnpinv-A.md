AUDIT: FAIL
Head audited: e14a87c (independent session, auditor A)

Standard: ../BRIEF.md (owner spec appended). Repo moneypenny, base 3f09172. I read src/invoice/*, migration 0006, and the diff of api/auth/admin/wallet/spend/worker.

## Tests
- `bun test`: 327 pass, 0 fail (22 files; two "no such table: lot" lines are logged by a negative test, not failures).
- `npm test` (node --test): 327 pass, 0 fail. `npm run scan`: "Word scan clean".
- Working tree clean after my planted breaks (`git status --short` empty).

## Planted breaks (mine; each run against test/invoice.test.js, then `git checkout -- src`)
| # | Break | Result |
|---|---|---|
| 1 | financial year starts in March (`m >= 3`) in engine.js fyOf | 1 fail, caught |
| 2 | product-key cross-product 403 removed (routes.js scopeProduct) | 1 fail, caught |
| 3 | city word "Mumbai" added to the footer | 0 fail, NOT caught (test and scan both pass); see LOW-4 |
| 4 | MPC sequence padded to 5 digits | 1 fail, caught |
| 5 | signed view-link signature check removed | 1 fail, caught |
| 6 | mailReady forced true (mail from unset mailboxes) | 1 fail, caught |
| 7 | invoice_type always "indian" | 1 fail, caught |
6 of 7 guards fail as they should; 1 gap (city names).

## Findings

### MEDIUM
1. **Signed view link never expires.** src/invoice/delivery.js:15-16 (`viewSig` is an HMAC of the invoice id only, no timestamp) and src/invoice/routes.js:111. BRIEF item 8 says signed links expire. A leaked or forwarded link shows the buyer's name, e-mail and account ID for ever and cannot be revoked. Fix: add an expiry to the signed data and check it, with the product pull endpoint (`view_url`) issuing fresh links.
2. **Rajat Sir (startup) gets no MPC transaction ID.** src/invoice/products.js:56 sets `codes: { default: null }`, and `mintMpc` (engine.js) then returns `registry_code_not_confirmed`. The owner spec section 2 table gives the registry code as COA. BRIEF item 4 needs an ID per applied item, so one of the 7 products fails it. Fix: set the code to COA (or get a written owner reason to hold it).
3. **Unbound API keys can read every product's invoices.** src/invoice/routes.js:21-26: a non-admin key with no product only has to name `product=`. Existing keys are unbound (REPORT section 7), so until keys are re-issued per product, product A can pull product B's invoices and MPC list. BRIEF item 6 requires no cross-product leak. Fix: refuse invoice and MPC reads for unbound non-admin keys, or migrate the existing product keys to bound ones.

### LOW
1. products.js:57: the Rajat Sir row is marked held (`mailReady: false`, comment "mailbox not set up yet") although rajat@rajatsir.com was tested on 4 Dec. This is the case the brief says to treat as LOW. Switch to `true` once the owner confirms. PROJEXA (zara@) and Veridian (no mailbox) are correctly held; Veridian's footer prints no mailbox.
2. No PDF is attached, which the spec flow asks for (HTML + text + PDF). The builder reported it as not done. The e-mail carries the signed print link.
3. render.js:~140: "✓ PAID IN FULL" uses a check glyph. It matches the approved file and is not a tick box, so I flag it only for owner awareness.
4. Test and scan guard words like address/street/city, but not city names (break 3 passed). Add a small list of place names, or a rule that the footer line is exact.
5. Credit notes are not built; the series are only reserved. The layout was not seen in a browser (REPORT section 7), so I could not check visual contrast. The CSS colours (dark #1A1440 on white, white on #1A1440 headers) look fine on paper. I did not render them.
6. Delivery retry sends to all of a product's webhook addresses again if one fails, so receivers may see duplicates. Events carry a stable id (`x-mnp-event-id`), so receivers can ignore repeats.

## Checked and passing
- One engine: one template (render.js), one 7-row table (products.js); no per-product branches in engine, delivery or routes. Rows: housie (TAM/LDR), bingo, hoa, rwa, projects, startup, dpdp.
- Invoice only in `creditPurchase` (verified confirm), in the same transaction, once per payment (lookup plus unique index); unknown product waits in `invoice_pending` with no number burned.
- Numbering ITS/IN|EX/FY/NNNNNN, Indian FY (Apr to Mar, IST), counter inside the transaction, series by currency only, CN series reserved.
- MPC format, per-hold uniqueness, counter per code per day, shown on the statement; closing = opening + purchased - applied in credits and value; integer minor units with BigInt rounding.
- Foreign: INR equivalent only from a real source (er-api, fawaz, manual); stub or stale gives null plus flag; non-USD gives null plus flag.
- Footer text exact; no address words, "free", tick boxes or GST line found by grep; ₹ and १३९ present; From is always the product's own mailbox, and an unset mailbox holds the e-mail with an audit entry.
- Security: new routes use the existing auth scopes (api/read/admin); the view page is signature-gated, same 404 for bad id or signature, with no-store, noindex and CSP headers; SQL parameterised; no secrets in code (RESEND_API_KEY from env); migration 0006 is additive (ADD COLUMN, CREATE TABLE, triggers blocking update and delete of invoices).
- version: package.json 0.3.0 matches CHANGELOG.

## OWNER (does not fail the audit)
- Rajat Sir logo (a stand-in "RS" monogram is used) and taglines for Townhall, PROJEXA, Rajat Sir, Veridian.
- Veridian mailbox (jia@) still to be fixed; the `RESEND_API_KEY` secret and a cron trigger are not set; IT Services must send `paid_at` and route `game_pay/payment_confirmed` to the engine.
- Confirm the Rajat Sir registry code (see MEDIUM-2; the spec table already says COA).

Verdict: FAIL on 3 MEDIUM defects. No HIGH found.
