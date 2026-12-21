# DPDP BRD v1.0 vs existing product: gap review (read-only)

Scope: DPDP (Veridian, dpdp.veridian-aios.com). Baseline is `main` at commit `29cfcd9` (repo FChecklist/veridian-dpdp, shallow clone, deleted after review). Version on main: 0.2.10 (dpdp-app/CHANGELOG.md). PR 55 (0.3.0, invite/pending approval) is not on main and not in any file read, so it is treated as MISSING everywhere.

Method: `git grep` plus targeted reads of migrations (`db/reference-migrations-from-compliance-tracker/`), Edge Functions (`supabase/functions/`), `dpdp-app/`, and registry `ops-register/checklists/CL-DPDP.csv`. No tests run, no SQL run, no database touched, no secrets read.

Status key: DONE / PARTIAL / MISSING / DIFFERENT-BY-DESIGN / UNVERIFIED.

## Headline finding

The product on main is a different model from the BRD. It is a firm-run "Discover, Decide, Do" workspace in which the firm's own staff (memberships) receive a Monday digest with magic-link buttons. It is not a stakeholder directory that emails employees, vendors and customers through tokenised links. The BRD's stakeholder loop, CSV directory, client-level schedule controls and 09:00 IST weekly run are largely absent. Immutable audit (hash chain plus guard triggers) and the policy/grievance-officer data model are the strongest matches.

## 1. Functional requirements

