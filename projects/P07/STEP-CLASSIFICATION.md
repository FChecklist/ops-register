# P07 100-step classification (13 Dec 2026, builder session)

Source: REL-DPDP-100-S-B2.csv (8 YES, 6 NO, 64 LATER, 22 OWNER). Statuses are NOT changed by this file; it says whether a builder can close each row now. Closing a row needs evidence from the product (a walk or a CI test that the step asks for).

Key: YES after doc PR = a docs-only change can close it. PARTLY = code part built, row still open. NO - builder = a builder can build it in later sessions. NO - blocked / owner = needs a decision or action that a builder cannot do.

## OWNER rows (22)

| Step | Question | Owner action |
|---|---|---|
| 64 | One real low-value payment by the owner passes end to end? | Owner pays and confirms |
| 66 | Privacy page lists exactly what is stored? | Owner confirms stored-data list |
| 67 | Data retention period is decided and the deletion job is tested? | Owner decides retention period |
| 69 | No secret is in the repository or the built files (scan evidence)? | Owner confirms CI placeholder is public anon value |
| 72 | Grievance or support address is shown and receives mail? | Owner decides fallback address and runs a receipt test |
| 73 | Backup of the live database exists and one restore was tried? | Owner runs backup and one restore |
| 74 | Rate limits protect every open (no sign-in) write? | Owner lists open-write endpoints |
| 77 | Browser console shows no errors on the main pages? | Owner or re-run check |
| 78 | Main pages load in under 3 seconds on mobile data? | Owner tests on phone mobile data |
| 79 | Keyboard and screen-reader basics pass on forms? | Owner or tester runs assistive-tech pass |
| 80 | Load test at the promised number of users passes (or no number is promised)? | Owner confirms no number promised |
| 86 | Live /version.json shows the released version and commit? | Owner approves deploy |
| 87 | ops-register VERSIONS, releases and version-history rows match live? | Owner approves merge and registry PR |
| 88 | Product database version row is written (owner approval for live write)? | Owner approves DB write |
| 89 | Rollback id is recorded before deploy? | Owner approves deploy |
| 90 | Rollback has been tried once or its exact command is written? | Owner tries rollback or approves written command |
| 91 | Owner has approved the deploy in chat? | Owner approves deploy in chat |
| 92 | Release branch is merged to the default branch (live code = main)? | Owner approves merge |
| 93 | Every address in scope answers 200 over HTTPS after deploy? | Owner approves deploy; check after deploy |
| 94 | Error and uptime watch is on, with a named person who checks it? | Owner names the watcher |
| 97 | Marketing page matches what the product really does? | Owner reviews |
| 100 | Owner has signed off: released? | Owner signs off |

## LATER rows (64)

