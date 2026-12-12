# P01 Daily marketing activities: component register (24 components, 6 layers)

Priority P01 (daily marketing). Date: 12 Dec 2026. Project code DAILY_MKTG (needs_confirmation in PROJECTS.json).
Evidence sources: product repo `C:/ct/daily-marketing-activities` (branch main, HEAD c8db87b, clean; read only); registry worktree `C:/ct/_wt_S-A2-reg` (HEAD 9bf1380); sibling repos `C:/ct/marketing-ledger` (01d3d9f6), `C:/ct/scheduler` (e236e27), `C:/ct/ledger-reports` (4b7872a), `C:/ct/marketing-video` (folder, not a git repo). Project files: [PROJECT_PROFILE](PROJECT_PROFILE.md), [CURRENT_STATUS](CURRENT_STATUS.md), [BLOCKERS](BLOCKERS.md), [NEXT_ACTIONS](NEXT_ACTIONS.md), [VERSION_HISTORY](VERSION_HISTORY.md), [RELEASE_NOTES](RELEASE_NOTES.md).
Read-only note: no tests, builds, installs, commits, pushes, deploys, sends or database writes were run for this register. Paths like `functions/...` are relative to `C:/ct/daily-marketing-activities` (R).

## Summary table

| ID | Component | Status | Evidence path |
|---|---|---|---|
| 01 | Product definition and requirements | IN PROGRESS | R/KNOWLEDGE.md; [PROJECT_PROFILE](PROJECT_PROFILE.md) (audience and voice UNKNOWN) |
| 02 | System architecture | IMPLEMENTED - NOT VERIFIED | R/KNOWLEDGE.md (Layout); R/wrangler.toml |
| 03 | Version control and change management | IN PROGRESS | R/CHANGELOG.md; R/version.json; C:/ct/_wt_S-A2-reg/tests.csv (empty) |
| 04 | Database architecture | IMPLEMENTED - NOT VERIFIED | R/migrations/0001_init.sql; R/migrations/0002_registry.sql |
| 05 | Database rules and constraints | IMPLEMENTED - NOT VERIFIED | R/migrations/0001_init.sql (CHECK clauses); R/migrations/0002_registry.sql |
| 06 | Data models and relationships | IMPLEMENTED - NOT VERIFIED | R/migrations/0002_registry.sql; R/functions/_lib/registry.js (TABLES) |
| 07 | File management and storage | NOT APPLICABLE | No upload or file store in R; `assets` table holds paths/URLs only (R/migrations/0002_registry.sql) |
| 08 | File paths and dependencies | IMPLEMENTED - NOT VERIFIED | R/scripts/sync-public.mjs; R/package.json; R/wrangler.toml |
| 09 | Input specifications | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/router.js (body()); R/functions/_lib/registry.js (clean()) |
| 10 | Input validation | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/registry.js (clean, findSecret); R/functions/_lib/rules.js (normalizeEmail, validateMail) |
| 11 | Authentication, authorization and access control | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/auth.js; R/functions/_middleware.js; R/functions/_lib/router.js (handle) |
| 12 | Output specifications | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/router.js (json, headers); R/functions/_lib/registry.js (exportAll) |
| 13 | Processing logic | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/sender.js (runSender); R/functions/_lib/classify.js |
| 14 | Business logic | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/store.js (importContacts, recordReply, recordSend, updateActivity) |
| 15 | Business rules | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/rules.js; R/KNOWLEDGE.md (Rules table) |
| 16 | Conditional scenarios | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/sender.js (live vs dry_run); R/functions/_lib/config.js (liveProblems) |
| 17 | Workflow orchestration | BLOCKED | [BLOCKERS](BLOCKERS.md) item 1 (scheduled runs FAILED 10 Dec 2026); no scheduler job for this app in C:/ct/scheduler |
| 18 | Calculations and decision logic | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/rules.js (addMonths, lockUntil); R/functions/_lib/store.js (summary) |
| 19 | Reports and analytics | IMPLEMENTED - NOT VERIFIED | R/functions/_lib/store.js (summary, counts); R/public/app.js (Bounces tab) |
| 20 | In-app and system notifications | NOT STARTED | No notification code in R; `audit_log` only (R/migrations/0001_init.sql) |
| 21 | Email integration | IN PROGRESS | R/functions/_lib/cf-email.js; R/functions/_lib/config.js (tina = google, refused) |
| 22 | SMS and messaging integration | NOT APPLICABLE | No SMS code in R; SMS sending is in C:/ct/marketing-ledger/sms (CL-MARKETING-10 Blocked) |
| 23 | External APIs, webhooks and payment integrations | IN PROGRESS | R/functions/_lib/cf-email.js only; no webhooks; no payments ([PROJECT_PROFILE](PROJECT_PROFILE.md)) |
| 24 | Frontend UI/UX | IMPLEMENTED - NOT VERIFIED | R/public/app.js; R/public/index.html; R/public/login.html; R/public/login.js |

