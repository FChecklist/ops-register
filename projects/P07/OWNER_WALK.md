# Owner walk: DPDP console sign-in, steps 9 and 10 (and the rest of 1-11 when ready)

Status 13 Dec 2026. Nothing here has been run. Steps 9 and 10 need a live walk. A builder cannot close them from code tests.
This walk is for ONE sitting, after the owner steps in projects/P07/SIGNIN-DEPLOY-PLAN.md (O1 to O5) are done and the coordinator has released the flag-ON build (step O6).

## Before you start (preconditions)
- P1. Migrations 0001 and 0002 are applied (owner, with backup). Record the backup id.
- P2. The wiring secrets are set in Cloudflare Pages (names only, values stay in the dashboard).
- P3. The flag-ON release is deployed (coordinator dispatch). Check: GET https://dpdp.veridian-aios.com/version.json shows the release version.
- P4. Two e-mail inboxes you control: INBOX-A (registered address) and INBOX-B (a second address you control, not registered). Use neither for anything else.
- P5. Note the time. Use a notebook or the evidence file below.

Important for step 9: it needs at least one console route that requires an owner role. None exists yet. If there is none at walk time, write "NOT WALKABLE: no role-protected route" and stop. Do not mark it YES.

## Step 9: "Roles are checked on the server, not only hidden in the screen?"
Goal: a signed-in person without the owner role cannot use an owner-only route, even by calling it directly.
1. Sign in as a person with a non-owner role (create the test role in the roles table only with owner approval; record the row).
2. Open the owner-only route in the browser. Expected: the page is refused or empty.
3. Call the same route directly, with the session cookie, from a terminal:
   - Command (replace <ROUTE> with the owner-only route path from the route list, and <COOKIE> with your session cookie value; never paste the cookie in a file):
     curl -s -o /dev/null -w "%{http_code}\n" -H "Cookie: <COOKIE>" "https://dpdp.veridian-aios.com<ROUTE>"
   - Expected: 403 (or 401). Not 200.
4. Repeat with the owner role. Expected: 200.
Evidence: save the two status codes and the time in projects/P07/evidence/WALK-<date>-step9.md. Do not save the cookie.

## Step 10: "Failed and repeated sign-ins are rate limited?"
Goal: repeated requests from one place are refused, and failed uses lock an address.

Part A, request limit (IP):
1. From one terminal, send 21 sign-in requests with the same IP (the server sees your IP):
   - for i in $(seq 1 21); do curl -s -o /dev/null -w "%{http_code}\n" -X POST -H "Content-Type: application/json" -d '{"address":"stranger@example.com"}' https://dpdp.veridian-aios.com/api/console/signin/request; done
   (PowerShell: use Invoke-WebRequest in a loop; the rule is the same.)
2. Expected: the first 20 return 200 (the same neutral body for every address). The 21st returns 429 (the limit is 20 requests in 15 minutes, IP_REQUEST_LIMIT in console-guards.ts).
3. Expected: no mail arrives in INBOX-B (not registered) and at most one mail arrives in INBOX-A, for the registered address, if you also send to it.

Part B, failed-use lock (address):
1. Request one link to INBOX-A (the registered address). Note the time.
2. Use a wrong token five times: POST to /api/console/signin/use with body {"token":"wrong-1"} ... {"token":"wrong-5"}. Expected: each returns 400 with the neutral "cannot be used" message.
3. Request a new link to INBOX-A. Expected: the response is the same neutral 200 body, but NO new mail arrives in INBOX-A. The address is locked for 15 minutes (SIGNIN_LOCK_MS).
4. Wait 15 minutes. Request again. Expected: a new mail arrives in INBOX-A.

Part C, audit trail:
- Ask the owner's database viewer (read only) for the rows in console_audit_events from the time of the walk. Expected: kinds signin_link_refused, signin_unknown_link, signin_refused, signin_link_sent. No row holds an e-mail address or a token. Record the count per kind.

Evidence: projects/P07/evidence/WALK-<date>-step10.md with: time, IP-limit results (21 codes), lock results (step 3 and step 4), audit kinds and counts. Never paste a token or an address in the evidence file (write "INBOX-A" and "INBOX-B").

## After the walk
- The owner tells the coordinator: "Steps 9 and 10 walked, evidence at <path>". The coordinator records YES with the evidence path. The builder does not change the status alone.
- If any expected result is not met, write it in the evidence file and stop. Report the mismatch; do not try fixes in the live system.

## Steps 1-8 and 11 (same sitting, later)
Listed in the step CSV. They need the sign-in page mounted and a second device. Not part of this walk.
