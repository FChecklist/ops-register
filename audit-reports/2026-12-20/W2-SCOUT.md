# W2 scout: payer-visible "Moneypenny", GST and "tax invoice" text

Date: 2026-12-20. Read-only scout. Phase 1 payment chain, wave W2.
Method: shallow clones (`git clone --depth 1`, default branch HEAD) of FChecklist/corporate-console, FChecklist/itservices-site and FChecklist/MoneyPenny, then text search (case-insensitive) for L1 `money ?penny|moneypenny`, L2 `GSTIN|GST|GSTN|` and GSTIN-format numbers, L3 `tax ?invoice`. Each hit read in context. Nothing was edited, pushed, merged or deployed. No secret values were read or printed.

## Caveats

- These are the default-branch HEAD files. MoneyPenny `src/worker.js` says version 0.5.7 is NOT deployed and the live Worker is UNVERIFIED. The payer-visible state of the live system is not proven by this report.
- `ops-register/PROJECTS.json` has NO legal seller name and NO GST field (grep for legal/seller/gst/tax/registered: no match). Seller wording below is taken from code only and is unconfirmed by the registry.
- Text search only. Strings split across JS/TS concatenation may be missed. Rendering claims are from code, not from a live page.

## Headline findings

1. **No literal "TAX INVOICE" or "Tax Invoice" in any payer-visible code.** The phrase appears only in `corporate-console/docs/PAYMENTS.md` and `MoneyPenny/docs/INVOICE-SPEC.md` (docs, internal).
2. **BUT the MoneyPenny invoice is a numbered gapless "INVOICE"** (title, heading, email subject, "Invoice no.", series `ITS/IN/<fy>/<seq>`). Owner has no GST registration. This is the closest thing to a tax invoice in the payer path. Owner decision needed on the document type (see builder task M-0).
3. **One payer-visible GST statement:** `itservices-site/build.py:111` "Not registered for GST: GST is not charged." and the test receipt `itservices-site/functions/_testmail.js:14` "(no GST is charged)". Not a GST number. Truthful per the owner, but it is a tax statement on payer pages.
4. **No GSTIN or GST number** is present in any of the three repos.
5. **"Moneypenny" is the main payer-visible problem**: it is the currency name shown to payers (MoneyPenny `settings.js:9`, `render.js`, console Billing and pay step).
6. **Invoice / receipt numbers are generated in MoneyPenny** (`src/invoice/engine.js:35-43`). No payer-visible tax line is generated.

## Payer-visible hits

Columns: ID, repo : file:line, exact string, where it renders, L, proposed replacement.

### MoneyPenny

