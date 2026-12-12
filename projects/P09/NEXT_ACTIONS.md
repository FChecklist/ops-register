# P09 RajatSir next actions (12 Dec 2026)

Source: FLOWCHART-GAPS-2026-12-12.csv, product "5. RajatSir / Startup" (36 rows: R01-R26, S02-S22). Each row has one decision. "Owner" means only the owner can do it. Owner asks are in [BLOCKERS.md](BLOCKERS.md).

Status words: CLOSED (evidence now), TRACKED (already listed), NEW (step below), OWNER (owner decides or does it), N/A (not in scope for release 1).

| Box | Severity | Decision | Evidence or step id | Owner needed |
|---|---|---|---|---|
| R09 | Critical | CLOSED | Audits M1 and M2 PASS on e9a0fa1 (audit-M1/M2-e9a0fa1.md). Code is identical to live 067ecc4. Caveat: both audits came from one earlier session, not two different people. | No (owner may ask for a third audit) |
| R10 | Critical | CLOSED for release 1 | M1 and M2 raise no open major finding. Earlier audit findings were fixed in the release branch commits. Retention job still off (see S20): owner must accept that in writing. | Yes: accept in writing (B-6) |
| R14 | Critical | NEW S-P09-01 | Live version.json text still names b7ce5d11 as live. Live deployment is ca7eb05f (commit e9a0fa1). Fix text in patch 1.4.1 through the Actions build and wrangler route. | No |
| S12 | Critical | Recommended, owner confirms | Checkout stays closed for release 1. Live POST /api/checkout returns 410 (12 Dec). | Yes: confirm (B-1) |
| S13 | Critical | Recommended, owner decides | Recommended: payments only on IT Services, not here. Still open here: /api/verify and /api/webhook are live POST endpoints (not closed like checkout). Close them with 410 (S-P09-02). | Yes: keys decision (B-2) |
| S18 | Critical | OWNER | Live Pages project holds RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET and PAY_SERVICE_KEY (names only, `wrangler pages secret list`, 12 Dec). Owner moves or removes them. | Yes (B-2) |
| R01 | Major | CLOSED | /terms, /privacy and /pricing return 200. Footer links to /terms and /privacy are in the live home page HTML (12 Dec). | No |
| R02 | Major | OWNER | Privacy notice must match the stored fields. | Yes (B-7) |
| R03 | Major | CLOSED | CI run 48936239505 on build/p09-e9a0fa1-ci (code identical to live 067ecc4): install, production build, tests: all steps success. Exact test counts not captured from the CI log. | No |
| R04 | Major | CLOSED | Type check step added to the workflow (commit eb90385); run 48941967787: type check, build and tests all success. | No |
| R15 | Major | NEW (docs) | Registry rows for startup.rajatsir.com updated in this docs PR (VERSIONS, version-history, releases, tests). Closes when PR merges. | No |
| R20 | Major | OWNER | Release branch (release/1.4.0-startupcoach-2026-12-10) is not on a default branch yet: approve the merge. | Yes (B-8) |
| R22 | Major | OWNER | Owner names the watcher and the tool. | Yes (B-9) |
| S02 | Major | OWNER | Owner reads the offer on the page against the product. | Yes (B-10) |
| S03 | Major | OWNER | One live free booking, run by the owner (not by this session). | Yes (B-3) |
| S04 | Major | OWNER | Owner decides to keep own e-mail code sign-in and approves one live code test. Browser check 12 Dec: Turnstile loads on the e-mail step (not submitted). | Yes (B-3) |
| S05 | Major | CLOSED | Full test suite ran in CI on e9a0fa1 (48936239505, tests step success). Booking code unchanged from live. | No |
| S06 | Major | OWNER | BOOKING_MAIL_LIVE is unset. Owner switches it on only for a test. | Yes (B-4) |
| S07 | Major | OWNER | Depends on S06: owner runs one live mail test. | Yes (B-4) |
| S09 | Major | OWNER | Owner accepts the release-1 process (owner reads the booking in the database or e-mail). Build of a read-back page is later work. | Yes (B-5) |
| S10 | Major | OWNER | Owner tests the erase SQL once on a test row. | Yes (B-11) |
| S19 | Major | NEW S-P09-02 | Open POST writes already rate limited: auth/start (429), auth/verify (attempt lock), booking (429), enquiry (429), owner retention (key). Not limited: legacy /api/verify and /api/webhook. Close both with 410 (same patch 1.4.1). | No |
| S21 | Major | PARTLY, NEW S-P09-03 | Secret-pattern scan of e9a0fa1 (git grep for live keys and private key blocks): no hits. Personal data in logs not checked yet. | No |
| S22 | Major | OWNER | Owner sets the grievance inbox and runs one test mail. | Yes (B-12) |
| R05 | Minor | NEW S-P09-04 (partly owner) | Live console shows one CSP error: a Cloudflare Web Analytics beacon is blocked. No functional impact. Owner can turn off the beacon in the Cloudflare dashboard, or accept it. | Yes (B-13) |
| R06 | Minor | OWNER | Owner tests main pages on phone mobile data. | Yes (B-14) |
| R07 | Minor | OWNER | Owner or tester runs a manual keyboard and screen-reader check on the forms. | Yes (B-14) |
| R08 | Minor | OWNER | Owner confirms no user count is promised. | Yes (B-14) |
| R23 | Minor | NEW S-P09-05 (draft) | Support steps drafted below (for owner review, no promise of times). | Owner reviews the draft |
| R24 | Minor | NEW S-P09-05 (draft) | Short sign-in guide drafted below. | Owner reviews the draft |
| R26 | Minor | DONE here | Open issues with priorities: table below. | No |
| S08 | Minor | NEW S-P09-06 | Test a failed booking and confirm typed data is kept (browser, no real submit). | No |
| S15 | Minor | CLOSED | Live POST /api/checkout returns 410 (12 Dec). | No |
| S16 | Minor | N/A | No credits in release 1 (payments off). | No |
| S17 | Minor | N/A | No invoices in release 1 (payments off). | No |
| S20 | Minor | OWNER | Retention job is not scheduled. Owner decides when to switch it on. | Yes (B-6) |

