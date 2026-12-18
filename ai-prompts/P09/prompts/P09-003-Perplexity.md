> ROUND 2, ASSIGNED TO PERPLEXITY AFTER GITHUB COPILOT REFUSED (2026-12-18 05:13 UTC, GitHub UTC). In round 1 some AIs could open only this one file and not the links inside it. So this version carries the registry evidence INSIDE this file and lists RAW file links for the code. If a link still does not open, say exactly which one, and judge only from what is inside this file. Do not invent anything you could not read.

# SELF-CONTAINED PROMPT P09-003 for Perplexity: Startup coach site (Rajat Sir) (P09)

PROMPT ID: P09-003
STORED AT: ai-prompts/P09/prompts/P09-003-Perplexity.md
YOUR REPLY WILL BE STORED AT: ai-prompts/P09/replies/P09-003-R-Perplexity.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 04:58 UTC. Its GitHub commit time is the official issue time. You cannot see a clock, so copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.

## THE FIVE QUESTIONS
- WHAT: act as a senior auditor, a senior tester and a senior developer, each independently. Tell the owner where we are going wrong and where we are going right in Startup coach site (Rajat Sir). Do a desk-check smoke test (not a real test) to find gaps.
- WHERE: only the files and pages listed below. Nothing else.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of P09 and then Phase 2 (commercial release: payments, legal, real-money tests). The owner is not a coder: be plain.
- WITH WHOM: alone. Do not read other AIs' replies. The project manager (Claude) will check each of your claims against the code. You are not the final judge.
- WHEN: answer in one reply. Order: 1 read, 2 desk-check, 3 findings, 4 what is right, 5 suggestions.

## OBJECTIVE OF THIS PRODUCT
A simple website where a visitor verifies an email, books a call or sends an enquiry, gets honest confirmation, and the owner is notified.

## TARGET AUDIENCE
Founders and startup teams who want to read the content, book a call with Rajat Sir and send an enquiry.

## WORK COMPLETED (as written by the project manager: check it, do not trust it)
Live version 1.4.5 per the registry. Booking, enquiry and email check exist. Deletion and retention run by hand until the retention job is proven.

## WORK TO BE DONE
Owner mail sender and one live booking, deletion test, consent checkbox and adult confirmation, payment secret names check, analytics blocked by the security policy, a full walkthrough.

## WHERE TO READ (all public GitHub unless stated)
Repos:
  - https://github.com/FChecklist/startup-coach-site  (startup-coach-site)
  - https://github.com/FChecklist/rajatsir-site  (rajatsir-site)
Registry files for this product (ops-register, branch master):
  - https://github.com/FChecklist/ops-register/blob/master/projects/P09/CURRENT_STATUS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P09/KNOWN_ISSUES.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P09/NEXT_ACTIONS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P09/BLOCKERS.md
Also read: https://github.com/FChecklist/ops-register/blob/master/ai-prompts/GUARDRAILS.md , VERSIONS.csv, tests.csv, audits.csv, PROJECTS.json in the same repo.
Live pages (open them if you can; say if you cannot):
  - https://startup.rajatsir.com/version.json

## RULES (full text in GUARDRAILS.md)
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file or page) or GUESS (you did not). Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you actually saw the output. 'Smoke test' here means a desk-check on paper: walk each screen and flow in the code and pages and say where it would break. It is not a real test.
- Do not read the replies/ folders. You must judge on your own.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name the file and line, not the value.
- No legal wording for the product. Say 'draft for the owner and a lawyer'.
- Your suggestions and code patches are leads only. Nothing you write is merged or deployed without CI and two independent audits.

