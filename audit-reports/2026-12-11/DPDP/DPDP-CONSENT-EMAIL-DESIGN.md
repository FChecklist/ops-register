# DPDP consent and DPDP email: design (11 Dec 2026). PRIVATE. Design only, nothing built.

## 1. Roles (three levels)
- L1 CA firm: our direct customer. Runs the account and sets up its companies. Admin of its own companies; no access to a company's personal data unless the company grants it.
- L2 Company (the CA firm's customer): the data fiduciary. Owns its policy, grievance officer, complaints email, people lists and consent records.
- L3 The company's people: employees, vendors, users, customers, parents of children. They give consent or receive email.
- Us: the platform. Processor for L2. We do not own the data and do not contact people except through the company's own sending.

## 2. Shared core (built once, used by both modules)
- Tenant: one per L2 company, with its CA firm link. Every row carries tenant_id. Queries are tenant-scoped; no cross-tenant read path.
- Notice profile (versioned): company name, policy text or link, grievance officer name and role, complaints email, purposes list, data items, retention, sharing. A change creates a new version.
- Person (per tenant): contact details, category (customer, vendor, employee, user, parent, child), guardian link where needed. One person record for email and consent.
- Consent record: person, purpose, answer (yes/no), notice version, timestamp, channel, masked network and device identifiers. Withdrawal sets a new record; history is kept.
- Suppression: person-level and purpose-level. Set by withdrawal, by an email opt-out, or by a bounce. Checked before every send.
- Send log and limits: every send with its message id, status, and the tenant. One daily send limit per tenant and per platform.
- Audit log: every consent action, every notice change, every send, every export and deletion. Append-only.

## 3. DPDP consent module (dpdpconsent)
- Consent link per person per notice version, opened in the existing /p/ consent page.
- Shows the notice profile at the top: policy, grievance officer, complaints email, purposes, data items, retention, sharing.
- Two separate purposes by default: (a) to give the information; (b) to share the data with the company. Each has its own Yes and No. No pre-ticked box; Yes and No are equal choices.
- Children: guardian step (existing), verifiable parental consent. Under-18 handling per DPDP rules; lawyer to confirm.
- Withdrawal: same link, a "withdraw" choice, effective at once; the company is told; the suppression list is updated.
- Employees: consent is probably not the right basis. Default to a notice-only route (no consent asked) until a lawyer confirms the basis. OWNER DECISION.

## 4. DPDP email module (dpdpemail)
- Sends from the company's name and sender address (verified domain or company-approved sender). The footer carries the grievance officer and complaints email from the notice profile.
- Every message can link to the consent page and to a withdraw link (one click, no login).
- Recipient lists come from the company (upload or the people list). No scraping, no purchased lists.
- Checks before send: suppression, opt-out, bounce list, daily limit, template contains the required footer. A send without the footer is refused.
- Real sends to real people: each campaign needs the owner's yes under our rules until the module is proven. Test sends go to test addresses only.

## 5. Access and screens
- CA firm admin: create companies, set the notice profile, see status counts (consented, pending, withdrawn), send-count totals. No personal data by default.
- Company admin/officer: see people and consent records for their company; export; handle requests (access, correction, erasure, grievance); set the notice.
- Company staff: send email from templates; view status per campaign.
- Requests: an access, correction or erasure request creates a ticket for the company officer, with a deadline shown. Erasure removes personal data and keeps the minimal audit record.

## 6. Data and retention (to confirm with lawyer)
- Consent records: kept while the purpose is active, then for a fixed period after withdrawal (proposal: 3 years) to show accountability. OWNER DECISION.
- Email logs: keep delivery status only; drop message bodies after a fixed period.
- Erasure request: delete person record and personal fields; keep the consent-history count and the audit entry with no identifiers.
- Backups: scheduled deletion; no restore of erased people.

## 7. Security
- Tenant isolation tested in CI with two tenants. Row-level scoping on every table.
- Personal fields encrypted at rest; keys per tenant (existing PII pattern to reuse).
- Links are signed and expire; no personal data in URLs.
- Audit log is append-only.

## 8. Phases
- P1 (design sign-off): this document, the spec in the DPDP repo, lawyer review of consent and employee basis.
- P2: shared core, schema and tenant tests (needs owner yes for database changes).
- P3: dpdpconsent on the shared core, with notice profile and withdrawal.
- P4: dpdpemail on the shared core, footer and withdraw link, test sends only.
- P5: owner-approved first live company, real sends only after a yes.

## 9. Acceptance tests (sketch)
- A person of tenant A cannot read tenant B's data (API and page).
- A withdrawn person receives no email and no new consent request.
- An email without the grievance footer is refused.
- Changing the notice creates a new version and asks again.
- A pre-ticked box is absent (page test).
- Erasure removes personal fields and keeps the minimal audit entry.

## 10. Owner decisions needed
1. Choice style: Yes and No (proposed) versus a single consent button.
2. Employees: consent or notice-only.
3. Who sees personal data: company only (proposed).
4. Retention periods for consent records and email logs.
5. Billing: CA firm pays for all its companies, or each company pays.
6. Database changes for the shared core: yes or no.
7. Lawyer review of the consent text, the employee basis, children's consent, and retention.

## 11. Risks
- Legal: wording and basis must be lawyer-reviewed before any real use.
- Sending: a bad list or a missing footer harms the company and us; the send checks above are mandatory.
- Scope: two modules on one core; keep the core small and test it first.