| Step | Question | Builder can close now? | Blocker / what is left |
|---|---|---|---|
| 1 | Every public entry (DPDP site) has one clear sign-in link to the DPDP console? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 2 | Signing in from each entry lands on the same DPDP console? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 3 | No product page keeps its own separate login or password store? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 4 | One account works for every module without signing up twice? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 5 | Sign-out ends the session for all modules? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 6 | An expired session returns to the DPDP console sign-in, then back to the same page? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 7 | Opening any module address while signed out shows no data? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 8 | A user sees only their own organisation's data (cross-account test)? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 9 | Roles are checked on the server, not only hidden in the screen? | NO - blocked | Needs the wiring and the migration applied; then a live or branch walk. Code exists (console-auth, guards, route tests). |
| 10 | Failed and repeated sign-ins are rate limited? | NO - blocked | Needs the wiring and the migration applied; then a live or branch walk. Code exists (console-auth, guards, route tests). |
| 11 | Sign-in works on a real phone and on a laptop? | NO - blocked | Needs the mounted sign-in with the wiring and the migration applied; then a walk (owner). |
| 12 | The login and console wiring is written down in the repo docs? | YES after doc PR (builder) | Docs: wiring map exists (PR 20); a wiring-map row for the mounted routes is a small docs PR. |
| 13 | Notice: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 14 | Notice: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 15 | Notice: the main user journey works end to end? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 16 | Notice: the server rejects missing or bad input? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 17 | Notice: permission is checked on every write? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 18 | Consent: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 19 | Consent: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 20 | Consent: the main user journey works end to end? | PARTLY - builder | Pure guard built (PR 27, consent and request rules). Screen and server route still to build; closure needs the console shell and a walk. |
| 21 | Consent: the server rejects missing or bad input? | PARTLY - builder | Pure guard built (PR 27, consent and request rules). Screen and server route still to build; closure needs the console shell and a walk. |
| 22 | Consent: permission is checked on every write? | PARTLY - builder | Pure guard built (PR 27, consent and request rules). Screen and server route still to build; closure needs the console shell and a walk. |
| 23 | Data requests: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 24 | Data requests: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 25 | Data requests: the main user journey works end to end? | PARTLY - builder | Pure guard built (PR 27, consent and request rules). Screen and server route still to build; closure needs the console shell and a walk. |
| 26 | Data requests: the server rejects missing or bad input? | PARTLY - builder | Pure guard built (PR 27, consent and request rules). Screen and server route still to build; closure needs the console shell and a walk. |
| 27 | Grievance: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 28 | Grievance: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 29 | Grievance: the main user journey works end to end? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 30 | Grievance: the server rejects missing or bad input? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 31 | Breach register: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 32 | Breach register: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 33 | Breach register: the main user journey works end to end? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 34 | Breach register: the server rejects missing or bad input? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 35 | Children's consent: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 36 | Children's consent: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 37 | Children's consent: the main user journey works end to end? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 38 | Children's consent: the server rejects missing or bad input? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 39 | Retention and erasure: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 40 | Retention and erasure: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 41 | Retention and erasure: the main user journey works end to end? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 42 | Retention and erasure: the server rejects missing or bad input? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 43 | Audit evidence: is reachable from the DPDP console menu? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 44 | Audit evidence: uses the DPDP console identity (no second sign-in)? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 45 | Audit evidence: the main user journey works end to end? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 46 | Audit evidence: the server rejects missing or bad input? | NO - builder not started | Module not built (console shell and module screen first). Builder can build it; closure needs CI tests and a walk. |
| 47 | The DPDP console shows the Moneypenny Credits balance of the signed-in account? | NO - builder (payments off) | Screens can be built with payments OFF. Closure needs the Moneypenny and owner payee decisions. |
| 48 | Buying credits starts from the DPDP console? | NO - builder (payments off) | Screens can be built with payments OFF. Closure needs the Moneypenny and owner payee decisions. |
| 49 | Moneypenny creates the order and sends it to IT Services by Rajat Agarwal? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 50 | IT Services is the only payee that opens Razorpay? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 52 | The Razorpay payment is verified by signature on the server? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 53 | A verified payment adds credits exactly once (replayed webhook test)? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 54 | A failed or cancelled payment adds no credits? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 55 | Spending credits deducts exactly once per purchase or use? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 56 | Not enough credits blocks the action with a clear message? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 57 | The server decides the price; a changed price in the browser is refused? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 58 | India (Rs) and outside-India (US$) prices and credits cannot be mixed? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 59 | Each payment has a transaction ID visible to the user and in the ledger? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 60 | An invoice is issued for each verified payment and reaches the user? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 61 | Cancellation returns credits as the published terms say? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 62 | Ledger totals match Razorpay and IT Services records (reconciliation run)? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 63 | Exchange rate is fresh or the order is refused? | NO - owner / live DB | Needs owner decisions (payee, price rule) or a real payment test. Not closable by a builder. |
| 68 | A user can ask for their data to be deleted and it is done? | PARTLY - builder | Deletion job can be built and tested in CI. Needs owner retention decision (step 67) and deletion approval before live. |
| 96 | A short user guide exists for sign-in and the main task? | NO - after console | User guide written from live screens; owner review. Not before the console works. |

## Builder-closable now (highest value first)

1. Steps 20-22, 25-26: guards built (PR 27). Next: the consent and request screens and their server route, behind the flag, after the console shell.
2. Step 12: wiring map row for the sign-in routes (docs).
3. Step 68: deletion job with tests (needs owner retention step 67 before live).
4. Steps 47-48: credit screens with payments OFF.

Nothing else in the LATER list can be closed by a builder without the console shell, the wiring, or an owner decision.
