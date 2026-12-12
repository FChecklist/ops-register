# Portfolio inventory (12 Dec 2026)

Read with [../PROJECTS.json](../PROJECTS.json) and [PROJECT_REGISTRY.md](PROJECT_REGISTRY.md). Per-product pages: [../projects/](../projects/).

**Honesty note.** Repo default branches and CLAUDE.md presence come from [../checklists/REG-REPOS.csv](../checklists/REG-REPOS.csv), last checked **2 Dec 2026**. They are stale and marked "check" where they look wrong. Live versions come from [../VERSIONS.csv](../VERSIONS.csv) (latest rows, 6-12 Dec). Nothing here was re-read live for this PR. `UNKNOWN` = not in the registry. `ACCESS REQUIRED` = someone must give access.

## 1. Identity and hosting

| Id | Product (short name) | Project code | GitHub repo(s) | Default branch (per REG-REPOS, 2 Dec) | Live version (VERSIONS.csv) | Host (Cloudflare / Vercel) | Live URL and status | Database | Auth | Payment gateway |
|---|---|---|---|---|---|---|---|---|---|---|
| P01 | Daily marketing | DAILY_MKTG (needs confirmation) | daily-marketing-activities, marketing-ledger, ledger-reports, scheduler | main | 0.4.0 (10 Dec) | Cloudflare Pages `dailymarketingactivities` | dailymarketingactivities.pages.dev, live | D1 `dailymarketing` | cookie login, provider UNKNOWN | none |
| P02 | infisuite mail and Excel | **not registered** | none recorded | UNKNOWN | none | none | none | Excel tracker, location ACCESS REQUIRED | mail connector, ACCESS REQUIRED | none |
| P03 | Partner Circle and API Hub | **not registered** (group UNASSIGNED) | partner-circle; api-hub (branch shown: `boss16/ignore-wrangler-cache`, check) | main; check | partner-circle not deployed; api-hub UNCHECKED | Cloudflare Pages `veridian-api-hub` (API Hub) | api-hub: veridian-api-hub.pages.dev, UNCHECKED | UNKNOWN | UNKNOWN | none recorded |
| P04 | Moneypenny credits, IT Services, Razorpay | MONEYPENNY, IT_SERVICES (needs confirmation) | moneypenny; itservices-site | master | Moneypenny 0.5.4; IT Services 0.3.0 | Cloudflare Worker `moneypenny`; Pages `itservices-rajat-agarwal` | live (GET 6-7 Dec) | D1 `itservices-payments` | UNKNOWN | Razorpay: ACCESS REQUIRED |
| P05 | Games (Home, Console, Housie, Bingo, Lucky Draw) | CORP_TAMBOLA (needs confirmation) | corporate-home, corporate-console, corporate-tambola, corporate-bingo, corporate-luckydraw; hidden: corporate-tic-tac-toe, corporate-snakes-and-ladders, corporate-luck-by-chance | master (most); check console, home, luckydraw | Home 2.6.5; Console 0.4.15; Housie 1.17.14; Bingo 1.8.8; Lucky Draw 1.6.6 | Cloudflare Pages (5 products); Workers `corporate-console-cron`, `corporate-tambola-cron`, `corporate-luckydraw`, `corporate-games-master-console` | corporatetambola.com subdomains, live | D1 (7 names, see P05 page) | console sign-in, provider UNKNOWN | via console (PAY_VIA_CONSOLE); gateway via P04 |
| P06 | Townhall Records | TOWNHALL (needs confirmation) | townhall-records (branch shown: `townhall-items-2026-11-02`, check); voter-list; attendance; meeting and election (empty) | main; check | site 0.8.0; voter list 0.27.2; attendance 0.20.1 | Cloudflare Pages | townhall-records.com and subdomains; meetings and elections NOT LIVE | D1 `voter-list`, `attendance` | UNKNOWN | none in R1 |
| P07 | DPDP | VERIDIAN group (needs confirmation) | veridian-dpdp (copy); compliance-tracker (contains DPDP app) | main | 0.2.3 (4 Dec) | Pages `veridian-dpdp-app` (per REG-REPOS) | dpdp.veridian-aios.com, live; **0.2.3 source missing** | D1 `dpdp-telemetry` | UNKNOWN | none |
| P08 | Projexa | **PRJX** (owner-confirmed 9 Dec) | projexa | main | 0.3.0 (12 Dec) | **Vercel** `projexa` (status PAUSED per PROJECTS.json: conflict) | projects.projexa-ai.com, live per registry | Supabase `projexa` (evpckeuxgvahguwsaeul); CMPL for compliance API | Supabase auth, roles not confirmed | none |
| P09 | Rajat Sir startup coach | RAJATSIR (needs confirmation) | rajatsir-site; startup-coach-site | master | 1.4.0 (2 Dec; "built, not deployed" in S-C brief: conflict) | Cloudflare Pages `rajat-agarwal-startup-coach` | startup.rajatsir.com (address to confirm), live per registry | UNKNOWN | UNKNOWN | none in R1 |
| P10 | Vastu Draw | VDRW (owner-confirmed domain) | vastu-draw (private); source folder vastu-mockup (local) | UNKNOWN (not in REG-REPOS) | 1.0.2 (11 Dec); source 0.13.1 | Cloudflare Pages `vastu-draw`; Worker `vastu-draw-sync` | vastu-draw.pages.dev, live | none on server (browser storage); relay data erased after 7 idle days | none (no console) | none |
| P11 | Jyotish and Lal Kitab Horary | LALKTB (in LALKITAB group) | jyotish-engine (PUBLIC), jyotish-code (PUBLIC) | main | not live | none | not live | D1 `jyotish-rules` | UNKNOWN | none |
| P12 | Moneypenny chats | MONEYPENNY group | moneypenny-chat | main | UNCHECKED | Worker `moneypenny-chat` | not embedded on live pages | D1 `moneypenny-chat` | UNKNOWN | none |

