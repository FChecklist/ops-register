# Moneypenny 0.4.2 - independent code audit D

- Repo: clone of C:/ct/mnp-ret365, branch mnp-returned-credit-365, head 393e466
- Diffs reviewed: `ead9d52..393e466` (live -> candidate, 23 files) and `2df3c7b..393e466` (fix round 1, 20 files)
- Method: read only. No test suite run (another auditor runs it), no edit, commit, push, deploy or wrangler. Other audit reports not read.
- One local arithmetic check of the expiry formula with node (no repo code run): IST 21 Nov 2026 00:10 -> 2027-11-21 23:59:59.999 IST; IST 1 Mar 2027 -> 2028-02-29 23:59:59.999 IST (leap day counted correctly).

## Checks

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Returned lot expiry = end of day 365 IST | PASS | `src/util.js:6` `IST_OFFSET = 330*60000` (fixed, no DST); `src/util.js:8` `endOfIstDayAfter = (floor((t+IST)/DAY) + days + 1)*DAY - IST - 1` = 23:59:59.999 IST on IST-date(t) + days. Used at `src/spend.js:292` with `s.returned_expiry_days` (default 365, min 1, `src/settings.js:30`). Day counting excludes the cancellation date (20 Nov 2026 -> 20 Nov 2027), the usual "N days from" reading. Tests `test/returned-expiry.test.js` RX1 x3 cover 10:00, 23:30 and the 00:10 IST / previous-UTC-day edge. |
| 2 | Inclusive last millisecond applied everywhere | PASS | Live reads use `expires_at >= now`: `src/spend.js:81` (reserve), `src/spend.js:132` (usableCredits/quotes), `src/wallet.js:54` (balance/listing/next_expiry), `src/wallet.js:174` (purchase opening balance), `src/convert.js:41` (conversion). Ended checks use `expires_at < now`: `src/wallet.js:97` (sweep), `src/reconcile.js:10` (expired_not_yet_swept), `src/spend.js:336` (purchase_expired). Grep of all `FROM lot` / `JOIN lot` in non-test code found no remaining `expires_at > ?` or `<= now` on lots. Holds use their own (hold) `expires_at` with unchanged grace logic (`src/spend.js:156,182,242`), not lot ends - no disagreement. RX6 tests the boundary on balance and reserve. |
| 3 | Refund only for captured orders; idempotent; no double return | PASS | `src/spend.js:266` 409 `hold_not_captured` unless `status === 'captured'`; capture itself requires the full cash part from a verified payment by the same payer (`src/spend.js:192-197`), so a partly paid or unpaid order can never be captured. Double return blocked by `left <= 0` -> 409 `nothing_to_return` (`:268`) and the guarded `hold_part` update (`:280-281`). Replay: `src/api.js:211-228` stores and returns the full response body per Idempotency-Key, so `expires_at` and `returned_lots` replay identically (RX5 deepEqual). |
| 4 | /v1/refund answer and contract | PASS | `src/spend.js:300,312-313`: `returned_lots` has one entry per lot actually written (`lot_id, bucket, credits=keep, expires_at`); reversed or fully withheld parts are skipped, matching `returned_credits`. `expires_at` = min over non-null ends, null if none / nothing returned. Matches `contract/v1/openapi.json` refund description, `hold_not_captured` in x-error-codes, 200 example, `contract/v1/examples.json` `refund_order`, `src/contract.js:29`, `scripts/gen-contract.js:10` (EX map). `test/contract.test.js:27-31` checks the shape. |
| 5 | wrangler.toml | PASS | `wrangler.toml:9` `workers_dev = true` (top level); custom domain route kept (`:11-13`); `[vars]` hold only public URLs/site name; no secret (comment `:30` says the master secret is set by `wrangler secret put`). Guard `test/wrangler-config.test.js` WR1/WR2. |
| 6 | Nothing from ead9d52 dropped | PASS | `ead9d52..393e466` touches no route table, handler or worker file (`src/api.js`, `src/worker.js`, `src/gamepay.js`, invoice code unchanged). `[vars]` MNP_STATUS_URL, ITS_BASE_URL, ITS_SITE, DO binding and migration tag unchanged; only `workers_dev` false -> true. No payment-note/ledger delete added; `verified_payment`, `entry`, invoices untouched (payment notes kept for ever). |
| 7 | Docs / CHANGELOG / STATE / version | PASS (with Lows) | `package.json:3` 0.4.2 (the only place the repo stamps its version; contract stays 1.0.0 by design). CHANGELOG, RULES `:31-32,95`, API.md `:50`, OWNER-DECISIONS `:42-50`, KNOWLEDGE `:11-15`, STATE `:129-133`, GO-LIVE section 9 item 6 and section 10 all describe the code as written. See L2. |
| 8 | New High/Medium risk | none found | See Lows below. |

## Findings

No High. No Medium.

- **L1 (Low, owner confirm) - which day is "day 365".** `src/util.js:8` counts 365 days after the IST cancellation date (cancel 20 Nov 2026 -> usable to 20 Nov 2027 23:59:59.999 IST). If the owner counts the cancellation date itself as day 1, the end would be one day earlier. Current reading favours the player and is documented in RULES/OWNER-DECISIONS; just confirm.
- **L2 (Low, docs) - stale lines outside the diff.** `docs/GO-LIVE-PAID-PATH.md:1,6` still say 0.4.1 "is not deployed / nothing here has been run"; `STATE.md:136` ends "Still not deployed" under a section now headed LIVE. Historical text, but it now contradicts STATE.md:132-133.
- **L3 (Low, design) - "later end wins" can exceed 365 days.** `src/spend.js:291-292` keeps the source lot's end if later, and a no-end lot (commission by default, `src/settings.js:28`) comes back with no end. With default settings a bought/bonus lot always ends before the new 365-day end, so the owner rule holds; only non-default `*_expiry_days` or commission lots give a longer life. Documented as intended; owner may confirm.
- **L4 (Low) - return date = date of the `/v1/refund` call, not the game's cancellation timestamp.** If the console's call is retried after IST midnight, the end moves one day later (in the player's favour). Documented in OWNER-DECISIONS `:46`.
- **Info - CHANGELOG.md:22** records the IT Services purchase key id `mk_ef5c5a1fbb9743bdbe`. This is a key id (`src/auth.js:11`), not a secret (secret = HMAC of the master secret, never stored), so no leak.
- **Info -** bought/bonus/commission lots now live 1 ms longer (inclusive end); documented in CHANGELOG and RULES. Existing boundary tests (`test/expiry.test.js` uses whole-day offsets) are not affected by reading.

AUDIT: PASS
Head audited: 393e466
