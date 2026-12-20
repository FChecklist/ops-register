# P1CHAIN bundle for Gemini (three public registry files in one; no secrets)


=== FILE: portfolio/PAYMENT-ARCHITECTURE.md ===

# Payment architecture: how every product takes money (18 Dec 2026)

State note, owner-approved design plus verified code facts. Written by the PM session. Code facts come from read-only surveys of committed code (live state is UNVERIFIED where marked). No secrets here: secret NAMES only. No bank or phone details (this repo is public).

## 1. The owner's rule (every product, same flow)

1. **Site or product** (P05 Games, P06 Townhall, P07 DPDP, P08 Projexa, P09 Rajat Sir, P10 Vastu Draw, P11).
2. **The brand's own console** (one per brand). All sites and products of the brand sign in and pay through it.
3. **MoneyPenny credits** (internal). Linked to every console.
4. **IT Services by Rajat Agarwal** (internal merchant).
5. **Razorpay** (the only step the payer sees).

The payer, organizer or user never sees steps 3 and 4. **P13 (Sumeet Vastu) has no such link** and must not get one. **Tic-tac-toe, snakes-and-ladders and luck-by-chance are not to be used** (owner, 18 Dec): hidden, not public, nothing to be done with them. The owner has **no GST**: no GST line, GSTIN field or "tax invoice" wording anywhere the payer sees.

Target consoles: console.corporatetambola.com (Games), console.townhall-records.com (Townhall), console.veridian-aios.com (DPDP), console.projexa-ai.com (Projexa), console.rajatsir.com (Rajat Sir).

## 2. What exists today (verified in committed code, 18 Dec; live state UNVERIFIED)

| Piece | Where | Status |
|---|---|---|
| MoneyPenny (credit ledger, holds, refunds, signed API, invoices without GST) | repo moneypenny, worker "moneypenny", one Durable Object | EXISTS. Keep. Changelog marks 0.5.4 live; 0.5.5 not deployed |
| IT Services rail (order, verify, webhook, idempotency, amount checks) | repo itservices-site | EXISTS. Keep |
| Games console (sign-in, signed MoneyPenny client pay-core.ts, order/confirm/webhook, wallet screen, cron, cancel-credit) | repo corporate-console, v0.4.17 live | EXISTS, pay flag PAY_VIA_MONEYPENNY on in repo config |
| Housie, Bingo, Lucky Draw | repos corporate-tambola, corporate-bingo, corporate-luckydraw | Pay via the console (PAY_VIA_CONSOLE); old direct routes answer 410 where checked |
| Townhall console | console.townhall-records.com | Host exists but serves the **voter-list** app, not a console |
| DPDP console | console.veridian-aios.com | DNS does **not** exist |
| Projexa console | console.projexa-ai.com | Resolves to a paused Vercel project (404) |
| Rajat Sir console | console.rajatsir.com | DNS does **not** exist |

Facts that shape the plan:
- MoneyPenny is multi-tenant. Credits are per tenant and per e-mail: brands share one wallet only if they sit in the same tenant. Products are rows inside a tenant (src/invoice/products.js already has housie, bingo, hoa, rwa, projects, startup, dpdp). Creating a second tenant through the signed setup route works only while no tenant exists, so it needs code or an owner database step. Issuing a key without a tenant picks the oldest tenant (trap if more than one).
- ITS lets only the host moneypenny.corporatetambola.com open credit orders. Its site list and transaction-id codes have no Townhall, voter-list or Projexa entry.
- The console to MoneyPenny call is HMAC-signed; env names MNP_URL, MNP_KEY, MNP_SECRET, MNP_WEBHOOK_SECRET.
- No shared session or single sign-on exists across products. Each brand signs users in its own way (passcode, e-mail code, Supabase).
- Sharing between repos today is by byte-copy plus a manifest hash (packages/bridge, vendor-bridge.mjs). There is no npm package or submodule.
- Price lists exist in four copies (tambola pricing.ts, console PRICE_TABLE, ITS DEFAULT_PACKS, MoneyPenny catalogue): drift risk. One must be declared authoritative.

## 3. Direct payment paths that break the chain (to close, Phase 2)

- Townhall (apps/api payments.ts) and voter-list (src/orders.ts): call ITS directly.
- DPDP (supabase/functions/dpdp-pay): calls ITS directly, and falls back to a direct Razorpay order.
- Projexa: no payment code. Rajat Sir: payment routes closed (410), owner decision of 10 Dec 2026.
- Payer-visible leaks to remove by text change only: "Moneypenny" on home-page copy; "IT Services" on Townhall pages; GSTIN fields and "tax invoice" text in game checkouts. Whether the Razorpay checkout name and invoice keep "IT Services by Rajat Agarwal" is an owner decision.
- Townhall config has TEST_MODE="1" committed; production value UNVERIFIED.

## 4. Plan (reuse first; nothing is rebuilt)

Principles: reuse the existing MoneyPenny, ITS and console pay-core; no recreate, recode or rework before analysis; every release is audit-gated (two independent audits PASS on the exact head); real-money tests are Phase 2 and run by the owner.

