AUDIT: FAIL
Head audited: e14a87c (independent session, auditor B)

Scope: BRIEF.md items 1-9 against repo moneypenny at e14a87c (diff against base 3f09172). Note: this is the Moneypenny invoice engine, not a website. HTML pages are the generated invoice pages (samples made with scripts/invoice-sample.js).

## Result of the tests
- `npm test` (node --test): 327 tests, 327 pass, 0 fail. `npm run scan`: "Word scan clean". `bun` is installed but the repo's test script is `node --test`. I ran that.
- Working tree clean after all my planted breaks (git status empty, HEAD still e14a87c).

## Planted breaks (mine, each reverted with git checkout)
| # | Break | Tests after |
|---|---|---|
| B1 | swap series: INR gets EX, other gets IN (engine.js seriesFor) | 6 fail, so the guard works |
| B2 | remove the product-scope check in getInvoice (routes.js) | 1 fail |
| B3 | drop "and is made by computer" from the footer (render.js) | 1 fail |
| B4 | remove the signature check on the /inv/ view link (routes.js:111) | 1 fail |
| B5 | webhook sent to every product's address (delivery.js) | 1 fail |
| B6 | closing balance ignores applied items (engine.js invoiceView) | 2 fail |
| B7 | Indian FY starts in May instead of April (engine.js fyOf) | 1 fail |
All 7 breaks were caught. (The builder's own break 9, "per-payment lookup disabled", is correctly not caught: a unique index still blocks a second invoice.)

## Findings

### MEDIUM
1. **Signed invoice view link never expires** - src/invoice/delivery.js:15 (`viewSig` = HMAC of invoice id only), checked at src/invoice/routes.js:111. BRIEF item 8 says signed links expire. A link that has leaked or sat in an old e-mail stays valid for ever and shows the buyer's name, e-mail and account ID. Fix: put an expiry time in the signed string and in the URL, and reissue links from the pull API.
2. **Rajat Sir (startup) row has no registry code, so no MPC ID is ever made for it** - src/invoice/products.js:55 (`codes: { default: null }`). The owner spec table (BRIEF) gives code COA for Startup - Rajat Sir. BRIEF item 4 (an MPC ID per applied item, for every product) fails for one of the 7 products: `capture` returns `mpc_txn_id: null`, `registry_code_not_confirmed`. The builder treated the code as unconfirmed, but the spec states it. Fix: set `default: 'COA'` (and add the test).
3. **Cross-product read is possible with any key that is not bound to a product** - src/invoice/routes.js:14-26 (`scopeProduct`; line 22 admin, the rest lets any `api`/`read` key name any product). Existing keys are all unbound (REPORT section 7), so until every product key is re-issued with a `product`, product A can read product B's invoices and MPC rows by passing `product=B` or the invoice id. BRIEF item 6 says no cross-product leak. Isolation works only for bound keys, and nothing enforces binding. Fix: refuse unbound non-admin keys on these routes, or make binding mandatory at key issue, and say so in the deploy steps.

### LOW
4. Rajat Sir row is marked held: `mailReady: false` at src/invoice/products.js:57, although rajat@rajatsir.com is set up now (send and receive tested 4 Dec 22:20 IST). Per the brief this is LOW, not FAIL. It needs a one-word change to `true` once the owner agrees. The same holds for PROJEXA (zara@, correctly held, not set up).
5. Veridian (dpdp) has no mailbox (products.js:63), so its footer prints no brand mailbox, and e-mail is held. Spec says `jia@` is still to be fixed. OWNER item.
6. PDF attachment is not built (REPORT section 7). The spec asks for HTML + text + PDF. The e-mail has HTML + text + the signed print link. Acceptable if the owner agrees; this is a gap against spec section 1.4.
7. Credit notes are not issued (series reserved only). Matches the BRIEF ("credit-note series reserved").
8. MPC fallback in engine.js (mintMpc, "not tied to an invoice: valued in US dollars at the rate held") sets a currency of USD for an item with no matching invoice. This is a computed value, not an invented rate, but it could confuse the statement. Not a defect against the brief.
9. `scripts/invoice-sample.js` needs an output-folder argument (works with one); docs do not say so. Cosmetic.

### OWNER (does not fail the audit)
- Rajat Sir logo (a plain "RS" monogram stands in); taglines for Townhall, PROJEXA, Rajat Sir, Veridian (left out); Veridian mailbox; PROJEXA mailbox set-up; set `RESEND_API_KEY` secret and add a cron trigger for `scheduled()`; IT Services must send `paid_at` and, once built, the `game_pay/payment_confirmed` route must pass product/item/payer_name through. Not deployed or pushed.

## What I checked and found met
- Item 1 one engine: one template (render.js), one table of 7 rows (products.js), no product branches in engine, delivery or routes (only the table names products).
- Item 2: invoice is made inside `creditPurchase` (wallet.js), i.e. only after a rail/confirm that passed; replays return the same invoice (`issueInvoice` lookup by payment_ref plus unique index); unpaid, mismatched, failed make none.
- Item 3: numbering ITS/{IN|EX}/FY/NNNNNN in the same DB transaction (gapless, rolled back with a failed request); FY April-March in IST (B7 proves a test covers it); series by payment currency only; CN-IN and CN-EX reserved in the CHECK constraint.
- Item 4: MPC-CODE-YYYYMMDD-NNNNNN, unique per hold (`hold_id UNIQUE`, `(code,day,seq)` unique, delete trigger), shown on the statement. Exception: finding 2.
- Item 5: foreign invoices carry INR equivalent + named source/date; none and a flag when only the stub rate or a stale rate exists; render.js:36 states it plainly.
- Item 6: webhook rows go only to endpoints with that product (B5 caught); e-mail From is the product's own mailbox; held when the mailbox is not ready (never from another brand); Rajat Sir held (finding 4).
- Item 7: integers throughout (mulDiv uses BigInt); purchased - applied = closing (B6 caught); footer text exact; I generated all 7 samples and grepped them: no "free", "address", "GST" or tick boxes; ₹ for INR; "१३९" mark present (as HTML entities in HTML, plain in text).
- Item 8: new GET routes require api/read/admin signed keys; admin routes admin-only; no secrets in code (RESEND_API_KEY from env; the view signature is derived from the master secret); queries are parameterised (the only interpolated SQL fragments are fixed literals); migration 0006 is additive only (ALTER ADD COLUMN, CREATE). Exceptions: findings 1 and 3.
- HTML: each page has `lang`, a `<title>` with the invoice number and brand, the logo SVG has `role="img"` plus `aria-label`/`<title>`. I did not render the pages in a browser, so contrast is not visually checked (colours follow the approved sample).

## Verdict
FAIL: three MEDIUM defects (view link has no expiry; no MPC code for Rajat Sir; product isolation relies on keys being bound). No HIGH found.