| ID | Location | Exact string (abridged) | Renders where | L | Proposed replacement |
|---|---|---|---|---|---|
| M1 | src/invoice/render.js:123 | `<title>Invoice ${v.number} · ${b.name}` | Browser tab title of the invoice view page (signed link, routes.js:123) | L3-adjacent | `Receipt ${number} · ${brand}` |
| M2 | src/invoice/render.js:132 | `<div class="title">INVOICE</div>` | Large heading on invoice page | L3-adjacent | `RECEIPT` (owner decides, see M-0) |
| M3 | src/invoice/render.js:104 | `['Invoice no.', v.number]`, `['Invoice date', ...]` | Details box on invoice page | L3-adjacent | `Receipt no.` / `Receipt date` |
| M4 | src/invoice/render.js:224 (emailSubject) | `Invoice ${v.number} · ${v.brand.name}` | E-mail subject (delivery.js:108 via app.mail.send) | L3-adjacent | `Receipt ${v.number} · ${v.brand.name}` |
| M5 | src/invoice/render.js:203-204 | `INVOICE · PAID IN FULL`, `Invoice details`, `Invoice no.:` | Plain-text e-mail body (delivery.js:108) | L3-adjacent | same wording change as M2-M3 |
| M6 | src/invoice/render.js:190 | "This invoice is issued after payment is received and is made by computer." | Invoice footer (HTML) | L3-adjacent | "This receipt is issued after payment is received..." |
| M7 | src/invoice/render.js:128, 219 | "Open or print this invoice online" | Link bar (HTML) and text body | L3-adjacent | "Open or print this receipt online" |
| M8 | src/invoice/render.js:45 | "...and received ${bought} Moneypenny Credits." | Sentence in invoice body | L1 | "...and received ${bought} credits." |
| M9 | src/invoice/render.js:111 | "Moneypenny credit transaction ID:" | Under each line of invoice (HTML) | L1 | "Credit transaction ID:" |
| M10 | src/invoice/render.js:160, 211 | `<b>Moneypenny Credits (${credit_word})</b>`; text `Moneypenny Credits (...)` | Invoice line item (HTML and text) | L1 | `Credits (${credit_word})` |
| M11 | src/invoice/render.js:175 | "Credit statement · Moneypenny Credits (MPC)" | Section heading (HTML) | L1 | "Credit statement · Credits" |
| M12 | src/invoice/render.js:176 | "Internal accounting is done in Moneypenny Credits. Values below ar..." | Note under heading (HTML); text at :213 | L1 | Rewrite without brand and without "internal accounting" wording; owner to confirm |
| M13 | src/invoice/render.js:181, 217 | "Rate on purchase date: 1 MPC = ..." | Statement footer (HTML and text) | L1 (MPC code) | "Rate on purchase date: 1 credit = ..." |
| M14 | src/invoice/engine.js:115 | line `description: 'Moneypenny Credits'` (stored, then rendered at M10) | Invoice line item | L1 | `'Credits'` |
| M15 | src/settings.js:8 | `product_name` default `'Corporate Moneypenny'` (doc: "Public product name shown to people") | Shown to people wherever product_name is used | L1 | Owner-chosen console/brand name (none is recorded in the registry) |
| M16 | src/settings.js:9 | `currency_name` default `'Moneypenny'` (doc: "Name of the currency shown to people") | Balance and currency name shown to people | L1 | `'Credits'` (owner may pick a brand) |
| M17 | src/settings.js:10 | `unit_label` default `'moneypenny'` | Word used after a number | L1 | `'credits'` |

Generators (not wording, but payer-visible values): see the list at the end.

Internal in MoneyPenny (not payer-visible): `src/admin-page.js:4,12` ("Moneypenny admin (local)"); `src/api.js:1`, `src/fx.js:1`, `src/outbox.js:1`, `src/worker.js:1-3` headers; `src/contract.js:16-17,34` (internal route names); `src/convert.js:16,21` (`gstMinor = 0`, internal calc); `src/settings.js:49` (`gst_rate_bps`, admin config); `src/itservices-rail.js:3,7,49` comments; `src/invoice/delivery.js:20` comment; `src/invoice/render.js:1-5` comments ("No GST line" is a code comment); `src/spend.js:222`, `src/gamepay.js:264`, `src/scheduled.js` comments.

### itservices-site

| ID | Location | Exact string (abridged) | Renders where | L | Proposed replacement |
|---|---|---|---|---|---|
| I1 | build.py:111 | `<h2>3. Business details</h2>...<br>Not registered for GST: GST is not charged.` | Built static page (nearest PAGES key above it is `contact/index.html`; the exact page is NOT verified) | L2 (statement, not a number) | Owner decision. Truthful per owner, but the cleanest payer text is to remove the GST sentence. |
| I2 | functions/_testmail.js:14, 16, 21 | `gst = usd ? "" : " (no GST is charged)"`; "Amount: ₹1.00 (no GST is charged)" in text and html table | Test-payment receipt e-mail (sent by sendTestReceipt) | L2 | Drop the GST suffix; amount only |
| I3 | functions/_testmail.js:9, 16, 21 | `SELLER = "IT Services by Rajat Agarwal"`; "Paid to: ..." | Test-payment receipt e-mail | seller name (L-none) | Keep only if the owner confirms the legal seller name; registry has none |
| I4 | build.py:105 | "Invoices, payments, receipts, credit and a wrong or double charge" | Built static page (Billing row) | not L3, word "Invoices" | "Receipts, payments, credit..." (owner to confirm) |

Already correct (no change): `_testmail.js:16,21` "Receipt number", subject `Payment test received: receipt ${txn_id}` (`_testmail.js:23`), build.py:190-200 "A receipt comes to your e-mail" and "Receipt number:".

