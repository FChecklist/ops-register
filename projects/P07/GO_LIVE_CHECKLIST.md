# P07 DPDP console sign-in: go-live checklist (the flag stays OFF until every gate below is met)

Prepared 13 Dec 2026. Nothing here is deployed. The owner supplies three inputs; the coordinator gates each code step.

## A. Current state (checked 13 Dec)
- Route handlers: /api/console/signin/request and /use answer 404 (flag OFF).
- Flag: CONSOLE_SIGNIN_ROUTE_ENABLED in dpdp-app/src/lib/console-signin-route.ts = false. One switch only.
- Live wiring: liveRouteDepsFromEnv (dpdp-app/src/lib/console-signin-live.ts) is built and tested; the Pages wiring (dpdp-app/functions/api/console/_signin-wiring.ts, liveDeps) still returns null, so an enabled flag answers 503 today.
- Database: migrations 0001 and 0002 applied to verdian-ai (DEC-P07-011). The five tables exist with RLS on.

## B. Owner inputs (set by the owner, never in chat or in the repo)
| # | Input | Where | Observation that it is in place |
|---|---|---|---|
| 1 | Wording approval: DPDP_SIGNIN_WORDING_APPROVED = "1" (set only after the owner approves the sign-in mail text and the screen words) | Pages dashboard, production | Without it, the sign-in route answers 503 (the sender refuses to be built) |
| 2 | Recipient list source (decision D3): a table in verdian-ai (recommended), an env list, or one fixed address. The owner names the option; the builder then wires the chosen source | owner decision, then a builder PR | Until wired, the route cannot recognise any registered address (503 or no mail) |
| 3 | Connection string DPDP_SIGNIN_DB_URL (session mode, port 5432, verdian-ai) and hash secret DPDP_SIGNIN_HASH_SECRET (at least 16 characters) | Pages dashboard, secrets | Without DB_URL or HASH_SECRET the route answers 503; a short secret answers 503 |
| 4 | Operator mailbox for the inbound-mail fallback: `wrangler secret put FALLBACK_FORWARD_TO` (a role mailbox the owner names; it must be a verified destination in Cloudflare Email Routing). **Do this BEFORE the next deploy of dpdp-inbound-mail**, or the fallback address is lost | Terminal, from workers/dpdp-inbound-mail (a secret, not a var; never written in the repo) | Without it, a failed mail is refused, not saved (the Worker throws "could not deliver") |
| 5 | deploy dpdp-ai-link after the copy change (owner) | Supabase production deploy of the edge function `dpdp-ai-link`, after the playbook copy change in supabase/functions/dpdp-ai-link is merged. Owner-only; the builder does not deploy | Supabase dashboard or CLI, owner | The playbook still shows the old "business email" wording until deployed |
Also set (plain values): DPDP_SIGNIN_MAIL_KEY (secret, the mail API key), DPDP_SIGNIN_MAIL_FROM (verified sender, owner decision D2), DPDP_SIGNIN_LINK_BASE = https://dpdp.veridian-aios.com.

## C. Order (each step gated by the coordinator; nothing is switched on by a single step)
1. Owner: approve wording; choose D2 sender and D3 source; set the secrets in the dashboard (table B).
2. Dependency PR: add the postgres.js package with the owner-approved lockfile update (CI uses a frozen lockfile; the builder cannot regenerate it here). Audit, merge. Deploy by dispatch only.
3. Pages wiring PR: liveDeps calls liveRouteDepsFromEnv with the postgres.js factory, the owner's subject and body, and the chosen recipient list. Audit, merge. Still flag OFF.
4. Negative checks while flag OFF (observed on production): POST /api/console/signin/request returns 404 with an empty body; POST /use returns 404.
5. Flag PR: CONSOLE_SIGNIN_ROUTE_ENABLED = true. Audit, merge, deploy by dispatch.
6. Live checks (observed, with the owner's own addresses only):
   - Malformed body: 400.
   - Unregistered address: 200 with the neutral message; no mail arrives.
   - Registered address: 200 with the same neutral message; one mail arrives; the link signs in once; a second use answers 400.
   - 21 requests from one network within 15 minutes: the 21st answers 429.
   - Negative checks: remove DPDP_SIGNIN_WORDING_APPROVED (route answers 503); set a 15-character secret (503); use a role without BYPASSRLS (503 with nothing recorded). Restore after each.
   - Database: console_audit_events gets one row per request with kind and a hashed actor only; no address or token in any row.
7. Rollback at any step: set CONSOLE_SIGNIN_ROUTE_ENABLED back to false (deploy by dispatch) returns every route to 404. Removing the secrets also returns 503. No table is dropped on rollback; the rows stay.

## D. Known limits to state to the owner
- The sign-in page must strip the token from the address bar and send Referrer-Policy: no-referrer before the link is used in production (owner or builder step for the sign-in page; not built).
- Retention of the sign-in tables (requests, failures, audit rows) is an owner decision; no deletion job is built.
- The Supabase project is verdian-ai; confirm in writing that it is the DPDP database (the registry does not name it).

## E. Mark fix (Supabase functions)
- PR 36 merged at head 766b17a5; PR 38 merged at head 9674ccb1 (both CI green on those heads).
- Functions that bundle the helper, with their current deployed version (rollback id = the version listed; rollback = redeploy that version): dpdp-inbound-mail v23, dpdp-pay v26, dpdp-lifecycle-email v19, dpdp-monday-email v43, dpdp-ai-link v45, dpdp-invoice-email v22, dpdp-audit-lifecycle v11, dpdp-partner-email v17.
- What the deploy changes: the mark helper only. Current mail already has the mark first, so current output does not change. Pre-check before deploy: the deployed source must equal the repo source for each function (the deployed copies came from compliance-tracker; compare before deploying). dpdp-auth-send-email (v6) is not in this repo and is not touched.
- Deploy only after the owner's approval (DEC-owner: the release plan step 6).
