# Owner chase list (PM session, 17 Dec 2026): every item the owner must decide, do or test, in the order they unblock work
How it runs: the PM asks ONE batch at a time in chat, each item with a recommended default; the owner answers "yes" (default), a different answer, or "later". The PM records the answer with the owner's words in pending.csv the same day and unblocks the sessions. Status values: OPEN / ASKED / ANSWERED / DONE. Update this file in place.
## Batch 1: decisions (answer in chat, no tools needed)
| # | Item | Recommended default | Unblocks | Status |
|---|---|---|---|---|
| D1 | Townhall price: which product(s) is USD 19 (DEC-OWN-005)? Public pages show 19 attendance and voter list, 39 meetings, 59 elections, 99 all four; code has USD 5/15, Rs 499/1499 | Align code to the public pages (attendance 19, voter list 19, meetings 39, elections 59, bundle 99) | P06 release 1, currency tests | OPEN |
| D2 | Projexa R-C16 recall order: build cheapest-first or keep newest-first? | Keep newest-first, change the requirement wording, build the ladder later (P6-RECALL) | P08 row R-C16 | OPEN |
| D3 | Townhall attendance stores the last 4 digits of the document number | Stop storing it (data minimisation) unless you need it for disputes | P06 masking | OPEN |
| D4 | Personal mobile on DPDP public pages and personal Gmail on Vastu Draw privacy page and DPDP migration data | Replace with a role contact (give the address) | P07, P10 privacy | OPEN |
| D5 | Projexa database target for sync and guided runs (K17): own project evpckeuxgvahguwsaeul or the compliance DB | Projexa keeps its own project; nothing writes to the compliance DB | P08 real-database runs, R-40, R-50, R-B2 | OPEN |
| D6 | Housie vote cap (300 rows) and the free allowance, 409 semantics | Keep the cap with a customer-safe message, fail closed when keys are missing | P05 Housie 1.17.16 | OPEN |
| D7 | Who is the Vastu domain expert who reviews the rule base? Do 1.x reports show Vastu verdicts or only the chakra bar charts? | Charts only in 1.x; expert named before verdicts | P10 and P13 rules | OPEN |
| D8 | The 6 implemented-but-unverified Projexa rows and the 3 not-implemented names (the PM reads them from the database for you to confirm) | Confirm the PM's list | P08 audit | OPEN |
## Batch 2: things only the owner can do with access (each is a few minutes; the PM prepares exact steps)
| # | Item | Steps file or hint | Unblocks | Status |
|---|---|---|---|---|
| A1 | Rotate the Townhall payment key hash in the payment ledger, reply "rotation done" | audit-reports/2026-12-17/TOWNHALL-KEY-ROTATION-OWNER-STEP-2026-12-17.md (PR 266) | git history rewrite, payments test | OPEN |
| A2 | Add GitHub secret PROJEXA_SUPABASE_SERVICE_ROLE_KEY to FChecklist/compliance-tracker | repo Settings, Secrets and variables, Actions | PR 2230 (R-40) merge | OPEN |
| A3 | Verify a rajatsir.com sender in Resend and tell the PM the address; the PM sets MAIL_FROM | Resend dashboard, Domains | P09 sign-in mail | OPEN |
| A4 | Supply lawdata/MASTER-countries.csv | any location, the PM places it | P06 check:packs in CI | OPEN |
| A5 | Choose the FALLBACK_FORWARD_TO e-mail for the DPDP worker and set the secret when the worker deploys | wrangler secret put | P07 worker deploy | OPEN |
| A6 | Unpause the Projexa Vercel project when told | Vercel dashboard | P08 release | OPEN |
## Batch 3: tests only a person can do
| # | Item | Where | Status |
|---|---|---|---|
| T1 | One real free booking and one mail test | startup.rajatsir.com | OPEN |
| T2 | Vastu Draw on a 360 px phone and a 1366x768 laptop, compass at the main door (estimate wording stays) | vastu-draw.pages.dev | OPEN |
| T3 | Two-device sync test and 7-day deletion test | after the relay is deployed | OPEN |
| T4 | Sumeet Vastu with three of your own plans on the phone | preview.sumeet-vastu.pages.dev | OPEN |
| T5 | 20 to 30 test floor plans (10 or more CAD PDFs) for the plan-reading benchmark | any folder, tell the PM | OPEN |
## Batch 4: money and legal (commercial line only; after the non-commercial line is live)
M1 real-money tests (Rs 2,399 pack and US$34, cancel-to-credit, reuse of the credit); M2 legal wording (terms, privacy, DPA /dpa.html, checkout consent G13); M3 payee sentence and invoice wording; M4 pricing per product; M5 retention periods; M6 Razorpay payee and price rule; M7 go-live per product.

## Owner decision 18 Dec 2026 (chat): Elections standalone list price is USD 69

The owner ruled that the Elections standalone list price is USD 69 (Rs 6,210 at 1 USD = 90 INR), not USD 59. Found by the Gemini P06-001 review and confirmed by the PM: NEXT_ACTIONS.md already lists Rs 6,210 for Elections, and the 17 Dec decision pack shows USD 59 on site/elections.html. Meetings stays USD 39 (Rs 3,510). Work to do (builder, then two audits on the exact commit): change every USD 59 Elections figure on the public pages and in the tests to USD 69, check that the packs still add up (Voter List + Attendance USD 28 + Elections USD 69 = USD 97 list, Rs 8,730), and keep the rupee figures as they are. Not done yet. Source: owner message in the PM session, 18 Dec 2026.