## YOUR TASKS
1. As SENIOR AUDITOR: check the claims above against the repos and registry files. List what is right and what is wrong.
2. As SENIOR TESTER: for each main screen and flow, walk through it on paper. Look for: data shown but not saved, errors swallowed, false 'success' messages, double-submit, reload losing data, two tabs, offline, slow or failed server, wrong maths, wrong money. List the gaps.
3. As SENIOR DEVELOPER: read the code that does each flow. Point to the exact file and line where a flaw lives. You may write a small patch or a test inside the reply as text.
4. SIMPLICITY CHECK: for each main screen say pass or fail on: one clear main action; plain words (no jargon); an error tells the user what to do next; a first-time user can finish the main task alone.
5. List what to cut, freeze or defer so Phase 1 finishes sooner, and what the owner must decide.

## HOW TO REPLY (use exactly this format, one reply)
Line 1: PROMPT ID: P09-003
Line 2: AI: Perplexity | Model/version you are | Issue time copied: 2026-12-18 04:58 UTC | Your time: <UTC, AI-stated, unverified>
Then:
A. VERDICT: ten lines at most.
B. WHAT IS RIGHT: bullets.
C. FINDINGS: a table with columns: Finding ID (P09-003-F01, F02...), UTC time, Role (Auditor/Tester/Developer), File path or URL, Version or commit (if known), VERIFIED or GUESS, Severity (Critical / Major / Minor), Note (plain words).
D. SIMPLICITY CHECK: table of screen, pass/fail, why.
E. CUT / FREEZE / DEFER and OWNER DECISIONS.
F. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. Everything else is Minor.


## EVIDENCE COPIED INTO THIS FILE (registry files, cut at 6000 characters each)