Internal in itservices-site: `functions/_report.js:34-35` ("Gateway fee+GST", owner P&L report); `functions/api/pay/expense.js`, `_central.js:47`, `ledger.js:4` (`tax_minor`, `view=tax`), `reconcile.js:8`, `_paytest.js:3`; `migrations/0002_streams_payouts.sql:7` (`tax_note`); `static/version.json:1`; `test/*`; `docs/*`; `functions/api/pay/credit-order.js:50` (Razorpay `notes.product = 'moneypenny_credits'`, not shown to payer as far as seen).

### corporate-console

| ID | Location | Exact string (abridged) | Renders where | L | Proposed replacement |
|---|---|---|---|---|---|
| C1 | functions/_lib/cancel-credit.ts:26 (`CANCEL_CREDIT_WORDS`) | "...your payment comes back as Moneypenny Credits, valid for 365 days..." | Shown in Billing and game status (imported/mirrored by billing.js:10 and status.js:44) | L1 | "...comes back as credits, valid for 365 days..." |
| C2 | public/core/status.js:44 | same sentence | Game status "cancelled" message | L1 | same |
| C3 | packages/game-pack/zc-flow.js:306 | same sentence | Pay step / cancelled-game text | L1 | same |
| C4 | public/screens/billing.js:10 (`NO_REFUND`) | same sentence | Billing screen | L1 | same |
| C5 | public/screens/billing.js:11 (`PAYEE`) | "Invoices and receipts name IT Services by Rajat Agarwal as the seller." | Billing screen | not L1-3 (word "Invoices") | "Receipts name IT Services by Rajat Agarwal as the seller." (owner to confirm) |
| C6 | public/screens/billing.js:34 (`PAID_WITH_CREDITS`) | "Paid with Moneypenny Credits" | Billing row label | L1 | "Paid with credits" |
| C7 | public/screens/billing.js:98 | `el("b", {text: "Your Moneypenny Credits"})` | Billing "Your credit" block | L1 | "Your credits" |
| C8 | public/screens/billing.js:88 | button text "Download invoice"; aria-label "Download the invoice for ${r.gameName}" | Billing paid-list row | L3-adjacent | "Download receipt"; aria "Download the receipt for ..." |
| C9 | packages/game-pack/zc-flow.js:238 | `(label \|\| "Moneypenny") + " credits "` | Pay step credit text (fallback label) | L1 | fallback `"Credits"` |
| C10 | functions/_lib/pay-core.ts:294 | JSON field `label: "Moneypenny"` in pay-step reply | Pay step (if the UI shows the label; not traced to the rendered text) | L1 | `label: "Credits"` |
| C11 | functions/_lib/pay-core.ts:88 | `throw new Error("moneypenny not configured")` | Only if the message reaches the browser (NOT verified) | L1 | neutral "Payments are not available right now." if it can reach a payer; otherwise leave |
| C12 | public/screens/billing.js:31 | `invoiceNo = (path) => "inv_" + path.slice(-8)` | Used to show an invoice number? (usage not traced) | L3-adjacent | Check usage; if shown, label "Receipt" |

Internal in corporate-console (not payer-visible): comments and JSDoc (`pay-core.ts:1-13,207,250,301`; `cancel-credit.ts:1-11`; `cron-core.ts:9`; `billing.js:1-13`; `public/core/api.js:173`; `zc-flow.js:184`, the JSDoc "the invoice and the game report go there"); `functions/_lib/auth-core.ts:28-33` (env var names); `tools/pay-demo/server.ts:11,35` (local demo banner "fake Moneypenny"); `tests/**`; `docs/**` (including `docs/PAYMENTS.md`, which has "tax invoice"); `migrations/0005_pay_refund.sql`; `config/SECRETS_NAMES.md`; `functions/_lib/retention.ts:18-19` ("tax records" comment); `tools/mutations/*.json`.

## Where receipt / invoice numbers and tax lines are generated