| ID | Status | Evidence (repo `29cfcd9`) | Gap and smallest fix (no redesign) |
|---|---|---|---|
| FR-1 Firm onboarding | PARTIAL | Self sign-up migrations 0734, 0735, 0755 (account opening, pricing). Email verification column `identity_email.verified_at` in `0415_dpdp_phase1_schema.sql:214`. Dashboard status is partly in `0612_dpdp_wo010_my_clients_stage_fix.sql`. | ICAI/ICSI number field: UNVERIFIED. Verification flow in the UI: UNVERIFIED. "Next 09:00 IST run" on the dashboard: MISSING (the next run is Monday 06:00 IST). Fix: UI copy and a dashboard field. UI only, after the schedule decision in P1-1. |
| FR-2 Client provisioning | PARTIAL | `dpdp_org_setup` RPC in `0609_dpdp_wo011_step5_rpc.sql:271-310` (creates organisation with slug). Industry data-category library in `0602_dpdp_wo010_library_seed.sql` and `data_category` in 0415. | Per-client default schedule: MISSING (schedule is global cron, `0606_dpdp_wo011_step4_timer.sql:995-1030`). Industry field: UNVERIFIED. Fix: one `schedule` column on `organisation` (migration) plus UI. |
| FR-3 Credential sharing | DIFFERENT-BY-DESIGN | Passwordless. Sign-in is a magic link (`dpdp-app/OPERATIONS.md:295`; `email_token_action` includes `sign_in` at `0426_dpdp_proof_modes_erasure_tasks.sql:5`). No password fields or hashing anywhere (grep for argon/bcrypt: 0 hits). PR 55 invites: not on main. | Temp password, first-login password set, and terms acknowledgement: MISSING by design. Owner decision: keep passwordless (recommended) or add passwords. Revoke: `session.revoked_at` exists (`0417_dpdp_phase2_auth_tables.sql:19`), firm-admin revoke UI: UNVERIFIED. Fix if wanted: an RPC that sets `revoked_at` for a provisioned user, plus a button. Migration optional. |
| FR-4 Policy and Grievance Officer | PARTIAL | `notice_version` with version, released_on, effective_from/to, state (`0415:241-253`), so versions are archived with timestamps (DONE). `grievance_officer` with name, email, phone, address, `superseded_at` (`0415:187-199`). Public page table `public_page.slug` unique (`0415:325-332`). | Public route `/p/{slug}/dpdp-policy`: no route or function in repo (grep for `/p/` and `dpdp-policy` in functions and app: 0 hits). UNVERIFIED whether a host route exists outside the repo. Designation field on GO: MISSING (no column). PDF download of policy: MISSING (no PDF generator in notice path). Editable data-category inventory UI: UNVERIFIED. Fix: add `designation` column (migration); PDF and `/p/` route (edge function or static page). |
| FR-5 Consent forms | PARTIAL | `consent_campaign` (group, notice version, channel) at `0415:81-88`. `consent_token` with `expires_at` at `0415:101-110`. `consent_record` with `granted` boolean, `notice_version_id`, `recorded_at`, `withdrawn_at` at `0415:90-99`. | Form builder with mandatory elements (purpose, categories, retention, withdrawal right, GO link): UNVERIFIED. Form types EMPLOYEE/VENDOR/CUSTOMER: MISSING (`principal_group.label` is free text, `0415:318-323`). IP on submission record: MISSING (IP only inside sealed audit rows, `supabase/functions/_shared/audit/event.ts`). Explicit Declined and Accepted states: MISSING (only `granted` true/false). Consent token stored as plain `token` (not a hash): security concern, see P1-9. Fix: migration adding `form_type`, `ip`, `state` (or a view), plus builder UI. |
| FR-6 Stakeholder directory | MISSING (per-person) | `principal_group` has only `label` and `est_count` (`0415:318-323`). People live in `identity` and `identity_email` (`0415:~200-216`). | CSV upload: MISSING (no CSV import in `supabase/` or `dpdp-app/app`). Four fixed categories (Employees, Vendors, Third parties, Customers): MISSING. Department/tag and active flag: UNVERIFIED. Choose which groups get the weekly email: PARTIAL (`consent_campaign.group_id`). Fix: CSV import Edge Function with row validation, and migration adding `type`, `department`, `active` to `identity`. |
| FR-7 Weekly loop (Discover, Decide, Do) | PARTIAL / DIFFERENT | Discover is a Monday digest to firm members with magic-link buttons (`supabase/functions/dpdp-monday-email/`). Yes/No answers exist (`task_answer` yes/no at `0426:9`; `email_token_action` yes/no at `0426:5`). Do outcomes: `erasure_place_state` waiting/done/cannot/lawful_hold (`0426:6`). Exception: "stuck" reason (`dpdp-monday-email/render.ts:45-60`). Immutable record on completion: audit guard (see FR-9). | Recipient is the firm's own member, not a stakeholder (DIFFERENT-BY-DESIGN, owner to confirm). Decide actions: Delete Permanently, Transfer to Central Repository, Retain with Approved Safeguards, Request Clarification: MISSING as a set (no enum, no UI text match; grep "Transfer to", "Retain", "Request clarification": 0 hits). Deadline per decision: MISSING (rights `due_at` exists only on `rights_request`, `0415:363-375`). Remark or screenshot proof on Done: PARTIAL (`proof_mode` declare/fingerprint/hold, `0426`). "Unable/Need Help" escalation to Client Admin: PARTIAL ("stuck" plus owner escalation, `0606`). State machine "No Data, Closed Compliant": UNVERIFIED. Fix: decision enum migration plus UI; map Retain to `lawful_hold`/declare. |
| FR-8 Scheduler | PARTIAL | pg_cron jobs in `0606_dpdp_wo011_step4_timer.sql:995-1030`: `dpdp-monday-digest` at `30 0 * * 1` (Monday 06:00 IST) and `dpdp-legal-clocks` daily at `30 3 * * *` (09:00 IST). Legal clocks cover rights due within 10 days (`0606:551`). | Weekly run at 09:00 IST Monday: MISSING (06:00 IST). Pause weekly cycle per client: MISSING (partner pause exists only, `0674_dpdp_sales_partner_lifecycle.sql`). Manual test button: MISSING. T+48h reminder for pending Discover or Do: MISSING (48h exists only for AI-link drafts and sign-in links, `0695`). Soft-bounce tracking and up to 3 retries: MISSING (inbound classifies bounces, `dpdp-inbound-mail/README.md:110`, but outbound retries are only for `failed` rows, `dpdp-monday-email/README.md:58`). Rate limiting for outbound mail: UNVERIFIED (rate limit code is AI-link only). Fix: re-schedule cron (`cron.alter_job`), add `paused` flag, reminder job, and retry counter (migration plus Edge Function). |
| FR-9 Audit, dashboards, export | PARTIAL | Hash-chained `dpdp.audit_event` (`0731_dpdp_audit_trail.sql:65`, chain trigger `:231`). Guards refuse UPDATE/DELETE (`:257`) and TRUNCATE (`:270`). IP and user agent are sealed with AES-256-GCM (`_shared/audit/seal.ts:8,42`). Export event type exists (`download_export`). | Event names: DIFFERENT. Code uses `login, create, edit, delete, publish, consent, erasure, ...` (`event.ts:17-21`). BRD names POLICY_PUBLISHED, CONSENT_GIVEN, DISCOVER_SENT, DISCOVER_CONFIRMED, DECIDE_ISSUED, DO_COMPLETED: MISSING as names. Immutable with 365-day purge exception (`0731:20-21`) is DIFFERENT from "immutable". Client dashboard (response rate %, pending Decide, overdue Do): UNVERIFIED. Partner roll-up Green/Amber/Red: MISSING (only a red colour in `dpdp-monday-email/render.ts:646`). CSV evidence export: PARTIAL (CSV for AI-link reports, `dpdp-ai-link/README.md:37`; ledger CSV in `dpdp-pay/index.ts:367`, not an evidence pack). PDF evidence pack: MISSING. IST timestamps in UI: UNVERIFIED. |
| FR-10 Grievance and rights portal | PARTIAL (P2 in BRD phasing) | `grievance` table with `ref`, `officer_due_at`, `reviewer_due_at` (`0415:172-185`). `rights_request` with `ref`, `kind`, `due_at` (`0415:363-375`). Email intake with ticket ref, e.g. `G-2026-0042`, acknowledged "at once" (`dpdp-inbound-mail/README.md:38`). | Public web intake form linked from policy and consent forms: MISSING (intake is email only, `dpdp+grv@`). 30-day SLA default: MISSING (no interval in code; `officer_due_at` is set by caller). Legal clocks are 72h leak and 90-day rights (`dpdp-monday-email/index.ts:48`), which differ from the BRD's 30 days. SLA alerts in Client Admin: PARTIAL (clock notices). Types Grievance, Access, Correction, Erasure/withdrawal: `kind` is free text (enum UNVERIFIED). |

