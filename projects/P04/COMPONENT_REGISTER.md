# P04 component register: Moneypenny credits, IT Services and Razorpay payments

Priority P04 (owner list) | Date 12 Dec 2026 | Read-only audit: no commits, pushes, PRs, messages, deploys, DNS, live DB writes, tests or builds. Live endpoints were not queried.

Evidence sources
- `mnp:` = `FChecklist/moneypenny` at `5a4930f` (master, 10 Dec 2026). Shallow clone: `/c/ct/_scratch/moneypenny-s-a2`.
- `its:` = `FChecklist/itservices-site` at `ab1cce6` (master, 8 Dec 2026). Shallow clone: `/c/ct/_scratch/itservices-site-s-a2`.
- `gw:` = `FChecklist/games-ai-gateway` (private, GitHub read only; main).
- `reg:` = this registry worktree `/c/ct/_wt_S-A2-reg`: `projects/P04/*.md`, `checklists/*.csv`, `tests.csv`, `VERSIONS.csv`, `releases.csv`.
- Not in scope: `FChecklist/moneypenny-chat` (chat is P12; its main branch is README only; chat code is on `cloud/chat-c1-c3-2026-11-25` at `b0d886f` and was not audited).
- Existing P04 summary: [CURRENT_STATUS.md](CURRENT_STATUS.md), [BLOCKERS.md](BLOCKERS.md), [NEXT_ACTIONS.md](NEXT_ACTIONS.md), [PROJECT_PROFILE.md](PROJECT_PROFILE.md), [RELEASE_NOTES.md](RELEASE_NOTES.md), [VERSION_HISTORY.md](VERSION_HISTORY.md).
- Names only: no secret value is written in this file. Secret names are listed as env var or secret names.

Status legend used: NOT STARTED, IN PROGRESS, IMPLEMENTED - NOT VERIFIED, VERIFIED COMPLETE, BLOCKED, FAILED, NOT APPLICABLE. No component is VERIFIED COMPLETE: the only test record is a unit run (`reg:tests.csv` line 41, 408 of 408 PASS at `mnp:297ab2a`, 10 Dec 2026). It covers the code, not the live deploy (live is 0.5.4 at `ab16b62`), and acceptance criteria per component were not mapped. Live state of every item is UNKNOWN unless stated.

---

## 1. Summary table

| ID | Component | Status | Evidence path |
|---|---|---|---|
| 01 | Product definition and requirements | IMPLEMENTED - NOT VERIFIED | mnp:README.md, mnp:RULES.md, mnp:OWNER-DECISIONS.md, its:docs/CENTRAL_PAYMENT_SERVICE.md |
| 02 | System architecture | IMPLEMENTED - NOT VERIFIED | mnp:wrangler.toml, mnp:src/worker.js, its:functions/_lib.js, its:wrangler.toml |
| 03 | Version control and change management | IN PROGRESS | mnp:CHANGELOG.md, its:CHANGELOG.md, its:static/version.json, reg:VERSIONS.csv |
| 04 | Database architecture | IMPLEMENTED - NOT VERIFIED | mnp:src/do.js, mnp:migrations/0001_init.sql, its:migrations/0001_central_ledger.sql |
| 05 | Database rules and constraints | IMPLEMENTED - NOT VERIFIED | mnp:src/ledger.js, mnp:src/audit.js, its:migrations/0003_orders_keys.sql |
| 06 | Data models and relationships | IMPLEMENTED - NOT VERIFIED | mnp:migrations/0001_init.sql, mnp:migrations/0006_invoices.sql, its:migrations/0013_console.sql |
| 07 | File management and storage | IMPLEMENTED - NOT VERIFIED | mnp:src/invoice/render.js, mnp:src/invoice/delivery.js, mnp:src/invoice/logos.js |
| 08 | File paths and dependencies | IMPLEMENTED - NOT VERIFIED | mnp:src/itservices-rail.js, its:functions/_mnp.js, its:wrangler.toml |
| 09 | Input specifications | IMPLEMENTED - NOT VERIFIED | mnp:src/api.js (ROUTES), mnp:contract/v1/openapi.json, its:functions/api/pay/credit-order.js |
| 10 | Input validation | IMPLEMENTED - NOT VERIFIED | mnp:src/util.js, mnp:src/gate.js, its:functions/api/pay/credit-order.js |
| 11 | Authentication, authorization and access control | IMPLEMENTED - NOT VERIFIED | mnp:src/auth.js, mnp:src/api.js, its:functions/_lib.js (authSite) |
| 12 | Output specifications | IMPLEMENTED - NOT VERIFIED | mnp:src/api.js, mnp:contract/v1/examples.json, its:functions/api/pay/ping.js |
| 13 | Processing logic | IMPLEMENTED - NOT VERIFIED | mnp:src/gamepay.js (confirmCore), mnp:src/gate.js (processRail) |
| 14 | Business logic | IMPLEMENTED - NOT VERIFIED | mnp:src/wallet.js, mnp:src/spend.js, mnp:src/gamepay.js |
| 15 | Business rules | IMPLEMENTED - NOT VERIFIED | mnp:src/settings.js (SCHEMA), mnp:RULES.md, mnp:CHANGELOG.md (0.5.1 to 0.5.5) |
| 16 | Conditional scenarios | IMPLEMENTED - NOT VERIFIED | mnp:src/gate.js, its:functions/_mnp.js, its:functions/api/pay/credit-verify.js |
| 17 | Workflow orchestration | IMPLEMENTED - NOT VERIFIED | mnp:src/gate.js (processRail), mnp:src/worker.js (scheduled), its:functions/api/pay/credit-outbox-run.js |
| 18 | Calculations and decision logic | IMPLEMENTED - NOT VERIFIED | mnp:src/fx.js, mnp:src/settings.js (priceMinor, fmtInr), mnp:src/fx-sources.js |
| 19 | Reports and analytics | IMPLEMENTED - NOT VERIFIED | mnp:src/reconcile.js, mnp:src/invoice/routes.js, its:functions/api/pay/report.js, its:functions/api/pay/reconcile.js |
| 20 | In-app and system notifications | IMPLEMENTED - NOT VERIFIED | mnp:src/outbox.js, mnp:src/wallet.js (emit credit.added) |
| 21 | Email integration | IMPLEMENTED - NOT VERIFIED | mnp:src/invoice/delivery.js (resendMailer), its:functions/_testmail.js, its:CHANGELOG.md (PR 3 mail route) |
| 22 | SMS and messaging integration | NOT APPLICABLE | No SMS or messaging code in mnp:src or its:functions (search on sms, twilio, whatsapp, msg91) |
| 23 | External APIs, webhooks and payment integrations | FAILED | its:functions/api/pay/webhook.js, its:functions/_central.js, its:functions/_mnp.js, mnp:src/itservices-rail.js, reg:tests.csv line 29 |
| 24 | Frontend UI and UX | IMPLEMENTED - NOT VERIFIED | its:static/paytest.js, its:static/console.html, mnp:packages/widget/index.js, mnp:src/admin-page.js |