### FILE projects/P09/CURRENT_STATUS.md
```
# P09 RajatSir current status (updated 12 Dec 2026, 11:10 IST)

| Item | Status | Evidence |
|---|---|---|
| Live before this deploy | Pages deployment **b7ce5d11-a11d-4841-832c-acd3f3427ca5** (commit 067ecc4, version text "built, awaiting audit and deploy") | `npx wrangler@3 pages deployment list --project-name rajat-agarwal-startup-coach`, 12 Dec |
| **Rollback for this deploy** | **b7ce5d11** (recorded before deploy) | same |
| Release commit | e9a0fa1 (1.4.0, docs-only change over live code) | git |
| Audits on e9a0fa1 | M1 PASS, M2 PASS (audit-M1-e9a0fa1.md, audit-M2-e9a0fa1.md) | side-session notes |
| Build and tests | CI run 48936239505 on build/p09-e9a0fa1-ci, head 1dd7660 (adds only .github/workflows/p09-build.yml): install, production build with the public site key, tests: all steps success | GitHub Actions |
| Built output | pushed to branch build/p09-dist-e9a0fa1 (commit 4d265a9), version 1.4.0 | git |
| Deploy | **DONE 12 Dec 2026 ~11:00 IST, then re-deployed 11:20 IST (see incident)**: `wrangler@3 pages deploy` of the CI dist to project rajat-agarwal-startup-coach, branch main. New Pages deployment **4ec6c6f2-...** (commit label e9a0fa1). Rollback still b7ce5d11. | `pages deployment list` shows 4ec6c6f2 at top |
| **Incident 12 Dec 11:20 IST (fixed)** | Deployment 4ec6c6f2 had no Pages Functions (deployed from dist outside the repo root): /api/booking and /api/auth/me returned 404 live, so the booking calendar showed "could not be loaded". Fixed by redeploying the same dist from the repo root: **ca7eb05f**, production now (commit label e9a0fa1). Functions match b7ce5d11: /api/booking GET 200 (POST 422), /api/checkout POST 410, /api/auth/me GET 200. Rule for next deploys: always run wrangler from the repo root. | curl + wrangler list |
| Browser check of booking form (12 Dec, no submit) | Calendar renders (days and slots). The e-mail sign-in gate (First, verify your e-mail) loads Turnstile after a click on its field: api.js loaded, challenge request carries site key 0x4AAAAAAFiTu9xUGtM1IkZi; widget is interaction-only (not visible until needed). Console: a Cloudflare beacon script is blocked by CSP (harmless, no fix made). Nothing submitted. | browser tools |
| Live checks | startupcoach.rajatsir.com/ 200, /legal-position 200, /llms.txt 200, startup.rajatsir.com 200, www 301 to startup. version.json 1.4.0. Live islands chunk byte-identical to the CI dist; contains the site key, the Turnstile script URL and the render call. Not done: a real browser click through the booking form; Gate R. | curl, 12 Dec |
| Booking mail, payment, retention | still OFF (not changed by this deploy) | |
| Checklist CL-RAJATSIR | not yet re-scored | |
| Proven | 0 points | |
| USB status (12 Dec) | Not started in the product repo. Waiting for the governance session to merge the USB policy and templates into ops-register; then docs/technical and docs/quality in rajatsir-site (COMPONENT_REGISTER, COMPONENT_WIRING_MAP, FILE_PATH_REGISTER, SCREEN_REGISTER, REQUIREMENT_TRACEABILITY_MATRIX). | Coordinator message 12 Dec |

| Proven | 0 points | |

USB status: five documents written (rajatsir-site PR 13, not yet merged). They link to the registry and the code; no existing document was rewritten.
| **1.4.2 deployed (12 Dec 2026)** | Pages deployment **09c0bc4c** from repo root, commit 131dd62 (branch fix/p09-s19-verify-ip-limit). Rollback target **97ca550b** (1.4.1). Checked: /api/verify, /api/webhook, /api/checkout POST 410 and GET 404; /api/booking GET 200; /api/auth/me GET 200; /version.json 1.4.2; pages 200; islands chunk carries the site key; browser: calendar 32 days; Turnstile script and challenge with the site key load on the verify step; nothing submitted. | 12 Dec 2026 |

## Owner answer 14 Dec 2026: no product

- Proof Forge is PARKED. RajatSir is now a simple website without any product: no product, no price, no fee or GST statement, no payment path, no checkout.
- Live site as of 14 Dec: 1.4.2 (09c0bc4c), rollback 97ca550b. The live pages still show the 1st discussion price (Rs 1,972), fee and GST lines and Razorpay wording. Removing them needs approved wording (see BLOCKERS B-25 to B-27). No live page was changed.
- Free booking form: still in place (name, mobile, e-mail, purpose, day and slot; stored in D1; mail only if the switch is on). Owner to confirm if still wanted (BLOCKERS B-28).
- B-23 (remove the three Razorpay names from the Pages project) stays an owner step.
- Copy-only PRs: rajatsir-site#19 (e-mail error text, no company-e-mail example); startup-coach-site#3 (README contact line replaced by a link to the live site footer; patch tool example removed). Repo PR 18 (410 no-outside-call test) kept separate.

```

### FILE projects/P09/KNOWN_ISSUES.md
```
# P09 known issues (14 Dec 2026)

| # | Issue | Where | Impact | Plan |
|---|---|---|---|---|
| 1 | Live pages still show the 1st discussion price Rs 1,972, fee and GST lines, and Razorpay wording | /, /pricing, /terms, /legal-position, /privacy, /thank-you, /llms.txt (see NEXT_ACTIONS N-1) | Visitors see a price and payment wording the owner has now dropped | B-25 to B-27 |
| 2 | The three Razorpay secret names still exist in the Pages project (no code reads them) | Pages project settings | Unused secrets | B-23 (owner) |
| 3 | Dormant payment code still in src (BookingForm.tsx, payframe.ts, Home.tsx) | src/ | Not on the live path; risk of confusion | N-2 |
| 4 | Console error: Cloudflare Web Analytics beacon blocked by CSP | live pages, browser console | No functional impact | B-13 (owner) |
| 5 | Retention job off: the 365-day deletion promise is not kept until switched on | /privacy, /terms | Data kept longer than stated | DEC-OWN-026 (accepted) |
| 6 | No automated end-to-end journey test in CI | CI | Journey regressions not caught by CI | B-22 (later) |
| 7 | Sign-in mail sender defaults to a veridian-aios.com address (no MAIL_FROM set) | functions/_lib/mail.ts | Brand mismatch on sign-in mail | B-15 (owner setting) |
| 8 | Audit session ids for 1.4.1 and 1.4.2 not recorded | audits.csv | Audit trail incomplete | marked unverified; PR 230 |
```