## 2. Non-functional requirements

| Requirement | Status | Evidence | Gap / note |
|---|---|---|---|
| TLS 1.3 in transit | UNVERIFIED | No TLS config in repo. | Check host (Vercel/Cloudflare/Supabase) outside repo. |
| AES-256 at rest | PARTIAL | App-level AES-256-GCM seal of personal audit values (`_shared/audit/seal.ts:8,42`). Database and storage at-rest encryption: UNVERIFIED (Supabase-managed). | Owner to confirm provider setting. |
| Argon2id or bcrypt | DIFFERENT-BY-DESIGN | No password storage (0 hits). | Only needed if passwords are added (owner decision). |
| Tokenised links: single-use or time-limited, signed, never sequential | PARTIAL | `email_token` stores `token_hash`, `expires_at`, `used_at` (`0426:12-22`). AI-link lifetimes 1, 2, 7, 30 days (`0695:41`). Consent link `consent_token` has `expires_at` but stores the token in plain text (`0415:101-110`). IDs: generation method UNVERIFIED. | Hash the consent token like `email_token` (P1-9). Confirm single-use on consent tokens. |
| India data residency | PARTIAL (repo claim only) | `dpdp-app/data/veridian-facts.yaml:196-200`: database in Mumbai, AWS ap-south-1. Same file `:187-205`: email via Resend (US company), sending domain `veridian-aios.com`. | Repo states Supabase is in India. Edge Function region, Resend, Vercel/Cloudflare: UNVERIFIED. Read-only; not checked live. |
| Minimalist UI, load < 2 s | UNVERIFIED | No measurement in files read (no test runs). | Owner or test run to measure. |
| SPF / DKIM / DMARC | PARTIAL | Operator drill for SPF, DKIM, DMARC verdicts (`dpdp-app/OPERATIONS.md:219, 224`). Inbound verdict parsing (`dpdp-inbound-mail/README.md:243-244`). Outbound alignment note (`_shared/mail-outbound.ts:74`). | DNS records themselves are not in the repo: UNVERIFIED. |
| 99.5% portal uptime, 99.9% job reliability | PARTIAL | Hourly outside-in site health check (`dpdp-app/OPERATIONS.md:335`, workflow `dpdp-site-health.yml`). | No job-reliability metric found: UNVERIFIED. |

## 3. DPDP Act mapping

| Section | Status | Evidence / gap |
|---|---|---|
| Sec 5 notice | PARTIAL | notice_version and public policy data model (`0415:241`). Public route: UNVERIFIED (P1-3). |
| Sec 6 consent | PARTIAL | consent_campaign, consent_record (`0415:81-99`). Gaps as in FR-5. |
| Sec 8 accuracy, erasure, storage limit | PARTIAL | erasure_place states and rights clock (`0426:6`, `0606:551`). Erasure decision set incomplete (FR-7). |
| Sec 8(5) safeguards | MISSING | "Retain with Approved Safeguards" action not present (grep: 0 hits). |
| Sec 8(10) and 13 grievance | PARTIAL | grievance table and email intake. Public portal and 30-day SLA missing (FR-10). |
| Accountability: immutable logs, evidence pack | PARTIAL | Hash chain and guards (FR-9). Evidence pack PDF MISSING. |

## 4. BRD terms the product names differently

| BRD term | Product term (repo) |
|---|---|
| Client company / Data Fiduciary | `organisation` (`0415:300`), `org_id` |
| Firm Admin / Client Admin | membership roles (`membership`) |
| Stakeholder | `identity` / membership (firm staff); no stakeholder directory |
| Stakeholder directory / group | `principal_group` (label only) |
| Data Principal | `rights_request` requester, `principal_group` |
| Policy | `notice_version` / public page |
| Grievance Officer | `grievance_officer` (same term) |
| Consent form | `consent_campaign` + `consent_token` |
| Discover email | Monday digest (`dpdp-monday-email`) |
| Decide actions | `task_answer` yes/no; `erasure_place_state` |
| Do with proof | `erasure_place`, `proof_mode` |
| Audit event | `dpdp.audit_event` (lowercase `event_type`), `dpdp.event` |
| Ticket ID | `grievance.ref`, `rights_request.ref` |
| Evidence pack | ProvePanel (UI; content UNVERIFIED), CSV exports |
| Partner roll-up | `partner`, panel tables (`0423`) |
| Scheduler | pg_cron jobs in `0606` |