1. **Shared pay package.** Extract the console's generic pay step (signed MoneyPenny client, order, confirm, webhook, wallet UI) once, with per-brand config only (tenant/key names, brand name, origins, price source). Two audits.
2. **One authoritative price source.** Console quotes from MoneyPenny; other copies removed or tested equal.
3. **Per-brand console release**, one at a time, each with two audits: Townhall (convert the voter-list host or give it a new host), DPDP, Rajat Sir, Projexa (only after the owner decides to restore it). Each needs: DNS, a MoneyPenny tenant decision, an API key (secret names only), an ITS site row and transaction-id code, and the Razorpay site allow-list (owner dashboard).
4. **Close the direct paths** after the brand console works.
5. **Text clean-up**: payer sees only Razorpay; no GST wording.
6. **Phase 2 tests**: Razorpay test mode first, then owner-run real payments and refunds.

Not done by this note: no code changed, nothing deployed, nothing called live.

## 5. Open owner questions

1. One shared credit wallet for all brands, or one wallet per brand (tenant per brand)? Who creates the second tenant?
2. Create DNS for console.veridian-aios.com and console.rajatsir.com? Move voter-list off console.townhall-records.com?
3. Restore Projexa (paused)?
4. Which price copy is authoritative?
5. Keep "IT Services by Rajat Agarwal" on the Razorpay checkout name and invoice, or hide it?
6. Razorpay: all console origins added to the allow-list?
7. Live names and count of MoneyPenny tenants (UNVERIFIED: not called).
8. Do the three hidden games stay in the console's game list (not analysed, not changed)?


=== FILE: portfolio/PHASE1-PAYMENT-CHAIN-ROADMAP-2026-12-20.md ===

# Phase 1 payment chain: road to 100% (20 Dec 2026, 1000 IST baseline)

Scope: console, MoneyPenny credits, IT Services by Rajat Agarwal (chain: site, brand console, MoneyPenny credits, IT Services, Razorpay). Design: see `portfolio/PAYMENT-ARCHITECTURE.md`. Wiring audit: `portfolio/PAY-W1-WIRING-AUDIT-2026-12-18.md`.

Status words are PM estimates. Nothing here is formally proven until two independent audits pass on the exact head and the deploy is verified.

## Where it stands (about 60% at 20 Dec 2026, 1000 IST)

| Part | Version | State |
|---|---|---|
| MoneyPenny credits worker | 0.5.7 | Merged (27eeccd), two audits PASS, NOT DEPLOYED |
| IT Services (itservices-site) | 0.3.2 | Merged (a11a5ec), two audits PASS, NOT DEPLOYED |
| Townhall records (apps/api) | 0.3.4 | Merged (d3d3444), two audits PASS, NOT DEPLOYED |
| Games console (corporate-console) PR 35 | 0.4.18 | OPEN. Audit rounds 10 to 14 all FAIL or INCOMPLETE. Round 15 in build |
| Consoles for Veridian, Rajat Sir, Projexa, Townhall | none | Do not exist yet (Townhall console domain serves voter-list) |
| Direct-pay paths (Townhall, voter-list, DPDP) | n/a | Still outside the chain. Phase 2 |
| Real-money test | n/a | Not run. Phase 2 |

## Steps to 100% of Phase 1 (in order)

1. **Console PR 35 passes.** Fix round 15 (status poll must not show the payment-claim words before a finished window; server returns status codes only, client picks words from `windowDone`; PR body corrections). Two independent audits PASS on the same full head SHA, CI green, then merge. Exit: audits PASS rows here.
2. **Keys.** Fresh random `RECONCILE_KEY` set on both the MoneyPenny and IT Services workers (same value), and `ITS_SITE_KEY`. Names only in all records; values never written down. Existing key values cannot be read back and one secret must not serve two purposes.
3. **Read live state before touching anything.** List live MoneyPenny cron triggers and deployed version (do not overwrite the live FX schedule). Read live Townhall `TEST_MODE`; check by name only that `PAY_SERVICE_KEY` and `PAY_SITE` exist. Record results here.
4. **Deploy in order:** IT Services, then MoneyPenny, then console. After each, verify `/version.json` and a health call; record deploy id and rollback id in `releases.csv`.
5. **Register the console endpoint and key bindings** (product binding stays OFF). Check the credit sweep and the 5-minute notice sweep run (one scheduled run visible in logs).
6. **Test-mode end to end** with Razorpay test keys on the Games site: pay, credit, game start, refund. Record in `tests.csv`.
7. **Registry and repos in sync** (triple-sync): `VERSIONS.csv`, `version-history.csv`, `releases.csv`, `tests.csv`, each repo `VERSION` and `CHANGELOG.md`, and the version table in each product database.
8. **Close the Phase 1 gate** in `GATES.md` only when steps 1 to 7 are done and a third-party pass of the full chain finds no Major.

