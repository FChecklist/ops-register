# Games payment chain: what Moneypenny and IT Services still need (read-only, S-A, 11 Dec)
Source: P4 plan (ops-register master), NOW.md (7 Dec), repo notes. Nothing was run live.
Legend: OWNER = needs the owner's yes or decision. TODO = technical, no owner needed. UNVERIFIED = not checked from this laptop.

## Moneypenny (credits)
1. OWNER: refresh the stale INR rate (fx stale since 4 Dec; new INR orders at a non-fixed price are refused).
2. OWNER: set refund_money_enabled default from 1 to 0 (owner rule: no money back to the card).
3. TODO: confirm live /health ok:true and rail ok:true from outside (not verifiable from this laptop; no version in /health).
4. OWNER: decide the USD vs US$ wording on invoices.
5. OWNER: GST line (undecided).
6. OWNER: restore the Rs 1 test pack after the owner's test.
7. TODO: check invoice series ITS/IN and ITS/EX, gapless numbering, and email delivery (INVOICE-SPEC).
8. BLOCKED: outbox scheduler needs RECONCILE_KEY (not on this laptop).

## IT Services (payment page and credit orders)
1. OWNER: payee sentence on pages ("Paid online through Razorpay to IT Services by Rajat Agarwal"). Not found in source; live pages not checked.
2. TODO: confirm India-only wording and the Devanagari 139 mark on payment pages.
3. TODO: site-key rotation plan written; no secrets in repo (scan).
4. UNVERIFIED: invoice engine status against INVOICE-SPEC.
5. OWNER: US$ path counts as proven only after the first real payment.

## Razorpay (both sides)
1. TODO: webhook signature check and order-to-payment reconciliation tests (read source; no call).
2. TODO: failed payment and refund path tests.
3. OWNER: the owner's Rs 1 live test payment (only this proves the chain).
4. OWNER: release the CSP change that lets Razorpay hosts load on game sites (held in the 1.6.6 plan).

## Not needed for the Games payment chain (leave out of R1)
Single console login, paid packs, GST, US$ invoices.
