# R1 owner approvals, one list (S-C), 11 Dec 2026, for the 14:00 gate

Nothing below is done. Each item needs the owner's own yes, in the owner's chat.

## PROJEXA (projects.projexa-ai.com)
1. Merge PR #512 (R-92 test) and PR #511 (already merged into the #507 branch): confirm #512 merge.
2. Merge PR #507 (0.3.0 candidate) after two PASS audits on the final head. Currently audit A tests FAIL; closing the composer test gap is in progress.
3. Release 0.3.0 to live: approve the deploy separately from the #509 deploy already done.
4. Add the GitHub secret PROJEXA_SUPABASE_SERVICE_ROLE_KEY (GitHub UI only; value from the PROJEXA Supabase project). Then approve compliance-tracker PR #2230 (R-40).
5. Live database version row (checklist 88): approve the write, or mark it not needed for R1.
6. Stated user count (checklist 80): state a number, or write that none is promised.
7. 139 mark ruling M139-ALL (pending.csv): confirm the mark is required on projexa pages for R1.
8. Confirm the 20 open Sumeet rows and the 5 owner-action rows (R-A1, R-A2, R-A3, R-A5, R-A7) are out of R1 scope and listed honestly.
9. Name the person who checks errors and uptime (checklist 94).
10. Test mailbox for a fake sign-in account (needed for the signed-in check).
11. Sign-off of the release (checklist 100), after the live check.

## STARTUP (startup.rajatsir.com, startupcoach.rajatsir.com)
1. Merge release/1.4.0-startupcoach-2026-12-10 into main (checklist 92), after the checks. Approve the deploy of the merge.
2. Booking e-mail: onboard rajatsir.com for Cloudflare Email Sending and set the secrets CLOUDFLARE_EMAIL_TOKEN and CLOUDFLARE_ACCOUNT_ID, then decide BOOKING_MAIL_LIVE (currently OFF).
3. Retention decision (checklist 67): switch the booking-data job on, or keep it off with the notice saying deletion is manual.
4. Deletion process for a user request (checklist 68): confirm the manual process.
5. Grievance mailbox (checklist 72): create grievance@ or name another mailbox.
6. Accept the audit minors in writing (checklist 82).
7. Address decision: startupcoach.rajatsir.com (canonical) or startup.rajatsir.com.
8. Name the person who checks errors and uptime (checklist 94).
9. Live database version row (checklist 88): approve, or mark not needed for R1.
10. Sign-off of the release (checklist 100).
11. R2 money flow (Moneypenny, IT Services, Razorpay): out of R1; decide the payee account and the first real payment yourself, later.