Cross-check: 21 IMPLEMENTED - NOT VERIFIED; 1 IN PROGRESS (03); 1 FAILED (23); 1 NOT APPLICABLE (22); 0 VERIFIED COMPLETE; 0 BLOCKED; 0 NOT STARTED.

Gateway (`gw:`) is NOT APPLICABLE to P04 credit spend: GitHub code search for "moneypenny" in `FChecklist/games-ai-gateway` returned 0 hits, and no credit or payment file names are in its tree. Search index coverage of a private repo is not confirmed.

---

## 2. Components

### 01 Product definition and requirements
- ID: 01
- Purpose: state what Moneypenny credits are and what they may be spent on.
- Business objective: credits pay for games; one payee (IT Services); Razorpay takes the money (reg:projects/P04/PROJECT_PROFILE.md).
- Functionality: documented rules per tenant (mnp:RULES.md, mnp:OWNER-DECISIONS.md, mnp:KNOWLEDGE.md).
- Inputs: owner decisions (dated in mnp:CHANGELOG.md, e.g. 6 Dec 2026 US$ pricing).
- Outputs: docs only.
- Business logic: see 14 and 15.
- Rules and restrictions: "payment stays OFF until owner's first real payment is proven" (reg:projects/P04/CURRENT_STATUS.md).
- Dependencies: 15, 23.
- Database dependencies: none.
- Source code file paths: mnp:README.md, mnp:RULES.md, mnp:OWNER-DECISIONS.md, mnp:KNOWLEDGE.md, mnp:docs/GO-LIVE-PAID-PATH.md; its:docs/CENTRAL_PAYMENT_SERVICE.md, its:KNOWLEDGE-MAP.md.
- API dependencies: none.
- Security requirements: no secret values in docs (verified by file read: names only).
- Error scenarios: docs may contradict code (see 03, and the 0.5.3 wording rule).
- Test cases: mnp:test/usd-wording.test.js, mnp:test/rupee.test.js (wording guards only).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Docs exist and are current to 0.5.5 in mnp:CHANGELOG.md.
- Version history: mnp 0.5.5 (8 Dec 2026, not deployed) back to 0.3.x (Nov 2026) per mnp:CHANGELOG.md.

### 02 System architecture
- ID: 02
- Purpose: fix the components and their links.
- Business objective: one ledger, one gateway path.
- Functionality: Moneypenny is a Cloudflare Worker `moneypenny` with one SQLite Durable Object `MoneypennyDO` (mnp:src/worker.js). IT Services is a Cloudflare Pages site with functions (its:functions/). Razorpay is the gateway (its:functions/_lib.js `RZP`).
- Inputs: HTTP calls to `/v1/*` (mnp), `/api/pay/*` (its).
- Outputs: JSON; signed callbacks from its to mnp.
- Business logic: see wiring map, section 3.
- Rules and restrictions: mnp:wrangler.toml comment: `workers_dev` must stay true, because consoles call the workers.dev address.
- Dependencies: Razorpay, Cloudflare, Hub status file (`MNP_STATUS_URL`).
- Database dependencies: mnp DO storage; its D1 (3 bindings, see 04).
- Source code file paths: mnp:src/worker.js, mnp:wrangler.toml, its:wrangler.toml, its:functions/_lib.js.
- API dependencies: `https://veridian-api-hub.pages.dev/status.json` (mnp config, name `MNP_STATUS_URL`).
- Security requirements: fail closed if the Hub status cannot be read (mnp:src/status.js).
- Error scenarios: rail not configured (mnp:src/rail.js unconfiguredRail); Hub unreadable (status.js).
- Test cases: mnp:test/wrangler-config.test.js (WR1, WR2).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. The live Worker version is taken from CHANGELOG (6e7d502f), not from a live GET.
- Version history: mnp 0.4.2 (wrangler fix, 5 Dec 2026); its 0.2.2 to 0.3.0.

### 03 Version control and change management
- ID: 03
- Purpose: one version number and one live commit per product.
- Business objective: know exactly what is live.
- Functionality: CHANGELOG-based releases in both repos; registry rows in VERSIONS.csv.
- Inputs: release notes, deploy ids.
- Outputs: CHANGELOG.md, static/version.json (its), registry rows.
- Business logic: live status is written into the CHANGELOG heading after the deploy (mnp 0.5.3 onward).
- Rules and restrictions: no direct pushes to master (reg README rule).
- Dependencies: 16 (audit), reg:releases.csv.
- Database dependencies: none.
- Source code file paths: mnp:CHANGELOG.md; its:CHANGELOG.md; its:static/version.json; reg:VERSIONS.csv; reg:releases.csv.
- API dependencies: mnp `/health` returns no version field (mnp:src/api.js healthReport, line 294 onward). Live commit cannot be read from the Worker.
- Security requirements: none specific.
- Error scenarios: drift. its master `static/version.json` says `0.3.1` (released 2026-12-08), but its CHANGELOG says 0.3.1 is "Built (not yet deployed)" and the registry live row is 0.3.0 (reg:VERSIONS.csv, 6 Dec 2026). Mnp master has 0.5.5 (`9767151`, not deployed per mnp:CHANGELOG.md) above live 0.5.4 (`ab16b62`).
- Test cases: none for version bookkeeping.
- Actual implementation status: IN PROGRESS. Live versions are recorded (0.5.4 mnp, 0.3.0 its) but cannot be confirmed from a live read in this audit.
- Version history: reg:checklists/CL-ITSERVICES.csv row 08 says "no numbered series on master"; mnp:CHANGELOG.md has the most complete series.