## Owner decisions still open
Shared or per-brand wallet; who creates a second tenant; restore Projexa; authoritative price source; keep "IT Services" name in the Razorpay checkout; Razorpay origin allow-list; lawyer for prepaid credits, export of services and GST wording.

## Not part of Phase 1
Missing brand consoles, direct-pay paths, real-money tests, legal wording approval. These are Phase 2.


=== FILE: portfolio/PAY-W1-WIRING-AUDIT-2026-12-18.md ===

# PAY-W1: read-only wiring audit, console -> MoneyPenny -> IT Services -> Razorpay (18 Dec 2026)

Auditor id: PAY-W1 (claude-haiku-5-5, read-only audit agent, no delegation)
Scope: the Games chain as built (the only complete one), and the gaps for Townhall, voter-list, DPDP, Projexa and Rajat Sir.
Method: code reading of committed code at the SHAs below, plus `git pull --ff-only` inside C:\ct\mp-analysis only. No edit, commit, push, deploy, login, form submit, payment call or write endpoint call. No public GET was needed (the consoles' live state comes from the earlier survey, C:\ct\console-survey.md, and is marked UNVERIFIED where it matters). No secret value was read or printed; names only.

Line numbers: corporate-console line numbers are at the NEW HEAD 9bbe244 (the survey used b62f5a2, so its anchors may have moved).

## Commit SHAs read

| Repo | SHA read | Notes |
|---|---|---|
| corporate-console | 9bbe244a405f | Pulled from b62f5a25b228 (fast-forward; adds docs/PAYMENTS.md). Survey said live 0.4.17 is commit d8abc5f16c58: whether this HEAD equals live is UNVERIFIED |
| moneypenny | 64ddd1d740df | Already up to date |
| itservices-site | 6ab8c5ab2c35 | Already up to date |
| corporate-tambola | 81b585038189 | Read only (pricing.ts), not pulled |
| townhall-records | 5d957104717e | Read only (apps/api) |
| voter-list | ab49ad33653e | Read only (src/orders.ts) |
| veridian-dpdp | e0e9ad8ae1c9 | Read only (supabase/functions/dpdp-pay) |
| projexa | aa479f8e1ff5 | Grep only |
| rajatsir-site | b7243277e3b6 | Survey facts only, not re-read in this audit |

Not read in this audit: corporate-bingo, corporate-luckydraw, the hidden-game repos (owner: do nothing with them).

## Severity key

- Critical: money captured or a payer misled, with no automatic recovery; or a free or test path that is live if deployed as committed.
- Major: a false statement to the payer, a missing control that a plausible condition can trigger, or a rule breach (payer sees a step the owner said is hidden).
- Minor: hygiene, drift risk, or a defect with a small or already-mitigated effect.

## 1. Signature chain (check 1)

| Link | What is checked | Evidence | Result |
|---|---|---|---|
| Console to MoneyPenny (HMAC) | Headers x-mnp-key, x-mnp-timestamp (ms), x-mnp-nonce, x-mnp-signature, idempotency-key. Signed string = ts, nonce, method, path+query, sha256(body), idem | Signer: corporate-console functions/_lib/pay-core.ts L84-99 (idem L92, string L94, abort L95). Verifier: moneypenny src/auth.js L28 (signature includes idempotency-key), L30 (401), L32 (5 min skew), L34 (nonce insert = replay block), L38 (nonce cleanup) | PASS (code reading). Body hash and idem are covered. Note the console aborts at 3000 ms (L95), not 4 s as the brief assumed |
| Console idempotency key | Non-fresh calls use sha256(method+path+body); fresh calls (start, link) use a random key | pay-core.ts L91-92; Moneypenny api.js L193-229 stores only success answers, so a failed call is not replayed | PASS. Start and link always send a fresh key (see finding C4 for the retry consequence) |
| MoneyPenny to ITS (x-site-key) | Site host and sha256 key compare, row must be active | ITS functions/_lib.js L23-29 (authSite, constant-time `same`); credit-order.js L25 (only host moneypenny.corporatetambola.com may open credit orders) | PASS. Rail calls have no timeout (finding M16) |
| ITS verify of Razorpay (order_id\|payment_id HMAC) | HMAC of `${order}|${payment}` with the Razorpay key secret, constant-time compare, then re-read of the payment from Razorpay with amount, currency and order match | functions/api/pay/verify.js L13-15 (signature), L19 (Razorpay re-read), L20 (amount/currency/order must match) | PASS |
| Razorpay webhook | Signature over the RAW body bytes (arrayBuffer), constant-time compare | functions/_central.js L77-84 | PASS for signature. Dedupe by event id is dead code (finding M12) |
| ITS to MoneyPenny push (purchase key) | HMAC signed; idempotency key `pay:PATH:payment_id` | functions/_mnp.js L10-13, L42 | PASS. Dead-letter after 4xx except 408/429/401/403 (L48-50) |
| MoneyPenny to console `game.paid` notice (HMAC over ts.raw body, 5 min window, XOR compare) | pay-core.ts L358-368 | Signature PASS. The notice is never sent (finding C1) |

Secret NAMES in use (values not read): console: MNP_URL, MNP_KEY, MNP_SECRET, MNP_WEBHOOK_SECRET, CONSOLE_SIGNING_KEY, CONSOLE_KID, SESSION_PEPPER, RESEND_API_KEY, CRON_SWEEP_TOKEN. MoneyPenny: MNP_MASTER_SECRET, ITS_SITE_KEY, ITS_BASE_URL (var), MNP_STATUS_URL (var), RESEND_API_KEY. ITS: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET, RAZORPAY_BASE_URL (optional), MNP_KEY_ID, MNP_KEY_SECRET, MNP_BASE_URL, RECONCILE_KEY, LEDGER_KEY, PAY_SITE (Townhall, voter-list, DPDP keys: PAY_SERVICE_KEY, PAY_SERVICE_URL, PAY_HOP_URL).

## 2. Idempotency and double credit (check 2)

| Question | Answer | Evidence |
|---|---|---|
| Is a payment id claimed once in MoneyPenny? | Yes. `payment_ref` table has a primary key (tenant, ref); a charged-back check runs first | moneypenny src/wallet.js L139, L152 (insert), L169, L246-248 |
| Is a Razorpay payment id unique in ITS? | Yes, `payment` table keyed by rzp_payment_id, upsert | _central.js L44-50 |
| Webhook retries | Handled: payment upsert is idempotent, credit push is INSERT OR IGNORE per payment id, and the MoneyPenny confirm is idempotent (order status paid returns "already") | _mnp.js L17-24; gamepay.js L271 (already paid) |
| Order created twice for the same payment_ref in ITS | Possible under a race: a check-then-insert with no transaction. The second Razorpay order is created and then ignored (INSERT OR IGNORE), so it is payable but untracked | credit-order.js L44-48 (prior check), L52 (Razorpay call), L54 (insert or ignore). Finding M10 |
| Order created twice for the same game in MoneyPenny | By design, each new attempt makes a new order (`gp:<game>:<n>`), so credits can accumulate. The game itself is charged once | gamepay.js L163-171 (reuse of a pending order), L171 (new order), L224 and L271 (paid game never charged again) |
| Partial failure: ITS captured, MoneyPenny not credited | Retry is by a webhook-triggered push, then a sweep: `runCreditOutbox` (missing payments, then due rows). The sweep needs an external scheduler to call `/api/pay/credit-outbox-run`. ITS is a Pages project with no cron trigger in its wrangler.toml. The caller is not in the repo | _mnp.js L17-28 (queueCredit swallows errors: L27), L55-64 (sweep); credit-outbox-run.js L9-12; ITS wrangler.toml has no triggers. Finding C2 |
| Partial failure: credits arrived, game not paid | Moneypenny keeps the credits and flags the game `review`. Retry is `settleOpen`, which is called only from the admin reconcile (admin.js L131). No automatic caller | gamepay.js L72-76 (toReview), L137-145 (settleOpen), admin.js L131. Finding C1 |
| Captured payment, game never told | Moneypenny emits `game.paid` to its outbox (gamepay.js L83), but nothing drains the outbox in production. `drain()` (outbox.js L37) is called only by tests. Worker `scheduled()` (worker.js L41-43) runs only invoice delivery, and wrangler.toml has no `[triggers]`. The console's cron (cron-core.ts L50) sweeps cancellations only. So the game is marked paid only when the organizer or payee reopens the page. Finding C1 |
| Who retries a captured payment that never credits? | Only the external ITS scheduler (UNVERIFIED that it exists) and a manual admin reconcile. No automatic path confirmed in code | Findings C1, C2 |
| Refund or chargeback reverses credits | No. ITS never calls MoneyPenny `/v1/refund` or any chargeback route. Its refund and dispute handling only writes rows (_central.js L54-75). The pre-send check in _mnp.js L33-37 covers only payments not yet sent. Finding M6 |
| Console "cancel before start" credit return | Returns credits (not money), once per game, with Moneypenny's own idempotency | corporate-console cancel-credit.ts header L1-10; cron-core.ts L9-10 |
| Second payment on an order already paid | Rejected with 409 `order_already_paid` (MoneyPenny gate.js railConfirm). No refund is triggered, so the money stays with no credit and no automatic return. UNVERIFIED what ITS does with that money | moneypenny src/gate.js railConfirm, `order_already_paid` branch (around L231-236). Finding M6 |

## 3. False success and swallowed errors (check 3)

| Path | What the payer or console is told | Why it is false or risky | Evidence |
|---|---|---|---|
| Any error after a call that may have captured (timeout at 3 s, 502, 402) | "Payment is not available just now, so it has not started and nothing has been taken from you" | Not always true. The server may have captured. The console's own abort does not cancel the server call | pay-core.ts L95 (3000 ms), L353-355 (catch-all returns busy), L202 (default soft error = busy). Moneypenny gamepay.js L277 (rail_unavailable 502 says "your game will be marked paid shortly", which the console turns into "nothing taken"). Finding C4 |
| Payee link confirm fallback | Game told paid at the link's size when Moneypenny gives no item | Violates the fail-closed rule written in the same file | pay-core.ts L179-187 and L321 (fail closed), but L270 uses `cf.body.item ?? L.item`, and L250 settles with `L.item` on the info path. Finding M5 |
| Game 2xx accepted with no body check | Game marked told | A 200 with `ok:false` still counts as told | pay-core.ts L142-143 (`if (r.status === 200) return;`). Finding M7 |
| Notice to the game fails non-definitively | 202 "on its way, you do not need to pay again" | True: credits are safe and the next look retries. Acceptable | pay-core.ts L187 |
| Ledger error inside webhook | Webhook still answers 200 | Recorded in webhook_log, so visible. Acceptable | _central.js L95, L109 |
| `catch(() => {})` on release of a failed capture | Nothing | The hold may stay held until the sweep. Credits are not lost but are delayed | moneypenny gamepay.js L121. Finding M13 |
| Capture error in ITS verify | Returns paid false with the authorized payment still in place | Recovered by the Razorpay webhook path, not by this call | verify.js L21 (`catch {}`). Finding M14 |
| Stale balance cache | Not found in the console's pay path (balance and quote are read from MoneyPenny on each call) | No issue found | pay-core.ts L282-294 |
| Empty or wrong-shaped 2xx counted as success | Console `tellGamePaid` (see above). ITS `credit-verify` requires `paid === true` | Only the console game notice is affected | pay-core.ts L142-143 |

## 4. Amounts and currency (check 4)

Price copies compared numerically (all in the same index order, game sizes 100 / 250 / 500 / 750 / 1000 / 2500 / 5000 / 10000):

| Copy | Location | INR (rupees) | US$ | Result |
|---|---|---|---|---|
| Owner source (tambola) | corporate-tambola packages/shared/src/pricing.ts L7-8 (PACKS), L10 (GST_ON = false) | 2399 / 3499 / 4699 / 5899 / 7099 / 11799 / 17699 / 29499 | 34 / 51 / 67 / 84 / 101 / 169 / 253 / 421 | Reference |
| Console copy | corporate-console functions/_lib/pay-core.ts L31 (PRICE_TABLE) | identical | identical | MATCH |
| Console JSON | corporate-console tools/prices/price-list.json | identical | identical | MATCH |
| ITS copy | itservices-site functions/api/pay/credit-order.js L11 (DEFAULT_PACKS, keys are CREDITS, values paise) and L13 (DEFAULT_PACKS_USD, cents) | 239900 / 349900 / 469900 / 589900 / 709900 / 1179900 / 1769900 / 2949900 paise = same rupees | 3400 / 5100 / 6700 / 8400 / 10100 / 16900 / 25300 / 42100 cents = same dollars | MATCH by index (credit keys 3400 to 42100 pair with the sizes above) |
| MoneyPenny USD copy | moneypenny src/settings.js L220 (USD_PACKS) | n/a | 3400 to 42100 cents, identical to ITS | MATCH |
| MoneyPenny INR copy | moneypenny src/settings.js L19 (`inr_packs`, default `{}`) | live list in the database (UNVERIFIED) | n/a | UNVERIFIED. The default is empty, so the live list decides |
| MoneyPenny game catalogue | Database table catalogue_item (game size to credits). Code seeds only `demo_product` (seed.js L18) | UNVERIFIED (live rows not read) | n/a | UNVERIFIED |

Mismatches found in code: none numerically among the four in-repo copies. Drift risks:
- Finding M11: ITS credit-order.js L10 says the list is "Moneypenny's live inr_packs, below" when unset, but the code uses the hard-coded DEFAULT_PACKS (L19). If the live MoneyPenny list differs, every INR order is refused with "amount does not match the pack price" (L35). No test binds the copies together (none found).
- The console's PRICE_TABLE header says "Nothing here knows a price" (pay-core.ts header comment, L1-2 and L13), which is no longer true, and the console also shows game sizes from its own table (`sizesIn`, L45), while the charge comes from MoneyPenny's catalogue (gamepay.js L36-40, L213-214).
- Rounding: amounts are whole minor units throughout (paise, cents). No rounding issue found.
- Amount tampering from the browser: the console sends `price` (credits) and `currency`; MoneyPenny rejects a changed price (gamepay.js L214, L225 reprice on start without a credits value, see M9) and the currency is restricted to INR or USD (pay-core.ts L40-43). The payer cannot set an amount. PASS.
- Late INR payments are re-priced at today's rate (gate.js railConfirm "repriced" branch). The payer can get fewer credits than the screen showed. Finding M15 (Minor, documented).

## 5. Tenant and key isolation (check 5)

| Question | Answer | Evidence |
|---|---|---|
| Can a console key act on another brand's product in the same tenant? | Yes. Each key has a product field, but nothing reads it: `authenticate()` returns only tenant, scope and key id, and the game-pay routes take `product` from the request body | moneypenny auth.js L12 (product stored), L45 (returned fields have no product), gamepay.js L208-210 (product from body). Finding M1 |
| Does `issue_key` pick the oldest tenant? | Yes, when `tenant_id` is omitted: `ORDER BY created_at LIMIT 1` | moneypenny api.js L268. Finding M2 |
| Can a second brand read or spend the first brand's credits? | Only if it is in the same tenant (credits are per tenant and per e-mail). Separate tenants give separate wallets, and nothing moves credits between tenants. A second tenant cannot be created through the API once one exists | moneypenny api.js L263-265 (409 already_set_up), accounts.js (keys per tenant) |
| Can ITS credit-order be called by another site? | No. Only `moneypenny.corporatetambola.com` passes | itservices-site credit-order.js L25 (401 for any other host) |
| ITS direct order route used by other brands | Any site with its own key can open a Razorpay order for any amount from 1 rupee to 50 lakh rupees, with no price list | itservices-site functions/api/pay/order.js L13 (bounds only), L27 (Razorpay order). Finding M8 |
| Webhook routing to the wrong site | A verified payment with no `notes.site` or known product is forwarded to the Games site | itservices-site functions/api/pay/webhook.js L3 (default `corporate-tambola.pages.dev`), _central.js L18-21, L99-110. Finding M20 |
| Shared console session across brands | None. Each brand has its own cookie on its own host | corporate-console auth-core.ts (cbsess, host-scoped); survey section 5 |

## 6. Payer-visible leaks and GST wording (check 6)

The owner rule: the payer sees only Razorpay; no GST line, GSTIN field or "tax invoice" wording anywhere the payer sees.

| # | Exact location | What the payer or organizer sees | Severity |
|---|---|---|---|
| L1 | corporate-console functions/_lib/pay-core.ts L294 | `label: "Moneypenny"` in the organizer's quote (the payer of the game) | Major (rule breach) |
| L2 | corporate-console public/screens/billing.js L34 | "Paid with Moneypenny Credits" | Major (rule breach) |
| L3 | corporate-tambola apps/edge/src/pay.ts L741 | GSTIN format check for Indian buyers (`taxId`) | Major (GST field on payer path) |
| L4 | corporate-tambola apps/edge/src/pay.ts L849 | `buyer.gstin` in the proforma invoice data | Major |
| L5 | corporate-tambola apps/edge/src/pay.ts L495 (wording, "TAX INVOICE" issued after payment) and L852 (proforma note) | "tax invoice" wording on the payer's invoice path. The template render (not read) may add a GST line: UNVERIFIED | Major |
| L6 | townhall-records apps/api/public/assets/pay.js L85 and privacy.js L35-36 | Names "IT Services by Rajat Agarwal" on the payer's pay page | Minor (owner decision, survey section 4 question 5) |
| L7 | moneypenny src/itservices-rail.js L59 (`name: 'IT Services by Rajat Agarwal'`). The console's own frame name is "Corporate Games" (pay-core.ts L212). The payframe page source is not in this repo: which name the payer sees is UNVERIFIED | Razorpay window name | Minor / UNVERIFIED |
| L8 | veridian-dpdp dpdp-app/about/index.html L191, partner/terms/index.html L239 ("Not registered for GST. GST is not charged.") | GST wording on a public page (statement, not a charge) | Minor (owner to confirm wording) |
| OK | moneypenny src/invoice/render.js L5 (comment: no GST line) | Invoice engine states no GST | No finding (confirm render output, UNVERIFIED) |

## 7. Test and live handling (check 7)

| Item | Finding | Evidence | Severity |
|---|---|---|---|
| Townhall TEST_MODE committed in deploy config | `TEST_MODE = "1"` in apps/api/wrangler.toml L15 (comment says local only). With it on: test-payment confirm route opens (handler.ts L926, and L600 test endpoint), Turnstile test token accepted (core.ts L96), and a payment with no central config returns no order (payments.ts L20) | Critical if deployed as committed (live value UNVERIFIED). Finding C3 |
| Console TEST_MODE | Demo sign-in with a fixed code when TEST_MODE = "1" (auth-core.ts L187). Not set in the console's wrangler (survey) | Minor (guard only) |
| Voter-list | `PRICE_INR` unset gives "No price is set, so freezing is free" (orders.ts L50). Intended by the code comment (the price is still to be confirmed by the owner) | Major if live with the variable unset (UNVERIFIED) |
| RAZORPAY_BASE_URL override | ITS `RZP` uses any env base URL, and sends the key id and secret as Basic auth to it (_lib.js L13-14). No guard for test versus live keys anywhere (no `rzp_test`/`rzp_live` check found) | Minor (config risk) |
| Payment test flag | ITS flags `payment_test` plans in the ledger (_central.js L40), which is correct for separation | PASS |
| Live key used in test, or the reverse | Not prevented by code. Only the environment chooses | Minor |

## 8. Minimum wiring for the missing consoles (check 8, reuse only)

Reuse everywhere: the console's signed MoneyPenny client (pay-core.ts L84-99), `handlePay` routes, the payee page (pay-link.*), the wallet screen (billing.js), the e-mail sign-in (auth-core.ts), the MoneyPenny game-pay routes and product table (src/invoice/products.js), and ITS credit-order, verify and the webhook push.

Per brand, the minimum (no rebuild):

- Townhall (console.townhall-records.com is voter-list today): (a) give the Townhall console its own host (or move voter-list off this one: owner decision), with DNS; (b) add the product key to the console GAME_ORIGINS-style origin map and GAME_NAMES (generic names, pay-core.ts L24-25); (c) MoneyPenny: a product row in src/invoice/products.js (current rows are hoa and rwa with code TWN; Townhall's payments.ts uses product "townhall", so one name must be chosen), catalogue_item rows, a tenant decision, and an api key bound to the product; (d) console secrets by name: MNP_URL, MNP_KEY, MNP_SECRET, MNP_WEBHOOK_SECRET, CONSOLE_SIGNING_KEY, CONSOLE_KID, SESSION_PEPPER, RESEND_API_KEY, CRON_SWEEP_TOKEN; (e) replace Townhall payments.ts centralOrder with the console call; (f) TEST_MODE off in production. No ITS site row or txn code is needed if all payment goes through MoneyPenny (ITS SITE_CODES has no TWN entry, _lib.js L33, which only matters for direct paths).
- Voter-list (same host today): same as Townhall, plus a decision on PRICE_INR (orders.ts L50).
- DPDP (console.veridian-aios.com does not resolve): DNS for the console host; a MoneyPenny product row (`dpdp` exists in products.js with code DPD) and catalogue rows; console secrets by name as above; switch the dpdp-pay order call to the console (index.ts L145-149) and remove the direct Razorpay branch (L150-162), which bypasses the ledger.
- Projexa (console.projexa-ai.com returns 404, Vercel project paused): no payment code exists. Owner must first restore the project and decide the pay step (new code, not reuse). MoneyPenny has a `projects` product row (mailReady false).
- Rajat Sir (console.rajatsir.com does not resolve; payment routes return 410 by owner decision of 10 Dec 2026, survey): DNS, the `startup` product row already exists (code COA), and an owner decision to reopen payment. Until then, no payment step.
- For all of the above: Razorpay allow-list for each console origin (owner dashboard, UNVERIFIED).

## 9. Findings table

| ID | Sev | Brand | Finding | Evidence |
|---|---|---|---|---|
| C1 | Critical | Games (and any console on the same code) | Payer's game told "paid" only when the organizer or payee reopens the page; the `game.paid` notice is never sent (outbox never drained) and the sweep that would retry is manual only | moneypenny outbox.js L37 (drain, no production caller), worker.js L41-43, wrangler.toml (no triggers), gamepay.js L83, L137-145, admin.js L131; console pay-core.ts L227, L291, L349, L250; cron-core.ts L50 |
| C2 | Critical | Games (ITS to MoneyPenny) | Captured payment may never be credited if the ITS sweep is not run by an external scheduler (none in repo; ITS has no cron trigger). queueCredit swallows errors | itservices-site _mnp.js L17-28, L55-64; credit-outbox-run.js L9-12; wrangler.toml (none) |
| C3 | Critical (if deployed as committed) | Townhall | TEST_MODE = "1" in the deploy config opens test payment confirm and Turnstile bypass | townhall-records apps/api/wrangler.toml L15; handler.ts L600, L909, L926; core.ts L96; payments.ts L20 |
| C4 | Major | Games | After a timeout or 502 the payer is told "nothing has been taken" and asked to press again, though the server may have captured. Second press is safe for the game (paid game never charged twice) but a second payment window may open | pay-core.ts L95, L202, L353-355; gamepay.js L277; gamepay.js L224, L271 |
| M1 | Major | MoneyPenny (all tenants) | Key product binding is stored but not enforced: a key for one product can act on another product in the same tenant | moneypenny auth.js L12, L45; gamepay.js L208-210 |
| M2 | Major | MoneyPenny | `issue_key` without tenant_id picks the oldest tenant | moneypenny api.js L268 |
| M5 | Major | Games (payee link) | Fallback to the link's size when Moneypenny gives no paid item, contrary to fail-closed | pay-core.ts L250, L270 vs L179-187, L321 |
| M6 | Major | ITS and MoneyPenny | Refund or chargeback of a credit payment does not reverse credits; second payment on a paid order gets no automatic refund | itservices-site _central.js L54-75, _mnp.js L33-37; moneypenny gate.js railConfirm (order_already_paid), api.js L72 |
| M7 | Major | Games | Game 2xx accepted without checking the body | pay-core.ts L142-143 |
| M8 | Major | Townhall, voter-list, DPDP | Direct ITS order route accepts any amount from Rs 1 to Rs 50 lakh with no price list; DPDP falls back to direct Razorpay silently | itservices-site order.js L13, L27; townhall payments.ts L20-30; voter-list orders.ts L19-22; dpdp-pay index.ts L145-162 |
| M9 | Minor | Games | MoneyPenny start without `credits` silently re-prices an open game; console always sends credits (so currently not reachable from the console) | gamepay.js L214, L225 |
| M10 | Minor | ITS | Race in credit-order: two calls with the same payment_ref can open two Razorpay orders | credit-order.js L44-54 |
| M11 | Major | Price copies | ITS DEFAULT_PACKS is hard-coded but its comment says it follows MoneyPenny's live inr_packs; live MoneyPenny list UNVERIFIED; no test binds the four copies | credit-order.js L10-13, L19, L35; moneypenny settings.js L19 |
| M12 | Minor | ITS | Webhook dedupe table is read but never written (dead code); duplicates are harmless because of upserts and payment-id keys | _central.js L94; migrations/0009_abc_ledger_details.sql L25 |
| M13 | Minor | MoneyPenny | `release(...).catch(() => {})` may leave a hold until the sweep | gamepay.js L121 |
| M14 | Minor | ITS | Capture error swallowed; returns paid false with the payment still authorized | verify.js L21 |
| M15 | Minor | MoneyPenny | Late INR payment re-priced at today's rate (documented) | gate.js railConfirm "repriced" |
| M16 | Minor | MoneyPenny to ITS | Rail calls have no timeout; the 4 s withTimeout (gamepay.js L275) does not abort the request | itservices-rail.js L29; gate.js L19-22 |
| M17 | Minor | Console to MoneyPenny | Organizer's e-mail sent in a GET query string (logs) | pay-core.ts L288 |
| M18 | Minor | Console | The three hidden games remain in GAME_NAMES (not changed, per owner) | pay-core.ts L25 |
| M19 | Minor | ITS | RAZORPAY_BASE_URL override sends credentials to any host; no test/live key guard | _lib.js L13-14 |
| M20 | Minor | ITS | Webhook default-site fallback: a verified payment with no `notes.site` goes to the Games site's webhook | webhook.js L3; _central.js L18-21, L99-110 |
| M21 | Minor | Price copies | MoneyPenny product codes differ across files (hoa/rwa vs townhall; housie vs tambola) | products.js; townhall payments.ts L16 |
| M22 | Minor | Voter-list | PRICE_INR unset makes the freeze free (intended by comment) | orders.ts L50 |
| L1-L8 | Major / Minor | Payer-visible | See section 6 | section 6 |

## 10. Reuse list (no rebuild)

- Console signed MoneyPenny client, handlePay routes, payee page, wallet screen, e-mail sign-in: keep (pay-core.ts, auth-core.ts, billing.js, pay-link.*).
- MoneyPenny game-pay routes, catalogue, keys, product table: keep (gamepay.js, products.js).
- ITS credit-order, verify, webhook push and sweep: keep, with the sweep scheduled (C2).
- Price table: pick one authoritative source (recommend the tambola pricing.ts PACKS, the owner source) and have the other three read it or be tested equal.

## 11. UNVERIFIED (not confirmed in code or without live access)

- Whether the live corporate-console equals the pulled HEAD 9bbe244 (survey says live 0.4.17 is d8abc5f16c58).
- Whether any external scheduler calls ITS `/api/pay/credit-outbox-run` and MoneyPenny `settleOpen` (C2, C1).
- Live MoneyPenny tenants (count and names), live `inr_packs`, live catalogue rows, live keys and their product bindings.
- Live TEST_MODE for townhall-records and voter-list; live PRICE_INR for voter-list.
- Which name the Razorpay window shows (payframe page not in the repo).
- Razorpay dashboard allow-list for each console origin, and the webhook URL configured in Razorpay.
- Whether the template for tambola invoices adds a GST line (L5).
- Whether ITS does anything with a second payment on a paid order (M6).

## 12. Verdict per brand

Games (CORP_TAMBOLA, console.corporatetambola.com): money path works in code (signatures, amounts, idempotency), but the "game is paid" step has no automatic recovery and the payer is misled on error (C1, C2, C4). WIRED-WITH-GAPS.

Townhall (console.townhall-records.com, which serves voter-list, and the Townhall app): not wired to the console; pays direct to ITS; TEST_MODE committed (C3, M8). NOT-WIRED.

Voter list (same host as Townhall console): pays direct to ITS; PRICE_INR decides free or paid (M8, M22). NOT-WIRED.

DPDP / VERIDIAN (console.veridian-aios.com does not resolve): pays direct to ITS, with a silent direct-to-Razorpay fallback (M8). NOT-WIRED.

Projexa (console.projexa-ai.com returns 404): no payment code; project paused. NOT-WIRED.

Rajat Sir (console.rajatsir.com does not resolve): payment routes closed by owner decision (410). NOT-WIRED.

VERDICT: WIRED-WITH-GAPS (Games, CORP_TAMBOLA)
VERDICT: NOT-WIRED (TOWNHALL)
VERDICT: NOT-WIRED (VOTER-LIST, console.townhall-records.com host)
VERDICT: NOT-WIRED (VERIDIAN / DPDP)
VERDICT: NOT-WIRED (PROJEXA)
VERDICT: NOT-WIRED (RAJATSIR)
