# Reply to PAY-001-CHATGPT (ChatGPT, 18 Dec 2026): CONDENSED by the PM

The full reply was long; this keeps every ranked finding and fix. Everything here is a LEAD about the design, not a gate. ChatGPT read only the public design note, not the code, and said so. Checked-in-code status will come from audit PAY-W1 (C:\ct\audit-reports-pay\PAY-W1.md on the PM machine).

Verdict: direction sound; not ready for unrestricted real-money use. Keep MoneyPenny, IT Services and the Games console; strengthen, do not rebuild.

Critical
- C1 duplicate credit across webhook, browser return and console confirm. Fix: ledger is the authority; one order id + one Razorpay payment id; UNIQUE constraint on the credit grant's source payment id; one atomic transition PAID_UNCREDITED -> CREDITED; browser return never declares success; test 20 simultaneous confirmations -> exactly one credit.
- C2 captured payment, crediting fails, no scheduled retry. Fix: persist PAID_UNCREDITED before crediting; durable retry queue with a real trigger and backoff (1 min, 5 min, 15 min, 1 h, 6 h, daily), idempotent retries, owner alert when uncredited too long, manual reconcile.
- C3 wallet contamination between brands (oldest-tenant default key). Fix: one tenant and one wallet per brand; explicit tenant id on key issue and every signed request; no oldest-tenant fallback; keys limited to tenant and products; fail closed on missing config.
- L1 (legal, Critical) prepaid credits usable across brands may be a regulated prepaid payment instrument (RBI master directions, version of 30 Sep 2026 per ChatGPT: UNVERIFIED by the PM). Questions for the lawyer: closed-system or not, effect of multiple brands and a separate merchant, expiry, transfer, cash redemption, tenant per brand.
- L2 (legal, Critical) export of services (IGST Act s.2(6) five conditions), who is the legal supplier, evidence of foreign remittance, purpose codes, Razorpay International eligibility needs written confirmation.

Major
- M1 HMAC replay: sign method, path, timestamp, nonce, key id, idempotency key, body hash; +-5 min skew; nonce in shared durable storage with unique constraint; secret rotation with overlap; nonce and idempotency key are both needed.
- M2 four price copies: MoneyPenny catalogue is the single authority; server-side quote; immutable order snapshot (product, tenant, pack, currency, paise, credits, price version); other copies display-only.
- M3 refunds and chargebacks: append-only ledger, reversal entries, hold unused credits when refund starts, negative-balance rule and spending block, partial refunds proportional, separate states refund-initiated / refund-done / chargeback, repeat refund webhooks must not reverse twice.
- M4 direct payment routes (Townhall, voter-list, DPDP direct Razorpay fallback): close only after the replacement is tested; retired routes answer 410; no fallback may bypass MoneyPenny.
- M5 and L5, L6 legal seller identity: document who sells, who receives funds, who delivers, who issues the receipt, who handles refunds and disputes; do not hide a legally required seller identity; confirm the merchant arrangement with Razorpay.
- M6 daily reconciliation Razorpay vs ITS vs MoneyPenny vs console with exception categories and a named owner.
- M7 shared pay package: per-brand config isolation (tenant, key, HMAC secret, webhook secret, origins, merchant/site id, catalogue rights); a manifest hash proves the copy, not the configuration.
- L3 no GST registration does not by itself settle GST duties (turnover, thresholds, compulsory registration); CA to confirm. L4 use "commercial invoice / payment receipt / order confirmation", never "GST tax invoice" or GSTIN wording; CA to approve terms.

Minor: browser success text must show three states (credited / received, processing / failed or verify); TEST_MODE guard at production start; stable internal customer id (email changes); integer paise only; customer-visible order reference.

Plan gaps named: financial invariants document; disaster recovery (MoneyPenny down 24 h, webhooks delayed, queue crash, secret rotated wrongly); reconciliation owner; refund policy; immutable audit trail of every financial event; audit PASS is not a substitute for legal, reconciliation and tenant-isolation testing. Suggested gates: architecture/security, financial integrity, commercial/legal, release verification (test payments, duplicate webhooks, failed ledger and recovery, partial refunds, two audits, rollback id, owner-run real-money test).

ChatGPT suggested next step: a separate read-only code audit of MoneyPenny and ITS tracing order -> capture -> verify -> credit -> refund, constraints and the real retry trigger (this is PAY-W1, running).
