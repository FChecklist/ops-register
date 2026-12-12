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
