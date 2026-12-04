# Invoice specification (all products) — owner-approved 4 Dec 2026

Read this before building or changing any invoice, receipt or payment e-mail in any product.
Approved design: `invoice-design/Corporate-Tambola-Invoice-APPROVED.html` (also the owner's Downloads/Corporate-Tambola-Invoice-SAMPLE.pdf). Figures in it are samples.

## 1. Who issues it, and when
- **Seller (one legal entity for every product):** IT SERVICES BY RAJAT AGARWAL. Every product brand is "a brand owned by IT SERVICES BY RAJAT AGARWAL".
- **Issued by:** the IT Services payment system, after a Razorpay payment is verified (signature checked). Never for a started, failed or unverified payment.
- **One invoice per payment** (idempotent). A refund or a wrong charge gets a separate **credit note** that points to the invoice number; an invoice is never edited or deleted.
- Kept for ever under the billing-retention rule (billing data is never removed).
- E-mailed to the buyer as HTML with a plain-text part and a PDF; plus a signed link to view or print. Sent from the product's own brand mailbox (see one-e-mail-ID-per-brand rule).

## 2. Same layout for every product, with the product's own details
Sections, in this order:
1. **Header:** product brand logo and name in capitals (e.g. CORPORATE TAMBOLA), the word INVOICE, a "PAID IN FULL" stamp.
2. **Invoice details:** invoice no., invoice date, order ref., currency, invoice type (Domestic / Foreign currency).
3. **Billed to:** customer name, e-mail, account ID. No postal address.
4. **Item box** (named per product): for games "Game" with game name, game ID, product, game date. For other products the matching item (e.g. society name and record ID for Townhall, firm and engagement ID for DPDP).
5. **Payment received:** paid on, payment made through (Razorpay, payee IT Services by Rajat Agarwal), Razorpay transaction no. (payment id), date, time (IST), amount.
6. **What was sold:** description, qty, unit price, amount; Sub-total, Discount, Total, Amount paid, Balance due.
7. **Credit statement — Moneypenny Credits (MPC):** opening balance, credits purchased (this invoice), credits applied to the item (with its **Moneypenny credit transaction ID**), closing balance (credits left); value columns in the invoice currency; the rate line.
8. **In short:** one plain sentence: paid what, received what, used what, left what.
9. **Footer:** "<BRAND> is a brand owned by IT SERVICES BY RAJAT AGARWAL", product website, brand mailbox, "India", the Devanagari mark १३९, "This invoice is issued after payment is received and is made by computer."

Product header/footer table (website = the product's home):
| Product | Header | Website in footer |
|---|---|---|
| Housie, Bingo, Lucky Draw, console | CORPORATE TAMBOLA | home.corporatetambola.com |
| Other products | their own brand name in capitals | their own home site |
Use the product registry code (3 letters, ops-register registry) inside IDs, never in place of the brand name.

## 3. Numbers and IDs
- **Invoice number:** one series per invoice type for the seller, by Indian financial year (April-March), sequential with no gaps:
  - Domestic (INR): `ITS/IN/2026-27/000001`
  - Foreign currency: `ITS/EX/2026-27/000001`
- **Credit note number:** `ITS/CN-IN/2026-27/000001` and `ITS/CN-EX/2026-27/000001`.
- **Moneypenny credit transaction ID (one per game / item, owner order 4 Dec):** made when credits are applied to that game, unique for ever, never reused:
  `MPC-<PRODUCT CODE>-<YYYYMMDD>-<6-digit sequence>` e.g. `MPC-HOU-20261204-000042`.
  It is stored with the game ID, organizer account, credits, rate and INR value, appears on the invoice credit statement, in the console billing page and in the ledger, so every game can be matched to its credits and its payment.
- **Order ref.:** the Moneypenny / IT Services order id. **Razorpay transaction no.:** the Razorpay payment id (`pay_...`).

## 4. Indian and foreign currency invoices (kept apart for accounting and tax)
- **Domestic invoice:** buyer pays in INR. Series `ITS/IN/...`. Amounts in ₹ with paise.
- **Foreign currency invoice:** buyer pays in any other currency (e.g. USD). Series `ITS/EX/...`. Amounts in that currency with its symbol, plus an **INR equivalent** column and the exchange rate used (Razorpay settlement rate or the rate on the invoice date, named on the invoice), for the books.
- The type is fixed by the payment currency, never by the visitor's location. The two series are never mixed; reports and exports list them separately.
- **Tax lines:** none until the owner decides GST registration and treatment (domestic GST, export of services / LUT for foreign). When decided, the title becomes "Tax Invoice" and the tax lines are added to both types as the rules require.

## 5. Wording and money rules
- Standard accounting words only: Invoice no., Invoice date, Billed to, Description, Qty, Unit price, Amount, Sub-total, Discount, Total, Amount paid, Balance due, Opening balance, Closing balance, Credit note.
- No postal address anywhere (India only). No "free". No tick boxes. Rupee sign ₹ for INR. Kind, plain words.
- All money kept in minor units (paise/cents) as integers; no floating-point sums. Check: purchased − applied = closing, in credits and in value.
- Never change price-table numbers, refund wording or seller identity on an invoice.

## 6. Tests every builder must ship
Issued once per verified payment and never for an unverified/failed one; sequential numbers per series with no gaps; INR goes to IN series and other currencies to EX series; MPC transaction ID unique and present for every applied game; totals add up; footer text exact; no address words. Plant breaks, show tests fail, revert.
