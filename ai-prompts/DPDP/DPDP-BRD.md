# DPDP Compliance & Data Hygiene Platform: BRD v1.0 (owner-supplied, condensed faithfully)
Multi-tenant B2B2B SaaS: Partner Firm (CA/CS/Audit) -> Client Company (Data Fiduciary) -> Stakeholders (tokenised email links) and Data Principals (public portal). Core loop "Discover, Decide, Do" weekly at 09:00 IST. Law: DPDP Act 2023.
Out of scope MVP: endpoint DLP agents, ERP connectors (SAP/Tally/Zoho), native mobile apps, payments/GST invoicing (Phase 2).

## Roles
Platform Super Admin; Firm Admin (self-register firm, create client workspaces, invite/share client logins, cross-client summary); Client Admin/DPO (policy, Grievance Officer, consent forms, stakeholder lists, Decide actions, reports); Stakeholder (no login, time-bound signed email links); Data Principal (public portal: consent, withdraw, grievance/erasure). Strict tenant isolation at DB layer.

## Functional requirements
FR-1 Firm onboarding: self-register (firm name, optional ICAI/ICSI no., admin name, email, mobile); email verification; dashboard of clients with status (Policy Published, Next 09:00 IST run, Open Tasks).
FR-2 Client provisioning: legal name, industry, primary contact, email; isolated tenant; default data categories by industry; default schedule.
FR-3 Credential sharing: one-time invite/magic link or temp credentials; first login sets permanent password, acknowledges terms; Firm Admin can reset password / revoke access for users it provisioned.
FR-4 Policy + Grievance Officer: title, version (v1.0), release date; GO name, designation, email, optional phone/address; editable data-category inventory (name, PAN, Aadhaar masked, email, mobile, bank, payroll, CCTV/biometric, IP/device logs); downloadable PDF + public link /p/{client-slug}/dpdp-policy; publishing a new version archives the old one with timestamps.
FR-5 Consent forms for EMPLOYEE, VENDOR, CUSTOMER; mandatory elements: purpose, data categories, retention period, right to withdraw, GO contact link; submission record: name/email, IST timestamp, IP, form version, action Accepted/Declined/Withdrawn.
FR-6 Stakeholder directory: add singly or CSV upload; categories Employees, Vendors, Third Parties, Customers; fields name, email, type, optional department/tag, active flag; choose which groups get the weekly email.
FR-7 Weekly loop. DISCOVER: every week (default Monday) 09:00 IST, email embeds policy data categories; recipient chooses Yes (checks data types + storage-location note) or No. DECIDE: Yes goes to Client Admin Pending Decisions; actions: Delete Permanently (deadline), Transfer to Central Repository, Retain with Approved Safeguards, Request Clarification; submit emails instruction at once. DO: stakeholder clicks secure link: Done (optional remark/screenshot proof) or Unable/Need Help (exception back to management); Done closes ticket and writes immutable audit entry. State machine: No Data -> Closed Compliant; Yes -> Decide -> Do -> Done closed; overdue/help -> escalated to Client Admin.
FR-8 Scheduler: reliable server-side 09:00 IST (UTC+5:30), rate limiting, bounce tracking, up to 3 retries for soft bounces, reminder at T+48h for pending Discover or Do, "Pause weekly cycle" per client, "Run manual test" button.
FR-9 Audit logs/dashboard/export: client view (weekly response rate %, pending Decide, overdue Do, active consents); partner roll-up with Green/Amber/Red health (policy freshness, closure rates); immutable audit trail of events POLICY_PUBLISHED, CONSENT_GIVEN, DISCOVER_SENT, DISCOVER_CONFIRMED, DECIDE_ISSUED, DO_COMPLETED with IST timestamp, actor, IP, version id; 1-click CSV/PDF Evidence Pack.
FR-10 Grievance and rights portal: public intake linked from policy and consent forms; types Grievance, Access/summary, Correction, Erasure/consent withdrawal; unique ticket ID, email to Grievance Officer at once, SLA tracking (default 30 days) in Client Admin portal.

## Non-functional
TLS 1.3 in transit, AES-256 at rest; Argon2id/bcrypt; tokenised email links single-use or time-limited (e.g. 7 days) signed, never sequential DB ids; data residency in India (Mumbai/Hyderabad); minimalist single-screen white UI, load < 2 s; SPF/DKIM/DMARC; 99.5% portal uptime, 99.9% scheduled job reliability.

## DPDP Act mapping
Sec 5 notice; Sec 6 consent; Sec 8 accuracy/erasure/storage limitation; Sec 8(5) safeguards; Sec 8(10) and 13 grievance redressal; accountability via immutable logs and evidence packs.

## Phases
P1 core MVP (onboarding, client provisioning, policy+GO, consent forms, stakeholder CSV, 09:00 IST loop, basic audit logs); P2 public grievance portal with SLA alerts, PDF evidence packs, WhatsApp/SMS reminders, SSO/MFA; P3 billing/GST, Razorpay, ERP/cloud integrations.
