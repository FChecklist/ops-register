# Console 0.4.9 (INR + US$) - audit A

- Repo FChecklist/corporate-console, PR #20. Head audited: 14f0633ec8aa65cb70df549a294b12cc1fd9f288. Base: live 0.4.8 source 3fc869bf61a7 (= C:\ct\dep-con048 HEAD, PR #21 stamp).
- Auditor: independent (Sonnet, medium). Did not build this. Audit only: no deploy, no merge, no payment, no secrets, no Vercel.
- Source: GitHub clone in worktree C:\ct\aud-con049-a; partner copy via git bundle in C:\work\g3\aud-con049-A\r, `bun install` (proxy 127.0.0.1:3128, no lockfile in repo), bun C:\dev\tools\bun\bun.exe.

## (1) Rebase safety - PASS
`git log 3fc869b..14f0633`: 5 commits, 24 files, all currency or release bookkeeping. `git diff 3fc869b 14f0633 --stat` over functions/cron, functions/_lib/cron-core.ts, apps/cron (src + wrangler.toml), tests/cron-sweep.test.ts, tests/cancel-credit*, GO_LIVE_RUNBOOK: **zero lines changed** (byte-for-byte). Token check (cron-core.ts:41, 401 on wrong token) and idempotency untouched.

## (2) Server-side currency and amounts - PASS
- `currencyByCountry` (pay-core.ts): `request.cf.country`, else `CF-IPCountry`; IN -> INR, other valid country -> USD, missing/XX/T1/malformed -> INR.
- `currencyOf`: host choice wins only if exactly "INR"/"USD"; anything else -> 400 `currency`, Moneypenny not called (CUR-4).
- No amount is read from the request anywhere: quote `sizes` = `sizesIn(cur)` from `PRICE_TABLE` (= TB.PACKS, CUR-2); `/pay/pay`, `/pay/buy` send only `{...gp(a), currency}` to `/v1/game_pay/start`; the charged amount is set by Moneypenny from its own table (USD_PACKS / inr_packs, audit moneypenny-050-A3). `a.price` stays the existing credits guard (list moved -> nothing charged).
- Currency stored on the order: Moneypenny `openOrder` writes `purchase_order.currency` (gamepay.js:147-171).
- Shared link: `/pay/link` sends `currency: lcur` (CUR-5); the page builds every pay/buy/link call from `payAsk()`, which carries `pay.cur || pay.q.currency` (zc-flow.js:772, 816-817).

## (3) Live Moneypenny 0.5.0 match - PASS
Order with currency (`game_pay/start` body.currency), link with currency (`game_pay/link` body.currency, migration 0007), mismatch on a link refused 400 `bad_currency` (A3, C6). Host switching mid-checkout: `paySetCur` drops the quote and asks again; the next start opens a new order in the new currency (an awaiting order is reused only if `prior.currency === cur`, gamepay.js:161). Each order holds exactly one currency; no mixed order is possible.

## (4) Copy - FAIL (M1)
- No we/our/us in the new strings; no GST line on either view; refusal text "Payment is in Indian rupees or US dollars. Please pick one of the two." is polite. US$ figures render as `US$34`.
- **M1 (Medium):** the currency switch button reads **"US$ USD"** (and "₹ INR"), zc-flow.js:866 (`[["INR", "₹ INR"], ["USD", "US$ USD"]]`). Owner rule: "US$" not "USD" in copy. Host-facing on the pay step. Fix: label "US$" (e.g. "₹ INR" / "US$"), plus a test that the pay step text contains no "USD".
- L1 (Low): the INR view is not byte-identical to 0.4.8: the worth line was "(= US$ x / ₹y)" and now reads "(= ₹y)" when the quote names INR (always, now), and the switch + 8-size list are new. Rupee figures themselves unchanged. Owner/BOSS to confirm this is the intended "INR view".

## (5) Free flow, cancel -> credit - PASS
Free-up-to-10 and cancel-credit code paths not in the diff; cancel-credit 14/14, cancel-credit-limits 7/7 and all flow tests green. No revive path added (cron and cancel files zero diff).

## (6) Version - PASS
releases.json top = 0.4.9 (releasedAt 2026-12-06), 0.4.8 kept with live stamp 2026-12-05T19:34:52.435Z; package.json 0.4.9; CHANGELOG `## 0.4.9` above `## 0.4.8`; release-0-4-8/0-4-9 tests green.
Info: CHANGELOG still says "0.4.8 ... (not deployed)" although 0.4.8 is live; not scored.

## Tests on partner (one file at a time)
Full suite at 14f0633: **92 files, 0 failed, 1588 pass** (cron-sweep 8, cancel-credit 14, pay-core 34, pay-step 17, release-0-4-8 3, release-0-4-9 2).

Falsification (each broken, run, restored with checkout):
- (a) IP ignored, always INR: pay-core 31 pass / 3 fail. Restored 34/34.
- (b1) quote sizes amount taken from request `?amount=`: pay-core 1 fail.
- (b3) table figure 34 -> 1: pay-core 2 fail.
- (b2) request `amount_minor` forwarded to Moneypenny start: **not caught** (34/34). Moneypenny ignores it and prices from its table, so no money risk; L2 (Low) test gap: assert the start/link bodies carry no amount field.
- (c) cron token check removed: cron-sweep 6 pass / 2 fail. Restored 8/8.
- (d) pay link currency dropped: pay-core 1 fail. (e) sessionStorage write removed: pay-step 1 fail.
- Final: pay-core 34/34, pay-step 17/17, cron-sweep 8/8, `git status` clean except untracked bun.lock, HEAD 14f0633.

## BOSS extra check: gp() `credits: a.price` (audit B step 4)
- Console pay-core.ts:279 `gp()` sends `credits: a.price` (from the browser) when present. Identical line already in live 0.4.8 (3fc869b, pay-core.ts:262); not new in 0.4.9.
- Moneypenny 0.5.0 (be79316) `gameStart`, src/gamepay.js:211-212: `const cat = await catalogueItem(ctx, product, item); if (b.credits != null && b.credits !== cat.credits) throw new ApiError(409, 'price_changed', ...)`. The game row is written/updated with `cat.credits` only (:220, :223); settle and `openOrder` use `g.credits` (:151-152), and the order amount comes from the pack table (`packFor`, :154). `b.credits` is never stored or charged.
- A lower `credits` can never be charged: any value other than the catalogue price is refused 409 before anything is written. Pure guard. **Audit B step 4: not a fault.**

## Findings
- High: none.
- Medium: **M1** "US$ USD" / "USD" text on the host's currency switch (owner rule: US$, not USD).
- Low: L1 INR worth line changed (US$ part dropped); L2 no test that the console never forwards an amount; L3 the host's choice persists per browser session (sessionStorage) only, a new tab/day falls back to the IP default - confirm this meets "the choice persists".

AUDIT: FAIL M1 Head audited: 14f0633ec8aa65cb70df549a294b12cc1fd9f288
