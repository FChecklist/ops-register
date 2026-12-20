# DPDP-REV-1: Is DPDP complete? Firm and customer features review

Reviewer: DPDP-REV-1 (read-only). Date: 2026-12-20. Project P07 DPDP (Veridian, dpdp.veridian-aios.com).
Scope: static review of FChecklist/veridian-dpdp (main), FChecklist/compliance-tracker (main, incl. dpdp-app/ and src/ Next app, drizzle/ migrations). Item 7 (public policy page per customer) added by coordinator.

## 0. What was and was not done

- No merge, push, deploy, email, signup on the live site, live form entry, or database write. No bun/node tests run.
- Clone not made: C: had 1.7 GB free (under the 2 GB rule). Repos read with gh api and tarball streams (read only, no extraction). Scratch copies are in C:/Users/Dell/AppData/Local/Temp/claude/972e491d8bc6c3ad/790b200d-f456-4b98-a8d7-f8f9af120725/scratchpad/ (large tarball copies deleted at the end).
- Live HTTP: GET only on /, /version.json, /api/status/health (allowed list). No other live page was requested.
- Live database: read-only Supabase tools only (list projects, list migrations, list tables with row counts, security advisors). No SQL write. Row counts come from list_tables (estimates); a SELECT count(*) would confirm.
- Secrets: none printed. Only env/secret names were seen in code, none recorded here.
- GitHub code search was rate limited, so the search was done over full tarball contents instead.

## 1. Two codebases, which one is live

