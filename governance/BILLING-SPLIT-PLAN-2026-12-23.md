# Billing and admin split plan: planning only (23 Dec 2026)

Owner answer: B on the billing question ("move billing and admin code out, keep the repos public"), with the owner's standing default A (plan first, no code change until the owner approves the file list).
Status: PLAN ONLY. No code change, no repository change, no visibility change, no deploy, no database write, no e-mail, no payment.
Decision rule: an owner decision marked DEFAULT APPROVED BY OWNER (option A) is used where the owner set A as default. Anything that changes visibility, deletes, deploys or touches payments stays an owner decision.

## 1. Why this is not a simple move

The billing code is the live payment runtime, not separable admin code:

| Repo | Billing or admin files found (default branch) | Role |
|---|---|---|
| itservices-site | functions/api/pay/* (17 endpoints: order, verify, webhook, ledger, payout, reconcile, report, expense, commission, retention, site-summary, credit-order, credit-outbox-run, credit-verify, paytest, paytest-verify, ping), migrations 0001 to 0015 (ledger, payouts, orders, credit orders), docs/CENTRAL_PAYMENT_SERVICE.md, docs/REFUNDS.md, static/paytest.js, tests | Central payment service. The whole repo is billing. |
| moneypenny | src/invoice/* (delivery, engine, logos, products, render, routes), src/wallet.js, src/ledger.js, src/gamepay.js, src/admin.js, src/admin-page.js, packages/console-wallet/index.js, migrations 0005 to 0007, docs/INVOICE-API.md, docs/INVOICE-SPEC.md, tests | Invoices, credits wallet, ledger. |
| corporate-console | functions/_lib/pay-core.ts, functions/_lib/cancel-credit.ts, functions/pay/[[path]].ts, public/pay-link.html, public/pay-link.js, public/pay-link.css, public/screens/billing.js, migrations 0004 and 0005, docs/PAYMENTS.md, docs/GAME_PAY_CONTRACT.md, docs/PAY_STEP*.md, tests (pay*, cancel-credit*) | Customer-facing pay pages and the console's pay core. |

Moving these out changes which code the live pay flow calls. Your rule is not to change existing product specification or flow, so the move needs a verified dependency map first.

## 2. Plan, in order (each step needs owner approval before it runs)

1. **Dependency map (read-only).** For each file in section 1, find every caller and every cross-repo URL or binding (console to itservices-site and moneypenny). Output: one row per call, with file path and line. Owner approval: none needed (read-only).
2. **Decide per file: keep, move, or delete.** Keep anything the live flow calls. Move anything that is admin or internal only. Delete only docs or tests with no caller. Output: a file-by-file table for owner approval. **Owner decision (A default):** approve the table before any change.
3. **Visibility decision.** itservices-site is wholly billing and is public today; the policy says IT Services billing and admin repos are private. **Owner decision:** make itservices-site private (A default), or keep it public after step 2 removes the billing code (B). Visibility changes are outward actions: not done without owner yes.
4. **Build the new private repo, only if step 2 says to move code.** Name and owner to be decided. Creating a repo is an outward action: owner yes first.
5. **Change PRs, one per repo, on branches.** Each PR cites the approved table row. No merge without owner A acceptance. Required checks green on the exact head, and one independent audit PASS before the owner reviews.
6. **Deploy.** Not in this plan. Any live deploy needs a separate owner yes per product and per repo.

## 3. Gates

- No step runs without the owner's approval of the step's output.
- Each change: one independent audit PASS on the exact head, green required checks, then owner acceptance.
- Live payment behaviour is tested on the replica or in TEST mode only. Real payments are excluded.

## 4. Open owner decisions (A is the default)

1. Approve the dependency map (step 1) before the file table (step 2). **A (default):** yes, when the map is ready. **B:** change the order.
2. Visibility of itservices-site. **A (default):** make it private. **B:** keep it public after billing code is removed.
3. New private repo for moved code. **A (default):** create only if step 2 moves code out. **B:** delete the moved code instead of moving it.

## 5. Not in this plan

- Any change to Vercel, to TEST_MODE in production, or to live data.
- Merging any PR without owner A acceptance.
- Any real payment or refund.
