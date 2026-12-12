# P06 Townhall Records

| Field | Value |
|---|---|
| Priority | P06 (owner list) |
| Project code | TOWNHALL (group in [PROJECTS.json](../../PROJECTS.json); **needs_confirmation**) |
| Type | Websites and webapps for residents' associations and records |
| Objective | Home, HOA, RWA, voter list, attendance live and correct. Meetings and elections not launched. |
| Domains | townhall-records.com (home, hoa., rwa., and others), voterlist.townhall-records.com, console.townhall-records.com (same app as voter list), attendance.townhall-records.com |
| Repos | townhall-records (site; default branch recorded as `townhall-items-2026-11-02`, check), voter-list (`main`), attendance (`main`), meeting and election (**empty, not built**) |
| Live products | Site 0.8.0 (3 Dec 2026; deploy 2daf4427, rollback 0024fd1c). Voter list 0.27.2 (4 Dec 2026; deploy bf7270de, rollback 6e651eaa). Attendance 0.20.1 (4 Dec 2026; deploy b8666829, rollback 5478c5ca). Source: [VERSIONS.csv](../../VERSIONS.csv) |
| Not live | meetings.townhall-records.com and elections.townhall-records.com (no DNS, not built) |
| Database | D1 `voter-list`, `attendance` (PROJECTS.json UNASSIGNED list). Schema: UNKNOWN here |
| Login and roles | UNKNOWN here |
| Payments | Townhall price is $19 (owner yes, plan section 25). Payment is **not** in release 1 (R1). |
| Checklist | [CL-TOWNHALL](../../checklists/CL-TOWNHALL.csv) (13 points) |

## Scope for release 1
Home, HOA, RWA, voter list and attendance. Meetings, elections, console and payment are not in release 1 (plan section 2).
