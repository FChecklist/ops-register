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
Before/after check the session runs afterwards: POST `/api/verify`, `/api/webhook`, `/api/checkout` must still return 410 and GET 404; `/api/booking` GET must return 200.

B-24 Free booking (owner's own real run, once): on https://startupcoach.rajatsir.com/#book pick a day and slot, verify your e-mail with the code, fill the details and press the book button. Nothing is paid. Expect the confirmation text on the page; no confirmation e-mail is sent while the mail switch is off (DEC-OWN-024 decision is still open: the switch `BOOKING_MAIL_LIVE` stays unset until the owner decides).

Code change needed for the free booking: none. The path is free and tested (stored with no payment; `mailed` false while the switch is off; tests/booking.test.ts covers it).

## Owner answers 14 Dec 2026 and the new asks

| # | Ask | Recommended | Status |
|---|---|---|---|
| B-25 | Remove the 1st discussion price and fee lines from the live pages (price Rs 1,972 on /, /pricing, /terms, /legal-position, /privacy-less, /llms.txt; "per startup, GST not charged" on the old home). Give the approved wording. | Remove; wording approved by owner before any change | Open (wording) |
| B-26 | Remove the GST statements (/terms 4.1, /legal-position Statement 6, /thank-you footer "Payments are collected by", /home). Wording approved by owner. | Remove | Open (wording) |
| B-27 | Remove the payment path wording ("through Razorpay", "payment is taken on the booking form" where it applies, privacy Payment row, /pricing "How booking and payment work"). Keep "No payment is taken on this page" only if the owner still wants it. | Remove Razorpay and payment-path wording; keep no-payment line | Open (wording) |
| B-28 | Free booking form: still wanted? It collects day, slot, name, mobile, e-mail (verified by code), purpose (optional). Stored in the database table call_bookings; mail (booker and owner, rajatsiroffice@gmail.com) only if BOOKING_MAIL_LIVE is 1. | Keep the form; keep mail off until decided | Open |
| B-29 | Accept that the site copy changes above go live only through the gate (two audits, CI, wrangler). | Yes | Open |
| B-31 | Payer data: the payment table (payer name, e-mail, phone) and consent_record still exist in code (migrations/0001_ledger_c.sql, functions/api/_ledgerc.js, functions/api/_retention.js never removes billing data). PR 20 removes payment wording from the privacy notice. Owner to run one count query on live D1 (rows from before 1.4.1) and decide: keep an honest billing-records sentence, or remove the payment storage in a later patch. Not run by the coordinator. | Count first, then decide | Open (owner) |
| B-32 | Choose a rajatsir.com sender, verify it in Resend, then set MAIL_FROM on the Pages project (name only; value in the owner's Pages settings). Until then sign-in mail comes from coaching@veridian-aios.com (code default, functions/_lib/mail.ts). | Sign-in mail brand (B-15, audit B2 owner line) | Open (owner) |
| B-33 | One real free booking and one mail test (same as B-3 and B-4). Not done by any session. | Live journey | Open (owner) |
| B-34 | startupcoach.rajatsir.com redirect is now done in code (release 1.4.5, functions/_middleware.ts, 301; 308 for non-GET). A Cloudflare zone rule is not needed unless the owner wants it at the edge. | Owner rule 17 Dec 2026 | Done in code at 1.4.5 (PR 22) |