Count: VERIFIED COMPLETE 0; IMPLEMENTED - NOT VERIFIED 16; IN PROGRESS 4; BLOCKED 1; NOT STARTED 1; NOT APPLICABLE 2; FAILED 0. Total 24.

## L1 Product governance

### 01 Product definition and requirements
- ID: DMA-01 (P01 component 01).
- Purpose: state what the product must do for daily marketing and the owner rules it enforces.
- Business objective: replace the Google Sheet that froze at 3,142 rows (R/KNOWLEDGE.md, "What it is").
- Functionality: owner rules are written in KNOWLEDGE.md and rules.js; no requirements document, no target audience or brand voice recorded ([PROJECT_PROFILE](PROJECT_PROFILE.md): UNKNOWN).
- Inputs: owner decisions in chat and BOSS notes (not in repo).
- Outputs: KNOWLEDGE.md "Rules" table; R/CHANGELOG.md.
- Business logic: owner rules 27 Nov 2026 (6-month lock, one follow-up after human reply, stop forever).
- Rules and restrictions: DAILY_TASKS list is 17 tasks, not the 13 the owner counted (R/KNOWLEDGE.md "Known limits").
- Dependencies: [BLOCKERS](BLOCKERS.md) item 3 (project code and domains await owner).
- Database dependencies: none.
- Source code file paths: R/KNOWLEDGE.md; R/functions/_lib/rules.js.
- API dependencies: none.
- Security requirements: none stated at this layer.
- Error scenarios: target audience and brand voice UNKNOWN; daily target counts unconfirmed.
- Test cases: none for requirements.
- Actual implementation status: IN PROGRESS (rules written; audience, voice and channel accounts not recorded).
- Version history: 2f82bb2 (step 1), b4196c9 (v0.2.0 rules history), 211afaf (v0.4.0 sender rules).

### 02 System architecture
- ID: DMA-02.
- Purpose: one Cloudflare stack for the whole engine.
- Business objective: free-plan operation (R/KNOWLEDGE.md).
- Functionality: D1 database `dailymarketing` (binding DB), Pages project with Pages Functions under /api, static dashboard in public/.
- Inputs: HTTP requests.
- Outputs: JSON API, HTML dashboard.
- Business logic: middleware guard for all requests (functions/_middleware.js).
- Rules and restrictions: Pages config in R/wrangler.toml (pages_build_output_dir = public).
- Dependencies: Cloudflare Pages, D1, Wrangler (not run).
- Database dependencies: D1 `dailymarketing` (database_id in R/wrangler.toml).
- Source code file paths: R/wrangler.toml; R/functions/_middleware.js; R/functions/api/[[route]].js.
- API dependencies: Cloudflare Email REST (see 21).
- Security requirements: secrets only as Pages secrets (OWNER_TOKEN, CF_EMAIL_TOKEN, CF_ACCOUNT_ID).
- Error scenarios: OWNER_TOKEN missing gives 503 on every route (auth.js authConfigured).
- Test cases: test/static.test.js (6 tests, grep count) cover public files; not run.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2 (step 1); 0f4ab7e (v0.2.1); 211afaf (v0.4.0).