### FILE projects/P09/NEXT_ACTIONS.md
```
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
| S-P09-02 | Close /api/verify and /api/webhook with 410 (like checkout). Add tests. | Tests green; live POST returns 410; patch 1.4.1 (same releas ...[cut here; full file at the URL]
```

### FILE projects/P09/BLOCKERS.md
```
# P09 blockers and owner asks

Updated 12 Dec 2026 by the P09 session. Each ask is one line. Owner decides; the session does not change secrets, DNS, mail or payments.

| # | Owner ask (one line) | Why | Status |
|---|---|---|---|
| B-1 | Confirm checkout stays closed for release 1 (recommended). | S12 | Open |
| B-2 | Decide the payment keys: recommended is payments only on IT Services. Then move or remove RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET and PAY_SERVICE_KEY from the product's Pages project, per the IT Services rule. | S13, S18 | Open |
| B-3 | Approve one live free booking run (you make it, not the session). Also decide to keep the own e-mail code sign-in (S04). | S03, S04 | Open |
| B-4 | Switch BOOKING_MAIL_LIVE on for one test, check one confirmation mail arrives, then say yes or no to keeping it on. | S06, S07 | Open |
| B-5 | Accept the release-1 process: you read each booking yourself (no read-back page yet). | S09 | Open |
| B-6 | Accept in writing the open risks: retention job not scheduled (S20), and the earlier audit findings closed as recorded (R10). | R10, S20 | Open |
| B-7 | Check the privacy notice against the stored fields (names, mobile, e-mail, time). | R02 | Open |
| B-8 | Approve the merge of the release branch to a default branch (rajatsir-site has none yet). | R20 | Open |
| B-9 | Name the person and the tool that watch errors and uptime. | R22 | Open |
| B-10 | Read the offer on the page against the product and confirm the wording. | S02 | Open |
| B-11 | Test the erase SQL once on a test row (not a real person). | S10 | Open |
| B-12 | Set the grievance inbox and run one test mail to it. | S22 | Open |
| B-13 | Turn off the Cloudflare Web Analytics beacon in the dashboard, or accept the one blocked console message (R05). | R05 | Open |
| B-14 | Test the main pages on phone mobile data and do a manual keyboard and screen-reader check on the forms; confirm no user count is promised. | R06, R07, R08 | Open |

Other items already in this file before 12 Dec: the 100-step owner items (9) are not in this repo.
| B-15 | Confirm the sender for sign-in codes. Today the sign-in mail is sent from coaching@veridian-aios.com (default in functions/_lib/mail.ts, no MAIL_FROM secret set). Set MAIL_FROM to a rajatsir.com sender, or accept the default. | Sign-in mail brand (docs/technical/COMPONENT_WIRING_MAP.md step 5) | Open |
| B-16 | Approve this sentence for the privacy notice (RS-11), to be added by the owner-approved patch. Draft: "When you book, we keep your name, mobile number, e-mail address, the purpose you give and the time you choose, for up to 365 days after your discussion. We also keep a one-way code made from your internet address (not the address itself), which changes every day; it is kept with your booking to limit repeated requests." Note: the 365-day deletion job is still off (B-6), so the sentence is only true once the owner switches the job on. | RS-11 (66) | Open |
| B-17 | Approve or change the two drafts before the site uses them: docs/SUPPORT.md and docs/USER_GUIDE.md (rajatsir-site PR 14). | steps 95, 96 | Open |
| B-18 | Confirm that the Startup console, Moneypenny credits and payments are not part of this site, so the 60 related steps are NOT APPLICABLE (list in NEXT_ACTIONS step 2). | 81 steps | Open |
| B-19 | Decide whether the e-mails (sign-in code, booking confirmation, owner alert) carry the 139 mark. Today only the pages do. | 71 | Open |
| B-20 | Decide whether /version.json should show a commit id. A file cannot name its own commit, so the id would be the previous deployment's commit only. | 86 | Open |
| B-21 | Accept the apex and www redirects (301 to startup) as meeting "answers 200", or ask for them to serve the page directly. | 93 | Open |
| B-22 | Decide whether to add an automated end-to-end test of the whole booking journey to CI (the e2e folder exists, not run). | 20, 38, 46 | Open |

## Status after the 13 Dec owner relay

Decided and recorded as DEC-OWN-022 to 034 (DECISION_REGISTER): B-1, B-2 (decision only), B-5, B-6, B-8, B-13 (decision only), B-15 (decision only), B-18, B-19, B-20, B-21, B-22 (later).

Still open, need the owner (not done by the session):
- B-2 and B-15 and B-13: the Cloudflare or Pages settings changes themselves (keys, MAIL_FROM, beacon).
- B-16 (RS-11): approve the wording of the privacy sentence. Proposed: "When you book, we keep your name, mobile number, e-mail address, the purpose you give and the time you choose, for up to 365 days after your discussion. We also keep a one-way code made from your internet address (not the address itself), which changes every day; it is kept with your booking to limit repeated requests." Note: the 365-day job is still off (DEC-OWN-026).
- B-17: wording of docs/SUPPORT.md and docs/USER_GUIDE.md (drafts in rajatsir-site PR 14).
- B-3, B-4, B-7: live booking and mail tests, and the privacy check (live actions).
- B-9: name the person and tool who watch errors.
- B-10: read the offer on the page.
- B-11, B-12: erase test on a test row, and the grievance inbox test mail (database writes and mail sends).
- B-14: phone and screen-reader checks (a person with a phone).

## Owner steps approved in chat 13 Dec (to be done by the owner in the dashboard; the session does not change secrets)

B-23 Remove three unused Razorpay names from the Pages project `rajat-agarwal-startup-coach` (names only, never values):
1. Open the Cloudflare dashboard, Workers & Pages, click `rajat-agarwal-startup-coach`.
2. Settings, then Environment variables (Production). Find `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`. Use Delete on each (the screen labels may differ slightly; delete only these three).
3. Save. Keep `PAY_SERVICE_KEY` (the owner ledger summary to IT Services needs it).
Before/after check the session runs afterwards: POST `/api/verify`, `/api/webhook`, `/api/checkout` must still return 410 and GET 404; `/api/booking` GET must return 200 ...[cut here; full file at the URL]
```

## CODE LINKS (raw, open each one)
- repo https://github.com/FChecklist/rajatsir-site (branch master). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/rajatsir-site/master/CHANGELOG.md
  - https://raw.githubusercontent.com/FChecklist/rajatsir-site/master/README.md
  - https://raw.githubusercontent.com/FChecklist/rajatsir-site/master/package.json
  - https://raw.githubusercontent.com/FChecklist/rajatsir-site/master/src/main.tsx
  - https://raw.githubusercontent.com/FChecklist/rajatsir-site/master/src/components/CallBooking.tsx
  - https://raw.githubusercontent.com/FChecklist/rajatsir-site/master/functions/_lib/booking.ts
  - https://raw.githubusercontent.com/FChecklist/rajatsir-site/master/src/shared/booking.ts
- repo https://github.com/FChecklist/startup-coach-site (branch master). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/startup-coach-site/master/README.md
  - https://raw.githubusercontent.com/FChecklist/startup-coach-site/master/src/index.html
  - https://raw.githubusercontent.com/FChecklist/startup-coach-site/master/src/app.js
