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

## Step 2: the 43 NO and 38 LATER steps (12 Dec 2026, classification)

Source: the RajatSir 100-step file (S-C2 notes). Each step gets one decision. NOT APPLICABLE means the step belongs to a shared console, a credits system or payments, which this site does not have.

| Step | Was | Question (short) | Decision | Evidence or owner item |
|---|---|---|---|---|
| 1 | NO | Every public entry (startup / startupcoach / rajatsir.com) has one clear sign-in link to t | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 2 | NO | Signing in from each entry lands on the same Startup console? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 3 | LATER | No product page keeps its own separate login or password store? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 4 | LATER | One account works for every module without signing up twice? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 5 | LATER | Sign-out ends the session for all modules? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 6 | LATER | An expired session returns to the Startup console sign-in, then back to the same page? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 7 | LATER | Opening any module address while signed out shows no data? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 8 | LATER | A user sees only their own organisation's data (cross-account test)? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 9 | NO | Roles are checked on the server, not only hidden in the screen? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 10 | NO | Failed and repeated sign-ins are rate limited? | YES | Sign-in starts are limited per address and per IP; code checks are limited per e-mail (5 tries) and per IP (30 an hour, patch 1.4.2). tests/auth.test.ts. |
| 11 | LATER | Sign-in works on a real phone and on a laptop? | OWNER | Phone, mobile-data speed and keyboard or screen-reader checks need a person with a phone (B-14). |
| 12 | LATER | The login and console wiring is written down in the repo docs? | YES | Wiring documented: docs/technical/COMPONENT_WIRING_MAP.md (rajatsir-site PR 13). |
| 13 | LATER | Public site: is reachable from the Startup console menu? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 14 | LATER | Public site: uses the Startup console identity (no second sign-in)? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 15 | NO | Public site: the main user journey works end to end? | OWNER | Live end-to-end walk needs one real booking or enquiry by the owner (B-3, B-4). |
| 16 | LATER | Public site: the server rejects missing or bad input? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 17 | LATER | Public site: permission is checked on every write? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 18 | LATER | Public site: saved data is read back correctly in the Startup console? | NOT APPLICABLE | Read-back in the Startup console is not part of this site. Owner process: the owner reads bookings in the database (B-5). |
| 19 | LATER | Public site: errors show a plain message and do not lose typed data? | NEW S-P09-06 | Typed details kept after a failed booking: needs a browser test that submits invalid input; owner approves that test. A rejected request stores nothing. |
| 20 | LATER | Public site: an automated test covers the main journey and passes? | PARTLY | Unit tests cover booking, enquiry and sign-in (tests/booking.test.ts, enquiry.test.ts, auth.test.ts; CI green). No automated end-to-end journey test runs in CI (the e2e/ folder is not run). Owner decides whether to add it (B-22). |
| 21 | LATER | Public site: works on a phone screen? | OWNER | Phone, mobile-data speed and keyboard or screen-reader checks need a person with a phone (B-14). |
| 22 | NO | Booking: is reachable from the Startup console menu? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 23 | LATER | Booking: uses the Startup console identity (no second sign-in)? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 24 | NO | Booking: the main user journey works end to end? | OWNER | Live end-to-end walk needs one real booking or enquiry by the owner (B-3, B-4). |
| 26 | NO | Booking: permission is checked on every write? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 27 | NO | Booking: saved data is read back correctly in the Startup console? | NOT APPLICABLE | Read-back in the Startup console is not part of this site. Owner process: the owner reads bookings in the database (B-5). |
| 28 | NO | Booking: errors show a plain message and do not lose typed data? | NEW S-P09-06 | Typed details kept after a failed booking: needs a browser test that submits invalid input; owner approves that test. A rejected request stores nothing. |
| 30 | NO | Booking: works on a phone screen? | OWNER | Phone, mobile-data speed and keyboard or screen-reader checks need a person with a phone (B-14). |
| 31 | LATER | Booking mail: is reachable from the Startup console menu? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 32 | LATER | Booking mail: uses the Startup console identity (no second sign-in)? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 33 | NO | Booking mail: the main user journey works end to end? | OWNER | Live end-to-end walk needs one real booking or enquiry by the owner (B-3, B-4). |
| 34 | NO | Booking mail: the server rejects missing or bad input? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 35 | NO | Booking mail: permission is checked on every write? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 36 | LATER | Booking mail: saved data is read back correctly in the Startup console? | NOT APPLICABLE | Read-back in the Startup console is not part of this site. Owner process: the owner reads bookings in the database (B-5). |
| 37 | NO | Booking mail: errors show a plain message and do not lose typed data? | NEW S-P09-06 | Typed details kept after a failed booking: needs a browser test that submits invalid input; owner approves that test. A rejected request stores nothing. |
| 38 | NO | Booking mail: an automated test covers the main journey and passes? | PARTLY | Unit tests cover booking, enquiry and sign-in (tests/booking.test.ts, enquiry.test.ts, auth.test.ts; CI green). No automated end-to-end journey test runs in CI (the e2e/ folder is not run). Owner decides whether to add it (B-22). |
| 39 | LATER | Coach site: is reachable from the Startup console menu? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 40 | LATER | Coach site: uses the Startup console identity (no second sign-in)? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 41 | NO | Coach site: the main user journey works end to end? | OWNER | Live end-to-end walk needs one real booking or enquiry by the owner (B-3, B-4). |
| 42 | NO | Coach site: the server rejects missing or bad input? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 43 | NO | Coach site: permission is checked on every write? | YES | Server checks the session and input on every write: booking and enquiry need a verified e-mail session (functions/_lib/booking.ts:133, enquiry.ts:41); owner routes need the key. Tests in CI 48946573039 and on 1.4.2 head fb00cca. |
| 44 | LATER | Coach site: saved data is read back correctly in the Startup console? | NOT APPLICABLE | Read-back in the Startup console is not part of this site. Owner process: the owner reads bookings in the database (B-5). |
| 45 | NO | Coach site: errors show a plain message and do not lose typed data? | NEW S-P09-06 | Typed details kept after a failed booking: needs a browser test that submits invalid input; owner approves that test. A rejected request stores nothing. |
| 46 | NO | Coach site: an automated test covers the main journey and passes? | PARTLY | Unit tests cover booking, enquiry and sign-in (tests/booking.test.ts, enquiry.test.ts, auth.test.ts; CI green). No automated end-to-end journey test runs in CI (the e2e/ folder is not run). Owner decides whether to add it (B-22). |
| 47 | LATER | The Startup console shows the Moneypenny Credits balance of the signed-in account? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 48 | LATER | Buying credits starts from the Startup console? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 49 | LATER | Moneypenny creates the order and sends it to IT Services by Rajat Agarwal? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 50 | NO | IT Services is the only payee that opens Razorpay? | OWNER | Razorpay keys are still in the Pages project (names only: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET). Owner moves or removes them (B-2). |
| 51 | NO | No product repo or page holds a Razorpay key? | OWNER | Razorpay keys are still in the Pages project (names only: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET). Owner moves or removes them (B-2). |
| 53 | LATER | A verified payment adds credits exactly once (replayed webhook test)? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 54 | LATER | A failed or cancelled payment adds no credits? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 55 | LATER | Spending credits deducts exactly once per purchase or use? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 56 | LATER | Not enough credits blocks the action with a clear message? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 57 | LATER | The server decides the price; a changed price in the browser is refused? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 58 | LATER | India (Rs) and outside-India (US$) prices and credits cannot be mixed? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 59 | LATER | Each payment has a transaction ID visible to the user and in the ledger? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 60 | LATER | An invoice is issued for each verified payment and reaches the user? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 61 | LATER | Cancellation returns credits as the published terms say? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 62 | LATER | Ledger totals match Razorpay and IT Services records (reconciliation run)? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 63 | LATER | Exchange rate is fresh or the order is refused? | NOT APPLICABLE | Standalone coach site: no shared Startup console, no Moneypenny credits, no payment on the site (routes closed 410, patch 1.4.1). Owner confirms (B-18). |
| 65 | NO | Terms page is live and linked on every page? | YES | Terms link present on every live page (/, /pricing, /terms, /legal-position, /privacy, /thank-you, /offline, /404), checked 12 Dec 2026. |
| 66 | NO | Privacy page lists exactly what is stored? | OWNER | Privacy notice must list the hashed IP stored with a booking: draft sentence in BLOCKERS B-16 (RS-11). Owner approves the sentence; the session does not change the page. |
| 69 | NO | No secret is in the repository or the built files (scan evidence)? | YES | Secret scan on 1.4.1 and 1.4.2 head: no live key or token in tracked files (docs/quality/SCAN-1.4.1.md). |
| 70 | NO | No personal data is in logs or in any public repository? | YES | No console calls in server code; stored personal fields listed in the wiring map; sign-in log keeps hashes only (scan doc). |
| 71 | NO | The 139 mark is on every page and e-mail? | PARTLY | 139 mark on every live page (checked 12 Dec). Not on the e-mails. Owner decides whether mails carry it (B-19). |
| 74 | NO | Rate limits protect every open (no sign-in) write? | YES after 1.4.2 deploy | Every open write is limited: booking, enquiry, sign-in start and code check (1.4.2 added the code-check limit, S19). Logout writes nothing; owner routes use the key. |
| 75 | NO | Full test suite passes in CI on the release commit? | YES on CI | Full test suite and type check pass on the 1.4.2 head fb00cca (CI run 48951704818). The deployed commit is that head. |
| 76 | NO | Type check and build pass on the release commit? | YES on CI | Full test suite and type check pass on the 1.4.2 head fb00cca (CI run 48951704818). The deployed commit is that head. |
| 77 | NO | Browser console shows no errors on the main pages? | OWNER | One console error: Cloudflare Web Analytics beacon blocked by CSP. Owner turns it off or accepts (B-13). |
| 78 | NO | Main pages load in under 3 seconds on mobile data? | OWNER | Phone, mobile-data speed and keyboard or screen-reader checks need a person with a phone (B-14). |
| 79 | NO | Keyboard and screen-reader basics pass on forms? | OWNER | Phone, mobile-data speed and keyboard or screen-reader checks need a person with a phone (B-14). |
| 80 | LATER | Load test at the promised number of users passes (or no number is promised)? | OWNER | No user number is promised on the site; owner confirms (B-14). |
| 81 | NO | A second independent audit gives PASS on the release commit? | YES for 1.4.1; 1.4.2 pending | Audits A3 and B3 PASS on 1.4.1 (bfca2fb). Audits A5 and B5 on 1.4.2 head fb00cca: recorded in audits.csv when they report. |
| 82 | NO | All major audit findings are fixed or accepted by the owner in writing? | OWNER | Open audit findings are fixed in code. The accepted risks (retention job off, RS-11 wording) need the owner in writing (B-6). |
| 86 | NO | Live /version.json shows the released version and commit? | PARTLY | Live /version.json shows 1.4.1 and the release date. It names the previous deployment, not the commit (a file cannot name its own commit). Owner decides whether commit ids should be shown (B-20). |
| 87 | NO | ops-register VERSIONS, releases and version-history rows match live? | YES | ops-register rows for 1.4.1 are merged (PR 94). |
| 92 | NO | Release branch is merged to the default branch (live code = main)? | OWNER | Release branch is not on a default branch yet: owner approves the merge (B-8). |
| 93 | NO | Every address in scope answers 200 over HTTPS after deploy? | PARTLY | startupcoach and startup answer 200 over HTTPS. The apex and www addresses answer 301 to startup. Owner accepts the redirects as "answering" (B-21). |
| 95 | NO | Support steps for the first customer are written? | DRAFT | docs/SUPPORT.md written (rajatsir-site PR 14). Owner approves before use (B-17). |
| 96 | NO | A short user guide exists for sign-in and the main task? | DRAFT | docs/USER_GUIDE.md written (rajatsir-site PR 14). Owner approves the wording (B-17). |
| 98 | NO | Open issues list is published to the owner with priorities? | YES | Open issues list with priorities: projects/P09/NEXT_ACTIONS.md (merged). |

