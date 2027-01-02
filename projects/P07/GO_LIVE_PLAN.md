# P07 DPDP console sign-in: go-live plan (for the owner to apply; NOTHING is applied by the builder)

Prepared 13 Dec 2026 for the coordinator. The owner asked for a go-live without testing; this plan lists exactly what that means, so each step is an explicit owner action.

## 1. Target Supabase project
- Not confirmed. The registry lists two Supabase projects: verdian-ai (ref pcrjmlpuqsbocqfwoxod, ap-south-1) and projexa (ref evpckeuxgvahguwsaeul, PRJX). No registry row names a DPDP project.
- Candidate: verdian-ai (the registry ties it to VERIDIAN/CMPL). projexa must NOT be used for DPDP.
- Read-only check on verdian-ai (13 Dec): none of the five DPDP tables exist; its tables belong to other products.
- Owner or coordinator must confirm the project ref in writing before any step.

## 2. Migrations (in this order)
Both files are additive. They create new tables only (IF NOT EXISTS), create two indexes (IF NOT EXISTS) and enable row level security. They change no existing table and touch no existing rows.
Caveat: if a table with the same name already exists, IF NOT EXISTS silently skips it. Check step 3 first.

### 0001 (db/console/0001_console_roles.sql, main)
```sql
-- NOT APPLIED. Owner step: apply with owner approval after a backup. This file changes no live database by itself.
-- DEC-P07-004: the row-level-security line below is accepted as part of this table definition (safe by default).
-- DPDP console: roles table (P07 module 1, DEC-P07-003).
-- Plain English: this file ONLY creates the table that holds each person's role.
-- It is NOT applied to any database. Applying it to the live database is an
-- OWNER-ONLY step (live database write). Build and test against the mock / CI database.
-- Roles: admin (manage users and settings), officer (run the DPDP work), viewer (read only).
-- Server-side only: the backend checks this table on every write (see dpdp-app/src/lib/console-auth.ts).

create table if not exists dpdp_console_roles (
  user_id     uuid primary key,
  role        text not null check (role in ('admin', 'officer', 'viewer')),
  granted_by  uuid,
  granted_at  timestamptz not null default now()
);

-- Only the service role (the backend) may write roles. Browsers never write this table.
alter table dpdp_console_roles enable row level security;

```

### 0002 (db/console/0002_console_signin_tables.sql, main)
```sql
-- NOT APPLIED. Owner step: apply with owner approval after a backup. This file changes no live database by itself.
-- DRAFT (P07 PR 3). Creates the tables the sign-in store adapter (dpdp-app/src/lib/console-signin-store.ts) uses.
-- Plain English: the sign-in TOKEN is stored as a hash only; email ADDRESSES are stored as plain text (address_key and exact_address); requests and failures are kept per address for the rate limit and
-- the lock; audit lines hold a kind, a hashed actor and a time. Nothing here holds a token or a raw address
-- in an audit line.
-- Nothing in the repository runs this file (a test checks no workflow reads db/console).
-- ROLE REQUIREMENT (owner): row level security is enabled and NOT forced, and no policies are defined. The sign-in
-- store must connect as the table owner or a role with BYPASSRLS (for example the Supabase service role). Any other
-- role sees zero rows on read and is refused when it tries to write, which would make the lock silently inert.
-- No browser role may write these tables.

create table if not exists console_signin_links (
  id              text primary key,
  address_key     text not null,
  exact_address   text not null,
  token_hash      text not null unique,
  issued_at_ms    bigint not null,
  used            boolean not null default false
);

create table if not exists console_signin_requests (
  id           bigserial primary key,
  address_key  text not null,
  at_ms        bigint not null
);
create index if not exists console_signin_requests_key_at on console_signin_requests (address_key, at_ms);

create table if not exists console_signin_failures (
  id           bigserial primary key,
  address_key  text not null,
  at_ms        bigint not null
);
create index if not exists console_signin_failures_key_at on console_signin_failures (address_key, at_ms);

create table if not exists console_audit_events (
  id       bigserial primary key,
  kind     text not null,
  actor    text not null,
  at_ms    bigint not null
);

alter table console_signin_links enable row level security;
alter table console_signin_requests enable row level security;
alter table console_signin_failures enable row level security;
alter table console_audit_events enable row level security;

```
Important: no policies are defined, so only the table owner or a role with BYPASSRLS can read or write. The sign-in store must connect as the service role. Any other role sees zero rows, and the rate-limit lock would silently do nothing.

