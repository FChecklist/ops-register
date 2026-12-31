# Independent audit: removal of dead checkout code (31 Dec 2026)

Auditor did not build these changes. Read-only on product repos: nothing changed, merged, deployed or paid.
References: REG-S0353, REG-S0528.

## Verdicts

| PR | Exact head audited | Verdict |
|---|---|---|
| corporate-tambola #132 | 75d7f1534f0cc697daa00291649d4d297e667542 | PASS |
| corporate-luckydraw #69 | 8c8cfb89d84e29c2adeeab15a82517bbbf46fd1e | PASS |
| corporate-bingo #85 | e914fe810d30f36816e6d5be7310410f2c2ffaeb | PASS |
| moneypenny #41 (test only) | 4b32c4708b6d22da58a6a089c63e19824bb598c5 | PASS |

Each head's merge base equals the current tip of its base branch.

## CI on the exact heads

No base branch has branch protection or a ruleset, so GitHub marks no check as required. Every check that ran was green.

- tambola: typecheck, each-file success (376 files, 4830 pass, 0 fail).
- luckydraw: typecheck, each-file success.
- bingo: typecheck, each-file, zgame-source success (each-file: 224 files, 2678 pass, 0 fail).
- moneypenny: test success (535 pass, 0 fail; the new test is in the log). base-proof and mutation were skipped.

## Evidence

### corporate-tambola #132
- Live code change is import-only: `apps/edge/src/payments.ts:9-13`. The removed functions were already unused there.
- Live signed-notice webhook and refund rows are untouched: `apps/edge/src/payments.ts:436-451`, `apps/edge/src/ledgerc.ts:141-148`. Payment read-back (`fetchPayment`) keeps its callers (`payments.ts:77,196,249,262`).
- Live checkout handler (`apps/edge/src/payments.ts:377-434`) opens no gateway order and is unchanged.
- No handler for `/api/payments/verify` exists in `apps/edge/src` at this head.
- `apps/server` does not reach anything deployed: `pages/functions/api/[[path]].ts:3` imports `apps/edge` only; `pages/build.mjs:11` copies from `apps/web/public` only; the cron and Pages wrangler files do not name it. Only the local `dev` script, local tools and tests start or read it.
- Behaviour change, local server only: with gateway keys, or outside dev, checkout now answers 410 (`apps/server/src/payments.ts:87`) instead of opening an order or answering 503/400. Its old-order webhook is kept (`apps/server/src/index.ts:345`).
- Deleted tests: the unit tests removed cover removed functions only (`packages/billing/test/billing.test.ts`).

### corporate-luckydraw #69
- `packages/billing/src/index.ts`: only the order, capture and checkout-signature functions and their type are removed. Sole production importer is `apps/edge/src/pay.ts:9-13`, which uses none of them.
- Webhook, read-back and refund rows kept: `apps/edge/src/pay.ts:395-410`, `apps/edge/src/ledgerc.ts:141-148`.
- `apps/edge/test/old-order.ts:7-13` keeps a test-only copy of the order call, so the tests for money already paid still run.

### corporate-bingo #85
- Removes one unused type, adds a comment and renames one test group. No runtime change. Webhook at `apps/edge/src/pay.ts:416`.

### moneypenny #41
- Adds `test/rail-swap.test.js` only. It passes a made-up rail to the app and checks the order goes through it.

## Cross-repo callers

The billing packages are private workspace packages imported by relative or workspace path. Shallow clones of corporate-console, corporate-game-core, itservices-site, moneypenny, corporate-home, corporate-games-site, api-hub, partner-circle and ledger-reports showed no import of them and no call to the removed local-server route. No scheduled job in the changed repos uses the removed code.

## Secrets and personal data

Added lines hold no real secrets or personal data (placeholders only).

## Non-blocking observations

1. tambola: the deleted `tools/sim/payments.ts` also exercised kept local-server behaviour (old-order webhook, invoice numbering). It was not in CI, and no automated test now covers that local-server webhook. The server is not deployed.
2. tambola: `docs/dev/04-API-REFERENCE.md:223,324` still list the removed local-server route; some other developer docs still describe order opening and capture.
3. tambola: browser payment-window code remains in `apps/web/public` (the PR says this is still to be decided). It predates this PR.
4. None of the PRs changes VERSION or CHANGELOG.

## Not verified

- Tests were not re-run locally; CI results for the exact heads were relied on.
- Whether the deployed bundles equal these base branches. One read-only status request was made to the tambola live site; no payment route was called.
- Settings inside Cloudflare, the gateway dashboard or any other host (for example an old webhook address still configured there).
- Organisation repos not listed above were not searched; GitHub code search returned no usable results.
