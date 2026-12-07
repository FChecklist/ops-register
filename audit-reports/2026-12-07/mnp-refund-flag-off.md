# Moneypenny: refund_money_enabled switched OFF (7 Dec 2026)

- Approval: owner, in chat, "ok you do it. approved". Scope: this one setting only.
- Time: about 16:55 UTC on 7 Dec 2026 (taken from the live server Date header, not the laptop clock).
- Live Worker: 643d82f3-af8c-4e86-b382-ba18d988be60 (0.5.3), not redeployed.
- Method: signed admin call (admin key, used in memory only, never printed or stored): GET /v1/admin/settings, PUT /v1/admin/settings {"refund_money_enabled":0}, GET again.

| | value |
|---|---|
| refund_money_enabled before | 1 |
| refund_money_enabled after | 0 |
| other settings | 64 compared before and after: no difference except this one |

## Effect (code reading, no refund was made)
- src/spend.js:328 refundPurchase: when the flag is 0 it throws 403 refunds_off ("Money refunds are switched off."). This is the path for type 'purchase' (money back for unspent bought credits, purchase key).
- Cancel-to-credit (type 'order', refundOrder, src/spend.js:263) does not read this flag: Moneypenny Credits returns still work. Chargeback (type 'chargeback') is also not gated by it.
- Harmless live check: unsigned POST /v1/refund with an empty body returned 401 (rejected at signing, never reached refund logic). No valid purchase refund was sent.

## Rollback
Signed admin PUT /v1/admin/settings with {"refund_money_enabled":1} (previous value was 1), then read back to confirm.