### 04 Database architecture
- ID: 04
- Purpose: store the credit ledger, orders and payments.
- Business objective: append-only money records.
- Functionality: mnp uses one SQLite DO per tenant (mnp:src/do.js doDb; mnp:src/migrate.js). its uses D1 with binding `DB` (its:wrangler.toml, three `[[d1_databases]]` blocks).
- Inputs: migrations (mnp:migrations/*.sql, 8 files; its:migrations/*.sql, 16 files).
- Outputs: rows read by the API.
- Business logic: migrations run inside `transactionSync` (mnp:src/worker.js line 19).
- Rules and restrictions: mnp README says a half-applied migration rolls back.
- Dependencies: 05, 06.
- Database dependencies: mnp tables incl. `lot`, `entry`, `hold`, `purchase_order`, `game_pay`, `invoice`, `rail_outbox`, `tenant_setting`; its tables incl. `pay_order`, `payment`, `credit_outbox`, `refund`, `dispute`, `webhook_log`, `payout`, `site`.
- Source code file paths: mnp:src/do.js, mnp:src/db.js, mnp:src/migrate.js, mnp:src/migrations.gen.js; its:migrations/.
- API dependencies: none.
- Security requirements: its `site.key_hash` stores a SHA-256 hash, not the key (its:functions/_lib.js authSite).
- Error scenarios: D1 `SQLITE_BUSY` seen on migration tracking (its migrations scan, not a code defect; environment).
- Test cases: mnp:test/do.test.js, mnp:test/do-storage.js; its:test/d1-sqlite.js (stand-in only).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Real-runtime checks named in mnp:STATE.md "Known limits" are still open.
- Version history: mnp migrations 0001 to 0007 (two files named 0005); its 0001 to 0015.

### 05 Database rules and constraints
- ID: 05
- Purpose: keep ledger entries correct and unforgeable.
- Business objective: money cannot be created or changed silently.
- Functionality: mnp ledger is hash-chained (mnp:src/ledger.js `post`, `verifyChain`, `verifyBalances`); audit rows with `audit_log` (mnp:src/audit.js). its `payment` upsert keeps a paid row paid (its:functions/_central.js line 46).
- Inputs: ledger posts.
- Outputs: verify results.
- Business logic: idempotent upserts; `ON CONFLICT` on `rzp_payment_id`.
- Rules and restrictions: "Billing data is never removed" (its:docs/CENTRAL_PAYMENT_SERVICE.md line 44).
- Dependencies: 04, 14.
- Database dependencies: mnp `entry`, `audit_log`, `idempotency`, `nonce`; its `payment`, `event_seen`.
- Source code file paths: mnp:src/ledger.js, mnp:src/audit.js, mnp:src/util.js (`hex`, `sha`); its:functions/_central.js.
- API dependencies: none.
- Security requirements: tamper check through `verifyChain`.
- Error scenarios: duplicate webhook (its `event_seen`); refunded credit order (mnp dead letter `refunded_or_disputed`, its:functions/_mnp.js line 37).
- Test cases: mnp:test/ledger.test.js; mnp:test/audit2.test.js, audit3.test.js, audit4.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: mnp 0.2.0 to 0.5.x (ledger present since the 17 Nov 2026 Phase 0 handover, mnp:STATE.md).

### 06 Data models and relationships
- ID: 06
- Purpose: link account, lot, order, game, invoice and payment.
- Business objective: one traceable path from payment to credit to game.
- Functionality: mnp `purchase_order` to `lot` to `entry`; `game_pay` and `game_pay_link` to `purchase_order`; `invoice` to `invoice_delivery`. its `pay_order` to `payment` to `credit_outbox`.
- Inputs: API payloads.
- Outputs: rows.
- Business logic: credits keep the currency paid (mnp CHANGELOG 0.5.0 and 0.5.1).
- Rules and restrictions: credit valid only in its own currency.
- Dependencies: 04, 14.
- Database dependencies: as 04.
- Source code file paths: mnp:migrations/0001_init.sql, 0004_fixed_pack_price.sql, 0005_game_pay.sql, 0006_invoices.sql, 0007_paylink_currency.sql; its:migrations/0003_orders_keys.sql, 0013_console.sql, 0015_credit_orders.sql.
- API dependencies: none.
- Security requirements: none specific.
- Error scenarios: legacy link with no stored currency (mnp CHANGELOG 0.5.0 fix round 2).
- Test cases: mnp:test/currency.test.js (C1-C5), mnp:test/currency-spend.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: mnp 0.5.0 (currency columns), 0.5.1 (rules); its 0.3.0 (US$ orders).

### 07 File management and storage
- ID: 07
- Purpose: generate and deliver invoice files (HTML and text) and logos.
- Business objective: invoice copy for payer and owner.
- Functionality: mnp renders invoices in code (`renderHtml`, `renderText`); no object store. Signed view links (`viewUrl`, `viewSig` in mnp:src/invoice/delivery.js). Logos are inline data (mnp:src/invoice/logos.js).
- Inputs: invoice record.
- Outputs: HTML/text body, signed URL.
- Business logic: foreign invoice currency line not decided by owner (mnp CHANGELOG 0.5.3).
- Rules and restrictions: no storage of personal files; mnp invoices are DB rows.
- Dependencies: 19, 21.
- Database dependencies: mnp `invoice`, `invoice_delivery`, `invoice_counter`.
- Source code file paths: mnp:src/invoice/render.js, mnp:src/invoice/delivery.js, mnp:src/invoice/logos.js, mnp:src/invoice/engine.js.
- API dependencies: `/v1/invoices`, `/v1/admin/invoices/export` (mnp:src/api.js).
- Security requirements: signed view URLs (`viewSig`).
- Error scenarios: none found in code read.
- Test cases: mnp:test/invoice.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Registry says ONE invoice was issued live on 5 Dec (reg:tests.csv line 29).
- Version history: mnp 0.4.0 (invoice engine merged), 0.4.1 (INR formatter).

### 08 File paths and dependencies
- ID: 08
- Purpose: map which file calls which other file or service.
- Business objective: know what breaks when a file changes.
- Functionality: its `_mnp.js` calls mnp `/v1/game_pay/payment_confirmed`; mnp `itservices-rail.js` calls its `/api/pay/credit-order`, `/api/pay/credit-verify`, `/api/pay/ping`.
- Inputs: env names (below).
- Outputs: calls.
- Business logic: rail chosen at start from env presence (`railFromEnv`).
- Rules and restrictions: rail is real only when `ITS_BASE_URL`, `ITS_SITE`, `ITS_SITE_KEY` are all set.
- Dependencies: 02, 23.
- Database dependencies: none.
- Source code file paths: mnp:src/itservices-rail.js line 85; its:functions/_mnp.js; its:functions/_central.js.
- API dependencies: see 23.
- Security requirements: env names used (no values): mnp `MNP_MASTER_SECRET`, `ITS_BASE_URL`, `ITS_SITE`, `ITS_SITE_KEY`, `MNP_STATUS_URL`, `MNP_STATUS_OPTIONAL`, `MNP_PUBLIC_URL`, `RESEND_API_KEY`; its `DB` (binding), `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `RAZORPAY_BASE_URL`, `CREDIT_PACKS`, `CREDIT_PACKS_USD`, `RESEND_API_KEY`, `MAIL_FROM`, `RECONCILE_KEY`, `REPORT_KEY`, `ANALYTICS_READ_KEY`.
- Error scenarios: its unset `CREDIT_PACKS` falls back to its DEFAULT_PACKS (its:functions/api/pay/credit-order.js); a broken value refuses every order (503).
- Test cases: its:test/credit-order.test.js, its:test/currency.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Whether `ITS_SITE_KEY` and the Razorpay keys are set on the live Workers and Pages is UNKNOWN (they are secrets, not in the repos).
- Version history: its 0.2.0 (credit-order merge, 4 Dec), 0.3.0 (US$ list).

### 09 Input specifications
- ID: 09
- Purpose: define what each endpoint accepts.
- Business objective: stable contract for the sites and the owner's tools.
- Functionality: mnp route table `ROUTES` in mnp:src/api.js (about 40 routes, e.g. `/v1/game_pay/quote`, `/v1/game_pay/start`, `/v1/buy_credits`, `/v1/refund`). OpenAPI contract `contract/v1/openapi.json` is generated (mnp:scripts/gen-contract.js).
- Inputs: JSON body, `Idempotency-Key` header, signed headers for keys.
- Outputs: see 12.
- Business logic: none in this component.
- Rules and restrictions: body size cap (mnp CHANGELOG 0.4.2 fix round 2, and mnp:STATE.md round 12).
- Dependencies: 10, 11.
- Database dependencies: none.
- Source code file paths: mnp:src/api.js; mnp:contract/v1/openapi.json; mnp:scripts/gen-contract.js; its:functions/api/pay/*.js.
- API dependencies: all `/v1/*` (mnp), `/api/pay/*` (its).
- Security requirements: none beyond 10, 11.
- Error scenarios: unknown route returns 404 (its `onRequest`).
- Test cases: mnp:test/contract.test.js, mnp:test/api.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: mnp 0.4.0 (rail contract), 0.5.5 (game_pay/start currency).

### 10 Input validation
- ID: 10
- Purpose: refuse bad input before any write.
- Business objective: no bad order or money row.
- Functionality: `int`, `str`, `ref`, `normEmail`, `canonEmail` (mnp:src/util.js); `buyCredits` checks `buy_min_credits` and `buy_max_credits` (mnp:src/gate.js line 108 onward); its `credit-order` checks pack list, amount, currency and e-mail regex (its:functions/api/pay/credit-order.js).
- Inputs: all request fields.
- Outputs: 400 with error name.
- Business logic: amount must equal the pack price in that currency (its line 46 onward).
- Rules and restrictions: INR and USD only (its); no other currency is accepted (mnp 0.5.5 for game start, not deployed).
- Dependencies: 09.
- Database dependencies: none.
- Source code file paths: mnp:src/util.js, mnp:src/gate.js, mnp:src/gamepay.js; its:functions/api/pay/credit-order.js.
- API dependencies: none.
- Security requirements: blocked throw-away e-mail domains (mnp `blocked_email_domains`, settings.js).
- Error scenarios: `bad_currency` 400 on quote (mnp CHANGELOG 0.5.0 and 0.5.5).
- Test cases: its:test/credit-order.test.js; mnp:test/start-currency.test.js (SC1-SC4); mnp:test/fuzz.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Note that mnp 0.5.5 (`9767151`) is not live.
- Version history: mnp 0.5.5 (8 Dec, not deployed); its 0.3.0.

### 11 Authentication, authorization and access control
- ID: 11
- Purpose: decide who may call each route.
- Business objective: only the right site, owner or AI key acts.
- Functionality: mnp API keys with scopes (`createApiKey`, `authenticate` in mnp:src/auth.js); route table scope lists (mnp:src/api.js, e.g. `['admin']`); nonce and rate limit per key. its `authSite` compares SHA-256 of `x-site-key` to `site.key_hash` (its:functions/_lib.js line 23 onward); the host must equal `MNP_HOST`.
- Inputs: headers `x-site-key`, signed `Authorization`.
- Outputs: 401 on wrong key.
- Business logic: AI keys ask-only; owner approvals (mnp:src/ai.js).
- Rules and restrictions: mnp `kill_switch` refuses all but admin keys (mnp:src/settings.js).
- Dependencies: 09, 17.
- Database dependencies: mnp `api_key`, `nonce`, `rate_limit`; its `site`.
- Source code file paths: mnp:src/auth.js, mnp:src/api.js, mnp:src/ai.js; its:functions/_lib.js.
- API dependencies: none.
- Security requirements: MNP_MASTER_SECRET (name only) signs keys; keys never logged (mnp README).
- Error scenarios: replayed nonce; rate-limited key.
- Test cases: mnp:test/abuse.test.js, mnp:test/ai.test.js, mnp:test/hardening.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Owner-level key issue and revoke are documented as done/undone in mnp:STATE.md (purchase and AI keys revoked after smoke test, 19 Nov 2026).
- Version history: mnp 0.3.x (AI safety, migration 0003).

### 12 Output specifications
- ID: 12
- Purpose: return the same shape every time.
- Business objective: sites and the owner's tools parse the answers.
- Functionality: JSON answers; `/health` answers `{ok, db, rail, fx}` with no tenant data (mnp:src/api.js line 294 onward). its `/api/pay/ping` answers `{ok, service}` (its:functions/api/pay/ping.js).
- Inputs: none.
- Outputs: `credit-order` returns `{ok, txn_id, keyId, orderId, amount_minor, currency}`.
- Business logic: none.
- Rules and restrictions: "no live commit in output" (reg:projects/P04/CURRENT_STATUS.md).
- Dependencies: 09.
- Database dependencies: none.
- Source code file paths: mnp:src/api.js; its:functions/api/pay/credit-order.js, ping.js.
- API dependencies: `/health` (mnp), `/api/pay/ping` (its).
- Security requirements: the health answer must not leak tenant detail.
- Error scenarios: `db` false or rail not ok.
- Test cases: mnp:test/contract.test.js; its:test/console.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. `/health` shows rail `ok` true only after a live ping, so the answer depends on the live IT Services key.
- Version history: mnp 0.4.1 (`/health` rail ping, IC25).

### 13 Processing logic
- ID: 13
- Purpose: turn a paid order into credits and a game paid state.
- Business objective: a paid game is paid once.
- Functionality: `paymentConfirmed` (mnp:src/gamepay.js line 255) calls `confirmCore` (line 243). Game start (`gameStart`), quote (`gameQuote`), status (`gameStatus`), link (`createLink`, `linkStart`) are in the same file.
- Inputs: order_id or order_ref, payment_ref, paid_minor, currency.
- Outputs: game `paid` state; event `game.paid` (line 83).
- Business logic: credits reserved then captured (mnp:src/spend.js `reserve`, `reserveItem`, `capture`).
- Rules and restrictions: game pay spends only same-currency credits (mnp CHANGELOG 0.5.1).
- Dependencies: 14, 17, 20.
- Database dependencies: mnp `game_pay`, `game_pay_link`, `purchase_order`, `hold`, `hold_part`.
- Source code file paths: mnp:src/gamepay.js, mnp:src/spend.js, mnp:src/gate.js.
- API dependencies: `/v1/game_pay/*` (mnp:src/api.js lines 57 to 64).
- Security requirements: purchase key on `payment_confirmed` (mnp:src/api.js line 60).
- Error scenarios: `game_pay.needs_review` when a game cannot be paid (gamepay.js line 74).
- Test cases: mnp:test/gamepay.test.js, mnp:test/gamepay-guards.test.js, mnp:test/currency-spend.test.js (CS1-CS12).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. The ₹1 test paid one game through this path (reg:tests.csv line 29), but that record is 5 Dec on an older commit.
- Version history: mnp 0.4.0 (game pay chain), 0.5.1 (currency fix F1).

### 14 Business logic
- ID: 14
- Purpose: credits are bought, bonus-earned, commission-earned and spent under rules.
- Business objective: a fair credit balance per person.
- Functionality: lots (bought, bonus, commission), entries, returns (mnp:src/wallet.js `createLot`, `getBalance`, `expireLots`, `creditPurchase`, `creditManualBonus`); spend holds (mnp:src/spend.js); refunds (`refund`, default money refunds OFF).
- Inputs: purchase, earning event, spend request.
- Outputs: balance, history.
- Business logic: commission held 7 days (`commission_hold_days` default 7); bonus needs real paid value (`bonus_needs_paid` default 1); returned credits valid to end of day 365 IST (mnp CHANGELOG 0.4.2).
- Rules and restrictions: no minting; conversions OFF (`conversion_enabled` 0).
- Dependencies: 05, 15, 18.
- Database dependencies: mnp `lot`, `entry`, `hold`, `earning_rule`, `account`.
- Source code file paths: mnp:src/wallet.js, mnp:src/spend.js, mnp:src/convert.js, mnp:src/accounts.js.
- API dependencies: `/v1/balance`, `/v1/spend/*`, `/v1/refund`, `/v1/convert_request`.
- Security requirements: refund debt carried across reinstatements (mnp:STATE.md round 6).
- Error scenarios: `refunds_off` 403 on money refund (mnp CHANGELOG 0.5.4); `hold_not_captured` 409.
- Test cases: mnp:test/expiry.test.js, mnp:test/holds.test.js, mnp:test/returned-expiry.test.js (RX1-RX6), mnp:test/refund-default-off.test.js (RF1-RF4), mnp:test/caps.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: mnp 0.4.2 (returned expiry), 0.5.4 (refund default off).

### 15 Business rules
- ID: 15
- Purpose: the owner's rules, held as per-tenant settings with defaults.
- Business objective: rules change without code changes.
- Functionality: `SCHEMA` and `DEFAULTS` (mnp:src/settings.js). Examples: `kill_switch` default 0; `refund_money_enabled` default 0 (0.5.4); `conversion_enabled` default 0; `inr_packs` fixed INR price list; `inr_test_pack` null by default; `fx_margin_bps` 500.
- Inputs: `PUT /v1/admin/settings`.
- Outputs: effective settings.
- Business logic: see 14, 18.
- Rules and restrictions: never bare dollar sign in display (`unit_symbol` doc); US$ wording rule (mnp 0.5.3).
- Dependencies: 14, 17.
- Database dependencies: mnp `tenant_setting`.
- Source code file paths: mnp:src/settings.js, mnp:RULES.md, mnp:src/admin.js.
- API dependencies: `/v1/admin/settings`, `/v1/admin/rules`.
- Security requirements: admin scope.
- Error scenarios: invalid setting value refused by `validate`.
- Test cases: mnp:test/rupee.test.js, mnp:test/usd-wording.test.js, mnp:test/refund-default-off.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. The live tenant values are UNKNOWN (only the 0.5.4 note says `refund_money_enabled` = 0 on 7 Dec).
- Version history: mnp 0.4.1 (`inr_test_pack`), 0.5.3 (wording), 0.5.4 (refund default).

### 16 Conditional scenarios
- ID: 16
- Purpose: handle the odd cases (refund, dispute, amount mismatch, replay).
- Business objective: no double credit, no credit for refunded money.
- Functionality: its `_mnp.js` checks refund and dispute before sending (line 35 to 37): dead letter `refunded_or_disputed`. its `credit-order` returns the same Razorpay order on replay and 409 on a different order for the same `payment_ref` (line 46). mnp `rail.createOrder` amount check `its_amount_mismatch` (mnp:src/itservices-rail.js line 54).
- Inputs: webhook, retries, replays.
- Outputs: dead letters, 409 answers.
- Business logic: wrong price refused at once (4xx), network errors retry (mnp CHANGELOG 0.4.0).
- Rules and restrictions: permanent refusals fail the order at once.
- Dependencies: 17, 23.
- Database dependencies: its `credit_outbox`, `payment`; mnp `rail_outbox`.
- Source code file paths: its:functions/_mnp.js, its:functions/api/pay/credit-order.js; mnp:src/itservices-rail.js, mnp:src/gate.js.
- API dependencies: none new.
- Security requirements: none new.
- Error scenarios: IT Services down (5xx, retry); key wrong (401, dead).
- Test cases: its:test/credit-order.test.js; mnp:test/itservices-contract.test.js (IC1-IC26 against a stand-in `test/fake-itservices.js`, not the live service).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Tests use a stand-in for IT Services.
- Version history: mnp 0.4.0 (dead letters), 0.5.2 (US$ path, R25).

### 17 Workflow orchestration
- ID: 17
- Purpose: move each order through its steps (quote, order, pay, confirm, credit, invoice) without loss.
- Business objective: nothing paid is left unposted.
- Functionality: mnp `processRail` (mnp:src/gate.js line 153) sends pending `rail_outbox` rows; `expireOrders`; `sweep` (admin). Worker `scheduled()` calls `deliverInvoices` (mnp:src/worker.js line 41). its `credit-outbox-run.js` and `_mnp.js` retry sends.
- Inputs: due rows.
- Outputs: sent, failed, dead counts.
- Business logic: retry timing `next_ms` (its:functions/_mnp.js line 50).
- Rules and restrictions: `wrangler.toml` has no `[triggers]` block, and mnp:worker.js line 39 says "Not scheduled yet". Registry says the scheduler was set up on 5 Dec (reg:releases, go-live step 9). Where it is configured is UNKNOWN.
- Dependencies: 11, 16, 19.
- Database dependencies: mnp `rail_outbox`, `outbox`, `invoice_pending`; its `credit_outbox`.
- Source code file paths: mnp:src/gate.js, mnp:src/outbox.js, mnp:src/worker.js; its:functions/api/pay/credit-outbox-run.js.
- API dependencies: `/v1/admin/rail/process`, `/v1/admin/sweep` (mnp).
- Security requirements: admin scope for manual runs.
- Error scenarios: scheduler not configured in repo (unknown in live).
- Test cases: mnp:test/reserveidem.test.js, mnp:test/expiry.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Live schedule is UNKNOWN.
- Version history: mnp 0.4.1 (scheduler step 9, per registry).

### 18 Calculations and decision logic
- ID: 18
- Purpose: price, convert and round money.
- Business objective: the right amount in the right currency.
- Functionality: `priceMinor`, `packPrice`, `fmtInr`, `fmtUsd` (mnp:src/settings.js); `currentRate`, `refreshRates`, `BAND`, `MAX_MOVE_PCT` (mnp:src/fx.js); real rate sources `erApiSource`, `fawazSource` (mnp:src/fx-sources.js). its amount check is list lookup (no fx).
- Inputs: pack, currency, rate.
- Outputs: amount in minor units; `rate_as_of`.
- Business logic: US$ packs fixed (no fx); INR from rate table plus margin; INR refused when rate stale (`fx_max_age_hours` 24).
- Rules and restrictions: no fx for amounts (owner, 6 Dec 2026).
- Dependencies: 15, 14.
- Database dependencies: mnp `fx_rate`.
- Source code file paths: mnp:src/settings.js, mnp:src/fx.js, mnp:src/fx-sources.js, mnp:src/convert.js.
- API dependencies: ER-API and fawaz rate sources (external, named in mnp:src/fx-sources.js).
- Security requirements: rate band check (`BAND`).
- Error scenarios: stale or stub rate refused (503 `rate_source_not_configured`, mnp:STATE.md step 2).
- Test cases: mnp:test/fx.test.js, mnp:test/fx-sources.test.js, mnp:test/fixedprice.test.js, mnp:test/currency.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Live rate source status is UNKNOWN.
- Version history: mnp 0.2.0 (real FX), 0.5.0 (one price table).

### 19 Reports and analytics
- ID: 19
- Purpose: reconcile money and show invoices.
- Business objective: the owner can match payments to credits and invoices.
- Functionality: mnp `reconcileAll` (mnp:src/reconcile.js), `exportInvoices`, `listInvoices` (mnp:src/invoice/routes.js). its `report.js`, `reconcile.js`, `site-summary.js`, `ledger.js`, `retention.js` (its:functions/api/pay/).
- Inputs: admin or report keys (`REPORT_KEY`, `RECONCILE_KEY`).
- Outputs: reports, CSV exports.
- Business logic: reconcile view of payments not in ledger (registry: "payment filed by reconcile instead", reg:tests.csv line 29).
- Rules and restrictions: report reads are owner-only (ledger-reports repo, not audited here).
- Dependencies: 05, 07, 17.
- Database dependencies: its `recon_run`, `report_log`, `settlement`, `site_summary`; mnp `invoice`, `verified_payment`.
- Source code file paths: mnp:src/reconcile.js, mnp:src/invoice/routes.js; its:functions/api/pay/report.js, reconcile.js, site-summary.js.
- API dependencies: `/v1/admin/reconcile`, `/v1/admin/invoices/export`; its `/api/pay/report`, `/api/pay/reconcile`.
- Security requirements: report keys via env names only.
- Error scenarios: reconcile run needed when webhook fails (see 23).
- Test cases: no dedicated reconcile test file in mnp (not found by name; mnp:test/hardening.test.js and mnp:test/invoice.test.js were not read for reconcile cases); its:test/d1-sqlite.js is a stand-in only.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Owner reports are not checked here.
- Version history: its 0.2.x (reconcile), mnp 0.4.0 (invoice engine).

### 20 In-app and system notifications
- ID: 20
- Purpose: tell other systems (games, consoles) about paid games and credits.
- Business objective: games update when a payment lands.
- Functionality: mnp `emit` writes `outbox` events (`game.paid`, `credit.added`, `game_pay.needs_review`) (mnp:src/outbox.js; mnp:src/gamepay.js line 83; mnp:src/wallet.js line 180); signed webhook to `webhook_endpoint` (`drain`).
- Inputs: event.
- Outputs: signed POST to endpoints.
- Business logic: events are idempotent (`event_seen` pattern on its side).
- Rules and restrictions: webhook addresses checked by name only (mnp:STATE.md known limit).
- Dependencies: 13, 17.
- Database dependencies: mnp `outbox`, `webhook_endpoint`.
- Source code file paths: mnp:src/outbox.js, mnp:src/admin.js (`addWebhook`).
- API dependencies: `/v1/admin/webhooks`, `/v1/admin/dead_letters`.
- Security requirements: webhook signing secret per endpoint (`webhookSecret`).
- Error scenarios: webhook endpoint not reachable (outbox retry).
- Test cases: mnp:test/abuse.test.js; no dedicated outbox test file found by name.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: mnp 0.4.0 (signed `game.paid` event).

### 21 Email integration
- ID: 21
- Purpose: send invoices and warnings by e-mail.
- Business objective: payer receives invoice.
- Functionality: mnp `resendMailer` and `fetchSend` (mnp:src/invoice/delivery.js) using Resend (env `RESEND_API_KEY`); its `_testmail.js` and `RESEND_API_KEY`, `MAIL_FROM`.
- Inputs: invoice view link.
- Outputs: e-mail send.
- Business logic: invoice e-mail sent by delivery run (`runDelivery`).
- Rules and restrictions: owner rules on contact (no sends without owner yes; CLAUDE.md gate).
- Dependencies: 07, 17.
- Database dependencies: mnp `invoice_delivery`.
- Source code file paths: mnp:src/invoice/delivery.js, mnp:src/invoice/routes.js; its:functions/_testmail.js, its:CHANGELOG.md (PR 3 "Cloudflare Email" built, dark).
- API dependencies: Resend (external); Cloudflare Email (its PR 3, not merged).
- Security requirements: `RESEND_API_KEY` secret name only.
- Error scenarios: failed send requeued (`requeueFailed`).
- Test cases: mnp:test/invoice.test.js; its:test/console.test.js (no mail test by name).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Live mail sends are UNKNOWN.
- Version history: mnp 0.4.0; its PR 3 unmerged (reg:checklists/CL-ITSERVICES.csv row 07).

### 22 SMS and messaging integration
- ID: 22
- Purpose: none for P04.
- Business objective: none.
- Functionality: none. Searches of mnp src and functions and its functions and static found no SMS, Twilio, WhatsApp or MSG91 code.
- Inputs: none.
- Outputs: none.
- Business logic: none.
- Rules and restrictions: none.
- Dependencies: none.
- Database dependencies: none.
- Source code file paths: NOT APPLICABLE (no file).
- API dependencies: none.
- Security requirements: NOT APPLICABLE.
- Error scenarios: NOT APPLICABLE.
- Test cases: NOT APPLICABLE.
- Actual implementation status: NOT APPLICABLE (reason: no SMS requirement in P04 docs or code).
- Version history: none.

### 23 External APIs, webhooks and payment integrations
- ID: 23
- Purpose: take money through Razorpay via IT Services and confirm it to Moneypenny.
- Business objective: one payee, one gateway, credits follow payment.
- Functionality: mnp rail `createOrder`, `verify`, `health` (mnp:src/itservices-rail.js) calling its `/api/pay/credit-order`, `/api/pay/credit-verify`, `/api/pay/ping`. its `credit-order` opens a Razorpay order (`rzpFetch` `/orders`, its:functions/_lib.js). Razorpay webhook `webhook.js` to `_central.js` checks `x-razorpay-signature` with `RAZORPAY_WEBHOOK_SECRET` and records `webhook_log`, `payment`, `refund`, `dispute`. `_mnp.js` posts signed `payment_confirmed` to mnp.
- Inputs: Razorpay webhook body; mnp rail calls.
- Outputs: Razorpay order id and key id to the pay frame; signed callback to mnp.
- Business logic: US$ and INR both via this path (mnp 0.5.2 removed the INR-only guard).
- Rules and restrictions: Razorpay account, keys and live mode: ACCESS REQUIRED (owner only; reg:projects/P04/BLOCKERS.md item 1). Payment switches: see Section 4, item 1.
- Dependencies: 16, 17, 11.
- Database dependencies: its `pay_order`, `payment`, `webhook_log`, `credit_outbox`; mnp `rail_outbox`.
- Source code file paths: mnp:src/itservices-rail.js; its:functions/api/pay/webhook.js, credit-order.js, credit-verify.js, ping.js, functions/_central.js, functions/_mnp.js, functions/_lib.js.
- API dependencies: Razorpay `/orders` and webhook; mnp `/v1/game_pay/payment_confirmed`; its `/api/pay/*`; Hub `status.json`.
- Security requirements: site key hashed (its `site.key_hash`); Razorpay secret names `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`; `ITS_SITE_KEY` secret name only.
- Error scenarios: webhook signature failing. Registry record (reg:tests.csv line 29, 5 Dec 2026): "Razorpay webhook signature fails on IT Services since ~21 Nov (108 bad, 2 good ever) - payment filed by reconcile instead". Current state UNKNOWN (not re-read live). Also: IT Services to mnp blocked by a Cloudflare zone rule, switched to the workers.dev address (same record).
- Test cases: its:test/credit-order.test.js, its:test/currency.test.js; mnp:test/itservices-contract.test.js (stand-in); the owner's ₹1 test (reg:tests.csv line 29) is the only live payment record, and it notes the webhook fault.
- Actual implementation status: FAILED (as recorded 5 Dec 2026 for the webhook path; the 5 Dec ₹1 test passed only because reconcile filed the payment). Razorpay proof: NOT PROVEN per reg:projects/P04/CURRENT_STATUS.md.
- Version history: its 0.2.2 (credit-order merge, 4 Dec), 0.3.0 (US$, 6 Dec); mnp 0.4.1 (rail live, 5 Dec), 0.5.2 (US$ via rail, 7 Dec).

### 24 Frontend UI and UX
- ID: 24
- Purpose: show the balance, the pay frame, and the pay test page.
- Business objective: payers can pay in two steps without confusion.
- Functionality: its `static/paytest.js` (pay button, Terms link; no tick box since 0.3.1); its `static/console.html` and `console.js` (site console); `static/visitors.html`. mnp `packages/widget/index.js` (balance widget); mnp `packages/console-wallet/index.js`; mnp `src/admin-page.js` (signed admin page).
- Inputs: clicks and form fields.
- Outputs: pages; no server-side render in mnp except admin page.
- Business logic: none in the frontend beyond display.
- Rules and restrictions: no agree tick boxes (owner rule, its 0.3.1); 139 mark in Devanagari on pages (its CL-ITSERVICES-06).
- Dependencies: 09, 11, 23.
- Database dependencies: none.
- Source code file paths: its:static/paytest.js, its:static/console.html, its:static/console.js, its:static/visitors.html; mnp:packages/widget/index.js, mnp:packages/console-wallet/index.js, mnp:src/admin-page.js.
- API dependencies: its `/api/console/*`; mnp `/v1/balance`.
- Security requirements: admin page signed (mnp:STATE.md round 6).
- Error scenarios: stale cached script (its 0.3.1 added `?v=0.3.1`).
- Test cases: its:test/no-agree.test.js, its:test/paytest.test.js, its:test/payframe-allowlist.test.js; mnp:test/consolewallet.test.js, mnp:test/convert-widget.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED. Visual check not done (no browser run).
- Version history: its 0.3.1 (8 Dec, not deployed per its CHANGELOG); mnp widget versions not separately recorded.

---

## 3. Wiring map (real code only)

Path for a credit purchase (INR or US$) and a game pay:

1. Frontend: its `static/paytest.js` (test page) or the games' pay frame (outside this audit).
2. Input: mnp `POST /v1/buy_credits` or `/v1/game_pay/start` (`mnp:src/api.js` ROUTES lines 54, 57 to 60).
3. Validation: `int`, `ref` (mnp:src/util.js); `buyCredits` limits (mnp:src/gate.js line 108); currency check (mnp:src/gamepay.js `gameStart`).
4. Authorization: `authenticate` (mnp:src/auth.js) with route scope (mnp:src/api.js).
5. API/server function: `buyCredits`, `gameStart` (mnp:src/gate.js, mnp:src/gamepay.js).
6. Processing logic: `reserve`, `reserveItem` (mnp:src/spend.js); `quote` (mnp:src/gate.js).
7. Business rules: `getSettings` (mnp:src/settings.js); `currentRate` (mnp:src/fx.js).
8. Database operations: `rail_outbox` insert, `purchase_order` (mnp DO storage).
9. Rail call: `processRail` (mnp:src/gate.js line 153) to `itServicesRail.createOrder` (mnp:src/itservices-rail.js) with `x-site-key` header, to `POST /api/pay/credit-order`.
10. IT Services: `onRequestPost` (its:functions/api/pay/credit-order.js), price check, `rzpFetch /orders` (its:functions/_lib.js), `INSERT pay_order`.
11. Razorpay: pay window with `keyId` and `orderId`; payment; `POST /api/pay/credit-verify` (its:functions/api/pay/credit-verify.js).
12. Webhook (independent path): Razorpay to `POST /api/pay/webhook` (its:functions/api/pay/webhook.js) to `record` and payment upsert (its:functions/_central.js).
13. Callback to mnp: `signedPost` (its:functions/_mnp.js) to `POST /v1/game_pay/payment_confirmed` (mnp:src/api.js line 60) to `paymentConfirmed` (mnp:src/gamepay.js line 255) to `confirmCore` (line 243).
14. Business rules on confirm: `reserve`/`capture` (mnp:src/spend.js); `createLot`, `creditPurchase` (mnp:src/wallet.js line 180).
15. Database operations: `entry` (hash chained, mnp:src/ledger.js `post`); `lot`; `game_pay` status.
16. Output: `/v1/game_pay/status` (mnp:src/gamepay.js `gameStatus`).
17. Notifications: `emit` (mnp:src/outbox.js) for `game.paid` and `credit.added`; `drain` to `webhook_endpoint`.
18. Invoices: `issuePending`, `issueInvoice` (mnp:src/invoice/routes.js, mnp:src/invoice/engine.js); `deliverInvoices` (mnp:src/invoice/delivery.js) by `scheduled()` (mnp:src/worker.js line 41) if a schedule exists.
19. Reports: `reconcileAll` (mnp:src/reconcile.js); its `report.js`, `reconcile.js`.
20. Audit record: `audit` (mnp:src/audit.js) into `audit_log`; its `console_attempt`, `report_log`.

Gaps found by reading the wiring:

- Unconnected components: none in the send path. Mail second route (its PR 3, `functions` unmerged) is not wired.
- Missing connections: (a) mnp `scheduled()` has no schedule in `wrangler.toml` (repo gap, live schedule UNKNOWN); (b) no live commit or version on mnp `/health` (reg:projects/P04/BLOCKERS.md item 6); (c) the "payment switch" state in `checklists/DISCREPANCIES.md` is not recorded (see Section 4).
- Duplicate logic: two rate systems (mnp `fx.js` table and its `CREDIT_PACKS` list) both hold prices; its DEFAULT_PACKS (INR) must match mnp `inr_packs` by hand (its:functions/api/pay/credit-order.js comment).
- Broken dependencies: its webhook signature failure (see 23). Its `static/version.json` says 0.3.1 while the live row says 0.3.0 (see 03).
- Unused functions: mnp `stubRail` (mnp:src/rail.js) is imported by mnp:src/api.js; its live use was not traced. `seedDemo` (mnp:src/seed.js) looks like a dev helper. No full call graph was built, so this list is partial.
- Orphaned tables: its `expense`, `payout`, `settlement`, `plan_catalog`, `product_catalog`: no P04 flow found in this audit (used by other sites or the ledger); NOT VERIFIED.
- Unused endpoints: its `functions/api/pay/paytest-verify.js`, `order.js`, `verify.js` (non-credit flows); mnp `/v1/mpc_txn`: no caller found in P04 repos.
- Missing tests: no test for the live webhook signature path with a real Razorpay payload (only stand-ins); no test that the scheduler is configured; no test for `/health` rail with the live key; no test that payment switches are off on the live site.

---

## 4. Verified status in plain English

- What works (per source and records, not per live check): Moneypenny's credit ledger, lot rules, refund defaults, currency rules and the rail adapter are written and unit-tested (408 of 408 at `mnp:297ab2a`, reg:tests.csv line 41). IT Services has the credit-order and credit-verify functions with price checks. Live versions are recorded: Moneypenny 0.5.4 (7 Dec, commit `ab16b62`), IT Services 0.3.0 (6 Dec, commit `6aae551`).
- What is broken or unproven: the Razorpay webhook signature failed on IT Services since about 21 Nov (recorded 5 Dec). The owner's ₹1 test passed only because reconcile filed the payment (reg:tests.csv line 29). Razorpay proof is NOT PROVEN (reg:projects/P04/CURRENT_STATUS.md).
- Payment switch conflict (item 1): reg:projects/P04/CURRENT_STATUS.md cites `checklists/DISCREPANCIES.md` for the payment switch state. That file has no payment switch row (grep of the file for "switch", "payment", "P04" finds none). reg:checklists/CL-MONEYPENNY-PAYMENTS.csv row 05 says switches OFF (2 Dec, games and console variables, not in these repos). reg:VERSIONS.csv says the INR and US$ chain is live. The live switch state was not read; it is UNKNOWN.
- Version drift: mnp master 0.5.5 and its master `version.json` 0.3.1 are not deployed per their CHANGELOGs; registry live rows are 0.5.4 and 0.3.0. Neither live Worker nor Pages exposes its commit.
- Stale checklist rows: CL-MONEYPENNY-PAYMENTS-01 says live 0.1.0; CL-ITSERVICES-02 says 0.2.0 live; CL-MONEYPENNY-PAYMENTS-07 says checkout charges old pack amounts. These are older than the CHANGELOGs.
- Scheduler: mnp `scheduled()` exists but `wrangler.toml` has no cron; registry says a scheduler was set up 5 Dec. Where it lives is UNKNOWN.
- Cross-layer: security (keys hashed, signed callbacks, fail-closed Hub switch) is in code and tests. Monitoring is only `/health` (no alert in repo). Backup and recovery: no backup code found; mnp `wrangler` rollback ids are in CHANGELOG; the owner must verify them in the Cloudflare dashboard (reg:projects/P04/RELEASE_NOTES.md).
- Live read 12 Dec 2026 (GET only): https://moneypenny.corporatetambola.com/health returned HTTP 200, ok:false, db:true, rail.ok:true, fx.state "stale" as of 2026-12-04. GET /v1/admin/settings without a key returned 401. So the payment switch values (kill_switch and similar) are UNKNOWN; ACCESS REQUIRED: owner admin key.
- Could not verify: live `/health` values (partly read, see above), live Worker and Pages versions, live switch state, Razorpay account and mode, webhook health today, secret presence (`ITS_SITE_KEY`, Razorpay keys, `RESEND_API_KEY`), the schedule, owner group codes (BLOCKERS item 4), and the 12 owner S-A items (not in this repo).
- Next owner-needed items: decide the switch state; re-read the webhook path; confirm group codes; one owner-walked payment (BLOCKERS items 1 to 3).

## Template reconciliation (12 Dec 2026)
Compared with templates/COMPONENT_REGISTER_TEMPLATE.md on master. Material differences, not yet converted:
- Component IDs: the template wants PROJ-C01 to C24 in one 24-row table; this register uses USB component numbers 01 to 24 in sections.
- Field set: the template's 17 fields (owner role, input/output IDs, business rule IDs, screen IDs, file paths, test case IDs, evidence, last verified date) differ from this register's 17 fields (purpose, objective, functionality, etc.). Missing here: owner role, screen IDs, test case IDs, last verified date.
- Target location: the template says docs/technical/COMPONENT_REGISTER.md in the product repo; this copy is in the registry.
Conversion to the template layout is a follow-up; no facts were changed to fit it.
