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