## 3. Read-only pre-check (run first; changes nothing)
```sql
select c.relname, n.nspname
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where c.relname in ('dpdp_console_roles','console_signin_links','console_signin_requests','console_signin_failures','console_audit_events');

select rolname, rolbypassrls from pg_roles where rolname = current_user;
```
- Zero rows from the first query: safe to apply 0001 and 0002.
- Any row: stop. Compare the existing columns with the files before anything else.
- Second query: the role should be the service role or show rolbypassrls = true.

## 4. Rollback (only if needed; the tables are empty at go-live)
```sql
-- Check first: every count must be 0, or the owner must accept losing the rows.
select (select count(*) from dpdp_console_roles) as roles,
       (select count(*) from console_signin_links) as links,
       (select count(*) from console_signin_requests) as requests,
       (select count(*) from console_signin_failures) as failures,
       (select count(*) from console_audit_events) as audit;

drop table if exists console_signin_failures, console_signin_requests, console_signin_links, console_audit_events, dpdp_console_roles;
```
The flag (step 5) is the normal rollback: switching it off returns every route to 404 without touching data.

## 5. What flips on, and the live check
- Flag: CONSOLE_SIGNIN_ROUTE_ENABLED in dpdp-app/src/lib/console-signin-route.ts (false today). Also the Pages Functions read the same constant.
- Flipping the flag alone is NOT enough. liveDeps in dpdp-app/functions/api/console/_signin-wiring.ts returns null, so an enabled flag answers 503 (fail closed). The live wiring is not built: the SQL client for the service role, the mail sender (owner decision D2), and the registered-recipient list (owner decision D3). That wiring is a separate builder PR, gated by the coordinator.
- Live check after the wiring: GET /version.json shows the release version; POST /api/console/signin/request with an unregistered address returns the same neutral 200 as a registered one; a malformed body returns 400; console_audit_events gets one row per request (kind and hashed actor only).

## 6. Mark-fix Supabase deploy (PR 36, and PR 38 when merged)
Functions that import the helper: dpdp-inbound-mail, dpdp-ai-link, dpdp-audit-lifecycle, dpdp-invoice-email, dpdp-lifecycle-email, dpdp-monday-email, dpdp-partner-email, dpdp-pay. Deploy the same head as the merged product code, into the same confirmed project (step 1). Current mail already has the mark first, so the deploy changes no current output.

## 7. Owner rows that still need owner wording, a decision or a secret (the builder will not guess)
- 64 one real low-value payment (owner pays and confirms)
- 66 stored-data list for the privacy page (legal text: owner only)
- 67 retention period (owner decision)
- 69 confirm the CI placeholder is a public anon value (owner)
- 72 support address and receipt test (owner decision and test)
- 73 backup and one restore (owner)
- 74 list of open-write endpoints for rate limits (owner)
- 77 browser console check, 78 mobile speed, 79 assistive-technology pass, 80 load promise (owner or tester)
- 86 to 94 release items: approve the deploy, merge approval, registry merge, product database version row (live write, owner), rollback id, rollback try, live HTTP check, named watcher
- 97 marketing copy review (owner)
- 100 owner sign-off
- Secrets the owner must set: the service-role connection string and the mail API key (names only in the registry; values in the Pages/Supabase dashboards, never in chat or in the repo).
- Wording the builder never writes: SCREEN_WORDING_OWNER_ITEMS.md keys, SUPPORT-STEPS.md approval (step 95), the item 1 written confirmation, and the privacy and terms text.
