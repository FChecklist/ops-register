# C-money audit

182 points. Read-only check of the merged code snapshot, 25 Dec 2026. Nothing was run or deployed. BUILT means the merged code (or, for REG-S0176, the release record) does the step; it does not mean deployed or live-proven.

## Counts per verdict

| Verdict | Count |
|---|---|
| BUILT | 28 |
| PARTLY | 40 |
| NOT_BUILT | 28 |
| CANNOT_CHECK | 86 |

## Counts per need

| Needs | Count |
|---|---|
| OWNER | 64 |
| LIVE_TEST | 54 |
| CODE | 32 |
| AUDIT | 21 |
| NONE | 11 |

## Top 10 gaps

1. No real payment proof (P1-G1, P1-G2, REG-S0179, S0180, S1670-S1673, S1701, S1720): owner only.
2. Money fixes merged but not deployed: console 0.4.18 to 0.5.7 (P1-PAYFIX1, AUD-CON-03/05/06/07) and moneypenny 0.5.9.
3. Moneypenny chat: no /mpc/widget.js route and no embed on any site (REG-S0599, S0600, S1003, S1004, S1021, S1025, P1-MNP-CHAT).
4. Bingo terms contradict code: winner override exists (worker.ts:2159, REG-S0425) and manual start is promised but not built (REG-S0427).
5. Bingo lacks Tambola rules: no host calls, Claim button off by default, no claim deadline or timer (REG-S1290, S1298, S1434, S1436).
6. Own Razorpay checkout code is still in the game repos, closed only by the PAY_VIA_CONSOLE flag (REG-S0602, S1005).
7. Ticket-count defects: an unreadable count can overwrite saved prizes; console pack lacks the 3-ticket edit (REG-S0956, S0960, S0963).
8. Refund sentence not found in townhall-records, voter-list, rajatsir-site, vastu-draw (P1-REFUND-8).
9. Rajat Sir has no payment path for the first-discussion fee (REG-S1001).
10. Records untrue: MoneyPenny runbook (AUD-MNP-04), console changelog live claims (AUD-CON-09), console version register (REG-S0576).
