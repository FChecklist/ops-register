# P6 builder rows still NO: file and exact change (13 Dec 2026)

Each row can run in parallel by a second session. Evidence is in CL-TOWNHALL-100.csv. Rows in APP-DEPLOY-PLAN.md and the attendance brief are not repeated here.

| row | step | file or place | exact change |
|---|---|---|---|
| 8 | Read releases.csv for 3-4 Dec Townhall deploys; confirm deploy and rollback ids. | releases.csv | releases.csv: append the 3 rows in batch3/releases-rows.csv (PR for batch 3); confirm the 0.27.2 and console ids with the Cloudflare deployment list (read-only) |
| 9 | Confirm voter-list 0.27.2 rollback bf7270de and 6e6... rollback in releases.csv; mark unverified if missing. | VERSIONS.csv line 9 (voter-list) | VERSIONS.csv line 9 (voter-list): resolve the two deploy ids (bf7270de vs 6e651eaa) and the rollback (6e651eaa vs 6206b7f9) from the Cloudflare deployment history (read-only); then correct the note |
| 10 | Confirm hoa 0.8.0 deploy record exists. | TO CONFIRM | TO CONFIRM: builder to define |
| 15 | Commit reconcile as one docs PR on a branch. | ops-register PROJECTS.json and README | ops-register PROJECTS.json and README: the reconcile PR (one docs PR listing steps 1-14 results) |
| 16 | voter-list: route list and auth per route (requireAuth on every API route). | voter-list repo apps | voter-list repo apps: list every API route and check each requires auth (grep apps/**/routes); write the list in docs/technical |
| 17 | voter-list: input audit: registration number mandatory (page and API) per 0.27.x. | voter-list | voter-list: check registration number is mandatory on page and API (grep the form and API validation) |
| 18 | voter-list: logic audit: publish, sign, election steps (CL-TOWNHALL-02). | voter-list | voter-list: publish, sign, election steps: walk the code path and record in CL-TOWNHALL-02 evidence |
| 19 | voter-list: output audit: status codes and error messages (no "We could not" wording per rule). | voter-list | voter-list: check error messages contain no We could not wording (grep public/) |
| 20 | voter-list: code audit for secrets; confirm none in repo. | voter-list | voter-list: grep the repo for secrets (keys, tokens); record zero or the file |
| 22 | attendance: route list and auth; /attend/<id> opens page (fix 0.20.1). | attendance repo | attendance repo: list routes; open /attend/<id> live on a test id; record HTTP code |
| 23 | attendance: input audit on attendance mark. | attendance repo | attendance repo: input validation for the mark form (code review) |
| 24 | attendance: logic audit on duplicate marking. | attendance repo | attendance repo: duplicate-mark logic test or review |
| 27 | hoa site: US wording rules applied. | townhall-records site | townhall-records site: US wording check on hoa pages (grep the list of forbidden words in docs/WORDING or the rules) |
| 34 | Payment key_hash in public repo (CL-TOWNHALL-10): find file and line, no value copied. | townhall-records or voter-list | townhall-records or voter-list: find the payment key_hash line (grep; do not copy the value); record file and line only |
| 36 | Output audit: 404 and 500 pages on each host. | 500 page | 500 page: add a custom 500 page or accept; the functions file functions/_middleware.js has no error response (not testable read-only) |
| 37 | Security: check each host for a public admin route without auth. | each host | each host: list public admin routes and check auth (live GET, read-only) |
| 42 | Output: CHANGELOG for each product says live status (CL-TOWNHALL-12). | CHANGELOG of each product | CHANGELOG of each product: add the live status line (voter-list, attendance, townhall-records) |
| 43 | Records: voter-list CHANGELOG "not deployed" lines corrected. | voter-list CHANGELOG | voter-list CHANGELOG: correct the not deployed lines for live versions |
| 44 | Records: townhall-records CHANGELOG 0.4.0 "not deployed" corrected. | townhall-records CHANGELOG 0.4.0 | townhall-records CHANGELOG 0.4.0: correct the not deployed line |
| 45 | Records: 0.3.3 date fix. | registry 0.3.3 date fix (release date filled) | registry 0.3.3 date fix (release date filled) |
| 56 | Triage voter-list 1 open PR; keep or close. | voter-list open PRs | voter-list open PRs: triage list (gh pr list) and decision per PR |
| 57 | Triage hoa, rwa open PRs (2 on townhall-records). | hoa and rwa open PRs on townhall-records | hoa and rwa open PRs on townhall-records: triage list and decision |
| 61 | Remove stale "not deployed" wording from all Townhall records. | Townhall records (registry and CHANGELOGs) | Townhall records (registry and CHANGELOGs): replace stale not deployed wording |
| 62 | Check attendance open issue (1) and close if stale. | attendance | attendance: open issue (1): close if stale (gh issue list) |
| 63 | voter-list issue (1) triage. | voter-list | voter-list: open issue (1): triage (gh issue list) |
| 64 | 139 mark on all Townhall pages: test with a planted Latin-only page (must fail). | mark test | mark test: add a planted Latin-only page case in apps/api/test/mark139.test.ts that must fail |
| 66 | Run CI for each Townhall repo; record run ids in tests.csv. | tests.csv rows for CI runs | tests.csv rows for CI runs: townhall-records 49021840731 (0.8.5), voter-list 47295278662, attendance 47214502749 (see CI evidence) |
| 67 | Record every fix in releases.csv with rollback id. | releases.csv | releases.csv: add rows with rollback ids for each fix (0.8.1 to 0.8.5 site rows exist; app rows missing) |
| 68 | Update PROJECTS.json townhall entries (status stays needs_confirmation until owner confirms). | PROJECTS.json | PROJECTS.json: Townhall entries (status stays needs_confirmation) |
| 70 | Check D1 access rules for voter data; no personal data in public repo. | D1 access rules for voter data | D1 access rules for voter data: read the migration and the rules file; record |
| 71 | Confirm voter-list uses the one shared D1 database. | voter-list | voter-list: confirm one shared D1 database (wrangler config) |
| 72 | Confirm Moneypenny chat mount plan (P12 dependency) recorded, not built. | Moneypenny chat mount plan | Moneypenny chat mount plan: record reference only |
| 73 | Confirm no link from Townhall to a retired game page. | Townhall | Townhall: grep for links to retired game pages (site and app) |
| 74 | Stop and check RAM before the next phase. | RAM check | RAM check: coordinator step (no file) |
| 75 | Write the fix list with owner-needed items separated. | fix list | fix list: write docs/technical/FIX-LIST.md with owner-needed items separated |
| 76 | Live GET of each Townhall host: HTTP 200 and expected version. | live GET of each host | live GET of each host: home, hoa, rwa, strata, voter-list, voterlist, console, attendance (recorded 13 Dec); apex 301 is the expected redirect; record as a rule |
| 83 | OnePlus: check each Townhall page at phone width; record. | OnePlus phone check of each Townhall page (owner device) | OnePlus phone check of each Townhall page (owner device) |
| 85 | tests.csv rows for every CI run. | tests.csv | tests.csv: one row per CI run cited in this checklist |
| 87 | Triple-sync: VERSIONS.csv, version-history.csv, each CHANGELOG match. | triple-sync | triple-sync: VERSIONS, version-history, CHANGELOG match for 0.8.5 (registry rows for 0.8.5 written by coordinator) |
| 88 | Secret scan of all public Townhall repos (names only). | secret scan of each public Townhall repo (names only; coordinator secret scanning) | secret scan of each public Townhall repo (names only; coordinator secret scanning) |
| 89 | Check every public repo for personal data. | public repos personal-data check | public repos personal-data check: grep for personal e-mails and phones in site/ and apps/api/public |
| 96 | Handout entry with ids. | handout entry with the ids in this checklist (docs/handouts) | handout entry with the ids in this checklist (docs/handouts) |
| 97 | Progress line to owner. | progress line to owner (coordinator) | progress line to owner (coordinator) |
| 98 | Re-check RAM; release locks. | RAM re-check and lock release (coordinator) | RAM re-check and lock release (coordinator) |
| 100 | Mark P6 complete only if every Proven item has evidence. | P6 complete only when every row is YES (not yet) | P6 complete only when every row is YES (not yet) |

## Not in this list

- Rows 31, 32, 33, 38, 39, 41, 46, 50-54, 92, 93: app not deployed (see APP-DEPLOY-PLAN.md).
- Rows 25, 35, 78, 94: attendance repo (see ATTENDANCE-FIX-BRIEF.md, PR 178).
- Owner rows (14): see the owner list.
