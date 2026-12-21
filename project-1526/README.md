# 1526 points completion project (Phase 1)

Started 21 Dec 2026. Owner's name for this work: "1526 points completion project".

## What this folder holds
- `PHASE1-1526-TRACKER.csv`: one row per point. Status values: OPEN, PARKED, DONE, EXCLUDED. Audit findings are listed by ID only; the full text stays in the private 21 Dec audit.
- This README: the plan, the rules, and the counts.

## Counts (21 Dec 2026)
- Points listed: 1,528.
- DONE: 1 (Lucky Draw PR 32, merged at head d1fc508f, merge commit 449cebf).
- EXCLUDED: 1 (Supabase "Confirm email" toggle; owner excluded it from Phase 1 completion).
- PARKED: 71 (secret, password, key or lawyer items; parked by owner rule, see below).
- OPEN: 1,455.
- Pending total: 1,526 (OPEN 1,455 + PARKED 71).

## Open points by wave
| Wave | Scope | Open |
|---|---|---|
| W1 | Payment chain: console, MoneyPenny, IT Services, Razorpay | 30 |
| W2 | Games P05: Housie, Bingo, Lucky Draw, Home, game core | 36 |
| W3 | Townhall P06 | 16 |
| W4 | DPDP P07 | 7 |
| W5 | PROJEXA P08 | 7 |
| W6 | Rajat Sir P09 | 14 |
| W7 | Vastu Draw P10 and Sumeet Vastu P13 | 4 |
| W8 | Games step register (audit-by-audit list) | 1,320 |
| W9 | Gates, records, registry | 21 |

## Definition of done for each point
A point is done only when all of these hold for the exact head:
1. Built and tested locally first (owner rule: complete locally, then merge on GitHub).
2. CI is green on GitHub Actions for that head.
3. No open Major or Critical finding on that point.
4. Two independent audits pass on that head (audits are separate sessions, never the builder).
5. For live points: the live version equals the audited head (read by GET).
6. Legal text is consistent (privacy, terms, refund, grievance) where the point touches it.
7. Owner decisions for that point are closed.
8. For each product journey: walked end to end (E8 Proven) before the product counts as complete.

Each completed point gets its evidence (PR, commit, audit file, deploy id) in the `evidence` column and a commit on this branch.

## Rules that stay in force
- Merge only on green CI and two PASS audits on the same head.
- Live deploys and anything that moves money, changes published legal text, or changes a price or seller identity need the owner's yes first.
- Nothing is deleted without the owner's yes on the exact list.
- Secrets, passwords, keys and lawyer checks are parked, not attempted. Owner rule.
- No personal contact data goes in this public repo.

## Parked points (71)
Each parked row says why in `park_reason`. Parked points do not block product completion. They are reopened when the owner supplies the item (for example a new key, a password change, or a lawyer's note). Parked rows are not counted as done.

## Owner decisions still open (decide them as the owner asked, or hold the point)
1. Vote cap and free allowance by name (P05).
2. Payee sentence wording (P05 partner pages).
3. Refund flag and G8 wording (P05 Lucky Draw).
4. Single sign-in (P05).
5. Seller identity and price (P08).
6. Townhall agree tick box versus the no-agree-checkbox rule.
7. Relay deploy or hold (P10).
8. Booking mail switch (P09).
9. Personal contact data on pages (P07).
10. Spent-credit refund rule (payment chain).
11. Merge order of DPDP PRs 55 and 56 (P07).

## Executors
- GitHub Actions: CI and tests on every pushed head.
- This laptop: PM work, merges, records. RAM is low (about 0.8 GB free), so no heavy test runs here.
- Partner laptop: builders and replica UAT.
- OnePlus: phone UAT. SSH access is blocked until the owner decides the key (point SSH-ONEPLUS).
- ChatGPT and Gemini: advice and extra audit, when the browser can reach them. Not yet working reliably.

## Blockers as of 21 Dec
- GitHub API timed out for part of 21 Dec, so some reads and merges were retried.
- OnePlus SSH: permission denied.
- Chrome tab for the Supabase toggle does not respond (that item is excluded anyway).
- Laptop RAM is low.

## How this file is kept up to date
After each point closes: change its `status` and fill `evidence`, then commit to the branch with a line in the commit message naming the point ID. Counts above are recounted at each wave end.
