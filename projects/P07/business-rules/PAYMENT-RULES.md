# Payment rules: DPDP (P07)

Owner rule in force: payment goes through Moneypenny credits, not a direct Razorpay path on this site. No Razorpay key is in any product repo (git grep of veridian-dpdp at 5301961: 0 hits for rzp_live/rzp_test/sk_live).

| Item | Status | Evidence / reason |
|---|---|---|
| Payment only through Moneypenny credits | UNKNOWN | Plan step 36; not walked live |
| Payee for Razorpay is IT Services only | UNKNOWN | Owner rule; not verified in code |
| Server verifies payment signature | NOT APPLICABLE on this site until payments are built | No payment handler live |
| Credits added once per verified payment | NOT APPLICABLE until built | Console money flow is LATER |
| Failed payment adds no credits | NOT APPLICABLE until built | As above |
| Price decided on server | NOT APPLICABLE until built | As above |
| India (Rs) and outside India (US$) never mixed | UNKNOWN | Rupee sign rule holds in mail (release 0.2.2/0.2.3 tests) |
| Invoice per verified payment | NOT APPLICABLE until built | Invoice mail exists (dpdp-invoice-email) but no live payment |
| Refund and cancellation as published | UNKNOWN | Terms text owner-only |
| Ledger reconciliation | NOT APPLICABLE until built | |

No live payment is taken. Owner makes any real payment test (step 64).
