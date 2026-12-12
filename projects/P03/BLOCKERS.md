# P03 blockers and owner items

| # | Item | Type |
|---|---|---|
| 1 | Confirm the project code and the group for Partner Circle and API Hub | OWNER-NEEDED |
| 2 | Check the API Hub default branch (recorded as a feature branch name) | UNKNOWN; builder to read repo |
| 3 | Live check for API Hub | UNCHECKED |
| 4 | Other owner items in the S-A count (19) | OWNER-NEEDED; list not in this repo |

## Owner steps: Partner Circle D1 and build (12 Dec 2026, read-only check)
Checked: origin/feat/partner-circle-v1 wrangler.toml has database_id = 00000000-0000-0000-0000-000000000000 (placeholder). main (1168cd5) does not hold the current build. Nothing on Cloudflare has been changed.

1. In your Cloudflare account (you run it; not done by S-A2): `wrangler d1 create partner-circle`. It prints a database_id (a UUID).
2. Put that UUID in place of the zeros under [[d1_databases]] binding = "DB" in wrangler.toml on feat/partner-circle-v1. Tell the registry session when done; the id is not a secret, but do not paste it into chat.
3. Owner decision: merge FChecklist/partner-circle PR #1 (feat/partner-circle-v1) into main. Owner only.
4. Owner decision: create the Cloudflare Pages project named partner-circle (wrangler.toml name). Owner only.
5. Only after your yes: apply the migration to the new D1 database (`wrangler d1 migrations apply partner-circle`). Not before.
6. Only after your yes: deploy. Owner gate: tests green, two audits, rollback id, your OK.

Not decided here: which group Partner Circle belongs to (see the UNASSIGNED question above).
