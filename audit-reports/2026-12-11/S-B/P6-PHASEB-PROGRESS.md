# P6 phase B progress (Townhall app, apps/api/src/handler.ts), 11 Dec 2026, S-B
Evidence: FChecklist/townhall-records default branch townhall-items-2026-11-02 (head f9ca19a), read-only.

## Route authorisation (step 16-style check for the Townhall app)
- 110 routes listed by route("METHOD", "/path", ...) in handler.ts.
- Guarded by a session, a role check (staff(...) with a permission such as start, close_event, erase_data, read_contacts), a token (h/:token, pay link token), a signed webhook, or a bearer owner key (ownerLedger: OWNER_LEDGER_KEY, 404 without it).
- Public by design: GET /api/health, /api/terms, /api/pubkey, /api/schema, /api/packs; GET /api/r/:id (sealed public report, signed); GET /api/privacy/officer (grievance contact).
- OPEN QUESTION (abuse, not auth): POST /api/events (create an event) has no session check. Confirm the abuse controls (Turnstile, rate limit) before launch. Owner-needed.
- Result: no staff or organizer route without a check.

## Not done here
- Input audit of the Townhall routes (sizes, types): not started.
- Live tests: none (no live data touched).
