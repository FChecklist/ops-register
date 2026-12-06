# Version reconcile, all seven parts (6 Dec 2026)

Scope: make every record agree with what is LIVE now. Read-only on everything live. No deploy, no product code, no database write, no Vercel, no product-branch push, no tags. Records are append-only; VERSIONS.csv rows were updated in place (notes column only).

## How "live" was checked (evidence sources)
- Live /version.json (or /health) of each site, fetched 6 Dec 2026 about 07:37 UTC.
- Cloudflare Pages deploy lists and the Workers deployments API (read-only, exact created_on in UTC; IST = UTC + 5:30).
- GitHub (gh api, read-only): default branch, live commit, version files at the live commit and at the default branch, PRs, tags, releases.
- Cloudflare D1 read-only: table names of the console, Bingo, Housie, Lucky Draw and IT Services databases, and key patterns (no values) in the three game `kv` tables.
- Deploy reports in this folder, ops-register CSVs, dossiers, NOW.md, the two memory notes.

## Live now (verified)
| Part | Live version | Live /version.json check | Cloudflare deploy id | Deployed (UTC) | Deployed (IST) | Rollback id |
|---|---|---|---|---|---|---|
| home (corporate-games-home) | 2.6.4 (2.6.5 built, not audited, not live) | 2.6.4, commit ce27a94d1419 | de2a9f6b-c8f0-4eb3-9977-6d3831f81be4 | 2026-12-05 12:22:48 | 5 Dec 17:52:48 | b143779e (2.6.3) |
| console (corporate-console) | 0.4.12 (clubs 0.4.11) | 0.4.12, env live, e8bd4dd5bd1a, 12:55 IST | 8a5b4cf6-ecea-4ac3-84b7-c54b2ef8c4e2 | 2026-12-06 07:31:30 | 6 Dec 13:01:30 | 0b7e2328-2a7c-4487-9db7-384207c58bce (0.4.10) |
| bingo (corporate-bingo) | 1.8.4 | 1.8.4, 9d2d2414a21b | 1ef0bca5-6015-4de7-ab39-f06b912b7a94 | 2026-12-06 01:39:50 | 6 Dec 07:09:50 | b2fbd143 (1.8.3) |
| housie (corporate-tambola) | 1.17.8 | 1.17.8, 69b5a29897d3, 08:02 IST | 9fdfcbda-5fcb-47a7-8c0c-e254439b759c | 2026-12-06 02:32:51 | 6 Dec 08:02:51 | 861dda52 (1.17.7) |
| luckydraw (corporate-luckydraw) | 1.6.5 | 1.6.5, a893c6469047 | fb244556 | 2026-12-06 03:14:30 | 6 Dec 08:44:30 | 20b078e1 (1.6.4) |
| Moneypenny Credits | 0.5.0 | /health ok (no version field): db true, rail ok true, ok false only for stale FX | Worker deployment 4554b1b9, version 2ef05323-becb-4206-a1d5-5da6d9df5039 | 2026-12-05 19:49:49 | 6 Dec 01:19:49 | d4cfe90a (0.4.2) |
| IT Services by Rajat Agarwal | 0.3.0 | 0.3.0, released 2026-12-06 | 5e492f47 | 2026-12-05 19:29:11 | 6 Dec 00:59:11 | 78019549 (0.2.2) |

The "known live" list in the order was correct for all seven parts. Nothing was bumped; no version was invented.

## Reconcile table
Action key: DONE = appended or updated in ops-register / memory; PROPOSED = needs the owner or an audited release; NONE = already correct.