## Added 13 Dec 2026: ChatGPT portfolio audit actions (see portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md)
- P09-A: add a route smoke list to the release check (booking, sign-in, mail routes) so a deploy without Pages Functions is caught; consolidate duplicate status entries.
- P09-B: owner: one real free booking, retention wording, payment secret removal from the product project.

- SEC-1 (13 Dec 2026, containment queue): close the legacy /api/verify and /api/webhook POST endpoints with 410 like checkout (step S-P09-02, VERIFIED still live code in rajatsir-site functions/api/verify.js and webhook.js); tests first; no deploy until gated. P09 security work is ordered before Vastu. See portfolio/PLAN-OF-ACTION-FOR-CHATGPT-REVIEW-2026-12-13.md section 2A.

## 14 Dec 2026: no-product scope (owner answer)

| Step | What | Owner needed |
|---|---|---|
| N-1 | Prepare copy PR (no price, fee, GST, Razorpay or payment path) using the approved wording from B-25 to B-27. Copy only, no legal text published without approval. | Wording (B-25 to B-27) |
| N-2 | Repo cleanup: remove the dormant payment code paths in src (BookingForm.tsx and payframe.ts, Home.tsx price lines) in a separate PR, after tests. | No |
| N-3 | Remove the three Razorpay secret names from the Pages project (B-23). Then re-run the before/after check: /api/verify, /api/webhook, /api/checkout POST 410, GET 404. | Yes (dashboard, B-23) |
| N-4 | Free booking: owner runs one real booking (B-24) only if B-28 says keep. | Yes |