## 5. Prioritised gaps

Phasing is from the BRD: P1 = core MVP (onboarding, client provisioning, policy plus GO, consent forms, stakeholder CSV, 09:00 IST loop, basic audit logs). P2 = public grievance portal with SLA alerts, PDF evidence packs, WhatsApp/SMS reminders, SSO/MFA.

### P1 (Phase 1 must-have)

1. **Weekly run time.** Monday digest runs at 06:00 IST (`0606:995-1005`). BRD says 09:00 IST. Owner decision needed. Fix: reschedule cron job `dpdp-monday-digest`. No schema change.
2. **Decide actions.** Add the four actions (Delete Permanently with deadline, Transfer to Central Repository, Retain with Approved Safeguards, Request Clarification). Needs owner decision on the mapping, a migration (enum and deadline column), and UI. Medium.
3. **Stakeholder directory and CSV upload.** Migration on `identity` (type, department, active). Edge Function for CSV import with validation. UI. Medium-large.
4. **Consent records.** Add form type (Employee, Vendor, Customer), IP, and explicit Accepted, Declined, Withdrawn state (migration or view). Builder must enforce mandatory elements (purpose, categories, retention, withdrawal, GO link). Medium.
5. **Reminder, retries, pause, manual test.** T+48h reminder job, soft-bounce retry counter (max 3), per-client `paused` flag, manual "Run test" trigger. Migration plus Edge Function plus UI. Medium.
6. **Policy: public route and PDF.** Confirm or build `/p/{slug}/dpdp-policy` and a downloadable PDF. Add `designation` to `grievance_officer`. Small-medium.
7. **Grievance SLA default.** Set default 30-day due date on new grievance (app code; no migration). Small. Public intake form is P2.
8. **Audit event names.** Map existing `event_type` values to POLICY_PUBLISHED, CONSENT_GIVEN, DISCOVER_SENT, DISCOVER_CONFIRMED, DECIDE_ISSUED, DO_COMPLETED. Mapping in code or a view; owner confirms names. Small.
9. **Consent token hygiene.** Store a hash of the consent token, not the token (as `email_token` does). Migration plus code. Small. Security priority.
10. **Revoke access for firm admin.** Set `session.revoked_at` for a provisioned user via an RPC, plus a button. Small-medium. Password reset is DIFFERENT-BY-DESIGN (owner decision).
11. **Client default schedule.** Per-client `schedule` column. Only if the owner keeps per-client scheduling in MVP. Small.
12. **Audit retention.** 365-day purge (`0731:20-21`) conflicts with "immutable". Owner decision on retention period. No code change until decided.
13. **Operational checks (not code).** Confirm SPF/DKIM/DMARC records for `veridian-aios.com`, TLS 1.3, and India residency for Edge Functions and Resend. Owner or ops to verify; UNVERIFIED in this review.

### P2 (later phases)

1. Public grievance portal with ticket ID, GO email at once, SLA tracking and alerts (FR-10; BRD P2). Medium-large.
2. PDF evidence pack (FR-9; BRD P2). Medium.
3. Partner roll-up Green/Amber/Red health (FR-9; not in BRD phase list; treat as P2). Medium.
4. WhatsApp and SMS reminders (BRD P2). Large (new channel).
5. SSO and MFA (BRD P2). Large.
6. Client dashboard metrics (response rate, pending Decide, overdue Do, active consents): UNVERIFIED; verify first, then P1 if missing.

## 6. Discrepancies to flag

- Registry `ops-register/checklists/CL-DPDP.csv` still records live version 0.2.2 (CL-DPDP-01), while main is 0.2.10 (CHANGELOG). The checklist is stale.
- CL-DPDP-14 says the `veridian-dpdp` copy repo is public. The review brief describes it as private. Visibility not verified here.
- The registry says the Discover email is weekly on Monday at 06:00 IST (repo), which matches the code but not the BRD.

## 7. Items not verified (UNVERIFIED, not DONE)

Firm ICAI/ICSI field, email verification UI flow, policy PDF, `/p/` route outside the repo, form builder contents, client dashboard metrics, IST display, TLS 1.3, DNS records, Edge Function region, page load time, job reliability, consent token single-use, and the content of the ProvePanel evidence view.

Read-only. No files changed in the repo, no database touched, no deploy, no merge.
