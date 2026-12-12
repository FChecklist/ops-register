# P05 Games (Home, Console, Housie, Bingo, Lucky Draw)

| Field | Value |
|---|---|
| Priority | P05 (owner list) |
| Project code | CORP_TAMBOLA (group in [PROJECTS.json](../../PROJECTS.json); status **needs_confirmation**) |
| Type | Website and webapps (free play; paid packs off unless owner switches on) |
| Objective | Corporate Games family: home page, one console for sign-in and payment, Housie, Bingo, Lucky Draw |
| Domains | corporatetambola.com, home., console., bingo., housie., luckydraw. (subdomains of corporatetambola.com) |
| Repos and live products | see the table below |
| Workers | corporate-console-cron, corporate-tambola-cron, corporate-luckydraw, corporate-games-master-console (PROJECTS.json) |
| Databases | Cloudflare D1: corporate-tambola, corporate-bingo, corporate-luckydraw, corporate-games-master-console, corporate-luck-by-chance, corporate-tic-tac-toe, corporate-snakes-and-ladders (PROJECTS.json UNASSIGNED list) |
| Login | Console sign-in (one place). Provider and roles: UNKNOWN in this document |
| Payments | Through the console (PAY_VIA_CONSOLE). Live switch state: check live before any claim. Gateway: via Moneypenny and IT Services (see [P04](../P04/PROJECT_PROFILE.md)) |
| Checklists | CL-HOME (12), CL-CONSOLE (11), CL-HOUSIE (13), CL-BINGO (13), CL-LUCKYDRAW (11), CL-GAMES-COMMON (10) |

## Products
| Product | Repo | Live version (VERSIONS.csv) | Live commit | Deploy id | Rollback id |
|---|---|---|---|---|---|
| Home | corporate-home | 2.6.5 (6 Dec 2026) | 896ba8853cee | UNKNOWN here | UNKNOWN here |
| Console | corporate-console | 0.4.15 (6 Dec 2026) | 9e6bc18b6566 | UNKNOWN here | UNKNOWN here |
| Housie | corporate-tambola | 1.17.14 (11 Dec 2026) | 5538329 | fb156d39 | f83f8569 |
| Bingo | corporate-bingo | 1.8.8 (12 Dec 2026, 01:14 IST) | 30d51818e23d | 03370cfe | 725502d1 |
| Lucky Draw | corporate-luckydraw | 1.6.6 (7 Dec 2026) | 7a37b0395374 | 5200e4d7 (from registry row) | UNKNOWN here |

Hidden for now: tic-tac-toe, snakes-and-ladders, luck-by-chance (release decision open).

Source for the table: [VERSIONS.csv](../../VERSIONS.csv) and [version-history.csv](../../version-history.csv), with the notes in [NOW.md](../../NOW.md) and COMPLETION-PLAN-TO-12DEC-0600.md section 38 (on branch `coord/sessions-24h-2026-12-11`, not on master). "UNKNOWN here" means this document did not read the value.