Other registered things (not in the 12 priorities, listed so no one forgets them): ops-register (registry), lucifer-site, veda-advisors, sumeet-spec, partner-circle (see P03), domain-registry, mom-app, proof-forge, monopoly, compliance-tracker (CMPL), and the owner's other repos in PROJECTS.json project_groups VERIDIAN and UNASSIGNED. Their status is **UNKNOWN in this inventory** unless a row says otherwise.

## 2. Docs, CLAUDE.md, tests and status

| Id | Docs (README / CHANGELOG / KNOWLEDGE) | CLAUDE.md in repo | Tests (last recorded count in registry) | Status (one line) | Docs standard adopted |
|---|---|---|---|---|---|
| P01 | Y / Y / Y (2 Dec) | UNKNOWN | UNKNOWN | Live 7, Open 5, Blocked 2 | no |
| P02 | none | none | none | Open | n/a |
| P03 | N / N / N (partner-circle, api-hub) | UNKNOWN | partner-circle "154 pass" (ops-register 0.1.4, not re-run); api-hub "green" (0.1.6) | Partner Circle not deployed | no |
| P04 | Moneypenny Y / Y / N; IT Services N / N / N (REG-REPOS) | UNKNOWN | UNKNOWN | Live (Moneypenny 0.5.4; IT Services 0.3.0); payment unproven | no |
| P05 | KNOWLEDGE / CHANGELOG / version.json in root (REG-REPOS, 2 Dec): Home N / Y / Y; Console N / Y / N; Housie N / Y / N; Bingo N / Y / Y; Lucky Draw N / Y / Y | UNKNOWN | console "97 test files" (6 Dec); Bingo CI green (PR 27 head af6aa47); Housie suite per release notes | Games 17 YES / 11 NO / 13 LATER / 59 OWNER (100-step) | no |
| P06 | site NYN; voter-list YYN; attendance YYY (2 Dec) | UNKNOWN | site: **no full suite run** (plan section 40); voter list and attendance: per release notes | 16 YES / 6 NO / 49 LATER / 29 OWNER | no |
| P07 | veridian-dpdp NYN | UNKNOWN | failing app tests recorded as blocked | 8 / 6 / 64 / 22 | no |
| P08 | N / Y / N (projexa) | UNKNOWN | CI failing on PR 509 (keyboard test) | 17 / 52 / 19 / 12; scope 111 rows | no |
| P09 | N / Y / N (rajatsir-site) | UNKNOWN | 196 run, 194 pass, 2 skipped (e9a0fa1, plan section 36) | 10 / 43 / 38 / 9 | no |
| P10 | UNKNOWN (vastu-mockup CHANGELOG.md and DEPLOYS.md exist per VERSIONS.csv) | UNKNOWN | UNKNOWN | 20 pass / 16 no / 6 partial / 58 not checked (plan); 51 built (CL file): **conflict** | no |
| P11 | none | UNKNOWN | none | 28 built (file) vs 23 YES (brief): **conflict** | no |
| P12 | UNKNOWN | UNKNOWN | UNKNOWN | UNCHECKED | no |