| Part | Live version | Place | Recorded value | Correct value | Action taken / proposed | Evidence |
|---|---|---|---|---|---|---|
| home | 2.6.4 | VERSIONS.csv | 2.6.4, 2026-12-05, no mention of 2.6.5 or the repo state | 2.6.4 live since 5 Dec 17:52:48 IST; 2.6.5 built, not audited, not live; default branch is behind | DONE: notes appended in place | Cloudflare deploy list; gh: PR #19 open, base home-2.6.4-refund-words |
| home | 2.6.4 | releases.csv | no 2.6.5 row; no 2.6.2 row | 2.6.5 NOT RELEASED row; 2.6.2 backfill (deploy 75d54e7f, 3 Dec 17:34 IST) | DONE: 2 rows appended | home-open-console-builder.md; Cloudflare list |
| home | 2.6.4 | version-history.csv | 2.6.4 row has no time | exact UTC and IST time; 2.6.5 built-not-live row | DONE: 2 rows appended | same |
| home | 2.6.4 | websites.csv | 2.6.3, 2026-12-05 | 2.6.4 | DONE: superseding row appended | live /version.json |
| home | 2.6.4 | products.csv | row without live version of 2 Dec era | 2.6.4 | DONE: superseding row appended | same |
| home | 2.6.4 | pages.csv | per-page version 2.6.1 "(read) 2 Dec" | dated snapshot reads, not live claims; site version rules per VERSIONS.csv PAGES row | NONE (130 dated rows left as history; not rewritten) | pages.csv header and VERSIONS.csv PAGES row |
| home | 2.6.4 | dossier/home.md, NOW.md | no 2.6.5, no repo-state note | as above | DONE: appended | n/a |
| home | 2.6.4 | repo default branch home-bar-qa | package.json and version.json 2.6.2 (c5002eb8d151) | live 2.6.4 is on unmerged branch home-2.6.4-refund-words (ce27a94) | PROPOSED: owner/audited merge of PR chain 2.6.4 then 2.6.5 | gh compare: live commit diverged, ahead 1 behind 4 |
| home | 2.6.4 | repo CHANGELOG on the live commit | "2.6.4 ... NOT deployed, pushed to branch" | deployed 5 Dec 2026 12:22:48 UTC, deploy de2a9f6b | PROPOSED: docs fix on branch home-2.6.4-refund-words (not pushed) | gh contents at ce27a94 |
| home | 2.6.4 | GitHub tags/releases | none for 2.x (tags: home-release-2026-10-31, home-privacy-..., home-cache-...) | optional tag home-2.6.4 | PROPOSED: owner decides whether to tag | gh tags: no release object exists in any of the seven repos |
| home | 2.6.4 | product database | none | none | NONE (static site) | no DB |
| console | 0.4.12 | VERSIONS.csv | 0.4.12, 6 Dec, deploy 8a5b4cf6, rollback 0b7e2328 | same, plus exact times (0.4.12 13:01:30 IST; 0.4.10 08:30:44; 0.4.9 live 07:26:53; 0.4.8 01:07:46) | DONE: exact times appended; ids verified correct | Cloudflare deploy list; console-0412-deploy.md |
| console | 0.4.12 | releases.csv L137 (0.4.10) | row is column-shifted: deploy id 0b7e2328 under "how", rollback only inside "logic", deploy_id and rollback_id columns empty | deploy 0b7e2328-2a7c-4487-9db7-384207c58bce, rollback 303b22ce-6695-4dcc-a706-ec8883cc86da, 08:30:44 IST | DONE: corrected row appended (old row kept) | console-0410-deploy.md; Cloudflare list |
| console | 0.4.12 | releases.csv L139 (0.4.12) | column-shifted: deploy and rollback ids inside "how", missing deploy_id/rollback_id columns | deploy 8a5b4cf6..., rollback 0b7e2328... | DONE: corrected row appended | console-0412-deploy.md |
| console | 0.4.12 | releases.csv (0.4.11) | no row | 0.4.11 never deployed alone; live inside 0.4.12 deploy 8a5b4cf6 | DONE: row appended | PR #23 merged inside #24; CHANGELOG |
| console | 0.4.12 | version-history.csv | 0.4.10, 0.4.11, 0.4.12 rows present, date only | add exact times | DONE: reconcile row appended | Cloudflare list |
| console | 0.4.12 | websites.csv / products.csv | 0.4.6 (5 Dec) and 0.4.5 (2 Dec) | 0.4.12 | DONE: superseding rows appended | live /version.json |
| console | 0.4.12 | dossier/console.md, NOW.md | correct; no repo-state note | repo CHANGELOG state noted | DONE: appended | n/a |
| console | 0.4.12 | repo CHANGELOG.md (default branch claude/master-console-complete-882589, head 8e9485f911b4) | headings 0.4.7 to 0.4.12 read "not deployed" | deployed with ids from releases.csv | PROPOSED: docs-only PR by owner/auditor (not pushed) | gh contents |
| console | 0.4.12 | repo version files | package.json 0.4.12, releases.json 0.4.12 (live and default agree) | same | NONE | gh contents |
| console | 0.4.12 | console D1 corporate-games-master-console | no version table (tables listed in dossier) | none | NONE (no row to change) | D1 sqlite_master read-only |
| bingo | 1.8.4 | VERSIONS.csv | 1.8.4, 6 Dec, deploy 1ef0bca5, rollback b2fbd143 | same; real deploy 07:09:50 IST | DONE: time and mismatch note appended | Cloudflare list; bingo-184-deploy.md |
| bingo | 1.8.4 | LIVE FILE /version.json and repo version.json (9d2d241, master) | releasedAtIST 2026-12-06T20:00:00+05:30 | 2026-12-06T07:09:50+05:30 (a time after the deploy was impossible when it went live) | PROPOSED: fix in the next audited Bingo release (a docs-only Pages redeploy still needs an audit); recorded in VERSIONS.csv, dossier, releases/version-history | live curl vs Cloudflare created_on |
| bingo | 1.8.4 | releases.csv, version-history.csv | 1.8.4 present with deploy 1ef0bca5; 1.8.0 missing in releases.csv | add time; backfill 1.8.0 (048de697, 3 Dec 15:26 IST) | DONE: rows appended | Cloudflare list |
| bingo | 1.8.4 | websites.csv / products.csv | 1.8.0 (3 Dec) / 1.7.1 (2 Dec) | 1.8.4 | DONE: superseding rows appended | live /version.json |
| bingo | 1.8.4 | dossier/bingo.md, NOW.md | correct; no time | add | DONE: appended | n/a |
| bingo | 1.8.4 | repo | package.json, version.json, apps/edge/src/releases.json, CHANGELOG all 1.8.4; PR #23 merged to master 01:42:00Z (438230c6c312) | same | NONE | gh |
| bingo | 1.8.4 | Bingo D1 corporate-bingo | only generic `kv` table, no version/release keys | none | NONE | D1 read-only |
| housie | 1.17.8 | VERSIONS.csv | 1.17.8, 6 Dec, deploy 9fdfcbda, rollback 861dda52 | same; 08:02:51 IST; 1.17.2 deploy was 23:07 IST (recorded 23:15 IST = report time) | DONE: times appended | Cloudflare list; housie-1178-deploy.md |
| housie | 1.17.8 | releases.csv | 1.17.8 present; 1.17.0 and 1.17.2 missing | backfill 1.17.0 (b3240a0f), 1.17.2 (7caefbb5) | DONE: 2 rows appended | Cloudflare list |
| housie | 1.17.8 | version-history.csv, websites.csv, products.csv | websites.csv 1.17.3; products.csv 1.16.1 | 1.17.8 | DONE: rows appended | live /version.json |
| housie | 1.17.8 | dossier/housie.md, NOW.md | correct | add times | DONE: appended | n/a |
| housie | 1.17.8 | repo | package.json, releases.json, CHANGELOG 1.17.8 on live commit and master (27915ad0847f); releases.json 1.17.6 to 1.17.8 say "time set at deploy" | real times known now | PROPOSED: stamp times in next release (cosmetic) | gh |
| housie | 1.17.8 | Housie D1 corporate-tambola | only generic `kv` table, no version/release keys | none | NONE | D1 read-only |
| luckydraw | 1.6.5 | VERSIONS.csv | 1.6.5, 6 Dec, deploy fb244556, rollback 20b078e1 | same; 08:44:30 IST | DONE: time appended | Cloudflare list; ld-165-deploy.md |
| luckydraw | 1.6.5 | releases.csv | 1.6.5 present; 1.6.0 missing | backfill 1.6.0 (c28ac2bf, 3 Dec 15:39 IST) | DONE: row appended | Cloudflare list |
| luckydraw | 1.6.5 | version-history.csv, websites.csv, products.csv | websites.csv 1.6.0; products.csv 1.5.6 | 1.6.5 | DONE: rows appended | live /version.json |
| luckydraw | 1.6.5 | dossier/luckydraw.md, NOW.md | correct | add time | DONE: appended | n/a |
| luckydraw | 1.6.5 | repo | package.json, version.json, releases.json, CHANGELOG 1.6.5; PR #21 merged 03:18:03Z (41eb27dedd48); default branch feat/luckydraw-on-engine-2026-10-31 | same | NONE | gh |
| luckydraw | 1.6.5 | Lucky Draw D1 corporate-luckydraw | only generic `kv` table, no version/release keys | none | NONE | D1 read-only |
| luckydraw | 1.6.5 | open items already in dossier | Razorpay hosts in built CSP; partner-terms.html:51 | unchanged by this job | NONE (not a version issue) | ld-165-deploy.md |
| Moneypenny | 0.5.0 | VERSIONS.csv | 0.5.0 6 Dec, Worker version 2ef05323, rollback d4cfe90a | same; deployment 4554b1b9 at 6 Dec 01:19:49 IST | DONE: time and repo state appended | Workers deployments API |
| Moneypenny | 0.5.0 | releases.csv, version-history.csv | present, correct | add time | DONE: reconcile row | same |
| Moneypenny | 0.5.0 | websites.csv | 0.4.1 dark, 5 Dec, rollback 8893855d | 0.5.0 | DONE: superseding row appended | same |
| Moneypenny | 0.5.0 | repo master | master is 0.2.0 (3f09172bdc9b); PR #8 merged into stacked branch mnp-returned-credit-365; be79316 is 23 commits ahead of master | live code not on master | PROPOSED: owner/audited merge of the stacked chain into master | gh PR #8 base, compare |
| Moneypenny | 0.5.0 | repo CHANGELOG | 0.5.0 and 0.4.2 "not deployed" | deployed 6 Dec 01:19:49 IST / 5 Dec 17:33 IST | PROPOSED: docs fix on the branch (not pushed) | gh contents |
| Moneypenny | 0.5.0 | database | Durable Object (SQLite), not D1 | no version row expected | NONE (not read) | wrangler.toml, dossier |
| IT Services | 0.3.0 | VERSIONS.csv | 0.3.0 6 Dec, deploy 5e492f47, rollback 78019549; 0.2.2 note says "deployed 5 Dec 00:05 IST" | 0.3.0 at 6 Dec 00:59:11 IST; 0.2.2 first live 4 Dec 23:27:34 IST (681d0fae) | DONE: time appended; 0.2.2 correction appended | Cloudflare list (also PR #8 merge 17:57:13Z) |
| IT Services | 0.3.0 | version-history.csv L323 (0.2.2) | date 2026-12-05 | 2026-12-04 (IST) | DONE: correction row appended (old row kept) | Cloudflare list |
| IT Services | 0.3.0 | dossier/it-services.md, NOW.md | NOW.md old line says "5 Dec 00:15 IST" for 0.2.2 | 4 Dec 23:27 IST | DONE: correction appended (old NOW lines kept) | same |
| IT Services | 0.3.0 | repo | master 0cdbe05b05a9 carries 0.3.0 in CHANGELOG and static/version.json | same | NONE | gh |
| IT Services | 0.3.0 | D1 itservices-payments | d1_migrations is the schema list, no product version row | none | NONE (not read beyond table names) | D1 read-only |
| all seven | n/a | GitHub tags/releases | no tag or release object for any live version (older tags only) | optional | PROPOSED: owner decides on tagging | gh tags/releases |
| all seven | n/a | memory notes | games-releases-state: 5 Dec night state; games-dual-currency: no version state | current 6 Dec state | DONE: appended to both (nothing rewritten) | n/a |

## Files changed in ops-register (all append-only except VERSIONS.csv notes)
VERSIONS.csv (7 notes updated in place), releases.csv (+9 rows: 3 console, 1 home not-live, 5 backfills), version-history.csv (+9 rows), websites.csv (+6 superseding rows), products.csv (+5 superseding rows), dossier/{home,console,bingo,housie,luckydraw,moneypenny-credits,it-services}.md (appended section), NOW.md (one new line at the top of the pipeline list), this report. Memory: games-releases-state-2026-12-05.md and games-dual-currency-order-2026-12-05.md (appended).

## Left alone, with the reason
- pages.csv: per-page version values are dated reads ("2.6.1, 2 Dec (read)"), not live claims; rewriting 130 historical rows would break append-only. The VERSIONS.csv PAGES row already says the per-page version is the site version.
- releases.csv and version-history.csv old rows (including the column-shifted L137 and L139): kept; corrected rows were appended.

## Proposals that need the owner or an audited release (nothing here was done)
1. Bingo: live version.json releasedAtIST 2026-12-06T20:00:00+05:30 should be the real deploy time 07:09:50 IST. Needs a new audited Bingo release (the served file only changes by deploy).
2. Home 2.6.5 (PR #19, head 056f714ee484): needs two independent audits, then owner approval, before any merge or deploy. It is stacked on the unmerged 2.6.4 branch.
3. Home repo: merge the 2.6.4 branch chain into the default branch (home-bar-qa is at 2.6.2) so the repo default matches live; CHANGELOG on that branch still says "NOT deployed".
4. Moneypenny repo: master is 0.2.0; live 0.5.0 sits on stacked branches (PR #8 base mnp-returned-credit-365). Owner decides the merge into master; audited. CHANGELOG headings 0.4.2 and 0.5.0 still say "not deployed".
5. Console repo: CHANGELOG.md headings 0.4.7 to 0.4.12 still say "not deployed" on the default branch. Docs-only PR (no code), by owner or an auditor.
6. Housie, Bingo, Lucky Draw: releases.json entries have no stamped times (Housie says "time set at deploy"); cosmetic, fix in the next release.
7. Tags and GitHub releases for the live versions: none exist; owner decides whether to create them.
8. Database rows: none found, so no database write is needed. Nothing was written to any database. (Moneypenny's Durable Object was not read.)

## Honest limits
- Signed-in screens and any browser rendering were not checked (version and deploy records only).
- Cloudflare times are the Pages/Workers record creation time; the served file's own stamp can differ by seconds (Housie builtAt 02:32:21Z vs deploy 02:32:51Z).
- The order's text and the memory note said Home "2.6.3" in some places (the 6 Dec builder report, websites.csv); those older statements are superseded, not edited.
