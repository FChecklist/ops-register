# P12 Moneypenny Chat: component register

**Priority:** P12 (Moneypenny chats) | **Date:** 12 Dec 2026 | **Project code:** MONEYPENNY group (needs_confirmation, see [PROJECT_PROFILE.md](PROJECT_PROFILE.md))
**Evidence sources:** repo `FChecklist/moneypenny-chat` read at the audited commit below (files cited by path); registry `FChecklist/ops-register` origin/master (`VERSIONS.csv`, `tests.csv`, `audit-reports/2026-12-10/steps/P12-moneypenny-chats-100.csv`); P12 notes in this folder ([CURRENT_STATUS.md](CURRENT_STATUS.md), [BLOCKERS.md](BLOCKERS.md), [VERSION_HISTORY.md](VERSION_HISTORY.md), [NEXT_ACTIONS.md](NEXT_ACTIONS.md)).
**Read-only:** no commit, push, PR, merge, deploy, live database write, test, build, npm or bun install, message, or live network check was made. The scratch clone `C:/ct/_scratch/moneypenny-chat-full` was switched to a detached checkout of the audited SHA (local only; nothing remote changed).
**Audited:** branch `cloud/chat-c1-c3-2026-11-25`, merge commit `b0d886f35056b4cd8e09282f4702b5ef7cae008b` (PR #2 merged; PR #1 head is the same SHA per the owner brief, not re-checked on GitHub). Default branch `main` is commit `eadca04`, README only, so the code is not on the default branch.

## Scope facts

- **What the chat is:** a help and feedback widget. Visitor options are "Need help", "Suggest an option or feature", and "Stuck: tell where". It creates tickets, AI links for an organizer's AI, a team list, and an hourly erase sweep. Source: `core/src/strings.js`, `core/widget/model.js`.
- **Payments:** none in this repo. `PAY_VIA_MONEYPENNY = "0"` is in `core/wrangler.toml` line 8 and no source file reads it. Credits and payment code sit in the separate `moneypenny` Worker (registry `VERSIONS.csv`, rows "moneypenny (credits)"). P12 profile says the chat is not a payment page and credits connect to P04.
- **Version:** `VERSION`, `package.json`, `core/package.json`, `core/src/version.js` and `core/openapi.json` all say 0.4.6. Live version: UNCHECKED (no live request made; registry row for `moneypenny-chat` says UNCHECKED and "not embedded on live pages").
- **README and KNOWLEDGE:** both exist on b0d886f and were read. KNOWLEDGE.md says browser tests passed on 0.4.2 and 0.4.3 only, and were not run on 0.4.4 to 0.4.6. It lists "still not proven" items (deploy, routes, real Cloudflare parts, Firefox and Safari, phones).
- **Registry tests:** `tests.csv` has no `moneypenny-chat` row. No component can be VERIFIED COMPLETE under the standard.
- **Registry releases:** `releases.csv` has no chat row. Registry version row is UNCHECKED.
- **Plan CSV:** the file on origin/master has steps 1 to 29 and then a literal "... more files changed" line. Steps 30 and later: UNKNOWN (not in file). Steps 5 to 7 still show TODO, but this audit has now read the repo (not edited, read-only).
- **PROJECTS.json:** a case-insensitive grep of origin/master `PROJECTS.json` found no moneypenny-chat or moneypenny entry. Plan step 3 says the Worker name is listed there. Not reconciled: UNKNOWN.

## Summary table

| ID | Component | Status | Evidence path |
|---|---|---|---|
| 01 | Product definition and requirements | IMPLEMENTED - NOT VERIFIED | `README.md`; `docs/DECISIONS.md` (spec file `ledger/design/MONEYPENNY-CHAT-SPEC.md` is cited there but not in repo) |
| 02 | System architecture | IMPLEMENTED - NOT VERIFIED | `core/src/index.js`; `instances/lib/proxy.js`; `core/wrangler.toml` |
| 03 | Version control and change management | IMPLEMENTED - NOT VERIFIED | `VERSION`; `CHANGELOG.md`; `main` = README only |
| 04 | Database architecture | IMPLEMENTED - NOT VERIFIED | `core/schema.sql`; `core/src/store-d1.js`; `core/wrangler.toml` (D1 binding commented) |
| 05 | Database rules and constraints | IMPLEMENTED - NOT VERIFIED | `core/schema.sql`; `core/src/idem.js` |
| 06 | Data models and relationships | IMPLEMENTED - NOT VERIFIED | `core/schema.sql`; `core/src/store-memory.js` |
| 07 | File management and storage | IMPLEMENTED - NOT VERIFIED | `core/src/shots.js`; `core/src/blobs.js`; `core/src/retention.js` |
| 08 | File paths and dependencies | IMPLEMENTED - NOT VERIFIED | `core/src/index.js`; `core/src/aipage.js`; `instances/lib/worker.js` |
| 09 | Input specifications | IMPLEMENTED - NOT VERIFIED | `core/src/tickets.js` (validateTicket); `core/src/ailink.js` (createLink); `core/src/instance.js` |
| 10 | Input validation | IMPLEMENTED - NOT VERIFIED | `core/src/body.js`; `core/src/scrub.js`; `core/src/noterules.js` |
| 11 | Authentication, authorization and access control | IMPLEMENTED - NOT VERIFIED | `core/src/auth.js`; `core/src/assertion.js`; `core/src/access.js`; `instances/lib/adapter.js`; `docs/ACCESS.md` |
| 12 | Output specifications | IMPLEMENTED - NOT VERIFIED | `core/src/http.js`; `core/src/aipage.js`; `core/templates/ai-page.md`; `core/src/strings.js` |
| 13 | Processing logic | IMPLEMENTED - NOT VERIFIED | `core/src/tickets.js` (createTicket); `core/src/shots.js` (uploadShot); `core/src/ailink.js` |
| 14 | Business logic | IMPLEMENTED - NOT VERIFIED | `core/src/tickets.js` (teamUpdate); `core/src/ailink.js` (approveLink, aiNote) |
| 15 | Business rules | IMPLEMENTED - NOT VERIFIED | `core/src/retention.js`; `core/src/scopes.js`; `core/src/tickets.js` (TICKET_LIMITS); `docs/DECISIONS.md` I3 (owner to confirm) |
| 16 | Conditional scenarios | IMPLEMENTED - NOT VERIFIED | `core/src/index.js`; `core/src/store-d1.js`; `core/src/mail.js`; `core/src/access.js` |
| 17 | Workflow orchestration | IMPLEMENTED - NOT VERIFIED | `core/src/index.js` (scheduled, fetch defer); `core/src/retention.js` (sweep); `core/src/mail.js` (retryMail) |
| 18 | Calculations and decision logic | IMPLEMENTED - NOT VERIFIED | `core/src/tickets.js` (takeLimits); `core/src/retention.js`; `core/widget/api.js` (RETRY) |
| 19 | Reports and analytics | IMPLEMENTED - NOT VERIFIED | `core/src/tickets.js` (listTickets); `core/team/app.js`; `core/src/store-d1.js` (listAudit, no route) |
| 20 | In-app and system notifications | IMPLEMENTED - NOT VERIFIED | `core/widget/model.js` (status screen); `core/widget/widget.js` (live region) |
| 21 | Email integration | BLOCKED | `core/src/mail.js`; `core/wrangler.toml` line 47 (MAIL binding commented); `core/src/index.js` line 131 |
| 22 | SMS and messaging integration | NOT APPLICABLE | No SMS or chat-provider code found by search of `core/`, `instances/`, `contract/` |
| 23 | External APIs, webhooks and payment integrations | BLOCKED | `instances/townhall-records/wrangler.toml` line 23 (PRODUCT binding commented); `docs/DECISIONS.md` I4; `core/src/access.js` |
| 24 | Frontend UI/UX | IMPLEMENTED - NOT VERIFIED | `core/widget/model.js`; `core/widget/widget.js`; `core/widget/boot.js`; `core/team/index.html`; `core/team/app.js` |

**Status counts (24 components):** VERIFIED COMPLETE 0 | IMPLEMENTED - NOT VERIFIED 21 | BLOCKED 2 | FAILED 0 | NOT STARTED 0 | IN PROGRESS 0 | NOT APPLICABLE 1.

---

## Components

### 01 Product definition and requirements
- **ID:** P12-C01
- **Purpose:** define what the chat is and who uses it (visitors, organizers, team).
- **Business objective:** help and feedback per website, one chat engine (owner rule, plan steps 9 and 10).
- **Functionality:** written product rules: consent step, no typing of passwords or card numbers, three options, retention classes.
- **Inputs:** owner decisions in `docs/DECISIONS.md` (I1 to I13).
- **Outputs:** the README and DECISIONS documents.
- **Business logic:** not code; see component 14.
- **Rules and restrictions:** I3 retention and I9 two-hour link are "Recommended, owner to confirm"; the spec file they cite is not in this repo.
- **Dependencies:** owner decisions; spec `ledger/design/MONEYPENNY-CHAT-SPEC.md` (not in repo).
- **Database dependencies:** none.
- **Source code file paths:** `README.md`, `docs/DECISIONS.md`, `KNOWLEDGE.md`.
- **API dependencies:** none.
- **Security requirements:** I13 secrets are platform-only (`docs/DECISIONS.md`).
- **Error scenarios:** spec missing from repo, so requirement text cannot be checked: UNKNOWN.
- **Test cases:** none for documents.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Plan steps 8 to 11 and 13 (DONE per CSV, from memory notes).
- **Version history:** CHANGELOG 0.1.0 to 0.4.6; see [VERSION_HISTORY.md](VERSION_HISTORY.md).

### 02 System architecture
- **ID:** P12-C02
- **Purpose:** three parts: core Worker, instance Worker per product, widget bundle.
- **Business objective:** one modular chat per product host, one shared core.
- **Functionality:** core handles tickets, links, sweep and team; instance Worker proxies `/mpc/*` and signs calls to core; widget runs in product page.
- **Inputs:** HTTP requests on `/mpc/*` (instance) and core routes.
- **Outputs:** JSON, markdown AI page, team HTML.
- **Business logic:** core never trusts the page; role comes from product session.
- **Rules and restrictions:** `instances/lib/proxy.js` ROUTES table (3 routes) and AI link route only.
- **Dependencies:** core service `moneypenny-chat-core` (`instances/townhall-records/wrangler.toml` lines 17 to 19); product service (unset).
- **Database dependencies:** D1 via core only.
- **Source code file paths:** `core/src/index.js`, `instances/lib/worker.js`, `instances/lib/proxy.js`, `core/wrangler.toml`.
- **API dependencies:** see component 23.
- **Security requirements:** signature, assertion, origin checks (see 11).
- **Error scenarios:** unset bindings answer 503 try_later (`instances/lib/worker.js` line 29; `core/src/index.js` line 135).
- **Test cases:** `instances/tests/instances.test.mjs`, `instances/tests/bundle-worker.test.mjs`, `instances/tests/status-token.test.mjs`, `core/tests/api.test.js`. Not run.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. AI link URL on product host has no route (see Wiring).
- **Version history:** CHANGELOG 0.4.0 (instance worker and adapter), 0.4.2 (proxy routes).

### 03 Version control and change management
- **ID:** P12-C03
- **Purpose:** keep one version number and a changelog for the chat.
- **Business objective:** every release traceable to a commit and a registry row.
- **Functionality:** version files, changelog, PR-based merges.
- **Inputs:** git commits on branch `cloud/chat-c1-c3-2026-11-25`.
- **Outputs:** `VERSION`, `CHANGELOG.md`, `core/CHANGELOG.md`.
- **Business logic:** none.
- **Rules and restrictions:** the repo's own rule is that tests run before merge (`README.md`); registry rule is PR and owner approval.
- **Dependencies:** GitHub PRs #1 and #2 (state of PR #1 not re-checked).
- **Database dependencies:** none.
- **Source code file paths:** `VERSION`, `package.json`, `core/package.json`, `core/src/version.js`, `CHANGELOG.md`, `core/CHANGELOG.md`.
- **API dependencies:** none.
- **Security requirements:** secrets scan runs first in `bun run test` (not run here).
- **Error scenarios:** default branch `main` has no code, so a fresh clone of `main` cannot run the chat: confirmed by tree listing.
- **Test cases:** `core/tests/version.test.js`, `tests/history.test.js` (history scan). Not run.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Version strings agree at 0.4.6. Registry has no release row.
- **Version history:** 0.1.0 (24 Nov 2026) to 0.4.6 (26 Nov 2026), head b25af0b.

### 04 Database architecture
- **ID:** P12-C04
- **Purpose:** durable storage for tickets, links, notes, idempotency, counters, audit and mail queue.
- **Business objective:** store only what is needed; no name, e-mail, phone, IP or user agent (`core/schema.sql` line 1).
- **Functionality:** Cloudflare D1 store plus a Durable Object for counters (`LIMITS`).
- **Inputs:** store calls from `tickets.js`, `ailink.js`, `shots.js`, `mail.js`, `retention.js`.
- **Outputs:** rows read by team list and AI pages.
- **Business logic:** ticket numbers allocated inside one D1 batch (`core/src/store-d1.js` lines 22 to 33).
- **Rules and restrictions:** D1 binding is commented in `core/wrangler.toml` (line 14); the Worker answers 503 without it.
- **Dependencies:** D1 `moneypenny-chat-core` (not created); Durable Object class `Limits`.
- **Database dependencies:** tables `ticket`, `idempotency`, `counter`, `erasure_log`, `shot`, `audit`, `mail_queue`, `ai_link`, `ai_note`, `ai_call_log`.
- **Source code file paths:** `core/schema.sql`, `core/src/store-d1.js`, `core/src/store-memory.js` (test double), `core/src/limits.js`.
- **API dependencies:** Cloudflare D1 and Durable Objects.
- **Security requirements:** hashes only for tokens and keys (`token_hash`, `key_hash`); bound parameters only.
- **Error scenarios:** batch failure rolls back; second same-key request gets replay or conflict (store-d1 lines 34 to 38).
- **Test cases:** `core/tests/schema.test.js`, `core/tests/tickets.test.js`, `core/tests/limits.test.js`. Tests use fake D1 and bun:sqlite, not Cloudflare D1.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Real D1 never created or run in any record.
- **Version history:** schema from 0.1.0; shot.sess_hash added 0.4.2 (`core/schema.sql` line 49).

### 05 Database rules and constraints
- **ID:** P12-C05
- **Purpose:** keep data unique and safe to re-run.
- **Business objective:** no duplicate tickets on retry; no duplicate numbers.
- **Functionality:** PRIMARY KEY and UNIQUE constraints; idempotency key row; default status `new`.
- **Inputs:** rows from component 04.
- **Outputs:** constraint errors become replay or conflict.
- **Business logic:** `UNIQUE (instance, number)` on ticket; `PRIMARY KEY (instance, key_hash)` on idempotency; `key_hash UNIQUE` on ai_link.
- **Rules and restrictions:** no CHECK constraints; value rules are in code (component 09).
- **Dependencies:** component 04.
- **Database dependencies:** as component 04.
- **Source code file paths:** `core/schema.sql` lines 2 to 25, 27 to 34, 69 to 83.
- **API dependencies:** none.
- **Security requirements:** `sess_hash` on shot lets only the uploader attach a file.
- **Error scenarios:** a shot row with NULL sess_hash can never be claimed (`core/src/store-d1.js` line 61).
- **Test cases:** `core/tests/schema.test.js`, `core/tests/shot-claim.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.2.0 and 0.4.2 (sess_hash).

### 06 Data models and relationships
- **ID:** P12-C06
- **Purpose:** how records link to each other.
- **Business objective:** a ticket, its screenshot, its AI links, notes and calls, and its mail are all erased together.
- **Functionality:** keys are `(instance, number)` for tickets; `ticket` text on shot, ai_link and mail_queue; `link_id` on notes and calls.
- **Inputs:** ticket and link fields from components 09 and 13.
- **Outputs:** joined views only in code, no SQL views.
- **Business logic:** erase removes notes and calls by link id, shots, mail queue, then the ticket; a log row stays (`core/src/store-d1.js` lines 77 to 89).
- **Rules and restrictions:** no foreign keys are declared; relationships are enforced in code.
- **Dependencies:** component 04.
- **Database dependencies:** all tables in component 04.
- **Source code file paths:** `core/schema.sql`, `core/src/store-d1.js`.
- **API dependencies:** none.
- **Security requirements:** erasure must remove links and notes with the ticket (tested in `core/tests/link-erase.test.js`).
- **Error scenarios:** a link with no ticket is erased at expiry only (`core/src/retention.js` line 29).
- **Test cases:** `core/tests/link-erase.test.js` (7 test blocks), `core/tests/sweep.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.2.0 (C4 to C6), 0.4.2 (sweep order).

### 07 File management and storage
- **ID:** P12-C07
- **Purpose:** screenshots kept in a private bucket and erased on time.
- **Business objective:** no picture kept longer than needed (1 hour unattached; 7 days after done for records).
- **Functionality:** upload, claim by owning session, attach to ticket, team read, erase.
- **Inputs:** image bytes (JPEG, PNG, WebP), max 2 MB (`core/src/body.js` line 2).
- **Outputs:** `screenshot_id` (22 characters); team read returns the file inline with `no-store`.
- **Business logic:** magic bytes must match the header (`core/src/shots.js` sniff, line 12 to 17).
- **Rules and restrictions:** 10 uploads per address per hour (`SHOT_UPLOADS_PER_HOUR`).
- **Dependencies:** R2 bucket `mpc-shots` via `SHOTS` (`core/wrangler.toml` line 32).
- **Database dependencies:** table `shot`.
- **Source code file paths:** `core/src/shots.js`, `core/src/blobs.js`, `core/src/retention.js`, `core/src/index.js` (shot, team read).
- **API dependencies:** Cloudflare R2.
- **Security requirements:** no public URL; `content-security-policy: sandbox` on team read.
- **Error scenarios:** bucket down: upload answers try_later; sweep keeps a ticket whose picture cannot be removed (`core/src/retention.js` line 36).
- **Test cases:** `core/tests/shots.test.mjs` (14 test blocks), `core/tests/shot-claim.test.js`, `core/tests/scheduled.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED on the server. The shipped widget has no way to take a picture (see Wiring, unconnected).
- **Version history:** 0.2.0 (C4); 0.4.2 (claim by session).

### 08 File paths and dependencies
- **ID:** P12-C08
- **Purpose:** every import and route resolves.
- **Business objective:** a deploy builds without a missing file.
- **Functionality:** route table in `core/src/index.js`; text imports of `team/index.html`, `team/app.js`, `templates/ai-page.md`; `widget/dist/widget.js` built per instance.
- **Inputs:** file tree.
- **Outputs:** routes and bundles.
- **Business logic:** `/ai/{id}` regex in `core/src/index.js` line 36.
- **Rules and restrictions:** `core/wrangler.toml` line 48 Text rule for html and md.
- **Dependencies:** `scripts/build-widget.mjs` writes `instances/<id>/dist/widget.js`.
- **Database dependencies:** none.
- **Source code file paths:** `core/src/index.js`, `core/src/aipage.js`, `instances/*/worker.js`, `instances/*/wrangler.toml` (line 12 build command).
- **API dependencies:** none.
- **Security requirements:** none beyond route allowlists.
- **Error scenarios:** AI link URL host `allowed_origins[0]` + `/ai/` is not routed by any wrangler config (see Wiring, broken).
- **Test cases:** `core/tests/wrangler.test.js`, `instances/tests/bundle-worker.test.mjs`. Not run.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Name-level import check of the key cross-module imports passed by search (each imported name is exported at its source).
- **Version history:** 0.4.0 (bundle), 0.4.3 (`scripts/build-widget.mjs` id argument).

### 09 Input specifications
- **ID:** P12-C09
- **Purpose:** the exact fields each call accepts.
- **Business objective:** a visitor's ticket has a fixed shape the team can read.
- **Functionality:** ticket body (option, type, topic, text, screen, screen_label, screenshot_id, role, client); AI link body (ticket, scopes, key_hash, product_key_id, ttl_s, screen); note body (type, text); team PATCH (status, team_note, erase).
- **Inputs:** JSON bodies capped at 8 KB (`core/src/body.js`).
- **Outputs:** 400 `bad_request` with the field name.
- **Business logic:** `validateTicket` in `core/src/tickets.js` lines 22 to 48; `createLink` lines 22 to 36.
- **Rules and restrictions:** text 600 characters (ticket), 800 (note); scopes from fixed list (`core/src/scopes.js`); topic pattern `^[a-z0-9][a-z0-9-]{0,39}$`.
- **Dependencies:** component 10.
- **Database dependencies:** none.
- **Source code file paths:** `core/src/tickets.js`, `core/src/ailink.js`, `core/src/scopes.js`, `core/src/body.js`.
- **API dependencies:** `core/openapi.json` `/v1/tickets` and `/v1/ai-links` (status built).
- **Security requirements:** role in body is refused if it does not match the proof (`core/src/tickets.js` line 79).
- **Error scenarios:** `screen_label` longer than 60 is refused, but its value is then ignored (see 10 and Wiring).
- **Test cases:** `core/tests/tickets.test.js` (38 test blocks), `core/tests/ailink.test.js` (20), `core/tests/widget.test.mjs`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.1.0 (C3 tickets), 0.2.0 (AI links).

### 10 Input validation
- **ID:** P12-C10
- **Purpose:** clean and refuse bad input before storage.
- **Business objective:** no e-mail, phone or card number stored; no link or secret in AI notes.
- **Functionality:** control-character removal; NFKC plain text; scrub of e-mail, phone and card-like digits; AI note word check; bearer key format.
- **Inputs:** text from components 09 and 13.
- **Outputs:** cleaned text or refusal.
- **Business logic:** `scrub()` in `core/src/scrub.js`; `checkNoteText()` in `core/src/noterules.js` (listed action words, non-Latin letters refused).
- **Rules and restrictions:** note word check is a second layer; the scope list is the real guard (`core/src/noterules.js` header).
- **Dependencies:** component 09.
- **Database dependencies:** none.
- **Source code file paths:** `core/src/scrub.js`, `core/src/noterules.js`, `core/src/ailink.js` (aiNote), `core/src/body.js`.
- **API dependencies:** none.
- **Security requirements:** no secret-looking token in notes (`SECRETY` regex, `core/src/ailink.js` line 96).
- **Error scenarios:** `screen_label` from the widget is validated for length but not stored (gap, see Wiring).
- **Test cases:** `core/tests/scrub.test.js`, `core/tests/note-words.test.js` (11 blocks), `core/tests/body.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.1.x (scrub), 0.4.2 to 0.4.6 (note rules, rounds 7 to 11).

### 11 Authentication, authorization and access control
- **ID:** P12-C11
- **Purpose:** prove who calls and what they may do.
- **Business objective:** visitors never get organizer rights; only organizers or co-organizers act; the team alone reads the list.
- **Functionality:** HMAC request signature (instance to core); role assertion signed by product; product session adapter (role from product server, not page); status token for a ticket; AI link bearer key; Cloudflare Access JWT for team.
- **Inputs:** headers `x-mpc-sig`, `x-mpc-assertion`, `x-mpc-status-token`, `cf-access-jwt-assertion`, cookie forwarded to product.
- **Outputs:** 401 bad_signature, no_assertion, no_team_login; 403 origin, role, not_yours.
- **Business logic:** `verifySignature` (skew 300 s, nonce used once, `core/src/auth.js`); `verifyAssertion` (max life 3600 s, `core/src/assertion.js`); `accessAuth` (RS256, issuer and audience check, `core/src/access.js`); `httpAdapter.session` (`instances/lib/adapter.js`).
- **Rules and restrictions:** origin must be on `allowed_origins`; same-origin GET accepted by Sec-Fetch-Site (`instances/lib/proxy.js` lines 55 to 59).
- **Dependencies:** product Worker (PRODUCT binding, unset); Cloudflare Access (team domain and audience, empty in `core/wrangler.toml`).
- **Database dependencies:** `ticket.token_hash`, `ai_link.sess_hash`, `shot.sess_hash`.
- **Source code file paths:** `core/src/auth.js`, `core/src/assertion.js`, `core/src/access.js`, `instances/lib/adapter.js`, `instances/lib/proxy.js`, `core/src/index.js`, `docs/ACCESS.md`.
- **API dependencies:** product `GET /mpc/session` and `POST /mpc/ai-key` (product repo, not in this repo); Cloudflare certs URL.
- **Security requirements:** no role from page, query or body; no secret in repo (DECISIONS I13).
- **Error scenarios:** Access not configured: every team call answers 401 (`core/src/access.js` line 7).
- **Test cases:** `core/tests/auth.test.js`, `core/tests/assertion.test.js`, `core/tests/team.test.js` (7), `instances/tests/status-token.test.mjs`. Team Access tested with a local key pair only (docs/ACCESS.md).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Real Cloudflare Access and real product session not checked.
- **Version history:** 0.1.x (signature), 0.2.0 (Access, team), 0.4.0 (adapter), 0.4.2 (status token rule).

### 12 Output specifications
- **ID:** P12-C12
- **Purpose:** fixed shapes for every answer.
- **Business objective:** visitors and AI always see safe, readable answers; no internal detail leaks.
- **Functionality:** JSON error `{error, message}`; AI page as markdown or JSON; team HTML with strict CSP; widget screens as data.
- **Inputs:** ticket rows, link rows, template.
- **Outputs:** `core/src/http.js` `json()` and `fail()`; `core/src/aipage.js` `renderMarkdown()`; `core/src/index.js` `teamPage()`.
- **Business logic:** unknown error codes map to try_later (`core/src/http.js` line 9).
- **Rules and restrictions:** `cache-control: no-store`; `x-robots-tag: noindex` on AI pages; team text set with textContent only (`core/team/app.js` line 1).
- **Dependencies:** `core/templates/ai-page.md`.
- **Database dependencies:** reads ticket and link rows.
- **Source code file paths:** `core/src/http.js`, `core/src/aipage.js`, `core/src/strings.js`, `core/templates/ai-page.md`, `core/src/index.js`.
- **API dependencies:** none.
- **Security requirements:** organizer text shown as JSON data, labelled "not instructions" (`aipage.js` line 22).
- **Error scenarios:** any unexpected fault answers try_later with no detail (`core/src/index.js` line 47).
- **Test cases:** `core/tests/http.test.js`, `core/tests/openapi.test.js`, `tests/strings.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.1.x (http), 0.2.0 (AI page), 0.4.0 (team page).

### 13 Processing logic
- **ID:** P12-C13
- **Purpose:** the steps that run for each call.
- **Business objective:** create tickets and links once, safely, under limits.
- **Functionality:** ticket create (idempotency, limits, claim, seal token, batch insert, audit, mail); status read; AI link create and approve and revoke; AI context and note; screenshot upload and attach; team update and erase.
- **Inputs:** signed requests (component 11) and validated bodies (09, 10).
- **Outputs:** 201 with ticket number and sealed status token; 204 on revoke.
- **Business logic:** `createTicket()` in `core/src/tickets.js` lines 74 to 104; `takeLimits()` lines 51 to 63; `createLink()` in `core/src/ailink.js` lines 20 to 46; `aiNote()` lines 97 to 120; `uploadShot()` in `core/src/shots.js` lines 23 to 47.
- **Rules and restrictions:** replay takes no limit; a failure gives counters back.
- **Dependencies:** components 04, 07, 11, 15, 17.
- **Database dependencies:** ticket, idempotency, counter, shot, ai_link, ai_note, ai_call_log, audit.
- **Source code file paths:** as listed above.
- **API dependencies:** core `/v1/tickets`, `/v1/screenshots`, `/v1/ai-links`, `/v1/ai/notes`, `/v1/ai/context`.
- **Security requirements:** sealed token with AES-GCM, key from signing secret (`core/src/crypto.js`).
- **Error scenarios:** same key different body gives 409 idempotency_conflict; limit gives 429 with retry_after.
- **Test cases:** `core/tests/tickets.test.js`, `core/tests/ailink.test.js`, `core/tests/shots.test.mjs`, `core/tests/round6.test.js`. Not run.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.1.0 to 0.4.6.

### 14 Business logic
- **ID:** P12-C14
- **Purpose:** what a ticket and a link may become.
- **Business objective:** the team controls status; an AI cannot close or pay; write work needs an approved plan.
- **Functionality:** ticket statuses new, seen, done; reopen; team note; link states active, revoked, expired, closed; plan approval before step notes for write scopes.
- **Inputs:** team PATCH; organizer approve and revoke; AI notes.
- **Outputs:** status change; `approved: true` on link.
- **Business logic:** `teamUpdate()` in `core/src/tickets.js` lines 126 to 146 (done sets erase by class; reopen resets); `approveLink()` requires a plan note (`core/src/ailink.js` line 60); `aiNote` closes link on done or blocked (line 117).
- **Rules and restrictions:** scope list in `core/src/scopes.js`; no payment, identity or delete scope.
- **Dependencies:** components 04, 15, 09.
- **Database dependencies:** ticket.status, done_at, erase_at; ai_link.revoked, approved, closed.
- **Source code file paths:** `core/src/tickets.js`, `core/src/ailink.js`, `core/src/scopes.js`.
- **API dependencies:** `/v1/team/tickets/{ticket}` PATCH; `/v1/ai-links/{id}/approve`; `/v1/ai-links/{id}` DELETE.
- **Security requirements:** organizer session must match link's session hash (`mine()`, `ailink.js` line 48).
- **Error scenarios:** plan not approved gives 409 (`ailink.js` line 110).
- **Test cases:** `core/tests/team.test.js`, `core/tests/ailink.test.js`, `core/tests/link-erase.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.2.0 (links, approve added to spec), 0.3.x, 0.4.x.

### 15 Business rules
- **ID:** P12-C15
- **Purpose:** fixed numbers that the owner must confirm.
- **Business objective:** short life for data and links; limits against abuse.
- **Functionality:** ticket limits per session, address and instance; link lifetime 60 s to 24 h (default 2 h); 20 notes per link; 1 note per second; retention.
- **Inputs:** config constants.
- **Outputs:** erase times; refusals.
- **Business logic:** `TICKET_LIMITS` (5/h, 15/day session; 10/h, 30/day address; 500/day instance) in `core/src/tickets.js` line 14; `LINK_LIMITS` in `core/src/ailink.js` line 12; retention in `core/src/retention.js` line 4.
- **Rules and restrictions:** games class erases at 24 h; records class text 30 days after done, never over 90 days from receipt (owner to confirm, DECISIONS I3).
- **Dependencies:** components 13, 14, 16.
- **Database dependencies:** erase_at columns.
- **Source code file paths:** `core/src/retention.js`, `core/src/tickets.js`, `core/src/ailink.js`, `core/src/idem.js` (IDEM_TTL 23 h), `core/src/auth.js` (skew 300 s).
- **API dependencies:** none.
- **Security requirements:** owner rule: decline non-essential (widget, no cookies).
- **Error scenarios:** limit reached gives 429 with retry_after.
- **Test cases:** `core/tests/retention.test.js`, `core/tests/limits.test.js`, `core/tests/sweep.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Retention values await owner confirmation (I3).
- **Version history:** 0.1.0 (limits), 0.4.2 (retention for records).

### 16 Conditional scenarios
- **ID:** P12-C16
- **Purpose:** what happens in each unusual case.
- **Business objective:** fail closed; never lose a ticket that was saved.
- **Functionality:** store down gives try_later; mail failure queues; replay vs conflict; no SHOTS skips picture steps only; no team Access gives closed routes; DNT or GPC gives no side record.
- **Inputs:** runtime faults, missing bindings.
- **Outputs:** 503, 409, 429, queued mail, held ticket.
- **Business logic:** `core/src/index.js` line 47 (catch to try_later); `core/src/mail.js` `notifyTicket` (queue after 4 tries); `core/src/retention.js` `sweep` (held count); `core/src/privacy.js` `sideRecord`.
- **Rules and restrictions:** team mail queue max 5 tries, then gives up (audit `mail_gave_up`).
- **Dependencies:** components 04, 11, 17, 21.
- **Database dependencies:** mail_queue; ticket; ai_call_log (skipped under DNT or GPC).
- **Source code file paths:** `core/src/index.js`, `core/src/mail.js`, `core/src/retention.js`, `core/src/privacy.js`, `core/src/store-d1.js`.
- **API dependencies:** none.
- **Security requirements:** no detail leaks on fault.
- **Error scenarios:** this component is the list of error scenarios.
- **Test cases:** `core/tests/mail.test.js` (7), `core/tests/scheduled.test.js` (5, stand-ins), `core/tests/privacy.test.mjs`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.2.0 (C5 mail), 0.4.2 and 0.4.3 (sweep faults, missing SHOTS).

### 17 Workflow orchestration
- **ID:** P12-C17
- **Purpose:** the timed and background steps.
- **Business objective:** erase on time; retry mail; never hold the visitor waiting for mail.
- **Functionality:** hourly cron `17 * * * *`: links and idempotency first, then pictures, then tickets, then mail retry; ticket mail runs in background after the response.
- **Inputs:** cron event; ticket creation.
- **Outputs:** erased rows; mail sent or queued; audit rows.
- **Business logic:** `scheduled()` in `core/src/index.js` lines 142 to 150; `sweep()` in `core/src/retention.js` lines 26 to 41; background job line 73 to 75 (`ctx.defer` from `waitUntil`).
- **Rules and restrictions:** first fault thrown at end so the cron run shows as failed.
- **Dependencies:** components 04, 07, 15, 21.
- **Database dependencies:** ai_link, ai_note, ai_call_log, idempotency, shot, ticket, mail_queue, erasure_log.
- **Source code file paths:** `core/src/index.js`, `core/src/retention.js`, `core/src/mail.js`, `core/wrangler.toml` line 37.
- **API dependencies:** Cloudflare cron triggers.
- **Security requirements:** erasure before retry (safety order).
- **Error scenarios:** no DB binding: cron throws with a clear message (`core/src/index.js` line 143).
- **Test cases:** `core/tests/scheduled.test.js`, `core/tests/sweep.test.js`, `core/tests/link-erase.test.js`. Run on stand-ins only (KNOWLEDGE).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Cron not deployed.
- **Version history:** 0.2.0 (sweep), 0.4.2 (order), 0.4.3 (SHOTS optional).

### 18 Calculations and decision logic
- **ID:** P12-C18
- **Purpose:** time windows, counters and retry timing.
- **Business objective:** deterministic limits and retry waits.
- **Functionality:** hourly and daily windows keyed by hash; retry waits 300 ms and 1200 ms in widget; mail retry waits 1 hour; erase time per class.
- **Inputs:** clock (`ctx.now`).
- **Outputs:** keys, retry_after seconds, erase timestamps.
- **Business logic:** `takeLimits()` `core/src/tickets.js` lines 51 to 63; `eraseAtCreate`, `eraseAtDone`, `shotEraseAt` in `core/src/retention.js`; `RETRY` in `core/widget/api.js` line 2.
- **Rules and restrictions:** address hash rotates daily (`core/src/tickets.js` line 53).
- **Dependencies:** component 15; Durable Object `LIMITS` (`core/wrangler.toml` lines 18 to 23).
- **Database dependencies:** none beyond counters in Durable Object.
- **Source code file paths:** `core/src/tickets.js`, `core/src/retention.js`, `core/src/limits.js`, `core/widget/api.js`.
- **API dependencies:** none.
- **Security requirements:** counters keyed by hashes only, no personal data (`core/src/limits.js` line 2).
- **Error scenarios:** a split across windows could allow a small overshoot at the hour edge (not tested): UNKNOWN.
- **Test cases:** `core/tests/limits.test.js`, `core/tests/retention.test.js`, `core/tests/api.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED.
- **Version history:** 0.1.0 (limits), 0.2.0 (Durable Object limiter).

### 19 Reports and analytics
- **ID:** P12-C19
- **Purpose:** the team list and audit trail.
- **Business objective:** the team sees open tickets; no analytics is kept.
- **Functionality:** team list with product, status filter and cursor (50 per page); audit rows written for every state change.
- **Inputs:** query `product`, `status`, `cursor`.
- **Outputs:** `{items, cursor}`; audit table (no reader).
- **Business logic:** `listTickets()` in `core/src/tickets.js` lines 115 to 120; `team/app.js` `load()`.
- **Rules and restrictions:** status must be new, seen or done.
- **Dependencies:** component 11 (team login).
- **Database dependencies:** ticket (list index `ticket_list`), audit (write only).
- **Source code file paths:** `core/src/tickets.js`, `core/team/app.js`, `core/team/index.html`, `core/src/store-d1.js` (`listAudit`, line 93, no caller).
- **API dependencies:** `/v1/team/tickets`.
- **Security requirements:** team login only (closed until Access configured).
- **Error scenarios:** bad status or cursor gives 400.
- **Test cases:** `core/tests/team.test.js`.
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. No audit report route exists.
- **Version history:** 0.3.0 (team list), 0.4.0 (team page).

### 20 In-app and system notifications
- **ID:** P12-C20
- **Purpose:** tell the visitor the state of a ticket on the page.
- **Business objective:** visitor can check status without an account.
- **Functionality:** "Check status" screen shows ticket number, status and the team note; live region for copy messages.
- **Inputs:** ticket number and status token held in memory only.
- **Outputs:** status text on screen.
- **Business logic:** `api.status()` in `core/widget/api.js` lines 40 to 45; status screen in `core/widget/model.js` line 31.
- **Rules and restrictions:** token never stored in cookie or storage; a ticket number alone shows nothing.
- **Dependencies:** components 11, 13 (readTicket).
- **Database dependencies:** ticket.
- **Source code file paths:** `core/widget/api.js`, `core/widget/model.js`, `core/widget/widget.js`, `core/src/tickets.js` (readTicket).
- **API dependencies:** `GET /mpc/v1/tickets/{ticket}`.
- **Security requirements:** wrong token and unknown ticket look the same (404).
- **Error scenarios:** status unavailable shows "Status is not available now."
- **Test cases:** `core/tests/widget.test.mjs`, `tests/browser/widget.browser.mjs` (status check; proven on 0.4.2 only).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. No push or e-mail to visitor (none in design).
- **Version history:** 0.4.0 (widget), 0.4.2 (status token header fix).

### 21 Email integration
- **ID:** P12-C21
- **Purpose:** send the team a short "New ticket" mail with a link to the list.
- **Business objective:** the team hears about each new ticket; mail has no typed text and no picture.
- **Functionality:** build mail; send through platform mail service; retry; queue; drop after 5 tries.
- **Inputs:** ticket row; `TEAM_EMAIL` (platform secret); `TEAM_URL`.
- **Outputs:** mail body: number, product, option, topic, screen label, time, list link.
- **Business logic:** `buildMail()` and `notifyTicket()` in `core/src/mail.js`; `serviceMailer` posts JSON to the MAIL binding.
- **Rules and restrictions:** address never in git; mail service contract "NOT checked against the real service" (`core/src/mail.js` line 19).
- **Dependencies:** MAIL service binding (commented, `core/wrangler.toml` line 47); secret `TEAM_EMAIL` (not set); `TEAM_URL` (empty).
- **Database dependencies:** mail_queue.
- **Source code file paths:** `core/src/mail.js`, `core/src/index.js` line 131, `core/wrangler.toml`.
- **API dependencies:** platform mail service (unknown name).
- **Security requirements:** no typed text in mail.
- **Error scenarios:** no binding: skipped, ticket still saved; send fail: queued.
- **Test cases:** `core/tests/mail.test.js` (7 blocks, fake mailer).
- **Actual implementation status:** BLOCKED. Mail cannot send until the owner names the mail service, sets `TEAM_EMAIL` and `TEAM_URL`, and the service contract is checked.
- **Version history:** 0.2.0 (C5).

### 22 SMS and messaging integration
- **ID:** P12-C22
- **Purpose:** SMS, WhatsApp or chat-provider messages.
- **Business objective:** NOT APPLICABLE to this chat.
- **Functionality:** none.
- **Inputs:** none.
- **Outputs:** none.
- **Business logic:** none.
- **Rules and restrictions:** not in scope (spec not in repo).
- **Dependencies:** none.
- **Database dependencies:** none.
- **Source code file paths:** none found by search of `core/`, `instances/`, `contract/`, `tests/`.
- **API dependencies:** none.
- **Security requirements:** none.
- **Error scenarios:** none.
- **Test cases:** none.
- **Actual implementation status:** NOT APPLICABLE (no such feature in the code or the design notes read).
- **Version history:** none.

### 23 External APIs, webhooks and payment integrations
- **ID:** P12-C23
- **Purpose:** calls to services outside the Worker.
- **Business objective:** product session and AI key from the product; team login from Access; mail; storage.
- **Functionality:** product `GET /mpc/session` and `POST /mpc/ai-key` through the PRODUCT binding; Access certs fetch; mail service; D1; R2; Durable Object. No webhook. No payment.
- **Inputs:** product answers (role, key).
- **Outputs:** signed role; key hash checked.
- **Business logic:** `httpAdapter` in `instances/lib/adapter.js` (validates key format and hash, refuses wider scopes); `accessAuth` in `core/src/access.js` (fetches `https://<team>/cdn-cgi/access/certs`, cached 1 h).
- **Rules and restrictions:** product fault fails closed (adapter throws, `createInstance` returns 503).
- **Dependencies:** PRODUCT binding (commented, `instances/townhall-records/wrangler.toml` line 23); product repo not in this repo (DECISIONS I4: "Not started"); `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` empty.
- **Database dependencies:** none directly.
- **Source code file paths:** `instances/lib/adapter.js`, `instances/lib/proxy.js`, `core/src/access.js`, `core/src/mail.js`, `core/src/blobs.js`.
- **API dependencies:** product `/mpc/session`, `/mpc/ai-key` (contract in `contract/README.md`); Cloudflare Access certs; mail service.
- **Security requirements:** product never trusts the page; key never reaches core (`contract/README.md`).
- **Error scenarios:** PRODUCT missing gives 503 on every proxy call.
- **Test cases:** `instances/tests/instances.test.mjs` (17), `core/tests/mock-product/index.js` (mock only), `core/tests/auth.test.js`.
- **Actual implementation status:** BLOCKED. Product side not in repo and binding not set. Payment part: NOT APPLICABLE here (payments in `moneypenny` repo).
- **Version history:** 0.4.0 (adapter), 0.2.0 (Access).

### 24 Frontend UI/UX
- **ID:** P12-C24
- **Purpose:** the widget on product pages and the team page.
- **Business objective:** short, plain screens; consent before send; no tracking; accessible.
- **Functionality:** floating "Moneypenny" button; panel with home, help, suggest, stuck flows; consent notice with Terms link (none set yet); copy AI link; status check; team list with detail and erase.
- **Inputs:** visitor taps and typing; team page actions.
- **Outputs:** DOM inside a shadow root; team HTML page.
- **Business logic:** `step()` and `view()` in `core/widget/model.js`; `makeApi()` in `core/widget/api.js`; `mountWidget()` in `core/widget/widget.js`; `boot.js` (entry, POST `/mpc/ai-link`).
- **Rules and restrictions:** no cookies, no storage, no third-party fetch (scan test `core/tests/widget-static.test.js`); "Terms" link only if `terms_url` set (none set in the three instances).
- **Dependencies:** components 09, 11, 13, 20; product page embed (not in repo).
- **Database dependencies:** none.
- **Source code file paths:** `core/widget/boot.js`, `core/widget/widget.js`, `core/widget/model.js`, `core/widget/api.js`, `core/widget/widget.css.js`, `core/team/index.html`, `core/team/app.js`, `scripts/build-widget.mjs`.
- **API dependencies:** `/mpc/v1/tickets`, `/mpc/v1/tickets/{ticket}`, `/mpc/ai-link`, `/v1/team/tickets` (team).
- **Security requirements:** team text via textContent; team page CSP `default-src 'none'`.
- **Error scenarios:** double tap: one send; retry keeps same key.
- **Test cases:** `core/tests/widget.test.mjs` (21), `core/tests/widget-static.test.js`, `core/tests/capture.test.mjs`, `tests/browser/widget.browser.mjs` (11), `tests/browser/masking.browser.mjs` (4). Browser suite last run on 0.4.3 (KNOWLEDGE).
- **Actual implementation status:** IMPLEMENTED - NOT VERIFIED. Not tested on Firefox, Safari or phones; no screenshot button in shipped bundle.
- **Version history:** 0.3.0 (widget), 0.4.0 (bundle), 0.4.2 (fixes from real browser).

---

## Wiring map

Chain for the main flows, with the real file, function and line where code exists. "Gap" marks a broken or missing link.

**A. Visitor sends a ticket (help, suggest, stuck)**
1. Frontend: `core/widget/widget.js` `send()` (line 69) > `core/widget/model.js` `ticketBody()` (line 59) > `core/widget/api.js` `send()` (line 25, UUID key, retries on 502/503/504).
2. Input: product page `GET/POST /mpc/*` > `instances/lib/worker.js` `fetch()` > `instances/lib/proxy.js` `createInstance` handle (line 66).
3. Validation (edge): `proxy.js` ROUTES line 14, origin check line 74, JSON object check line 82.
4. Authorization: `proxy.js` `person()` (line 60) > `instances/lib/adapter.js` `session()` (product `GET /mpc/session`, PRODUCT binding unset) > role injected line 84.
5. API: `proxy.js` `toCore()` (line 41, signed headers) > `core/src/index.js` `handle()` (line 44 to 46) > `signed()` (line 51).
6. Signature and assertion: `core/src/auth.js` `verifySignature()` > `core/src/assertion.js` `verifyAssertion()`.
7. Processing: `core/src/tickets.js` `createTicket()` (line 74) > `takeLimits()` (line 51) > `shots` claim (if any).
8. Business rules: `tickets.js` `validateTicket()` (line 22); `scrub.js` `scrub()`; `retention.js` `eraseAtCreate()`.
9. Database: `core/src/store-d1.js` `createTicket()` (line 17) > D1 batch: `idempotency`, `counter`, `ticket`, `idempotency` response update.
10. Output: `core/src/http.js` `json()` 201 with `ticket`, `status_token` (sealed), `erase_at`; widget keeps token in memory (`api.js` line 33).
11. Notifications: `core/src/index.js` line 73 to 76 (background) > `core/src/mail.js` `notifyTicket()` > MAIL binding (unset): on failure `mail_queue`. GAP: no mail path.
12. Reports: team `GET /v1/team/tickets` > `index.js` `team()` (line 103) > `tickets.js` `listTickets()` (line 115) > `store-d1.js` `listTickets()`; UI `core/team/app.js` `load()`. GAP: team closed until Access set.
13. Audit: `tickets.js` line 100 `audit(... 'ticket_created')` > `store-d1.js` `audit()` (line 92) > table `audit`. No reader route.

**B. Visitor checks status**
`widget/api.js` `status()` (line 40) > `GET /mpc/v1/tickets/{T-n}` with `x-mpc-status-token` > `proxy.js` ROUTES line 14 and `statusToken()` line 40 > core `index.js` line 66 > `tickets.js` `readTicket()` (line 107) > `store-d1.js` `getTicket()`.

**C. Copy AI link (organizer side)**
1. `core/widget/boot.js` `post()` (line 10) > `POST /mpc/ai-link` (with `x-mpc-status-token` if a ticket is named).
2. `proxy.js` line 72 to 103: `AI_KINDS` (line 15); own-ticket check via `toCore GET` (line 94) > `product.mintKey()` (`adapter.js` line 31; product `POST /mpc/ai-key`, product repo) > `toCore POST /v1/ai-links`.
3. Core `index.js` line 43 > `signed()` link branch (line 58 to 64) > `ailink.js` `createLink()` (line 20 to 46) > `store-d1.js` `createLink()` > table `ai_link`; audit `ai_link_created`.
4. Returned URL: `${allowed_origins[0]}/ai/{id}?k=` plus key (`proxy.js` line 103). GAP: see D.

**D. AI reads the page and works (AI side)**
- `GET /ai/{id}?k=`: core `index.js` line 36 > `ailink.js` `aiPage()` (line 68). GAP: the URL is on the product host. Instance wrangler routes only `townhall-records.com/mpc/*` (`instances/townhall-records/wrangler.toml` line 12 to 14); `proxy.js` has no `/ai/` route; no core route is bound in `core/wrangler.toml`. The link is not reachable in the documented deploy shape (KNOWLEDGE.md "Still not proven" says the same).
- `GET /v1/ai/context` (bearer) > `ailink.js` `aiContext()` (line 84): reads ticket; calls list from `instance.json` `ai_calls`.
- `POST /v1/ai/notes` > `aiNote()` (line 97): scope `report` check > `checkNoteText()` in `noterules.js` > `addNote()` > table `ai_note`; closes link on done or blocked (line 117); audit `ai_note_<type>`. Direct core URL, not on the product host (no proxy route).

**E. Screenshot (server side only)**
`POST /v1/screenshots` > `proxy.js` ROUTES line 14 > core `index.js` `shot()` (line 81) > `shots.js` `uploadShot()` (line 23) > `blobs.js` R2 `put()` (binding SHOTS) > table `shot` > later attach in `tickets.js` line 87 to 99. GAP: shipped widget never passes `capture` (`core/widget/boot.js` line 16); `widget.js` `shot()` (line 66) can never run in production.

**F. Sweep (hourly)**
`core/src/index.js` `scheduled()` (line 142) > `retention.js` `sweep()` (line 26): `eraseExpiredLinks` > `expireIdem` > `dueShots` (R2 delete) > `dueTickets` > `eraseTicketNow()` (line 14) > table `erasure_log`; then `mail.js` `retryMail()` (line 41). Cron `17 * * * *` (`core/wrangler.toml` line 38). GAP: D1 binding commented, so the first step throws.

**G. Team page and team actions**
`GET /team` > `index.js` `teamPage()` (line 96) > `teamAuth` (`access.js` `accessAuth()`, line 6) > `core/team/index.html` + `app.js`. `PATCH /v1/team/tickets/{ticket}` > `index.js` `team()` (line 116) > `tickets.js` `teamUpdate()` (line 126) > `store-d1.js` `updateTicket()`; `erase: true` > `eraseTicketNow()`. GAP: no route in any wrangler file sends `/team` to the core, and Access config is empty.

### Unconnected components
- Screenshot capture in the shipped widget: `core/widget/widget.js` line 66 needs `cfg.capture`; `core/widget/boot.js` does not pass it; `core/widget/shot/capture.js` `makeCapture()` is not wired into any entry point.
- Team mail: `core/src/mail.js` `serviceMailer` only when `env.MAIL` (`core/src/index.js` line 131); binding commented (`core/wrangler.toml` line 47).
- Product session and AI key: `instances/lib/worker.js` line 29 returns 503 without `PRODUCT`; product repo not in this repo.
- AI page on product host: no route (see D).
- Team page: no route; Access closed.
- `help_more` option: accepted by `core/src/tickets.js` line 12 and `mail.js` LABEL, but the widget never sends it.
- `PAY_VIA_MONEYPENNY` (`core/wrangler.toml` line 8): read by no source file, only by tests.
- `listAudit`, `erasureLog`, `listCalls` (`core/src/store-d1.js` lines 91, 93, 110): no caller in `core/src`.
- `/v1/help/topics`: in `core/openapi.json` as `x-status: planned`; not routed (falls to `not_found`, `core/src/index.js` line 45).

### Broken dependencies and gaps
1. **AI link path is not served on the product host** (`core/src/ailink.js` line 45 returns `<origin>/ai/<id>?k=`; `instances/townhall-records/wrangler.toml` routes only `/mpc/*`). Highest impact: the "Copy link" output cannot open in the documented deploy shape.
2. **Visitor's chosen screen is not stored on the ticket.** `core/widget/model.js` line 60 sends `screen_label` for "Another screen" picks, and `core/widget/model.js` line 29 shows that label to the visitor. The core validates `screen_label` length only (`core/src/tickets.js` line 36) and stores the label computed from the current page path (line 47). The team sees a different screen from the one the visitor chose. Covered by no test that fails on it (`core/tests/widget.test.mjs` line 94 checks the body only).
3. **Deploy bindings missing, so nothing works end to end:** D1 (`core/wrangler.toml` line 14), MAIL (line 47), PRODUCT (`instances/*/wrangler.toml` line 23), `TEAM_EMAIL`, `TEAM_URL`, `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD` (empty). Each leaves a path at 503, no mail, or closed team routes.

### Duplicate logic
- `OPTIONS` is defined twice: an array in `core/src/tickets.js` line 12 and an object in `core/src/strings.js` line 4.
- Option label map repeated in `core/src/mail.js` line 8 and `core/src/aipage.js` line 4.
- AI link request in `core/widget/boot.js` line 11 repeats request and retry logic already in `core/widget/api.js` (no shared path, no retry on this call).
- `core/src/tickets.js` imports `core/src/retention.js` twice (lines 6 and 10).
- Three `instances/*/worker.js` files are identical except the id comment (intended).

### Missing tests and checks
- No test on a real Cloudflare D1 (fake D1 and bun:sqlite only). Possible issue to check on D1: the ticket INSERT in `core/src/store-d1.js` line 30 lists column `instance` twice (once from the key and once from the cols list); the tests passed on bun:sqlite in the builder's run, but no D1 run is recorded.
- Browser suite not run on 0.4.4 to 0.4.6 (KNOWLEDGE.md).
- No real Cloudflare Access check (docs/ACCESS.md).
- No real mail service contract check (`core/src/mail.js` line 19).
- No test that the `/ai/` link is reachable on a product host.
- No test that a visitor's chosen screen reaches the team.
- Screenshot UI path: no test of an end-to-end visitor screenshot in the shipped bundle.
- Cron run on stand-ins only (KNOWLEDGE.md).
- No registry `tests.csv` row for any run.

### Orphaned tables and endpoints
- Tables: none with no writer. `audit`, `erasure_log` and `ai_call_log` are written but have no reader route (they are for records and AI calls; read by store only).
- Endpoints in `openapi.json` with `x-status: closed-until-access`: `/v1/team/tickets`, `/v1/team/tickets/{ticket}`, `/v1/team/tickets/{ticket}/screenshot`, `/team`, `/team/app.js`, all closed until Access is set.

### Cross-cutting checks
- **Security:** secrets are platform-only (`docs/DECISIONS.md` I13); no secret value seen while reading; secrets-scan script `scripts/secrets-scan.mjs` exists but was not run.
- **Testing:** KNOWLEDGE.md says 426 tests in 37 files at 0.4.6. Not run here. Registry has no row.
- **Monitoring:** `console.warn` in `core/src/index.js` lines 144 and 147 only; `/v1/health` returns core version and time (`core/src/index.js` line 32). No alerting or log sink in repo. UNKNOWN for live monitoring.
- **Backup and recovery:** no backup or restore procedure in this repo. Erasure is the only data lifecycle control. Recovery of D1 is UNKNOWN here (the moneypenny credits Worker is a different store, see registry).

---

## Verified status in plain English

- Source read at b0d886f on branch `cloud/chat-c1-c3-2026-11-25`. No test was run and no registry test row exists, so nothing is VERIFIED COMPLETE.
- The chat is a help and feedback widget with tickets, AI links and a team list. It has no payment code.
- Core, instance Worker, widget and team page code are present, and the version is 0.4.6 in every version file read.
- Nothing is deployed from this repo as far as the files show. The D1, mail, product and team-login settings are commented out or empty.
- Live version is UNCHECKED. The registry says the chat is not embedded on any live page.
- The AI link URL points to the product host under `/ai/`, which no wrangler route sends to the Worker. Not proven either way until a deploy check.
- The screen a visitor picks for "Another screen" is not stored; the core ignores the label the widget sends.
- Browser tests proved the widget on 0.4.2 and 0.4.3 only (KNOWLEDGE.md).
- Retention periods and the AI link lifetime are proposals awaiting owner confirmation (DECISIONS I3, I9).
- Default branch `main` has README only; the code lives on the cloud branch.
- Plan CSV: steps 1 to 29 are readable; later steps are not in the file. Steps 5 to 7 are still marked TODO although the repo has now been read.
- PROJECTS.json: no moneypenny-chat entry found on origin/master; not reconciled.

## Template reconciliation (12 Dec 2026)
Compared with templates/COMPONENT_REGISTER_TEMPLATE.md on master. Material differences, not yet converted:
- Component IDs: the template wants PROJ-C01 to C24 in one 24-row table; this register uses USB component numbers 01 to 24 in sections.
- Field set: the template's 17 fields (owner role, input/output IDs, business rule IDs, screen IDs, file paths, test case IDs, evidence, last verified date) differ from this register's 17 fields (purpose, objective, functionality, etc.). Missing here: owner role, screen IDs, test case IDs, last verified date.
- Target location: the template says docs/technical/COMPONENT_REGISTER.md in the product repo; this copy is in the registry.
Conversion to the template layout is a follow-up; no facts were changed to fit it.
