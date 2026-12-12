# P03 Partner Circle and API Hub: component register

Priority P03 (owner list). Date: 12 Dec 2026. Project code: NOT REGISTERED (owner to confirm). Both repos sit in group UNASSIGNED in `PROJECTS.json`.
Evidence sources: this folder's `PROJECT_PROFILE.md`, `CURRENT_STATUS.md`, `BLOCKERS.md`, `NEXT_ACTIONS.md`, `VERSION_HISTORY.md`; `VERSIONS.csv`, `tests.csv`, `releases.csv`, `checklists/CL-APIHUB-OTHER.csv` in the ops-register; `audit-reports/2026-12-10/steps/P3-partner-circle-api-hub-100.csv`; GitHub `FChecklist/partner-circle` (default `main` 1168cd5, feature branch `feat/partner-circle-v1` 4f43d19) and `FChecklist/api-hub` (default `boss16/ignore-wrangler-cache`, work at 9a5bdd6); local clones `C:/ct/partner-circle` (HEAD 80168fc) and `C:/ct/api-hub` (9a5bdd6).
Read-only note: `git show`, `git grep` and `gh api` reads only. No tests, builds, npm or bun installs, network calls to live sites, pushes, PRs or DB writes. Test counts are static declaration counts, not runs.
Limits: code facts were read at 80168fc; the 12 later commits on 4f43d19 were checked for routes, migrations, CI, version and tests only, not line by line. Some `gh api` reads timed out, so PR #3 base branch is UNKNOWN.

## Summary