FACT
- Live site: /version.json = 0.2.10, released 2026-12-17 (dpdp-app/public/version.json in veridian-dpdp). /api/status/health = {"ok":true,"version":"0.2.10"}. Home title: "VERIDIAN · VERy INDIAN — DPDP Compliance Management Software for India".
- Live app = static Vite SPA in veridian-dpdp dpdp-app/ (src/App.tsx, src/lib/client.ts). It talks to Supabase directly: supabase-js auth (signInWithOtp / verifyOtp, App.tsx:289-303) and public.dpdp_* RPCs (src/lib/api.ts). Pages Functions in dpdp-app/functions/ cover only visit, telemetry, mode, status/health and console sign-in. No firm/customer API routes exist there.
- Supabase project for DPDP: pcrjmlpuqsbocqfwoxod ("verdian-ai", schema dpdp) per registry dossier/dpdp.md and PROJECTS.json.
- A second implementation exists: the Next.js app in compliance-tracker at src/app/api/dpdp/* and src/app/dpdp/* with services in src/lib/services/dpdp-*.ts and drizzle ORM over the dpdp schema. Its own sign-in is an emailed magic link (dpdp-auth-service.ts), not Supabase OTP.
- Nothing in the fetched evidence shows the Next app is deployed to dpdp.veridian-aios.com. GUESS: it is not deployed (the live static bundle has no /api/dpdp routes; the Pages functions folder has none). Owner to confirm.
- Registry says the product source of truth is veridian-dpdp (CURRENT_STATUS.md). The registry also still says console migrations 0001/0002 "NOT APPLIED", but the live migration list contains dpdp_console_0001_roles and dpdp_console_0002_signin_tables (20261213). The registry is stale on this point.

Consequence: the review below uses the Supabase RPC path as the live path, and the Next path as parallel/unshipped code.

## 2. Requirement verdicts

### R1. A CA / audit firm can register: BUILT (live path), 0 live accounts

FACT (code)
- dpdp.account table with account_type in ('firm','institution'), professional_body (ICAI/ICSI/ICMAI/other), registration_no, verification_status ('pending' ...). drizzle/0734_dpdp_account_opening_plans_billing.sql (plan and account tables, approx. lines 55-110, 540-640).
- dpdp_open_account(...) validates account type, professional body, registration number format (3-40 chars, [A-Za-z0-9/ ._-]), billing email format, referral and attribution. drizzle/0734 line 519; latest signature drizzle/0748_dpdp_terms_acceptance.sql line 165 (terms version and acceptance added); drizzle/0735 line 1120.
- Owner-only verification: a pending-firms list RPC (name not verified, drizzle/0734 ~lines 890-911) and dpdp_owner_verify_firm(p_org_id, p_decision in verified|rejected) gated by dpdp__is_platform_admin(). drizzle/0734 lines 890-925 (verify at 913).
- Plan gating: dpdp.plan.requires_verified (drizzle/0734 approx. line 68).
- UI: dpdp-app/src/components/Screens.tsx:233-234 (OPENING_FIRM_FIELDS incl. city, GSTIN, clients estimate, contact); calls rpc in dpdp-app/src/lib/api.ts.
- Next path (parallel): createDpdpOrganisation with extraCapabilities 'advisor' (src/lib/services/dpdp-organisation-service.ts ~lines 51-74), no registration number check.

FACT (live DB, list_tables): dpdp.account = 0 rows; dpdp.account_client = 0; dpdp.organisation shown as 0 (estimate). Migrations 20261006110000 dpdp_account_opening_plans_billing, 20261013134626 dpdp_terms_acceptance_0748, 20261102091535 dpdp_pricing_trial_pack_and_per_client_0755 are applied.

Tests (names, not run): dpdp-account-billing.pglite.test.ts (src/lib/services/); dpdp-partner-lifecycle.pglite.test.ts; dpdp-partner-payout-encrypted.pglite.test.ts; dpdp-partner-email.test.ts; org-direct.test.ts (veridian-dpdp dpdp-app/src/lib).

Gaps
- Registration number is format-checked only. No ICAI/ICSI/ICMAI lookup, no evidence upload column found (GUESS: verification is by eye from a note). Major, S-M.
- Two firm models exist (Supabase account row vs Next organisation.advisor capability). Drift risk. Minor, M to unify.
- No firm has registered on live yet (0 rows). Feature is untested with real use.

Verdict: BUILT in code and deployed DB. Severity of gaps: Major (verification depth). Effort to finish: S.

### R2. A firm can create its customers and share the DPDP process with them: PARTLY

Creation: BUILT (Supabase path)
- dpdp_create_client_org(p_name, p_product, p_owner_email, p_firm_org_id): drizzle/0755_dpdp_pricing_trial_pack_and_per_client.sql lines 647-690. Checks caller is an active member of the firm account (42501 if not), checks plan client cap, inserts dpdp.account_client(client_org_id, firm_org_id), logs client_added event.
- Core creation: dpdp__create_client_org_core (originally dpdp_create_client_org, drizzle/0609_dpdp_wo011_step5_rpc.sql lines 275-350, renamed in drizzle/0734 line 831). Creates organisation with unique slug, adds the caller as a 'staff' membership (joined_via created), names CAPARTNER obligations to the caller, and if p_owner_email is given inserts an 'owner' membership with joined_via 'invited' and can_sign = true.
- Next path: nameDpdpRelationship (dpdp-organisation-service.ts ~lines 277-345) creates a counterpart org and invites counterpartEmail as level 'owner' with state 'pending'.

Sharing: PARTLY
- Email invite at creation: the SQL creates the owner membership but does not send mail. Whether the app sends an invite mail is not visible in the reviewed code (GUESS: relies on a manual message or a mail function; BLOCKERS item 6 says mail edge functions need an owner deploy).
- Invite link: dpdp_my_org_invite_link (drizzle/0657 lines 59-100) creates one 8-character code per org (32-char alphabet, about 1.1e12 values) and stores it in dpdp.org_invite. It is never expired or rotated in the reviewed code. dpdp_join_org_via_invite (drizzle/0657 lines 115-156) lets any signed-in user whose JWT email is non-empty join the org as level 'staff' with state default 'active' and joined_via 'invited'. No owner approval, no expiry, no use limit, no revoke found.

Gaps
- CRITICAL: permanent, unapproved invite code grants staff access to a customer's full DPDP (obligations, notes, breach and rights records) to anyone who has the code. Fix: expiry, single-use or limited-use codes, owner approval (pending state), revoke RPC, audit event. Effort S (expiry and approval) to M.
- MAJOR: firm-supplied owner email becomes an ACTIVE owner with can_sign = true at creation, with no confirmation by the owner. The firm controls who holds the customer's signing authority. Fix: owner-confirm step before can_sign; owner-set-up flow (WO-010 setUpByMembershipId / ownerConfirmedAt exists in the Next schema and comments but the Supabase path does not use it in the code I read). M.
- MAJOR: the firm's staff membership stays on every client org it creates (drizzle/0609 insert at the caller membership). Client cannot see or remove firm staff through reviewed code; no handover. Revocation RPC not verified for owners. M.
- MAJOR: Next path invites counterpart as 'owner' pending, but no code in reviewed services moves a membership from pending to active. Invited staff and counterpart owner cannot sign in there (verifyDpdpMagicLink only accepts state 'active', dpdp-auth-service.ts ~lines 108-148). Applies only if the Next app is deployed. Major (if deployed).
- The shared process is the same org data. No separate firm-to-customer view for the customer's own record that is shared with the firm (no consent/transparency record found).

Tests (names): dpdp-account-billing.pglite.test.ts (client cap and plan); dpdp-rls-hardening.pglite.test.ts (RLS policies); dpdp-auth-service.test.ts ("requesting a link creates an identity..."; spent-token reuse B1). No test found for dpdp_join_org_via_invite or invite-link expiry (gap in tests).

Verdict: PARTLY. Severity: Critical (open invite code). Effort: S for the invite fix, M for owner confirmation and firm-staff handover, total M.

### R3. A firm can manage the DPDP audit and process for several customers at once: PARTLY

BUILT
- dpdp_my_clients() (drizzle/0612_dpdp_wo010_my_clients_stage_fix.sql lines 20-60): for the caller's active memberships returns per client: org id, name, product, caSub (partner/manager), done/total counts, a plain-English stage (whereItIs), data locations, ownerConfirmedAt. No client PII beyond the org name and owner-confirm timestamps.
- Per-client drill-down: dpdp__caller_membership(p_org_id) (drizzle/0604 line 51) restricts to active memberships; dpdp_my_page, dpdp_mark_done, dpdp_assign_person, dpdp_mark_not_applicable, dpdp_org_history all take p_org_id. Cross-firm access is blocked by this check (FACT).
- UI: dpdp-app/src/components/CaClients.tsx (260 lines, "ported from src/app/dpdp/(app)/ca-clients/"); dpdp-app/src/components/FirmDashboard.tsx (30 lines, thin).

Gaps
- No firm-wide bulk actions (assign or close across clients). Not found in RPC list. Major for "several customers at once", M.
- Firm-level audit view across clients: RPC names dpdp_audit_* exist in the live migration list (dpdp_audit_trail, audit_ai_read, etc.) but their scope is not verified here. Unverified.
- "Auditor" as a relationship (dpdp.relationship kind 'audits', assertDpdpRelationship in dpdp-organisation-service.ts ~229-275) exists only in the Next path. Unverified in Supabase path.
- Next listCaClientOrgs reads dpdp.membership and obligations with a documented RLS workaround (dpdp-organisation-service.ts ~109-170). Fragile; Minor.

Tests: no test name found specifically for dpdp_my_clients in the fetched list. Gap.

Verdict: PARTLY. Severity: Major. Effort: M.

### R4. A customer of a firm can manage its own DPDP: BUILT (with gaps)

BUILT
- Sign-in: Supabase OTP (App.tsx:289-303; client.ts). Session RPCs: dpdp_my_page (src/lib/api.ts line 39), dpdp_mark_done, dpdp_assign_person, dpdp_set_due_date, dpdp_add_note, dpdp_org_history, dpdp_my_billing, dpdp_my_org_invite_link, dpdp_my_referral_code.
- Privacy process RPCs present in the live migration list and called from the app: dpdp_icp_register, dpdp_icp_save_item, dpdp_icp_prove_overview, dpdp_icp_evidence_add/withdraw, dpdp_icp_breach_log/update, dpdp_icp_request_log/close, dpdp_icp_erasure_log/close (api.ts lines 120-205). The live migration list has 20261114042238 dpdp_icp_identify_classify_0761, 20261114042254 dpdp_icp_prove_0762, 20261114042307 dpdp_icp_monday_block_0763.
- Rights/grievance and consent surfaces exist in the live app (named in ai-os audits and CL-DPDP rows; not re-verified here).

Gaps
- The dpdp_icp_* function SQL is not in either repo archive I searched (only the TS callers and mock files, icp-mock.ts). Live migrations are applied, so the live DB has functions whose SQL is not under version control (drift, Major). Owner/dev to export definitions. S.
- Anonymous execution: advisor WARN anon_security_definer_function_executable lists 9 dpdp SECURITY DEFINER functions callable by role anon (dpdp_apply_email_action, dpdp_consent_withdraw, dpdp_parent_consent, dpdp_parent_consent_preview, and 5 more). They are token-scoped by design, but token validation was not read in this review. Major until verified. S.
- The 0721 hardening comment claims the Next app never queries dpdp tables; the Next services do (drizzle ORM db.query.dpdp*). Documentation drift, Minor.
- Live checklist CL-DPDP has no rows for firm/customer features (CA registration, client creation, invite, public page). Evidence gap, Minor.

Tests (names): e2e/role-todo-view.spec.ts, e2e/step5-by-role.spec.ts, e2e/agent-by-role.spec.ts, e2e/my-data.spec.ts, e2e/erasure-mock.spec.ts (veridian-dpdp dpdp-app/e2e); mock-client.test.ts, org-direct.test.ts (dpdp-app/src/lib). These are UI/mock tests; the RPC SQL is not covered in the reviewed names.

Verdict: BUILT (live path). Severity: Major (drift and anon token RPCs). Effort: S-M.

### Item 7 (coordinator): customer public policy page: NOT BUILT on live; PARTLY in unshipped Next code

Field check (8 requested fields):
| Field | Present in data model | Shown on any page | Where |
|---|---|---|---|
| Company name | yes (organisation.name) | yes (Next /g page) | Next: src/app/dpdp/g/[slug]/page.tsx:15 |
| CIN | NO | NO | not in organisation or account tables (only facts file, which forbids it, see below) |
| GST number | yes, as account_profile.gstin (drizzle/0735 lines 807-809, 955, 999) | NO | not rendered |
| DPDP policy | yes, notice_version.body_text (drizzle/0725, Next schema lines 15207-15221) | NO | not rendered |
| Version number and date | yes, notice_version.version and released_on | NO | not rendered |
| Grievance officer name | yes (grievance_officer, Next; dpo_name in account_profile, Supabase) | yes (Next page line 21) | src/app/dpdp/g/[slug]/page.tsx:21 |
| Grievance email | yes (grievance_officer.email; dpo_email) | yes (Next) | same |
| Who approved | yes, notice_version.approved_by | NO | not rendered |

Present vs missing: 5 of 8 are in data (name, GST, policy, version/date, approver, DPO name/email, grievance email; CIN missing). 2 of 8 shown on the Next page (name, grievance officer name and email). CIN is absent from all org data.

Who edits: owner only (src/app/api/dpdp/public-page/publish/route.ts line 9). Approval step: none. Publish is immediate (governance service line 47-61, is_live true). Draft, pending review, unpublish: none found (grep for unpublish returns nothing; isLive boolean only). Version history of the page: none (only events).

How published: Next URL /dpdp/g/<slug> and JSON /api/dpdp/g/<slug>. The slug is slugify(org.name) (governance service lines 40-42, 52), unique in the DB. Not /<firm>/<customer>/webpage.

Verification: verifiedVia is taken from the request body and defaults to "document" (publish route line 12). No GST, CIN or domain check is performed. Impersonation risk: any owner can publish a page under any name they type, labelled as verified by "document".

Live state: dpdp.public_page 0 rows; dpdp.grievance_officer 0 rows (list_tables). Live static site has no /g/ route (PUBLIC_PAGES list in the veridian-dpdp bundle has no /g/). So nothing is live.

Tests: dpdp-public-surface.test.ts only checks noindex on private paths. No test checks page content, publish approval, or slug uniqueness behaviour for this page.

Gaps and severity:
- CRITICAL: no approval, self-declared verification, CIN/GST can be shown about a customer without the customer's sign-off. Publish before approval must be blocked.
- MAJOR: no draft/unpublish/version record on the page; policy content not linked.
- MAJOR: indexing. The Next page sets no robots metadata (FACT in page file). If the host indexes /g/, customer company name and officer email go public. Owner decision needed on noindex.
- MAJOR: CIN not in any model; no source/verification field.
- MINOR: slug from name, first publisher wins, collisions only fail.

(a) Routing and URL pattern: /<firmid>/<customerid>/webpage would need:
- Cloudflare Pages dynamic route (dpdp-app/functions/[firm]/[customer]/webpage.ts) or a rewrite. Pages Functions exist only for /api, /ai, /_analytics paths today.
- Add the page to scripts/check-public-surface.mjs PUBLIC_PAGES/SITEMAP lists (the checks fail any served page not listed, e.g. src/lib/public-surface.mjs). Sitemap and robots need the change.
- The two-doors check (scripts/check-two-doors.mjs) and noindex rules in dpdp-public-surface.ts must treat it as public.
- Ids in URL leak: the Supabase org ids are 32-hex UUIDs (drizzle/0609 uses replace(gen_random_uuid())) and the Next ids are cuid. Both are non-sequential, but they reveal the firm and customer relationship and the internal id, and they are permanent. Recommend an opaque, revocable public slug or token (e.g. 16+ random base32 chars, stored separately, rotatable), never the internal ids.
- Customer pointing its website to us: use a CNAME on a customer subdomain to the Pages host, or a link from their site. Do not iframe (clickjacking and content injection). Needs owner decision.

(b) States: draft / approve / publish / unpublish: NOT present. Only isLive boolean.

(c) Minimal design (GUESS for effort):
1. Owner decision on field list, consent record, and noindex (S).
2. Migration: public_page_version table (draft, pending_review, published, unpublished; content snapshot with CIN/GST and source/verified_by, policy version id, approved_by, approved_at, opaque token). RLS on. (M)
3. RPCs: request_publish, approve (by a second person or the customer owner, not the drafter), unpublish, all write an event. (M)
4. Render route with noindex and the opaque token URL; sitemap excluded. (S-M)
5. UI in customer and firm screens (M).
6. Tests: approval gate, token not guessable, unpublish 404, no CIN/GST without source, RLS. (M)
7. Registry and checklist rows (S).
Overall: L.

(d) Risks: guessable or derived ids (above); indexing; impersonation (self-declared verification); CIN/GST accuracy (no source check; a wrong GSTIN publishes someone else's registration); liability for text: the policy text belongs to the customer and must be approved by them; the page should carry a "published by" and "approved by" record and disclaimer. Owner decision. The seller-entity tests (src/lib/seller-entity.test.ts, company-footer.test.ts, facts.test.ts) forbid CIN/GSTIN text for the seller; any customer CIN/GST page must not reuse those strings or those tests will fail when they walk the app folder.

## 3. Data isolation: answers

- Can firm A see firm B's customers? NO by reviewed code. dpdp_my_clients and dpdp__caller_membership return only caller memberships (FACT). Next path: RLS on organisation is relationship-scoped (drizzle/0415 lines 528-545). Exception: any signed-in user with a leaked invite code joins a customer org as staff (CRITICAL, R2).
- Can a customer see another customer? NO by reviewed code (same membership check). A customer owner sees only its org. Exception: the firm staff membership on the client org gives the firm full access to that client (intended, but not disclosed by the product as far as code shows).
- Can a firm create an org whose owner is a third party? YES, by design of dpdp_create_client_org p_owner_email (active owner, can_sign true, no confirmation) (MAJOR).
- Anonymous callers: 9 SECURITY DEFINER RPCs executable by anon (advisor). Token validation not verified (MAJOR until read).
- Name-based org lookup in Next nameDpdpRelationship (dpdp-organisation-service.ts ~lines 298-305): relies on RLS to avoid matching another tenant's org. Minor.

## 4. Live status vs code

- Live version 0.2.10 = dpdp-app/public/version.json in veridian-dpdp (FACT). Code version of Next app: not established.
- CL-DPDP-RELEASE-0.2.10 says live from main 59c3fa9, PR 52 e1d1f38, CI 1312 pass (FACT from checklist). Not re-verified against the tarball head.
- Checklist rows for R1-R4 and item 7: NONE (FACT). Add rows.
- Registry CURRENT_STATUS.md: "Live build match: not proven" (FACT). Not resolved here.

## 5. Owner-dependent steps

- Mail: dpdp edge functions deploy for mail changes is OWNER-ONLY (registry BLOCKERS.md item 6). Affects any invite or owner mail.
- Repo visibility: veridian-dpdp made private (DEC-P07-002); PR 7/8 and PR 41/42 still open (CURRENT_STATUS.md). Release path for any fix needs owner decision.
- Auto-deploy: merging dpdp-app/** to main deploys automatically (CL-DPDP-11). Any fix to the invite or public page deploys on merge. Read rollback id first.
- DB migrations: any fix needs a new migration on live project pcrjmlpuqsbocqfwoxod (owner pre-approval per migration header convention). No migration is pending in the reviewed repo.
- Firm verification: platform owner queue (dpdp_owner_verify_firm) needs a human.

## 6. Gap list (severity)

| ID | Severity | Gap | Where |
|---|---|---|---|
| G1 | Critical | Permanent unapproved invite code gives staff access to a customer org | drizzle/0657 lines 59-156 |
| G2 | Critical | Public page publishes CIN/GST/name with no approval; verification self-declared | Next governance-service.ts 44-61; publish route line 12; no CIN in model |
| G3 | Major | Firm-typed owner email is active owner with can_sign at creation, no confirmation | drizzle/0609 (core) |
| G4 | Major | Firm staff remain members of client org, no customer-side handover | drizzle/0609 |
| G5 | Major | 9 anon-executable SECURITY DEFINER token RPCs; token validation unverified | live advisor WARN |
| G6 | Major | dpdp_icp_* function SQL not in repo; live drift | live migration list vs repo |
| G7 | Major | Multi-client bulk actions absent; audit view scope unverified | drizzle/0612; CaClients.tsx |
| G8 | Major | Next path: pending invites never activated (if Next deployed) | dpdp-auth-service.ts 108-148; organisation-service |
| G9 | Major | Public page: no draft, approval, unpublish or version; indexing unknown | Next governance; public_page table |
| G10 | Major | Registration number format-only verification | drizzle/0734 ~519-575 |
| G11 | Minor | Two implementations (Supabase vs Next), docs drift | 0721 comment vs Next services |
| G12 | Minor | No checklist rows for R1-R4 and item 7; registry stale on console migrations | CL-DPDP.csv; CURRENT_STATUS.md |

## 7. Verdict table

| Item | Verdict | Evidence (short) | Gaps | Effort |
|---|---|---|---|---|
| 1. Firm registers | BUILT (0 live accounts) | drizzle/0734 dpdp_open_account l.519, verify l.913; dpdp.account | Format-only reg no, no evidence check, two models | S |
| 2. Firm creates customers and shares | PARTLY | drizzle/0755 l.647-690; 0609 core; 0657 invite | G1 Critical, G3, G4, G8 | M |
| 3. Firm manages several customers | PARTLY | drizzle/0612 my_clients; CaClients.tsx; 0604 caller_membership | G7 bulk, audit scope unverified | M |
| 4. Customer manages own DPDP | BUILT (with gaps) | OTP App.tsx 289-303; api.ts 39-205; dpdp_icp_* live migrations 0761-0763 | G5, G6, G11 | S-M |
| 7. Customer public policy page | NOT BUILT (live); PARTLY unshipped Next | Next governance 40-70; page g/[slug]; public_page 0 rows | G2, G9, CIN absent, routing | L |

Test names: see sections 2.1-2.4 and 2.7. No test run.

Next action suggested (no fixes applied): 1) expire or own-approve the invite code (G1); 2) owner-confirm before can_sign (G3); 3) block public publish until approval and drop self-declared verification (G2); 4) read token validation in the 9 anon RPCs (G5); 5) export dpdp_icp_* definitions into the repo (G6).
