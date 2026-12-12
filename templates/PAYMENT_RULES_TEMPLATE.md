# Payment rules: <PROJECT NAME> (<PROJ_CODE>)

Copy into `docs/business-rules/PAY-RULES.md`. For each item: answer, rule id, status (`YES`, `NO`, `NOT APPLICABLE` with reason, `UNKNOWN`), and evidence.

Money rule for every AI session: no session moves money, changes a live payment switch, issues a refund or sends a live charge. Those are owner actions (approval list in MASTER_OPERATING_RULES.md).

Note on source: this 23-item list is a draft for this portfolio. The owner's list was not found in the ops-register at the time of writing; replace it when the owner's list is confirmed.

## Payment states and transitions
States: `NOT STARTED` → `PENDING` → `PAID` | `FAILED` | `CANCELLED`; `PAID` → `REFUND PENDING` → `REFUNDED` | `REFUND FAILED`. A transition that is not in this list is not allowed.

| # | Payment item | Answer | Rule id | Status | Evidence |
|---|---|---|---|---|---|
| 1 | What is sold, and the exact price source (one table) | | PAY- | | |
| 2 | Currency rules (INR, US$, rounding) | | PAY- | | |
| 3 | Tax and GST treatment | | PAY- | | |
| 4 | Who receives the money (payee name and account name only, no numbers in docs) | | PAY- | | |
| 5 | Payment gateway named and mode (test or live) | | PAY- | | |
| 6 | Payment start: the server creates the order, not the browser | | PAY- | | |
| 7 | Amount checked on the server before charge | | PAY- | | |
| 8 | Webhook or callback signature checked | | PAY- | | |
| 9 | Idempotency key (one order, one charge) | | PAY- | | |
| 10 | Duplicate payment prevention | | PAY- | | |
| 11 | Success page shows only verified state | | PAY- | | |
| 12 | Failure page and retry rule | | PAY- | | |
| 13 | Pending state handling (timeout, who fixes it) | | PAY- | | |
| 14 | Cancellation rule | | PAY- | | |
| 15 | Refund rule (window, who approves, amount) | | PAY- | | |
| 16 | Partial refund rule | | PAY- | | |
| 17 | Chargeback handling | | PAY- | | |
| 18 | Credit balance (credits, expiry, use) | | PAY- | | |
| 19 | Receipt or invoice sent (no mail sent by a session without owner yes) | | PAY- | | |
| 20 | Payment log (no card data, no secrets) | | PAY- | | |
| 21 | Reconciliation with the gateway statement | | PAY- | | |
| 22 | Test mode versus live mode switch (owner-only) | | PAY- | | |
| 23 | Kill switch: how to turn payments off, and who may | | PAY- | | |

Evidence for "YES" on a live payment is a real payment walked by the owner. Until then the status is `NOT PROVEN`.