| ID | Component | Status | Evidence path |
|---|---|---|---|
| 01 | Product definition and requirements | IMPLEMENTED - NOT VERIFIED | partner-circle: README.md, ASSUMPTIONS.md, docs/OWNER-DECISIONS.md |
| 02 | System architecture | IMPLEMENTED - NOT VERIFIED | partner-circle: docs/INTEGRATION.md, functions/[[path]].js, src/app.js |
| 03 | Version control and change management | IN PROGRESS | partner-circle: origin/feat 4f43d19 vs main 1168cd5; .github/workflows/ci.yml |
| 04 | Database architecture | IMPLEMENTED - NOT VERIFIED | partner-circle: wrangler.toml, migrations/0001-0007 |
| 05 | Database rules and constraints | IMPLEMENTED - NOT VERIFIED | partner-circle: migrations/0001_init.sql, 0004_suite.sql (triggers), src/chain.js |
| 06 | Data models and relationships | IMPLEMENTED - NOT VERIFIED | partner-circle: migrations/*.sql (23 tables) |
| 07 | File management and storage | NOT APPLICABLE | partner-circle: wrangler.toml (D1 only, no R2/KV binding) |
| 08 | File paths and dependencies | IMPLEMENTED - NOT VERIFIED | partner-circle: package.json, src/app.js imports, functions/[[path]].js |
| 09 | Input specifications | IMPLEMENTED - NOT VERIFIED | partner-circle: docs/openapi.json (v1.1.0), scripts/gen-openapi.mjs |
| 10 | Input validation | IMPLEMENTED - NOT VERIFIED | partner-circle: src/util.js, src/policy.js (POLICY_VALIDATORS) |
| 11 | Authentication, authorization, access control | IMPLEMENTED - NOT VERIFIED | partner-circle: src/auth.js |
| 12 | Output specifications | IMPLEMENTED - NOT VERIFIED | partner-circle: src/sales.js (saleView), src/payouts.js (payoutView), docs/openapi.json |
| 13 | Processing logic | IMPLEMENTED - NOT VERIFIED | partner-circle: src/sales.js recordSale, src/links.js, src/razorpay.js |
| 14 | Business logic | IMPLEMENTED - NOT VERIFIED | partner-circle: src/sales.js, src/payouts.js, src/schemes.js, src/users.js |
| 15 | Business rules | IMPLEMENTED - NOT VERIFIED | partner-circle: src/policy.js (POLICY_DEFAULTS) |
| 16 | Conditional scenarios | IMPLEMENTED - NOT VERIFIED | partner-circle: src/sales.js (setDispute), src/payouts.js (approvePayout, executePayout) |
| 17 | Workflow orchestration | IMPLEMENTED - NOT VERIFIED | partner-circle: src/payouts.js state machine; src/retention.js (manual trigger) |
| 18 | Calculations and decision logic | IMPLEMENTED - NOT VERIFIED | partner-circle: src/sales.js ~L115-126; src/policy.js (TDS default 0) |
| 19 | Reports and analytics | IMPLEMENTED - NOT VERIFIED | partner-circle: src/app.js (/v1/me/summary, /v1/admin/summary, /v1/leaderboard), src/suite.js |
| 20 | In-app and system notifications | IN PROGRESS | partner-circle: src/notify.js (e-mail only; no in-app channel found) |
| 21 | Email integration | IMPLEMENTED - NOT VERIFIED | partner-circle: src/adapters.js (resendMailer), .dev.vars.example |
| 22 | SMS and messaging integration | NOT APPLICABLE | no SMS or messaging provider code in partner-circle src/ or functions/ |
| 23 | External APIs, webhooks and payment integrations | BLOCKED | partner-circle: src/razorpay.js, src/adapters.js, src/engines.js; api-hub: harness/partner-mock.mjs |
| 24 | Frontend UI and UX | IMPLEMENTED - NOT VERIFIED | partner-circle: public/index.html, public/js/app.js |

Status counts (24 components): VERIFIED COMPLETE 0; IMPLEMENTED - NOT VERIFIED 19; IN PROGRESS 2 (03, 20); NOT STARTED 0; BLOCKED 1 (23); FAILED 0; NOT APPLICABLE 2 (07, 22).
Cross-cutting (security, testing, monitoring, backup and recovery) is in the plain-English section, not counted above.

---

## 01 Product definition and requirements

- **Purpose:** Partner Circle is a growth-partner portal: partners get links, discount codes and sales attribution, and a payout ledger. Source: `PROJECT_PROFILE.md`, partner-circle `README.md`.
- **Business objective:** Pay partners commissions for sales that sites send. API Hub (`FChecklist/api-hub`) only describes it to AI assistants. Source: `PROJECT_PROFILE.md`.
- **Functionality:** Sales, refunds, links, codes, prospects, payouts, schemes, KYC, admin queue, audit. See 11 and 13.
- **Inputs:** Owner decisions are recorded in `docs/OWNER-DECISIONS.md`. Payout and policy values are sample defaults (see 15).
- **Outputs:** Requirements docs only: `README.md`, `ASSUMPTIONS.md`, `docs/PARTNER-PORTAL-RESEARCH.md`.
- **Business logic:** Money moves only on a person's decision, per `docs/openapi.json` description.
- **Rules and restrictions:** Owner-only scopes listed in `src/auth.js` (OWNER_ONLY_SCOPES).
- **Dependencies:** Razorpay / RazorpayX, Resend, Moneypenny and Monopoly (engines) per `docs/INTEGRATION.md`.
- **Database dependencies:** None directly.
- **Source code file paths:** partner-circle `README.md`, `ASSUMPTIONS.md`, `docs/OWNER-DECISIONS.md`, `docs/INTEGRATION.md`.
- **API dependencies:** None.
- **Security requirements:** `docs/PRIVACY.md`, `public/privacy.html` (DPDP retention).
- **Error scenarios:** Owner items open: TDS rate needs a CA; rates are "placeholders pending the owner and a CA" (`src/policy.js`).
- **Test cases:** None for requirements. Not a testable component.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Requirements exist; owner decisions still open per `BLOCKERS.md` item 1.
- **Version history:** Not separately tracked. See 03.

## 02 System architecture

- **Purpose:** One Cloudflare Pages Function serves `/v1/*` and `/r/*` on top of a D1 database. Source: `functions/[[path]].js`, `public/_routes.json`.
- **Business objective:** Free-tier hosting (`wrangler.toml` comment).
- **Functionality:** `handle(ctx, request)` in `src/app.js` dispatches to 85 route registrations at 4f43d19 (51 at 80168fc). Static UI is served by Pages.
- **Inputs:** HTTP requests; webhooks at `POST /v1/webhooks/razorpay`.
- **Outputs:** JSON responses; `/r/<slug>` redirects.
- **Business logic:** Ctx built in `src/ctx.js` with db (`src/db.js`), adapters (`src/adapters.js`), engines (`src/engines.js`).
- **Rules and restrictions:** Pages Functions have no scheduler (`src/retention.js` header).
- **Dependencies:** D1 binding `DB`; env names in 21, 23.
- **Database dependencies:** See 04.
- **Source code file paths:** `functions/[[path]].js`, `src/app.js`, `src/ctx.js`, `src/db.js`, `src/adapters.js`, `src/engines.js`.
- **API dependencies:** Razorpay, RazorpayX, Resend, Moneypenny, Monopoly (all with mock fallbacks, see 23).
- **Security requirements:** See 11.
- **Error scenarios:** A bad `PAYOUT_MODE` or key pairing returns a JSON error (`functions/[[path]].js`).
- **Test cases:** `test/platform.test.js`, `test/hardening.test.js` (declared, not run).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Not deployed.
- **Version history:** See 03.

## 03 Version control and change management

- **Purpose:** Git history, version file and change records.
- **Business objective:** One release line the owner can trust.
- **Functionality:** Feature branch `feat/partner-circle-v1` (PR #1, open) holds the current build (`public/version.json` 1.0.9 at 4f43d19). Default `main` at 1168cd5 (11 Nov 2026) has no `version.json`, no `wrangler.toml`, no `engines.js`/`suite.js`.
- **Inputs:** Commits, PRs (#1 open, #2 merged 25 Nov 2026, #3 open `p1/mark-139-2026-11-25`).
- **Outputs:** `CHANGELOG.md`, `public/version.json` (`changes` list).
- **Business logic:** Registry row `partner-circle` says NOT DEPLOYED (`VERSIONS.csv`).
- **Rules and restrictions:** Owner rule: no direct push to main; PR and owner approval (ops-register rules).
- **Dependencies:** GitHub.
- **Database dependencies:** None.
- **Source code file paths:** `CHANGELOG.md`, `public/version.json`, `.github/workflows/ci.yml` (4f43d19 only).
- **API dependencies:** GitHub API.
- **Security requirements:** No secrets in repo; `.dev.vars.example` lists names only.
- **Error scenarios:** Version mismatch: local 1.0.6 (80168fc), origin 1.0.9 (4f43d19), registry checklist says "GitHub says 1.0.9" (`CL-APIHUB-OTHER-04`). Default branch does not match the build.
- **Test cases:** CI runs `npm run build` and `npm test` (`.github/workflows/ci.yml`, 4f43d19). Not run here.
- **Actual implementation status:** IN PROGRESS. Work is on an unmerged branch; the default branch is behind.
- **Version history:** 1.0.6 (0c792e7, 23 Nov 2026, local) -> 1.0.9 (3448445, 55fdd99, origin feat). Registry rows `ops-register` 0.1.4 to 0.1.8 are registry work, not product versions.

## 04 Database architecture

- **Purpose:** Cloudflare D1 (SQLite) holds all partner, sale, ledger and audit data.
- **Business objective:** Free-tier storage under the owner's account.
- **Functionality:** Schema in 7 migration files (`migrations/0001_init.sql` to `0007_money_recheck.sql`, 4f43d19).
- **Inputs:** SQL migrations.
- **Outputs:** 23 tables (see 06).
- **Business logic:** Hash-chained ledger and audit tables (`src/chain.js`).
- **Rules and restrictions:** `wrangler.toml` `database_id = 00000000-0000-0000-0000-000000000000` (placeholder). The comment says to replace it after `wrangler d1 create`.
- **Dependencies:** `wrangler.toml` binding `DB`, `migrations_dir`.
- **Database dependencies:** Itself.
- **Source code file paths:** `wrangler.toml`, `migrations/*.sql`, `src/db.js` (d1Db).
- **API dependencies:** Cloudflare D1.
- **Security requirements:** Money tables append-only by trigger (see 05).
- **Error scenarios:** Placeholder DB id means no real database exists yet.
- **Test cases:** `test/migration-0007.test.js` (4f43d19), `test/audit-round2.test.js`. Declared only.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. No live D1 exists (NOT DEPLOYED).
- **Version history:** Migrations 0001 to 0007 (4f43d19); 0005 and 0006 are small add-ons.

## 05 Database rules and constraints

- **Purpose:** Enforce money and audit integrity in the database.
- **Business objective:** Tampering is detectable; no edits to money history.
- **Functionality:** 6 `CREATE TRIGGER` statements (migrations 0001: 4, 0004: 2) reject UPDATE/DELETE on append-only tables (per `src/chain.js` header).
- **Inputs:** Row writes from `src/chain.js` `atomic()`.
- **Outputs:** `verifyLedger`, `verifyAudit` recompute hashes (`src/chain.js`).
- **Business logic:** `prev_hash` + `hash = sha256(prev_hash | fields)`; GENESIS = 64 zeros.
- **Rules and restrictions:** Foreign key, UNIQUE and CHECK counts in migrations: 29, 7, 1, 10 (by file, 0001 to 0004).
- **Dependencies:** `src/util.js` (sha256Hex).
- **Database dependencies:** `ledger`, `audit_log`, `chain_checkpoints`.
- **Source code file paths:** `src/chain.js`, `migrations/0001_init.sql`, `migrations/0004_suite.sql`.
- **API dependencies:** `GET /v1/admin/verify`.
- **Security requirements:** Hash chain verified by owner or AI key (`verify_chain` in manifest).
- **Error scenarios:** Trigger rejects an edit; this is the intended failure.
- **Test cases:** `test/hardening.test.js`, `test/audit-round2.test.js` (declared, not run).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0003_hardening, 0006_audit_index (4f43d19).

## 06 Data models and relationships

- **Purpose:** The entity model for sites, users, links, sales, payouts.
- **Business objective:** Attribute each sale to one partner and their upline.
- **Functionality:** 23 tables, all referenced by source (grep): sites, users, user_kyc, api_keys, links, codes, clicks, leads, sales, razorpay_events, payouts, ledger, audit_log, policy, idempotency, rate_limits, payout_items, email_codes, schemes, chain_checkpoints, tenant_profile, engine_links, engine_cache, mp_postings.
- **Inputs:** Row writes from services.
- **Outputs:** Views in `src/sales.js` (saleView), `src/payouts.js` (payoutView), `src/users.js` (publicUser).
- **Business logic:** Upline by role rank (`RANK` in `src/sales.js`).
- **Rules and restrictions:** Money in `ledger` and `payout_items`; `sales` status and dispute columns.
- **Dependencies:** See 04.
- **Database dependencies:** All 23 tables.
- **Source code file paths:** `migrations/*.sql`.
- **API dependencies:** Admin and me routes (see 19).
- **Security requirements:** `user_kyc` holds PAN/tax and bank data; encrypted fields use `KYC_KEY`.
- **Error scenarios:** Not traced: which tables are never written in practice.
- **Test cases:** `test/users-links.test.js`, `test/sales.test.js` (declared).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** As 04.

## 07 File management and storage

- **Purpose:** Store uploaded documents (KYC files).
- **Business objective:** Not in scope; KYC is entered as fields.
- **Functionality:** No upload route found in the 85 routes; no R2 or KV binding in `wrangler.toml`.
- **Inputs:** None.
- **Outputs:** None.
- **Business logic:** None.
- **Rules and restrictions:** None.
- **Dependencies:** None.
- **Database dependencies:** None.
- **Source code file paths:** `wrangler.toml`.
- **API dependencies:** None.
- **Security requirements:** None beyond 11.
- **Error scenarios:** None.
- **Test cases:** None.
- **Actual implementation status:** NOT APPLICABLE. Reason: no file storage in the product; KYC is text fields.
- **Version history:** None.

## 08 File paths and dependencies

- **Purpose:** Module graph and runtime dependencies.
- **Business objective:** Keep the Pages build small and dependency-free.
- **Functionality:** `package.json` has no `dependencies` at 80168fc; `src/app.js` imports 12 local modules; `functions/[[path]].js` imports app, ctx, db, adapters, engines.
- **Inputs:** Import graph.
- **Outputs:** Handler.
- **Business logic:** None.
- **Rules and restrictions:** Node `>=22.13` (`package.json`).
- **Dependencies:** None external (80168fc).
- **Database dependencies:** None.
- **Source code file paths:** `package.json`, `src/app.js` lines 2-15, `functions/[[path]].js`.
- **API dependencies:** None.
- **Security requirements:** No third-party code path to review.
- **Error scenarios:** Missing module path would break the Function; not observed in static read.
- **Test cases:** `test/core.test.js` (declared).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Dependency list at 4f43d19 not re-checked.
- **Version history:** As 03.

## 09 Input specifications

- **Purpose:** Machine-readable spec of inputs and outputs.
- **Business objective:** Partners and sites integrate without guessing.
- **Functionality:** `docs/openapi.json` (OpenAPI 3.0.3, "Partner Circle API", version 1.1.0); generator `scripts/gen-openapi.mjs`; `src/openapi.js`.
- **Inputs:** Route definitions.
- **Outputs:** openapi.json.
- **Business logic:** None.
- **Rules and restrictions:** Sync between openapi.json and app.js is NOT CHECKED.
- **Dependencies:** `src/openapi.js`.
- **Database dependencies:** None.
- **Source code file paths:** `docs/openapi.json`, `scripts/gen-openapi.mjs`, `src/openapi.js`.
- **API dependencies:** All routes.
- **Security requirements:** None.
- **Error scenarios:** Spec drift from routes: UNKNOWN.
- **Test cases:** Not found by name.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** Spec 1.1.0; product 1.0.6 / 1.0.9.

## 10 Input validation

- **Purpose:** Reject bad input before any money or data write.
- **Business objective:** Safe inputs only.
- **Functionality:** Helpers in `src/util.js` (`needStr`, `isInt`, `isHostname`, `hostIsOwned`); policy validators in `src/policy.js` (POLICY_VALIDATORS) for `PUT /v1/admin/policy`.
- **Inputs:** JSON bodies; raw body for webhook.
- **Outputs:** 400-type `HttpError`s.
- **Business logic:** Redirect host must be an owned domain (`src/app.js` ~L267).
- **Rules and restrictions:** Only listed policy keys can be set.
- **Dependencies:** `src/util.js`.
- **Database dependencies:** None.
- **Source code file paths:** `src/util.js`, `src/policy.js`, `src/app.js`.
- **API dependencies:** All POST/PUT/PATCH routes.
- **Security requirements:** Owned-domain check prevents open redirects.
- **Error scenarios:** Bad input returns an HttpError (`src/util.js`).
- **Test cases:** `test/hardening.test.js` (38 declared), `test/extras.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** As 03.

## 11 Authentication, authorization and access control

- **Purpose:** Who may call which route.
- **Business objective:** Partners see only their data; owners approve money.
- **Functionality:** Keys `pck_<id>.<secret>`; only sha256(secret) stored (`src/auth.js` createKey, authenticate). Scopes: AI_SCOPES (7 items, not owner-only), OWNER_ONLY_SCOPES (payouts.approve, kyc.verify, users.approve, keys.manage, policy...). Site calls use HMAC signature (`verifySiteSignature`, secret from `SITE_SECRET_MASTER`). Rate limits in `src/auth.js` rateLimit.
- **Inputs:** `Authorization: Bearer`, site signature headers.
- **Outputs:** 401/403 HttpErrors.
- **Business logic:** `requireScope`, `requireKind`.
- **Rules and restrictions:** AI key cannot approve payouts (`OWNER_ONLY_SCOPES`); `docs/OWNER-DECISIONS.md`.
- **Dependencies:** `src/util.js` (hmacHex, timingSafeEqualStr).
- **Database dependencies:** `api_keys`, `rate_limits`.
- **Source code file paths:** `src/auth.js`, `src/app.js`.
- **API dependencies:** All routes (`auth:` option in `route()`).
- **Security requirements:** Secret names only: `PC_PEPPER`, `SITE_SECRET_MASTER`.
- **Error scenarios:** Revoked or wrong key: 401 (`authenticate`).
- **Test cases:** `test/hardening.test.js`, `test/core.test.js`; `test/secrets.test.mjs` in api-hub (declared).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** Site signature change in 1.0.6 ("site signature covers method and path", `public/version.json`).

## 12 Output specifications

- **Purpose:** Shape of responses.
- **Business objective:** Stable API for the frontend and AI.
- **Functionality:** View helpers `saleView`, `payoutView`, `publicUser`; masked payout destination (`revealPayoutDestination` is owner only).
- **Inputs:** DB rows.
- **Outputs:** JSON.
- **Business logic:** Destination snapshot encrypted at request (`src/payouts.js` L84).
- **Rules and restrictions:** Masked for AI reads (api-hub manifest: "personal and payout details masked").
- **Dependencies:** See 10.
- **Database dependencies:** `payouts`, `sales`, `users`.
- **Source code file paths:** `src/sales.js`, `src/payouts.js`, `src/users.js`.
- **API dependencies:** Read routes.
- **Security requirements:** KYC view requires `kyc.verify` scope.
- **Error scenarios:** Missing fields: UNKNOWN.
- **Test cases:** `test/payouts.test.js` (12 declared).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** As 03.

## 13 Processing logic

- **Purpose:** Turn a site event into attribution, commission and a ledger entry.
- **Business objective:** Correct partner credit per sale.
- **Functionality:** `recordSale` (`src/sales.js` L81) attributes code > prospect > click > lead; posts commission and override ledger rows. `resolveLink`, `recordClick` (`src/links.js`). Razorpay webhook dedupe (`src/razorpay.js` handleRazorpayWebhook).
- **Inputs:** Signed sale body; webhook body; `/r/<slug>` hits.
- **Outputs:** `ledger` rows, `sales` row, redirect with `?pc=<click id>`.
- **Business logic:** Maturity clock; backdate max 1 day (`policy.js`).
- **Rules and restrictions:** Redirect only to owned domains (`policy.owned_domains`).
- **Dependencies:** `src/chain.js` atomic.
- **Database dependencies:** `sales`, `ledger`, `clicks`, `leads`, `codes`, `razorpay_events`.
- **Source code file paths:** `src/sales.js`, `src/links.js`, `src/razorpay.js`, `src/app.js` L413 (`/r/` handler).
- **API dependencies:** `POST /v1/integration/sales`, `/refunds`, `/leads`, `/codes/validate`, `GET /v1/integration/links/:slug`, `POST /v1/webhooks/razorpay`.
- **Security requirements:** Signed body (site HMAC), webhook HMAC.
- **Error scenarios:** Duplicate webhook: deduped by event id from signed body.
- **Test cases:** `test/sales.test.js` (16), `test/users-links.test.js` (12).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. No live site connected.
- **Version history:** 1.0.6 razorpay dedupe fix (`public/version.json`).

## 14 Business logic

- **Purpose:** Rules for partners, codes, payouts, schemes.
- **Business objective:** Partner earnings with holds and payout approval.
- **Functionality:** Payout states `pending_approval` > `approved` > `processing` > `paid` / `failed` (`src/payouts.js` approvePayout, executePayout, markPaid, markFailed). Schemes: create, activate, cancel, settle (`src/schemes.js`). Users: approve, suspend, placement (`src/users.js`).
- **Inputs:** Route bodies.
- **Outputs:** Ledger and payout rows.
- **Business logic:** KYC must be verified to approve (`approvePayout`, L163-165).
- **Rules and restrictions:** Min payout Rs 1,000 (sample, `policy.js`).
- **Dependencies:** 11, 13, 15.
- **Database dependencies:** `payouts`, `payout_items`, `schemes`, `users`, `user_kyc`.
- **Source code file paths:** `src/payouts.js`, `src/schemes.js`, `src/users.js`.
- **API dependencies:** `/v1/me/payouts`, `/v1/admin/payouts/*`, `/v1/admin/schemes/*`.
- **Security requirements:** Owner approves money.
- **Error scenarios:** Sale refunded or on hold after request: approval refused (`sale_changed`).
- **Test cases:** `test/payouts.test.js`, `test/schemes-embed.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** As 03.

## 15 Business rules

- **Purpose:** Editable policy values.
- **Business objective:** Owner sets rates and windows.
- **Functionality:** `POLICY_DEFAULTS` in `src/policy.js`: attribution 30 days; min payout 100000 minor units; override_bps exec 100, leader 75, manager 50; scheme hold 37 days; click retention 180 days; lead retention 365 days; `tds_confirmed: false`.
- **Inputs:** `PUT /v1/admin/policy`.
- **Outputs:** `GET /v1/admin/policy`.
- **Business logic:** Values are labelled SAMPLE in source.
- **Rules and restrictions:** Rates and TDS are placeholders until owner and CA confirm.
- **Dependencies:** 10.
- **Database dependencies:** `policy`.
- **Source code file paths:** `src/policy.js`.
- **API dependencies:** `/v1/admin/policy` GET, PUT.
- **Security requirements:** Owner-only scope `policy` (OWNER_ONLY_SCOPES).
- **Error scenarios:** Out-of-range value refused by validator.
- **Test cases:** `test/hardening.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Owner values not on file.
- **Version history:** As 03.

## 16 Conditional scenarios

- **Purpose:** Behaviour for refunds, disputes, non-India payees, KYC changes.
- **Business objective:** Money is never released while a sale is contested.
- **Functionality:** Dispute states `disputeStateFor`, `setDispute` (`src/sales.js` L246-260). Approval re-checks sale status and dispute (`src/payouts.js` L168-170). Non-IN user payout recorded as `manual` (`executePayout`, ~L187-190). KYC changes do not change existing payout destination (`src/payouts.js` header).
- **Inputs:** Refund, claim, KYC edit.
- **Outputs:** Status changes; 409 errors.
- **Business logic:** Only RazorpayX India UPI/IMPS is automatic.
- **Rules and restrictions:** Cross-border paid outside API (`src/payouts.js`).
- **Dependencies:** 13, 14.
- **Database dependencies:** `sales`, `payouts`, `payout_items`.
- **Source code file paths:** `src/sales.js`, `src/payouts.js`.
- **API dependencies:** `/v1/admin/claims`, `/v1/admin/sales/:id/claim`, `/v1/admin/payouts/:id/mark-paid`.
- **Security requirements:** Owner-only mark-paid.
- **Error scenarios:** Concurrent execute: compare-and-set on `attempts` (`executePayout`).
- **Test cases:** `test/payouts.test.js`, `test/audit-round2.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** Money recheck migration 0007 (4f43d19).

## 17 Workflow orchestration

- **Purpose:** Run multi-step flows: payout, scheme settle, purge.
- **Business objective:** Each step recorded and retryable.
- **Functionality:** Payout flow per 14. Scheme settle `POST /v1/admin/schemes/:id/settle`. Purge `POST /v1/admin/maintenance/purge` (`src/retention.js`). `reconcilePending` in `src/sales.js`.
- **Inputs:** Admin calls.
- **Outputs:** Status rows, audit rows.
- **Business logic:** No scheduler: purge runs when the owner or an external cron calls it (`src/retention.js` header).
- **Rules and restrictions:** Purge never touches ledger, sales, payouts, users.
- **Dependencies:** 13, 14, 19.
- **Database dependencies:** `payouts`, `schemes`, `idempotency`, `email_codes`, `clicks`, `leads`.
- **Source code file paths:** `src/payouts.js`, `src/schemes.js`, `src/retention.js`, `src/sales.js`.
- **API dependencies:** Admin routes; AI scope `maintenance.run` can purge.
- **Security requirements:** Audit each step (`auditStmts`).
- **Error scenarios:** Purge without cron: data kept longer (not a loss).
- **Test cases:** `test/audit-round3.test.js` / `round4` at 4f43d19 (declared).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. No cron exists in repo.
- **Version history:** As 03.

## 18 Calculations and decision logic

- **Purpose:** Commission, override and TDS amounts.
- **Business objective:** Correct partner money to the paisa.
- **Functionality:** Commission `Math.floor(net * rate / 10000)` (`src/sales.js` L117-118). Override per active upline with a lower rank (L124-126). TDS: default 0 until CA confirms (`policy.js`).
- **Inputs:** Net amount (minor units), basis points.
- **Outputs:** Ledger amounts.
- **Business logic:** Refer role uses `site.refer_bps`; others `site.commission_bps`.
- **Rules and restrictions:** Rounding down; TDS not applied by default.
- **Dependencies:** 15.
- **Database dependencies:** `ledger`, `sites`.
- **Source code file paths:** `src/sales.js`, `src/policy.js`.
- **API dependencies:** `POST /v1/integration/sales`.
- **Security requirements:** None beyond 11.
- **Error scenarios:** Owner TDS not confirmed: approval queue shows a warning (`policy.js`).
- **Test cases:** `test/sales.test.js`, `test/payouts.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Arithmetic not executed here.
- **Version history:** As 03.

## 19 Reports and analytics

- **Purpose:** Dashboards and totals for partners and owner.
- **Business objective:** Partners see earnings; owner sees queue and totals.
- **Functionality:** `GET /v1/me/summary`, `/v1/me/dashboard`, `/v1/me/logs`, `/v1/leaderboard`, `/v1/admin/summary`, `/v1/me/export` (4f43d19 only). Suite dashboard in `src/suite.js`.
- **Inputs:** Query params.
- **Outputs:** JSON; `public/js/app.js` renders.
- **Business logic:** Read-only aggregations over `ledger`, `sales`, `payouts`.
- **Rules and restrictions:** Personal data masked in AI reads.
- **Dependencies:** 06, 12.
- **Database dependencies:** `ledger`, `sales`, `clicks`, `payouts`, `audit_log`.
- **Source code file paths:** `src/app.js`, `src/suite.js`, `test/dashboard-contract.test.js` (4f43d19).
- **API dependencies:** Read routes.
- **Security requirements:** Scope `me` or `admin.read`.
- **Error scenarios:** None found.
- **Test cases:** `test/dashboard-contract.test.js` (4f43d19, declared).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** As 03.

## 20 In-app and system notifications

- **Purpose:** Tell users about approvals and payouts inside the product.
- **Business objective:** Partners see status changes.
- **Functionality:** `notify(ctx, userId, subject, text)` in `src/notify.js` sends e-mail only, to verified addresses, never throws. No in-app notification table or route found.
- **Inputs:** User id, subject, text.
- **Outputs:** E-mail via `ctx.mailer`.
- **Business logic:** Best effort; failure does not stop the money action.
- **Rules and restrictions:** Verified address only.
- **Dependencies:** 21.
- **Database dependencies:** `users` (email, email_verified).
- **Source code file paths:** `src/notify.js`.
- **API dependencies:** None.
- **Security requirements:** No content with secrets.
- **Error scenarios:** Unverified e-mail: no send, returns false.
- **Test cases:** Not found by name.
- **Actual implementation status:** IN PROGRESS. E-mail only; in-app channel absent.
- **Version history:** As 03.

## 21 Email integration

- **Purpose:** Send codes and notices by e-mail.
- **Business objective:** Verify partner e-mail; send payout notices.
- **Functionality:** `resendMailer({ apiKey, from })` (`src/adapters.js` L88); mock mailer fails loudly rather than discard messages (L74). Email code flow `POST /v1/me/email/send-code`, `/verify`.
- **Inputs:** Recipient, subject, text.
- **Outputs:** Resend API call (not run).
- **Business logic:** Rate-limited codes; codes expire (`retention.js` removes expired).
- **Rules and restrictions:** Resend free-limit setup only (`src/adapters.js` comment).
- **Dependencies:** Env names `RESEND_API_KEY`, `MAIL_FROM` (`.dev.vars.example`).
- **Database dependencies:** `email_codes`.
- **Source code file paths:** `src/adapters.js`, `src/notify.js`, `src/users.js`.
- **API dependencies:** Resend (external, not called here).
- **Security requirements:** Keys in env only.
- **Error scenarios:** Missing key: 500 `server_misconfigured`.
- **Test cases:** `test/users-links.test.js` (declared).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. No live send.
- **Version history:** As 03.

## 22 SMS and messaging integration

- **Purpose:** SMS or chat messages to partners.
- **Business objective:** Not in scope in source.
- **Functionality:** None. No SMS, WhatsApp or Twilio provider code in `src/` or `functions/`.
- **Inputs:** None.
- **Outputs:** None.
- **Business logic:** None.
- **Rules and restrictions:** None.
- **Dependencies:** None.
- **Database dependencies:** None.
- **Source code file paths:** None.
- **API dependencies:** None.
- **Security requirements:** None.
- **Error scenarios:** None.
- **Test cases:** None.
- **Actual implementation status:** NOT APPLICABLE. Reason: no messaging integration in source or owner decision on file.
- **Version history:** None.

## 23 External APIs, webhooks and payment integrations

- **Purpose:** Razorpay webhook, RazorpayX payouts, Moneypenny and Monopoly engines, and the API Hub that describes the AI surface.
- **Business objective:** Real partner payouts and suite links.
- **Functionality:** Razorpay webhook with HMAC (`src/razorpay.js`, `verifyRazorpaySignature`). RazorpayX adapter, test/live by key only (`src/adapters.js` L22-27). Mock payout mode default. Moneypenny and Monopoly HTTP clients with signed requests (`src/engines.js`, `enginesFromEnv`). API Hub: 15-function manifest `manifests/partner.json` (source commit c8cd751) and `harness/partner-mock.mjs` (mock, no network).
- **Inputs:** Webhook bodies; engine responses.
- **Outputs:** Ledger rows, payouts, Hub static pages in `dist/`.
- **Business logic:** Money executes only after owner approval (see 14).
- **Rules and restrictions:** Hub has no runtime call to Partner Circle; manifest status "Testing, NOT deployed"; Hub not connected to `status.json` (manifest `how` field).
- **Dependencies:** Env names `RAZORPAY_WEBHOOK_SECRET`, `PAYOUT_MODE`, `RAZORPAYX_KEY_ID`, `RAZORPAYX_KEY_SECRET`, `RAZORPAYX_ACCOUNT_NUMBER`; Moneypenny/Monopoly secrets by env name in `src/engines.js`.
- **Database dependencies:** `razorpay_events`, `payouts`, `engine_links`, `engine_cache`, `mp_postings`.
- **Source code file paths:** `src/razorpay.js`, `src/adapters.js`, `src/engines.js`, `src/suite.js`; api-hub `manifests/partner.json`, `tools/convert-partner.mjs`, `harness/partner-mock.mjs`.
- **API dependencies:** Razorpay (api.razorpay.com/v1), Moneypenny, Monopoly, Resend.
- **Security requirements:** Signed webhook; key-only test/live split; `redirect: 'error'` on engine fetch (`src/engines.js`).
- **Error scenarios:** Payout adapter failure: state `failed` via markFailed. Not exercised.
- **Test cases:** `test/payouts.test.js`, `test/suite.test.js` (declared). API Hub `test/partner.test.mjs`, `test/partner-cards.test.mjs` (declared, mock-based).
- **Actual implementation status:** BLOCKED. Code exists, but NOT DEPLOYED, D1 id is a placeholder, and no live Razorpay, Moneypenny or Monopoly contact has been confirmed. Owner decisions and a CA rate are needed before live payouts (`BLOCKERS.md`).
- **Version history:** Razorpay dedupe 1.0.6; suite wiring in migration 0004 (4f43d19).

## 24 Frontend UI and UX

- **Purpose:** Partner and owner screens.
- **Business objective:** Partners sign up, see links and earnings; owner approves.
- **Functionality:** `public/index.html` (958 bytes, shell), `public/js/app.js` (~52 KB) calls `api()` for `/v1/me`, `/v1/me/payouts` POST, `/v1/admin/policy` PUT and others. CSS in `public/css/app.css`. `public/embed.js` for the site snippet.
- **Inputs:** Form fields (KYC, codes, links).
- **Outputs:** Rendered pages; `robots` noindex.
- **Business logic:** Client-side checks mirror server rules (UNKNOWN how far).
- **Rules and restrictions:** Privacy and terms pages (`public/privacy.html`, `public/terms.html`).
- **Dependencies:** Components 11, 12, 19.
- **Database dependencies:** None.
- **Source code file paths:** `public/index.html`, `public/js/app.js`, `public/css/app.css`, `public/embed.js`.
- **API dependencies:** All `/v1/*` routes used by the UI.
- **Security requirements:** Token storage in the browser: UNKNOWN (not traced).
- **Error scenarios:** API errors shown to user (not traced).
- **Test cases:** None found for UI. PR #3 (`p1/mark-139`) is an open UI change.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. No browser test recorded.
- **Version history:** Wording sweep 1.0.9 (3448445) and 1.0.5 sign-up change (`public/version.json`).

---

## Wiring map

Frontend (`public/js/app.js` `api()`) > Input (JSON body; raw body for webhook) > Validation (`src/util.js`, `src/policy.js` POLICY_VALIDATORS) > Authorization (`src/auth.js` authenticate, requireScope, OWNER_ONLY_SCOPES; `verifySiteSignature`; `verifyRazorpaySignature`) > API/server function (`functions/[[path]].js` > `src/app.js` `handle`, 85 routes at 4f43d19) > Processing logic (`src/sales.js` recordSale, `src/links.js`, `src/payouts.js`, `src/schemes.js`, `src/users.js`) > Business rules (`src/policy.js` getPolicy; `owned_domains`; KYC gate in approvePayout) > Database operations (`src/db.js` d1Db; `src/chain.js` atomic; tables in 06) > Output (`saleView`, `payoutView`, `publicUser`; `docs/openapi.json`) > Notifications (`src/notify.js` > `ctx.mailer` > `src/adapters.js` resendMailer) > Reports (`/v1/me/summary`, `/v1/admin/summary`, `/v1/leaderboard`, `src/suite.js`) > Audit record (`src/chain.js` audit, auditStmts; `audit_log` and `ledger` hash chains; `GET /v1/admin/verify`).

API Hub side: `manifests/partner.json` (15 functions, generated by `tools/convert-partner.mjs` from partner-circle `src/app.js` and `src/auth.js` at c8cd751) > `dist/` static pages (`src/build.mjs`) > `harness/partner-mock.mjs` (mock only). No runtime call from API Hub to Partner Circle.

- **Unconnected components:** 20 in-app notifications (none); 07 file storage (none); API Hub to live Partner Circle (no call; mock only); API Hub `status.json` (manifest says not connected).
- **Missing connections:** Live Razorpay, RazorpayX, Moneypenny, Monopoly, Resend (none confirmed; code paths exist). No cron for purge (`src/retention.js`).
- **Duplicate logic:** Not traced. Prospect and lead capture both write the `leads` table (`src/prospects.js`, `src/links.js`); whether the logic is duplicated was not checked.
- **Broken dependencies:** API Hub manifest pinned to c8cd751 (81 routes); product now has 85 routes at 4f43d19. Missing from manifest: `GET /v1/me/export`, `POST /v1/me/erase-request`, `POST /v1/me/keys/rotate`, `POST /v1/admin/suite/postings/:seq/release`. Whether any is AI-reachable was not checked.
- **Unused functions:** UNKNOWN (not traced).
- **Orphaned tables:** None by reference grep: all 23 tables appear in `src/`. `chain_checkpoints` appears only in `src/chain.js`. Use not confirmed.
- **Unused endpoints:** UNKNOWN (not traced); no live traffic data.
- **Missing tests:** No live contract test between API Hub manifest and the product's current routes (the converter test pins one commit). No UI test. No backup or restore test. No cron or purge schedule test. No test of Moneypenny or Monopoly against a live engine.

---

## Verified status in plain English

- Works in code (not run here): sale attribution, commission math, payout state machine with owner approval, webhook signature check, audit hash chain, API key hashing, owned-domain redirect check.
- Works per registry (not re-run): partner-circle 154 test declarations passed at 80168fc on 10 Dec (`tests.csv`); api-hub 483 passed at 9a5bdd6 on 11 Dec (`tests.csv`).
- Broken or unsafe: default `main` (1168cd5, 11 Nov) does not contain the current build; the build is on an open PR branch (4f43d19).
- Broken: D1 `database_id` is all zeros; nothing deployed.
- Broken: API Hub manifest is older than the product (4 routes missing).
- Broken or stale: Verified 12 Dec 2026 by read-only GitHub check: api-hub PR #3 ("mnp: card for game quote") is MERGED, merged 11 Dec 02:44 UTC. The "draft" wording in the older tests.csv row is stale. API Hub default branch does not contain 9a5bdd6.
- Stale: `CL-APIHUB-OTHER` says partner-circle "GitHub 1.0.9" while default `main` has no version file.
- Not done: no scheduler for purge; no in-app notifications; no SMS (not needed per source).
- Owner items: project code and group; TDS rate (CA); commission rates and payout minimum (sample values); live Razorpay and RazorpayX keys (none on file).
- Not verified: live Hub page (`veridian-api-hub.pages.dev`, UNCHECKED); any Partner Circle live URL (NOT DEPLOYED).
- Secrets: names only recorded here. No secret values were read or written.

## Template reconciliation (12 Dec 2026)
Compared with templates/COMPONENT_REGISTER_TEMPLATE.md on master. Material differences, not yet converted:
- Component IDs: the template wants PROJ-C01 to C24 in one 24-row table; this register uses USB component numbers 01 to 24 in sections.
- Field set: the template's 17 fields (owner role, input/output IDs, business rule IDs, screen IDs, file paths, test case IDs, evidence, last verified date) differ from this register's 17 fields (purpose, objective, functionality, etc.). Missing here: owner role, screen IDs, test case IDs, last verified date.
- Target location: the template says docs/technical/COMPONENT_REGISTER.md in the product repo; this copy is in the registry.
Conversion to the template layout is a follow-up; no facts were changed to fit it.