### 03 Version control and change management
- ID: DMA-03.
- Purpose: track every release and keep registry, repo and DB in step.
- Business objective: Triple-Sync rule (CLAUDE.md section 3E).
- Functionality: git history on main; feature branches feat/step1-engine, feat/step2-daily-sender, feat/v0.4.0-sender-config, fix/seed-d1-compound-limit; remote-only branch feat/v0.4.1-brand-products (content not read).
- Inputs: commits and PRs (#1 to #4 merged).
- Outputs: R/CHANGELOG.md; R/version.json (0.4.0, released 2026-11-28).
- Business logic: version bump rules (PATCH/MINOR/MAJOR).
- Rules and restrictions: no direct pushes to main (per owner rules; not enforced in repo).
- Dependencies: ops-register VERSIONS.csv and releases.csv.
- Database dependencies: schema_version rows (R/migrations/0002_registry.sql); no app_versions table found.
- Source code file paths: R/CHANGELOG.md; R/version.json; C:/ct/_wt_S-A2-reg/VERSIONS.csv; C:/ct/_wt_S-A2-reg/releases.csv.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: conflict. KNOWLEDGE.md header says v0.2.1 NOT deployed; CHANGELOG 0.4.0 says "Not deployed; sending stays OFF"; VERSIONS.csv and releases.csv say 0.4.0 live 10 Dec 2026 (CHG-DMA-20261210-001). Not reconciled. ops-register tests.csv is EMPTY, so no test SHA exists.
- Test cases: none recorded in tests.csv.
- Actual implementation status: IN PROGRESS (git history clean; registry and repo disagree; no test records).
- Version history: b658036 bootstrap; 2f82bb2 (0.1.0); 0f4ab7e (0.2.1); b4196c9 (0.2.0); cd4cf26 (0.3.0); 211afaf (0.4.0). Per commit messages; file-level content not re-checked.

## L2 Data engine

### 04 Database architecture
- ID: DMA-04.
- Purpose: store contacts, sends, replies, daily register, content and the registry in one D1 database.
- Business objective: one marketing database (CHANGELOG 0.2.0).
- Functionality: v1 tables (contacts, sends, replies, activities, videos, blogs, posts, import_log, audit_log, login_attempts); v2 tables (marketing_activities, rules, rule_versions, timetable, checklists, checklist_items, playbooks, assets, accounts_access, channels, activity_runs, schema_version).
- Inputs: migrations and seed run by wrangler (not run here).
- Outputs: D1 tables.
- Business logic: indexes on status, segment, lock_until, sender, domain.
- Rules and restrictions: UTC ISO text times.
- Dependencies: Cloudflare D1.
- Database dependencies: all tables above.
- Source code file paths: R/migrations/0001_init.sql; R/migrations/0002_registry.sql; R/seed/0001_registry_seed.sql.
- API dependencies: none direct.
- Security requirements: accounts_access stores secret NAMES only.
- Error scenarios: live schema UNKNOWN; BLOCKERS item 2 says the brand-sync migration is not applied.
- Test cases: test/registry.test.js (16 tests, grep count) on bun:sqlite stand-in; not run.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED (live D1 state not inspected).
- Version history: 2f82bb2 (0001), b4196c9 (0002), 8287dce (seed split).

### 05 Database rules and constraints
- ID: DMA-05.
- Purpose: enforce data rules at DB level.
- Business objective: no bad states persist.
- Functionality: UNIQUE email, CHECK on segment/status/sender/product/kind/result, FKs on registry tables, soft delete (deleted_at).
- Inputs: any row write.
- Outputs: constraint errors caught as 409 (registry.js createRow/updateRow).
- Business logic: email lowercase CHECK.
- Rules and restrictions: rules.js enum lists must match SQL CHECK lists (manual sync, no test found).
- Dependencies: 04.
- Database dependencies: contacts.email UNIQUE; sends.result CHECK; activities UNIQUE(day, activity_key); checklists UNIQUE(activity_id, day).
- Source code file paths: R/migrations/0001_init.sql; R/migrations/0002_registry.sql; R/functions/_lib/rules.js.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: enum drift (rina sender in CHECK and rules.js, no template or config).
- Test cases: test/rules.test.js (20 tests, grep count); no enum-parity test found.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; b4196c9; 211afaf (rina not added to templates).

### 06 Data models and relationships
- ID: DMA-06.
- Purpose: model contacts, sends, replies and the registry graph.
- Business objective: track each contact across sends and replies.
- Functionality: contacts 1-n sends, contacts 1-n replies; marketing_activities 1-n timetable, checklists, playbooks, activity_runs; checklists 1-n checklist_items; rules 1-n rule_versions.
- Inputs: import rows, API bodies.
- Outputs: joined rows (listTable replies, sends).
- Business logic: first sender never changes (contacts.sender).
- Rules and restrictions: soft delete leaves children (KNOWLEDGE.md known limits).
- Dependencies: 04, 05.
- Database dependencies: as above.
- Source code file paths: R/functions/_lib/registry.js (TABLES); R/functions/_lib/store.js.
- API dependencies: /api/reg/:table, /api/replies, /api/sends.
- Security requirements: none beyond 11.
- Error scenarios: orphan children after parent soft-delete (accepted limit).
- Test cases: test/registry.test.js (grep count).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: b4196c9 (registry); 2f82bb2 (contacts model).

### 07 File management and storage
- ID: DMA-07.
- Purpose: none required by the product.
- Business objective: NOT APPLICABLE.
- Functionality: none. Videos and blogs are referenced by URL only (videos.linkedin_url etc.).
- Inputs: NOT APPLICABLE.
- Outputs: NOT APPLICABLE.
- Business logic: NOT APPLICABLE.
- Rules and restrictions: no file uploads; the export is a JSON download (router.js /api/export).
- Dependencies: NOT APPLICABLE.
- Database dependencies: assets.path_or_url (text only).
- Source code file paths: R/migrations/0002_registry.sql (assets); R/functions/_lib/registry.js (exportAll).
- API dependencies: /api/export.
- Security requirements: export is behind login (11).
- Error scenarios: NOT APPLICABLE.
- Test cases: NOT APPLICABLE.
- Actual implementation status: NOT APPLICABLE (reason: no file storage in product; video files live in C:/ct/marketing-video, outside this repo).
- Version history: b4196c9.

### 08 File paths and dependencies
- ID: DMA-08.
- Purpose: keep static copies and build paths consistent.
- Business objective: the dashboard shows the right version.
- Functionality: scripts/sync-public.mjs copies version.json to public/version.json and CHANGELOG.md to public/CHANGELOG.txt.
- Inputs: R/version.json, R/CHANGELOG.md.
- Outputs: R/public/version.json, R/public/CHANGELOG.txt (both currently match by size, 96 and 4024 bytes).
- Business logic: static test checks copies match.
- Rules and restrictions: copies must be re-synced before deploy (KNOWLEDGE.md step 4).
- Dependencies: Node (script), bun (test runner, not run).
- Database dependencies: none.
- Source code file paths: R/scripts/sync-public.mjs; R/package.json; R/test/static.test.js.
- API dependencies: none.
- Security requirements: copies contain no secrets.
- Error scenarios: stale copy if sync skipped (static test would fail, not run).
- Test cases: test/static.test.js "public copies match".
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 0f4ab7e and later; 211afaf.

## L3 Control engine

### 09 Input specifications
- ID: DMA-09.
- Purpose: define the accepted JSON shape for each endpoint.
- Business objective: reject malformed writes.
- Functionality: body() requires application/json, max 400000 chars, JSON parse; registry clean() checks type, length, format and enum per column.
- Inputs: JSON bodies on POST routes; query params on GET routes.
- Outputs: 400 bad_json, 422 invalid with problems list.
- Business logic: fields are whitelisted per table spec.
- Rules and restrictions: rows max 100 on import; activity day must be YYYY-MM-DD.
- Dependencies: 10.
- Database dependencies: none direct.
- Source code file paths: R/functions/_lib/router.js (body, ROUTES); R/functions/_lib/registry.js (clean); R/functions/_lib/store.js.
- API dependencies: all /api routes in router.js ROUTES table.
- Security requirements: Content-Type check blocks cross-site form posts.
- Error scenarios: bad JSON returns bad_json; oversized returns null -> bad_json.
- Test cases: test/api.test.js (28 tests, grep count).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; 0f4ab7e (L3 Content-Length fix).

### 10 Input validation
- ID: DMA-10.
- Purpose: check values before storage or sending.
- Business objective: no secrets stored; no invalid email.
- Functionality: normalizeEmail (rules.js); findSecret walks every JSON body and refuses token-like strings (registry.js SECRET_PATTERNS); validateMail for mail text.
- Inputs: email, names, mail subject and body.
- Outputs: problems list (path only, never the value).
- Business logic: mail must have exactly one plain http URL, max 10 lines, no unsubscribe line, no my/we/our.
- Rules and restrictions: secret guard applies to all endpoints except login (0.2.1 M1).
- Dependencies: 09.
- Database dependencies: none.
- Source code file paths: R/functions/_lib/rules.js; R/functions/_lib/registry.js; R/functions/_lib/router.js.
- API dependencies: none.
- Security requirements: regex-based secret detection cannot catch short plain passwords (KNOWLEDGE.md "Secrets").
- Error scenarios: short passwords pass the guard; "validateMail" is not tone-checked.
- Test cases: test/rules.test.js (20), test/registry.test.js (16) (grep counts).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; 0f4ab7e (M1 guard on all endpoints).

### 11 Authentication, authorization and access control
- ID: DMA-11.
- Purpose: only the owner reaches the dashboard and API.
- Business objective: protect contact and mail data.
- Functionality: single owner token (OWNER_TOKEN, Pages secret, 32+ chars); POST /api/login sets signed HttpOnly cookie __Host-dma (14 days); 5 failed tries per IP per 15 min; 30 global wrong tries cap; middleware guard redirects pages to login.
- Inputs: token in JSON body; cookie.
- Outputs: cookie; 401 login_required; 503 auth_not_configured; 429 too_many_attempts.
- Business logic: HMAC session with key derived from token (changing token logs everyone out).
- Rules and restrictions: only /login.html, /login.js, /style.css are public.
- Dependencies: Cloudflare Pages secrets.
- Database dependencies: login_attempts (ip_hash, at).
- Source code file paths: R/functions/_lib/auth.js; R/functions/_middleware.js; R/functions/_lib/router.js (handle, guard); R/public/login.js.
- API dependencies: /api/login, /api/logout.
- Security requirements: no roles (one owner); logout clears cookie only; a stolen cookie is valid up to 14 days (KNOWLEDGE.md).
- Error scenarios: OWNER_TOKEN unset or short gives 503 everywhere; wrong token gives 401.
- Test cases: test/api.test.js (auth cases; grep count 28 for the file).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED (version-history.csv says OWNER_TOKEN secret set at 10 Dec redeploy; not checked live).
- Version history: 2f82bb2; 0f4ab7e (login cap fix M2).

## L4 Processing engine

### 12 Output specifications
- ID: DMA-12.
- Purpose: define response shapes.
- Business objective: dashboard and scripts can read responses.
- Functionality: JSON with no-store headers; GET /api/export as attachment; dashboard shows counts, not addresses, in send-run responses.
- Inputs: from processing components.
- Outputs: JSON; CSV-less export.
- Business logic: send-run response never includes addresses (sender.js batch has contact_id only).
- Rules and restrictions: no internals or rows in 500 responses.
- Dependencies: 13, 19.
- Database dependencies: all read queries.
- Source code file paths: R/functions/_lib/router.js (json); R/functions/_lib/registry.js (exportAll); R/functions/_lib/sender.js.
- API dependencies: all /api routes.
- Security requirements: X-Content-Type-Options, CSP and frame deny in guard().
- Error scenarios: 500 server_error hides cause (no logs).
- Test cases: test/api.test.js; test/static.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; cd4cf26 (send-run response).

### 13 Processing logic
- ID: DMA-13.
- Purpose: choose and send (or dry-run) the daily batch per sender.
- Business objective: send at most the daily cap per sender.
- Functionality: runSender selects candidates, checks canSend and mine() split, renders template, validates, then reserves (recordSend) before the mailer runs; marks failed on exception.
- Inputs: sender, limit, env (SEND_ENABLED, SENDER_CONFIG, DAILY_CAP, URL_*).
- Outputs: {mode, batch, skipped, used_today, cap}.
- Business logic: follow-up only to the first sender; tina and tia split hr_admin_india by contact id parity.
- Rules and restrictions: DRY-RUN unless SEND_ENABLED === "1" and sender enabled:true.
- Dependencies: 14, 15, 16, 21.
- Database dependencies: contacts (read, update via recordSend), sends (insert, update provider_id/result).
- Source code file paths: R/functions/_lib/sender.js; R/functions/_lib/templates.js; R/functions/_lib/classify.js (dry-run classifier, separate).
- API dependencies: POST /api/send-run; GET /api/classify.
- Security requirements: owner-only route (11).
- Error scenarios: failed send keeps lock and never retries; cap counts failed rows too.
- Test cases: test/sender.test.js (22 tests, grep count); not run.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED (no live run evidence in repo).
- Version history: cd4cf26 (0.3.0 sender); 211afaf (0.4.0 mine split and fail-closed).

### 14 Business logic
- ID: DMA-14.
- Purpose: apply owner rules to contact writes (import, reply, mark, send record, daily register).
- Business objective: keep owner rules true in data.
- Functionality: importContacts dedupes by normalized email and never clears reply/stop state; recordReply turns human "stop" text into stop; markContact allows only terminal marks; recordSend sets 6-month lock with optimistic guard; updateActivity writes the daily register.
- Inputs: import rows (max 100), reply and mark bodies, send records.
- Outputs: counts; refusals 409/422.
- Business logic: canSend (rules.js) called before every write.
- Rules and restrictions: stop, bounce, invalid are forever.
- Dependencies: 15, 18.
- Database dependencies: contacts, replies, sends, import_log, activities, audit_log.
- Source code file paths: R/functions/_lib/store.js.
- API dependencies: /api/contacts/import, /api/contacts/mark, /api/replies, /api/sends, /api/activities.
- Security requirements: owner-only.
- Error scenarios: concurrent change refused (409) by optimistic guard.
- Test cases: test/api.test.js (28); test/registry.test.js (16); KNOWLEDGE.md mutation proofs (claimed, not re-run).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; 0f4ab7e; cd4cf26.

### 15 Business rules
- ID: DMA-15.
- Purpose: the owner rules as code.
- Business objective: protect recipients and sender identity.
- Functionality: SEGMENTS, STATUSES, PRODUCTS, SENDERS; LOCK_MONTHS 6; STOP_RE; validateMail rules; SEGMENT_PRODUCT map; DAILY_TASKS (17).
- Inputs: contact rows, mail text.
- Outputs: ok or reason.
- Business logic: canSend (first, followup, locked, terminal).
- Rules and restrictions: no unsubscribe line; plain text; exactly one URL for first mail; lucifertech text only for tina; owner name forbidden except "Rajat Sir" for rajatsir.
- Dependencies: none (pure).
- Database dependencies: none.
- Source code file paths: R/functions/_lib/rules.js; R/KNOWLEDGE.md.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: SEGMENT_PRODUCT vs config.js product defaults differ in places (duplicate mapping, see gaps).
- Test cases: test/rules.test.js (20).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; 0f4ab7e; 211afaf.

### 16 Conditional scenarios
- ID: DMA-16.
- Purpose: decide behaviour for each state of config and contact.
- Business objective: fail closed.
- Functionality: dry-run vs live; sender disabled note; cap reached; sender config invalid returns 409 before reservation; google provider refused; from address null refused; missing product URL refused.
- Inputs: env vars, SENDER_CONFIG, contact state.
- Outputs: mode, note, skipped counts, problems list.
- Business logic: liveProblems (config.js).
- Rules and restrictions: SENDER_CONFIG holds no secrets (names only).
- Dependencies: 13, 15.
- Database dependencies: sends count by day (usedToday).
- Source code file paths: R/functions/_lib/config.js; R/functions/_lib/sender.js.
- API dependencies: POST /api/send-run.
- Security requirements: SEND_ENABLED must be exactly "1".
- Error scenarios: tina (default provider google) can never go live: no Google adapter (config.js).
- Test cases: test/sender.test.js (22) grep count; not run.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: cd4cf26; 211afaf.

### 17 Workflow orchestration
- ID: DMA-17.
- Purpose: run the daily sequence (find, send, video, blog, post) on schedule.
- Business objective: daily cadence without manual steps.
- Functionality: daily register rows are created on read (getActivities); no cron, workflow or scheduler job exists in R. Scheduled runs (LinkedIn replies, daily metrics, e-mail afternoon check) FAILED on 10 Dec 2026, cause not found ([BLOCKERS](BLOCKERS.md) item 1). C:/ct/scheduler has no reference to this app (grep of its files).
- Inputs: none from schedule in repo.
- Outputs: activity rows.
- Business logic: none in orchestration.
- Rules and restrictions: runs must not send without owner approval (CLAUDE.md section 7).
- Dependencies: scheduler repo (external), run logs (not in repo).
- Database dependencies: activities; activity_runs (table exists, no code writes to it).
- Source code file paths: R/functions/_lib/store.js (getActivities); C:/ct/scheduler/README.md.
- API dependencies: POST /api/send-run; POST /api/activities.
- Security requirements: owner token needed for any trigger.
- Error scenarios: 10 Dec runs of linkedin-daily-report, daily-metrics-and-errors and email-system-daily-afternoon failed with "Autocompact is thrashing" (context refilled within 3 turns, three times; the error names oversized instruction files as the cause). 9 Dec runs failed with "weekly limit reached". All three succeeded on 11 Dec. Source: scheduled-task run history (list_task_runs), read-only. Also: the 11 Dec afternoon run summary reports tina@ sent 89 with 49 bounced, which conflicts with the "no sends since 4 Dec" note in the S-A handoff; owner to check.
- Test cases: none.
- Actual implementation status: BLOCKED.
- Version history: 2f82bb2 (daily register); b4196c9 (activity_runs table); no scheduler commit for this app found.

### 18 Calculations and decision logic
- ID: DMA-18.
- Purpose: compute lock dates, caps, shares and percentages.
- Business objective: correct 6-month lock and bounce monitoring.
- Functionality: addMonths/lockUntil (UTC, clamps day); daily cap min(cap - used, limit); bounce share all and last 100; sends_today by UTC day.
- Inputs: timestamps, counts.
- Outputs: lock_until, room, shares.
- Business logic: dayStart UTC; IST day is 5.5 h later (KNOWLEDGE.md known limit).
- Rules and restrictions: cap clamped 1 to 50.
- Dependencies: 15.
- Database dependencies: sends, contacts.
- Source code file paths: R/functions/_lib/rules.js; R/functions/_lib/sender.js; R/functions/_lib/config.js; R/functions/_lib/store.js.
- API dependencies: /api/summary.
- Security requirements: none.
- Error scenarios: UTC day boundary vs owner IST day.
- Test cases: test/rules.test.js (lock boundary); test/sender.test.js.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; 211afaf (cap config).

### 19 Reports and analytics
- ID: DMA-19.
- Purpose: show counts, progress, replies and bounce share.
- Business objective: owner sees the day at a glance.
- Functionality: dashboard tabs Today, Contacts, Replies, Sends, Videos, Blogs, Posts, Bounces, Registry; summary cards; counts by day, sender and segment.
- Inputs: DB reads.
- Outputs: rendered tables and cards.
- Business logic: classify page reports counts only (dry_run true, changed 0).
- Rules and restrictions: safety line 5% bounce shown on page.
- Dependencies: 14, 18.
- Database dependencies: contacts, sends, replies, activities, videos, blogs, posts.
- Source code file paths: R/functions/_lib/store.js (summary, counts, listTable); R/public/app.js; R/functions/_lib/classify.js.
- API dependencies: /api/summary, /api/counts, /api/contacts, /api/replies, /api/sends, /api/videos, /api/blogs, /api/posts, /api/classify.
- Security requirements: owner-only.
- Error scenarios: dashboard shows generic error on any failure (app.js).
- Test cases: test/classify.test.js (5 tests, grep count).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: 2f82bb2; 211afaf (classifier).

## L5 Communication engine

### 20 In-app and system notifications
- ID: DMA-20.
- Purpose: tell the owner about failures or events.
- Business objective: owner sees failed runs promptly.
- Functionality: none. audit_log rows are written but nobody is notified; no email, SMS or push.
- Inputs: NOT APPLICABLE.
- Outputs: audit_log rows (actor, action, detail).
- Business logic: none.
- Rules and restrictions: audit must not store emails or tokens (0001_init.sql comment).
- Dependencies: 04.
- Database dependencies: audit_log.
- Source code file paths: R/functions/_lib/store.js (audit).
- API dependencies: none.
- Security requirements: audit detail limited.
- Error scenarios: failures are invisible unless the owner opens the dashboard.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: 2f82bb2 (audit_log).

### 21 Email integration
- ID: DMA-21.
- Purpose: send the daily mails through Cloudflare Email.
- Business objective: first mails and follow-ups per sender.
- Functionality: makeCloudflareMailer posts JSON {from, to, subject, text} to the Cloudflare account email sending endpoint, Bearer CF_EMAIL_TOKEN; google provider refused in liveProblems.
- Inputs: from (config), to (contact), subject, text.
- Outputs: provider_id (stored in sends).
- Business logic: sender "from" is null for lisa and jia (live refused).
- Rules and restrictions: REST path marked unconfirmed in the file comment and KNOWLEDGE.md; header comment still mentions SEND_DOMAIN, removed in 0.4.0 (CHANGELOG).
- Dependencies: Cloudflare Email Sending; sender domains (verification not recorded).
- Database dependencies: sends.provider_id.
- Source code file paths: R/functions/_lib/cf-email.js; R/functions/_lib/sender.js; R/functions/_lib/config.js.
- API dependencies: https://api.cloudflare.com/client/v4/accounts/{account}/email/sending/send (path unconfirmed).
- Security requirements: CF_EMAIL_TOKEN is a Pages secret (name only in repo).
- Error scenarios: send failure marks sends.result failed and keeps lock.
- Test cases: none for the adapter; sender tests use injected mailer.
- Actual implementation status: IN PROGRESS (adapter exists; live use unconfirmed; ledger logs claim sends via LT-01 and CT-02 outside this code, see gaps).
- Version history: cd4cf26 (adapter); 211afaf (config).

### 22 SMS and messaging integration
- ID: DMA-22.
- Purpose: SMS sends.
- Business objective: NOT APPLICABLE to this product code.
- Functionality: none in R. SMS scripts are in C:/ct/marketing-ledger/sms (sms_send.py, LOG.md) and CL-MARKETING-10 is Blocked.
- Inputs: NOT APPLICABLE.
- Outputs: NOT APPLICABLE.
- Business logic: NOT APPLICABLE.
- Rules and restrictions: NOT APPLICABLE.
- Dependencies: NOT APPLICABLE.
- Database dependencies: NOT APPLICABLE.
- Source code file paths: NOT APPLICABLE in R.
- API dependencies: NOT APPLICABLE.
- Security requirements: NOT APPLICABLE.
- Error scenarios: NOT APPLICABLE.
- Test cases: NOT APPLICABLE.
- Actual implementation status: NOT APPLICABLE (reason: no SMS code in this product; SMS is run from the ledger repo).
- Version history: NOT APPLICABLE.

### 23 External APIs, webhooks and payment integrations
- ID: DMA-23.
- Purpose: connect to outside services.
- Business objective: send mail and read the owner's replies.
- Functionality: outbound Cloudflare Email only (cf-email.js). No inbound webhook. Reply ingestion is manual (POST /api/replies). No payment code ([PROJECT_PROFILE](PROJECT_PROFILE.md): Payments none).
- Inputs: API responses.
- Outputs: provider_id.
- Business logic: none beyond 21.
- Rules and restrictions: no unsubscribe handling beyond stop text detection.
- Dependencies: Cloudflare.
- Database dependencies: sends.provider_id; replies.
- Source code file paths: R/functions/_lib/cf-email.js.
- API dependencies: Cloudflare Email API (outbound only).
- Security requirements: token in Pages secret only.
- Error scenarios: non-2xx from Cloudflare throws and marks failed.
- Test cases: none for webhooks (none exist).
- Actual implementation status: IN PROGRESS (outbound adapter only; no webhook, no inbound mail).
- Version history: cd4cf26.

## L6 Human interface

### 24 Frontend UI/UX
- ID: DMA-24.
- Purpose: owner dashboard.
- Business objective: review and edit the registry and daily work.
- Functionality: vanilla JS (app.js) with tabs; login page; Registry edit via prompt() dialogs; Today update via prompt() dialogs; no button to run send-run, import or classify.
- Inputs: owner clicks, prompts.
- Outputs: rendered tables.
- Business logic: none in UI; data via API.
- Rules and restrictions: textContent only, CSP without inline script (test/static.test.js).
- Dependencies: 11, 19.
- Database dependencies: none direct.
- Source code file paths: R/public/app.js; R/public/index.html; R/public/login.html; R/public/login.js; R/public/style.css; R/public/changes.html; R/public/changes.js.
- API dependencies: /api/reg/*, /api/activities, /api/contacts, /api/summary, /api/logout, /api/export.
- Security requirements: no innerHTML (static test).
- Error scenarios: non-login error shows "Something went wrong. Please refresh."
- Test cases: test/static.test.js (dashboard safety); no browser E2E test found.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED (no browser test; not opened live here).
- Version history: 2f82bb2; b4196c9 (Registry tab); 0f4ab7e.

## Wiring map (where real code exists)

Daily send path (live or dry-run):
Frontend (no button; API call only) > POST /api/send-run (functions/_lib/router.js) > body() > handle(): verifySession (functions/_lib/auth.js) > runSender (functions/_lib/sender.js) > senderConfig and liveProblems (functions/_lib/config.js) > candidates SQL on contacts > canSend and validateMail (functions/_lib/rules.js) > renderMail (functions/_lib/templates.js) > recordSend (functions/_lib/store.js: UPDATE contacts lock, INSERT sends) > makeCloudflareMailer (functions/_lib/cf-email.js) > UPDATE sends.provider_id or result='failed' > output batch (no addresses) > audit() INSERT audit_log (router.js send-run route).
Reports: GET /api/summary, /api/counts, /api/classify (store.js, classify.js) > public/app.js tabs.

Import path: scripts/import.mjs (+ scripts/lib/import-lib.mjs, dry-run unless --apply) > POST /api/contacts/import (router.js) > importContacts (store.js) > contacts, import_log, audit_log.

Registry path: public/app.js Registry tab > GET/POST /api/reg/:table (router.js) > listRows, createRow, updateRow, deleteRow (registry.js; secret guard, FK check, rule_versions) > audit_log.

Daily register path: public/app.js Today tab > GET/POST /api/activities > getActivities, updateActivity (store.js) > activities.

Login path: public/login.js > POST /api/login > attemptLogin (auth.js) > login_attempts > cookie.

Gaps from the wiring:
- Unconnected components: send-run, import apply and classify apply have no dashboard control (CLI or curl only). Classifier apply step does not exist (classify.js header).
- Missing connections: no Google send adapter (tina); lisa and jia "from" addresses unset; no owner notification on failure; no scheduler job calls this app in C:/ct/scheduler.
- Duplicate logic: sender-to-segment-to-product mapping repeated in config.js (SENDER_DEFAULTS), rules.js (SEGMENT_PRODUCT) and templates.js; secret detection in registry.js (looksSecret/findSecret) and router.js (body guard); candidate SQL filter duplicates canSend logic.
- Broken dependencies: cf-email.js header refers to SEND_DOMAIN (removed in 0.4.0); templates.js has no rina template although rina is a valid sender value; rajatsir product has send_placement_india task but no sender in SEND_SENDERS.
- Unused functions: none found beyond the above; classify apply absent.
- Orphaned tables (no code reads or writes except generic CRUD): activity_runs, timetable, checklists, checklist_items, playbooks, assets, accounts_access, channels, rule_versions (written only by registry CRUD). No code updates timetable.last_run.
- Unused endpoints: none confirmed from the dashboard; /api/export and /api/schema are used by the dashboard.
- Missing tests: no test for cf-email.js against the real API; no test for enum parity (rules.js vs SQL CHECK); no browser E2E test; no test that the scheduled runs exist; tests.csv has no run record for any test.
- Other repos: C:/ct/marketing-ledger holds per-channel LOG.md files that record sends (email/LOG.md) produced outside this codebase (Google Sheet, LT-01 and CT-02 accounts).

## Verified status in plain English

- What is in the code and reads correctly: the D1 schema, owner login with a signed cookie, the dry-run daily sender with a reserve-before-send lock, per-sender config that fails closed, the contacts import and reply rules, the registry CRUD, and a dashboard that uses no raw HTML.
- What is proven: nothing. No test run is recorded in ops-register tests.csv (the file is empty), and no test was run for this register. The repo has 97 test declarations by grep (api 28, classify 5, registry 16, rules 20, sender 22, static 6). ops-register CL-MARKETING-12 claims 99 passing tests, which does not match the repo count and is unverified.
- What is broken or blocked: the three scheduled runs (LinkedIn replies, daily metrics, e-mail afternoon check) FAILED on 10 Dec 2026 with cause unknown (BLOCKERS item 1). The scheduler repo has no job for this app.
- Contradictions: KNOWLEDGE.md says v0.2.1 and not deployed; CHANGELOG says 0.4.0 not deployed with sending OFF; VERSIONS.csv and releases.csv say 0.4.0 live on 10 Dec (CHG-DMA-20261210-001). CL-MARKETING-06 reports 962 tina and 670 tia mails sent with bounce 22.7%, but tina is Google-provider and this code refuses Google sends, so those sends came from outside this repo or are wrong. Not resolved.
- Sender readiness: lisa and jia have no from address, so live sends are refused for them; tina cannot send through this code at all.
- Owner items: confirm DAILY_MKTG, sender addresses, the Cloudflare Email REST path, and the brand-sync migration (not applied).
- Not verified here: live D1 schema, live endpoints, deploy id and rollback id (releases.csv says unverified), login cookie behaviour, Cloudflare Email path, the remote branch feat/v0.4.1-brand-products content, and the cause of the 10 Dec failures.

## Template reconciliation (12 Dec 2026)
Compared with templates/COMPONENT_REGISTER_TEMPLATE.md on master. Material differences, not yet converted:
- Component IDs: the template wants PROJ-C01 to C24 in one 24-row table; this register uses USB component numbers 01 to 24 in sections.
- Field set: the template's 17 fields (owner role, input/output IDs, business rule IDs, screen IDs, file paths, test case IDs, evidence, last verified date) differ from this register's 17 fields (purpose, objective, functionality, etc.). Missing here: owner role, screen IDs, test case IDs, last verified date.
- Target location: the template says docs/technical/COMPONENT_REGISTER.md in the product repo; this copy is in the registry.
Conversion to the template layout is a follow-up; no facts were changed to fit it.
