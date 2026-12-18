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