## 3. Existing resources (what exists and is recorded)
- Registry files in this repo: PROJECTS.json, VERSIONS.csv, version-history.csv, releases.csv, audits.csv, tests.csv, pending.csv, products.csv, websites.csv, pages.csv, NOW.md, GATES.md.
- 21 checklist CSVs and the INDEX in [../checklists/](../checklists/) (210 points, plus 100-point files for VDRW and LALKTB).
- Registers of repos (57 rows), pages, .md files, work log, pending items and versions in [../checklists/](../checklists/).
- Dossiers: [../dossier/](../dossier/) (one file per product; INDEX lists them).
- Plans: [../plans/](../plans/) (P10, P11 commercial release plans).

## 4. Missing resources (not in the registry)
- A Cloudflare Pages and Workers inventory (PROJECTS.json says not inventoried).
- A Vercel domain list beyond the two projects.
- A Supabase schema inventory, including the `app_versions` table (missing in Projexa).
- A CLAUDE.md, README and tests check per repo (most cells above are UNKNOWN).
- Source for DPDP 0.2.3.
- Razorpay account and mode record (ACCESS REQUIRED; owner only).
- Owner confirmation of 10 project groups (all "needs_confirmation").
- The Sumeet 111-requirement list in a readable form (scope source for P08).
- Rollback ids for several releases (Home 2.6.5, Console 0.4.15, Lucky Draw 1.6.6, VDRW 1.0.2): UNKNOWN in this inventory.

## 5. Inconsistencies (to fix or check)
1. Projexa: PROJECTS.json says PAUSED by owner; release 0.3.0 went live on 12 Dec 2026.
2. Payment chain: VERSIONS.csv says "live end to end"; CL-MONEYPENNY-PAYMENTS index says switches "all OFF". See [../checklists/DISCREPANCIES.md](../checklists/DISCREPANCIES.md).
3. Vastu Draw checklist: 51 built (file) vs 49 YES (S-D brief) vs 20 PASS (plan 39). Three counts.
4. LALKTB: 28 built (file) vs 23 YES (S-D brief).
5. RajatSir 1.4.0: live (2 Dec) vs "built, not deployed" (S-C brief, 11 Dec).
6. RajatSir startup address: `startup.rajatsir.com` vs `startupcoach.rajatsir.com` (owner decision 10 Dec per plan).
7. Stale versions in REG-REPOS (2 Dec): e.g. Bingo 1.7.1 and Housie 1.16.1 there; live 1.8.8 and 1.17.14 in VERSIONS.csv.
8. Default branches shown as feature branches (api-hub, townhall-records, corporate-console, corporate-luckydraw, corporate-home): check.
9. Bingo live label 1.8.6 vs claim check 1.8.7 (S-B brief, 11 Dec). Release 1.8.8 went live 12 Dec 01:14 IST; the label fix is not confirmed here.
10. Owner's own Google account spellings differ between PROJECTS.json and the S-A note. Owner to confirm (do not copy the addresses into shared docs).
11. vastu-draw is listed under UNASSIGNED and under VDRW in PROJECTS.json; REG-REPOS does not list it.
12. Some CORRECTION rows (6-7 Dec) sit under older rows with shifted columns (see [../checklists/DISCREPANCIES.md](../checklists/DISCREPANCIES.md)).

## 6. Duplicate docs and repos
- `veridian-dpdp` is a copy of the DPDP app inside `compliance-tracker`. Decide which is canonical (owner decision).
- `marketing-ledger` and `daily-marketing-activities` both hold marketing records. Canonical source for each record: UNKNOWN; decide one per record type.
- Superseded status tables: CHECKLIST-REWORK-2026-12-02 and MARKETING-STATUS-2026-12-02 (listed as SNAPSHOT in [../README.md](../README.md)). Do not update them.
- `NOW.md` and the coordinator plan both carry status. NOW.md is the live state; the plan is a dated record.

## 7. Operational, incomplete and needs attention
| Class | Products |
|---|---|
| Operational (live and in use) | P01 (site), P04 (Moneypenny, IT Services), P05 (Home, Console, Housie, Bingo, Lucky Draw), P06 (site, voter list, attendance), P07 (DPDP site), P08 (Projexa, with gaps), P09 (startup site), P10 (Vastu Draw) |
| Incomplete (built or partly built, not finished) | P03 (Partner Circle not deployed), P05 (hidden games, console 0.4.16), P09 (audits missing), P11 (not live), P12 (not checked) |
| Needs attention now | P06 (public payment key hash, owner rotation), P07 (source missing), P08 (edge v24, role mapping, PAUSED conflict, app_versions), P04 (payment switch state, live commit), P02 (no project code), P10 (count conflict, device tests) |