- **Invoice number (payer-visible):** `MoneyPenny/src/invoice/engine.js:39-43` `nextNumber()` returns `ITS/${series}/${fy}/${seq padded 6}`. Series from `seriesFor()` at engine.js:34-35: `IN` for INR, `EX` for other currencies (`SERIES` list at engine.js:36 also reserves `CN-IN`, `CN-EX`). Counter table `invoice_counter` (migrations/0006_invoices.sql). Number is assigned in `issueInvoice()` at engine.js:100-101 and stored at engine.js:121-122. Payer sees it at M3, M4.
- **Credit transaction ID (payer-visible on the invoice, render.js:111):** `MoneyPenny/src/invoice/engine.js:157` `MPC-${code}-${day}-${seq}` from `mpc_counter`.
- **Test receipt number (payer-visible):** `itservices-site/functions/_testmail.js:16` uses `row.txn_id`. `txn_id` is set in `functions/_central.js` and `functions/_lib.js:32` (`txn_id = CODE-<website's own payment id>`). Not traced further.
- **Tax lines:** none generated for payers. `MoneyPenny/src/invoice/engine.js:110-118` has subtotal, discount (0), total, paid, due, no tax field. `MoneyPenny/src/convert.js:21` `gstMinor = 0` (internal). `itservices-site` `tax_minor` columns (`_central.js:47`, `expense.js`) are stored, not printed on payer receipts seen here. `functions/_report.js` is owner-only.

## Counts per repo

Files matching the full pattern (any file, incl. docs, tests, migrations):

| Repo | Files matched |
|---|---|
| corporate-console | 69 |
| itservices-site | 20 |
| MoneyPenny | 60 |

Payer-visible hits in this report (rows above):

| Repo | Payer-visible rows | L1 | L2 | L3 / L3-adjacent |
|---|---|---|---|---|
| MoneyPenny | 17 (M1-M17) | 10 (M8-M17) | 0 | 7 (M1-M7) |
| itservices-site | 4 (I1-I4) | 0 | 2 (I1, I2) | 0 |
| corporate-console | 12 (C1-C12) | 9 (C1-C4, C6, C7, C9, C10, C11) | 0 | 2 (C8, C12); C5 is neither |

Literal "TAX INVOICE" / "Tax Invoice" in payer-visible code: **0** in all three repos. Literal GSTIN / GST number: **0**.

## Builder tasks

Owner decisions first (block the wording work):
- **M-0 (owner):** invoice document type. Keep "INVOICE" numbering (`ITS/IN|EX/<fy>/<seq>`) or move to "RECEIPT" with a receipt series? Owner has no GST registration. Also confirm the legal seller name (none in the registry) and the currency name/brand that replaces "Moneypenny".

Builder work, by repo:

**FChecklist/MoneyPenny**
- `src/invoice/render.js`: M1-M7 (titles, headings, labels, e-mail subject in `emailSubject` at :224), M8-M13 (credit wording and rate line), plus the text version at :203-219. Keep HTML and text in step.
- `src/invoice/engine.js`: M14 (line `description` at :115); numbering only after M-0 (:35, :43).
- `src/settings.js`: M15-M17 defaults at :8-10 and `RULES.md` table rows that document them.
- Tests that assert the old strings: `test/invoice.test.js`, `test/itservices-contract.test.js`, `test/gate.test.js` (names from the search output; check each).
- Version/CHANGELOG/README per repo rules.

**FChecklist/itservices-site**
- `build.py`: I1 (line 111, owner decides keep/remove), I4 (line 105). Regenerate static pages.
- `functions/_testmail.js`: I2 (remove the GST suffix at :14, :16, :21). I3 seller name only after owner confirms.
- Check `test/*` that assert the test-receipt text.

**FChecklist/corporate-console**
- `functions/_lib/cancel-credit.ts:26`, `public/core/status.js:44`, `packages/game-pack/zc-flow.js:306`, `public/screens/billing.js:10` (C1-C4): same sentence, change once and keep the four copies in step (or import one).
- `public/screens/billing.js`: C5 (:11), C6 (:34), C7 (:98), C8 (:88 button and aria), C12 (:31 check usage).
- `packages/game-pack/zc-flow.js:238`: C9 fallback label.
- `functions/_lib/pay-core.ts:294`: C10 label; `:88` C11 only if the message reaches the browser.
- Tests asserting these strings: `tests/cancel-credit.test.ts`, `tests/pay-step.test.ts`, `tests/wording-g.test.ts`, `tests/rules-410/retention-wording.test.ts`, `tests/paid-notice.test.ts`, `tests/pay-core.test.ts` (from the match counts; verify each).

Verification after build: re-run the same three-term search on the built output (and the live HTML/e-mail after deploy, if the owner approves a deploy).
