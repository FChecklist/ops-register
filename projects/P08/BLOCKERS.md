# P08 blockers and owner items

| # | Item | Type |
|---|---|---|
| 1 | **Edge redeploy** of `projexa-api` (from v24) so the PM gate on percentage changes is live | OWNER-NEEDED (Supabase deploy access) |
| 2 | **Role mapping**: "manager and above" (rank 3) for the outbox path. No mapping exists in code. Branch only; not to merge until owner confirms. | OWNER-NEEDED |
| 3 | **`app_versions` table missing** in the Projexa database. Version rows cannot be written to the database until it exists. The table is needed for the triple sync (VERSIONING_POLICY section 4). | Open; creating a table is a live database write: OWNER-NEEDED |
| 4 | **PAUSED status conflict**: PROJECTS.json says Projexa and CMPL are paused by owner; release 0.3.0 went live on 12 Dec 2026 | OWNER-NEEDED (confirm state) |
| 5 | CI test job failing on PR 509 | Open (builder) |
| 6 | v1 schedule route (compliance-tracker) | Open (separate backend change; owner) |
| 7 | Registry rows for Projexa 0.3.0 waiting for owner (plan section 38) | OWNER-NEEDED |
| 8 | Sumeet 111 scope source: now identified as `platform.sumeet_requirements` (see PROJECT_PROFILE). Confirm the owner accepts that table as the scope. | OWNER-NEEDED (confirm) |
| 9 | Six Sumeet rows (R-48, R-62, R-63, R-A4, R-A6, R-C03) cite files that are not on main; their tests are not run yet (machine RAM, partner GRANT). | Open (builder) |
| 10 | Owner-only Sumeet rows: R-A1 demo admin password rotation, R-A2 GitHub PAT rotation in a clone remote, R-A3 compliance-tracker repo visibility, R-A5 licence review sign-off, R-A7 veridian-ui-kit visibility. No key or password is rotated by a session. | OWNER-NEEDED |
| 11 | EXC-ITEM-29..31 (META): what the owner means by "the software should do all above". | OWNER-NEEDED |

## Out of scope, for owner (listed once, 12 Dec 2026)

Owner scope rule: Projexa scope is Sumeet's 111 requirements only. These flowchart gaps are generic release or compliance items. They are **not built** by this product session. Owner decides each one. Source: `portfolio/FLOWCHART-GAPS-2026-12-12.csv`.

| Row | Item | Owner decision needed |
|---|---|---|
| P05, R01 | Public terms and privacy pages, linked in footer | Owner writes text; decide if these ship in release 1 |
| P27 | Account and data deletion request flow | Decide if release 1 needs it |
| P28 | Retention period and tested deletion job | Owner sets the retention period |
| P02, P07 | Sign-in link set and app shell identity for the console | Owner decides |
| P06 | Live sign-in test and login-code limits | Owner approves a live sign-in test |
| P16 | Sumeet register view (all 111 rows) inside the product | Owner decides if it is in release 1 |
| P24 | Rate limit on every open write (not just login) | Owner decides; a security control |
| P26 | Personal-data scan of logs and public repo | Owner decides scope of the scan |
| R04 | Browser console sweep on main pages | Owner decides |
| R05 | Main pages under 3 s on mobile data | Owner tests on a phone |
| R06 | Keyboard and screen-reader basics on forms | Owner or tester runs the check |
| R10 | Canonical, sitemap, robots, titles | Owner decides |
| R21 | Error and uptime watch with a named person | Owner names the person |
| R22 | Support steps for the first customer | Owner decides |
| R23 | Short user guide | Owner decides |

**Two wording conflicts for owner (not decided here):**
- P15 "Profit and loss page" is listed by the owner as not in the 111. R-100 in the 111 says "Profit and loss analysis for the project". Owner confirms which one applies to P&L.
- P17 says "not release 1". R-94 and R-95 are in the 111. Owner confirms release timing.