## New steps (no owner needed)

| Step | What | Done when |
|---|---|---|
| S-P09-01 | Fix the live version text (names ca7eb05f and e9a0fa1). Patch 1.4.1, text only. | Two audits PASS on the patch commit; CI green; wrangler deploy; live version.json checked. |
| S-P09-02 | Close /api/verify and /api/webhook with 410 (like checkout). Add tests. | Tests green; live POST returns 410; patch 1.4.1 (same release as S-P09-01). |
| S-P09-03 | Personal-data scan: logs and error messages in functions/ (no e-mail or phone written to logs). | Scan result recorded with file paths; fix any hit. |
| S-P09-04 | Turnstile widget check on the live form after each deploy (repeat of the 12 Dec check). | Recorded in CURRENT_STATUS.md. |
| S-P09-05 | Draft support steps and a sign-in guide for owner review. | Drafts in the docs PR below. |
| S-P09-06 | Failed-booking test: client-side error keeps typed data (no real submit). | Browser evidence recorded. |

### Support steps (draft for owner review, no timing promised)
1. The person writes to the grievance or info address, or to WhatsApp from the footer.
2. The owner replies from the same address. Mark: reply time to be confirmed by the owner.
3. For deletion or data requests: the owner uses the erase SQL (see S10) and confirms in writing.

### Sign-in guide (draft)
1. Enter your e-mail in "First, verify your e-mail" and press "E-mail me the code".
2. Type the 6-digit code from the e-mail, or press the sign-in link in it.
3. Pick a day and time, then fill in name, mobile and e-mail.
4. No payment is taken on this page. The office confirms by e-mail.

## Open issues list (priority order, R26)

1. Critical: owner decides payment keys (B-2) and confirms checkout closed (B-1).
2. Critical: patch 1.4.1 with version text and legacy endpoints closed (S-P09-01, S-P09-02).
3. Major: owner live free booking and one mail test (B-3, B-4).
4. Major: owner accepts open risks in writing (B-6).
5. Minor: console beacon (B-13), phone and accessibility checks (B-14), user guide review.
