# Moneypenny 0.5.0 (INR + US$ credits), independent audit A, 6 Dec 2026

Auditor: Sonnet, medium. Did not build it. Audit only: nothing deployed, merged, paid or migrated.
Repo FChecklist/moneypenny PR #8, head 164315724a59683dbb147b45710d78109945904f, base mnp-returned-credit-365 (live 0.4.2). Worktree C:\ct\aud-mnp050-a; partner C:\work\g3\aud-mnp050-A (git bundle via scp, `bun install --frozen-lockfile` done).
Diff: CHANGELOG.md, migrations/0007_paylink_currency.sql, package.json, src/gamepay.js, src/gate.js, src/migrations.gen.js, src/settings.js, src/spend.js, src/wallet.js, test/audit3.test.js, test/currency.test.js. Nothing else.

| # | Check | Evidence | Result |
|---|---|---|---|
| 1 | Purchase carries currency; per-currency books; no cross-currency spend | buyCredits/creditPurchase gate INR/USD (400 else); purchase lot and ledger entry store `currency` (wallet.js createLot/post, unchanged); verified_payment currency must match (409). `GET /v1/balance` adds `by_currency` from lot.currency. No conversion between INR and USD anywhere; cash conversion is commission-only and OFF (`conversion_enabled` def 0). Credits stay one unit (US cents) by design, so a game may draw INR- and USD-paid lots together; no money changes currency. | PASS (see L2) |
| 2 | Refund in original currency, 365-day expiry unchanged | spend.js refundOrder: reinstated lot and its `reinstate` entry take the source lot's currency; `returned_lots[].currency`. Expiry lines untouched (endOfIstDayAfter / later end wins); returned-expiry.test.js green. Console cancel-credit return calls this same `type:"order"` refund. | PASS |
| 3 | Amounts from table, not stale fx or browser | `USD_PACKS` 3400..42100 cents = TB.PACKS US$34..421; `priceMinor` USD uses it; INR uses fixed `inr_packs` (unchanged). Caller amount is never used; console only passes currency. USD orders work while fx is stale. | PASS |
| 4 | IT Services call sends currency; signed request unchanged | rail call / signing code not in diff; order currency already forwarded (IT Services 0.3.0 accepts USD, audit itservices-030-A PASS). | PASS |
| 5 | Migration 0007 additive | one `ALTER TABLE game_pay_link ADD COLUMN currency TEXT` (nullable); old rows NULL -> tenant base currency (INR). migrations.gen.js and audit3 list updated. | PASS |
| 6 | Pay link stores and uses currency | createLink validates and stores; linkInfo uses `q.currency ?? l.currency ?? base`. linkStart uses only the caller's currency (L1). | PASS (L1) |
| 7 | Version + CHANGELOG | package.json 0.5.0; CHANGELOG 0.5.0 entry | PASS |
| 8 | Back-compat with console 0.4.7 | 0.4.7 sends `currency:"INR"` on start and none on quote/link: quote and link fall back to base INR, link column NULL; INR pricing path unchanged. | PASS |
| 9 | Full suite, partner, one file at a time (node --test) | all 29 test files PASS | PASS |

## Falsify (break -> red -> restore -> green), partner
- F1 refund drops currency (reinstated lot currency -> null): currency.test.js red (1). Restored.
- F2 cross-currency: a USD purchase booked as an INR credit: currency.test.js red (1). Restored.
- F4 pay link ignores stored currency: currency.test.js red (1). Restored.
- F3 USD price from the formula instead of the table: stays green, because the table equals credit face value (credits/100, no fx) by construction; the builder's table-value change (3400 -> 3401) is the red proof for this. Not a defect.
- Restored: git status clean, currency.test.js green.

## Findings
- Low L1: `linkStart` (POST /v1/game_pay/link/start) uses `b.currency ?? base`, not the link's stored currency. Console 0.4.9 sends the currency it got from link info, so the console path is correct; a direct API caller without currency would open an INR order on a US$ link (still table-priced, no wrong amount). Suggest `b.currency ?? l.currency ?? null` in a follow-up.
- Low L2: credits are one unit; spending is currency-neutral and only refunds/balances are kept per currency. Matches the builder's "one credit unit" design and no conversion exists; owner may want to note that a game can use INR- and USD-paid credits together.
- Low L3: deploy order: IT Services 0.3.0 and Moneypenny 0.5.0 before console 0.4.9; migration 0007 must be applied with 0.5.0 (linkInfo/createLink read/write the column).
- Open (not this PR): no live US$ payment yet; webhook signature proof waits on the next real Razorpay event.

No High, no Medium.

AUDIT: PASS Head audited: 164315724a59683dbb147b45710d78109945904f
