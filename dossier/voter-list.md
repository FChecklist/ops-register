# Voter List (voterlist.townhall-records.com) dossier (written 2 Dec 2026; update in place after every release)

Plain English. Status words: Built, Audited, Live, Proven. "unchecked" means I did not look at it live today.

## 1. Identity

- Name: Voter List (the Townhall product that keeps the list of who may vote or attend for a homeowners association or similar body). It also holds the Attendance, Results, Meetings and Elections screens (the last three are switched off in production).
- Repo: FChecklist/voter-list (public). Local clones: C:\ct\voter-list (working), C:\ct\vl-deploy (throwaway clone with the real D1 ids filled in; has an uncommitted change), C:\ct\docs3\voter-list (fresh clone used for this note, HEAD 9b16c48 = PR33 merge).
- Live address: voterlist.townhall-records.com (added 1 Dec). Cloudflare Pages project: voter-list. The older address voter-list.pages.dev still points to the same project.
- Hosting: Cloudflare only (Pages Functions plus D1 database). Not on Vercel. Pages has no Git link, so a merge never deploys by itself; a deploy is a separate act.
- Registry code: unchecked (not looked up in products.csv for this note).
- Market focus (owner, 1 Dec): Townhall is for USA homeowners associations only, dollars only, US words and dates. Version 0.27.0 is the release that made the wording and dates American.
- Databases (names and ids are identifiers, not secrets): live D1 "voter-list" id 61171e0a-0cf7-4ef8-99ee-d239dad583a7; preview D1 "voter-list-preview" id 7fc651ef-0c25-4207-a2b7-554f2deca000.
- The wrangler.toml in the repo carries PLACEHOLDER ids (REPLACE_WITH_D1_ID_AFTER_wrangler_d1_create). A real deploy must run from a throwaway clone that has the real ids put in (that is what C:\ct\vl-deploy is for). Never commit the real ids over the placeholders.

## 2. Now (2 Dec 2026)

- Live version: 0.27.0 (Built, Audited, Live). Deploy id 6206b7f9 (2 Dec). Rollback id: 6321127e-c291-4fe5-ac66-231c5d094ea5 (that is 0.26.1).
- Migration 0032 (list time zone name) was applied to the live D1 before the code. The live "societies" table has 0 rows, so nobody real is using it yet.
- Payments are OFF (money switch is an owner gate, G2). Meetings, Elections and Results are DARK in production (switched off by flags). The ELECTIONS_ENABLED value on live is unchecked.
- Proven? Not yet in the strict sense. The live site answers and the version page shows 0.27.0, but no signed-in organizer journey has been walked on live by a person. Signed-in screens are unchecked.
- Known live fault: the live /version.json shows releasedAt as null (the date field is blank). Cosmetic, listed in pending.
- Tests: about 1,457 pass and 3 fail on a Windows machine (the three are path-scan tests that fail the same way on main; recorded in pending.csv line 86). CI file .github/workflows/test.yml runs the tests and never deploys.

## 3. Version history

46 versions in CHANGELOG.md (0.1.0 to 0.27.0, including 0.18.1 and 0.26.1). One row per version, with date, commit and the CHANGELOG line, is in version-history-part3.csv (item "voter-list"). Dates below are the day each version first appeared in git. Only 0.26.1 and 0.27.0 were deployed to real Cloudflare through BOSS; the others were built and audited on branches. The CHANGELOG header for every version still says "not deployed yet" (see faults).

| Version | Date | What it was | PR or commit |
|---|---|---|---|
| 0.1.0 | 21 Nov | First versioned release (the product as it already was). CHANGELOG itself says 17 Nov. | e1b3595 |
| 0.2.0 to 0.2.4 | 25 Nov | Attendance chunks 1-2, first build and fixes | 1c704a8, 24ee5aa, a3ad8b9, efa4b6d, 40895a6 |
| 0.3.0 to 0.3.11 | 25 Nov | Attendance chunks 1-2, audit rounds 1-16, one fix per round | 590ccf0 to 2fd57cf |
| 0.3.12 | 26 Nov | Last Attendance chunk fix | 16a90b4 |
| 0.4.0, 0.4.1 | 25 Nov | Results module | 068892c, 6006c6f |
| 0.5.0 | 26 Nov | Meetings module (dark) | b5cae00 |
| 0.6.0 | 26 Nov | Elections module (dark) | fa5c6ff |
| 0.7.0 | 29 Nov | Eligibility snapshot v1 | 0ddbee6 |
| 0.8.0 | 29 Nov | Proxies (PR11) | 534e9b5 |
| 0.9.0 | 29 Nov | Snapshot v3 (PR12) | 35b15c0 |
| 0.10.0 | 29 Nov | Safer uploads (PR13) | a55aab7 |
| 0.11.0 | 29 Nov | Attendance service reader (PR14) | bd16dab |
| 0.12.0 | 29 Nov | EL-5 automatic close (PR15) | a28ae7e |
| 0.13.0 | 29 Nov | EL-2 postpone or cancel (PR16) | 026aa37 |
| 0.14.0 | 29 Nov | EL-3 proxy ballots (PR17) | 4b2eb76 |
| 0.15.0 | 29 Nov | MT-4 notice window (PR18) | eb544a6 |
| 0.16.0 | 29 Nov | MT-2 votes (PR19) | 19918a5 |
| 0.17.0 | 29 Nov | MT-5 adjourn (PR20) | 7ab87a6 |
| 0.18.0 | 29 Nov | MT-3 quorum (PR21) | da79357 |
| 0.18.1 | 29 Nov | F1 fix (PR23) | 070623b |
| 0.19.0 | 30 Nov | MT-8 signing (PR24) | 52bc268 |
| 0.20.0 | 30 Nov | Signer page (PR25) | b732f67 |
| 0.21.0 | 30 Nov | EL-7 (PR26) | a3de005 |
| 0.22.0 | 30 Nov | MT-13 screens (PR27) | 93da6d3 |
| 0.23.0 | 30 Nov | EL-6 screens (PR28) | e4da6cd |
| 0.24.0 | 30 Nov | MT-7 minutes (PR29) | fb8d3de |
| 0.25.0 | 30 Nov | One change at a time on the Meetings page (PR30) | f8b64ab |
| 0.26.0 | 30 Nov | Minutes approval needs the signing rule in force (PR31) | 06929e8 |
| 0.26.1 | 1 Dec | Three small Elections fixes (PR32). LIVE. Deploy 6321127e, rollback 56add392-8076-4122-9991-376a0856aff7, migrations 0009 to 0031 applied | 4247ba3 |
| 0.27.0 | 2 Dec | US wording and US dates (PR33, merge 9b16c48, head a075132). LIVE. Deploy 6206b7f9, migration 0032 | 2a70b78 |

Before the split: tags attendance-pre-split-0.3.12, results-pre-split-0.4.1, meeting-pre-split-0.5.0, election-pre-split-0.6.0 and voter-list-pre-split mark where the Attendance, Results, Meetings and Elections code was copied out into its own repositories. Deploy tags: voter-list-0.26.1-deployed and voter-list-0.27.0-deployed. 163 commits in total. The history starts on 17 Nov at a cleaned public snapshot (1259492); earlier history was removed.

## 4. How it works

- Who uses it: an Organizer (the person who owns the list), up to 10 Hosts or co-organizers, the standing host (host@townhall-records.com, name in the PERMANENT_HOST_EMAIL setting), voters, a returning officer (shown as "inspector of elections" since 0.27.0), counting agents, observers and signers.
- The organizer uploads a list (CSV or Excel; templates at /api/template.csv and /api/template.xlsx). Each voter gets a private link. Voters answer from their link (/v/<link>); the exact sign-in steps are unchecked.
- Every important action is written to a signed, hash-chained audit trail, so a later edit shows up as a break in the chain.
- Eligibility snapshot (v1, v2, v3) freezes who may vote at a point in time. Proxies (someone voting for another) are kept in a proxy register.
- Pages: /, /v/<link>, /attend/<link>, /sign/<link>, /attendance/, /meeting/, /election/, /terms/, /version.json. The file public/_redirects rewrites /v/*, /attend/* and /sign/* to their page with status 200.
- API probes that exist: /api/health, /api/config, /api/public-key, /api/template.csv, /api/template.xlsx, /api/lists/..., /api/v/<slug>/....
- Code: src/handler.ts (299 lines) with 55 TypeScript files under src. Migrations 0001 to 0032 under migrations/ (0019 snapshot dues, 0020 proxies, 0021 to 0031 elections and meetings signing, 0032 list time zone name).
- Feature flags (names only): MEETINGS_ENABLED, ELECTIONS_ENABLED, RESULTS_ENABLED. TEST_MODE must never be set in production.
- Settings and secrets by NAME only (values are never written here): SIGNING_KEY, PEPPER, ORGANIZERS, OPEN_SIGNUP, CF_EMAIL_TOKEN, CF_ACCOUNT_ID, MAIL_FROM, MAIL_DAILY_CAP, MAIL_LIST_CAP, MAIL_STAFF_RESERVE, TURNSTILE_SITE_KEY, TURNSTILE_SECRET, PERMANENT_HOST_EMAIL, RETENTION_DAYS, PRICE_INR, PAY_SERVICE_KEY, PAY_SITE, ATTENDANCE_URL, ATTENDANCE_PUBLIC_KEY, ATTENDANCE_SERVICE_KEY. Where stored: Cloudflare Pages project settings for voter-list (dashboard only, unchecked). Cloudflare token for deploys: location: C:\ct\ct\.env.local variable CLOUDFLARE_API_TOKEN.
- Mail: sent through Cloudflare Email Service (the default; not Lucifertech). Limits by MAIL_DAILY_CAP and MAIL_LIST_CAP.

## 5. How to build, test, deploy, roll back

Deploy order (this order is the rule, from the README deploy plan):
1. Tag the current code "predeploy" in git.
2. Write down the D1 time-travel bookmark of the live database (the bookmark is the way back for data).
3. Deploy to PREVIEW first (database voter-list-preview) and look at it.
4. Apply the new migration to the live database BEFORE the code (every migration is additive, so the old code still runs).
5. Merge the pull request (only after two AUDIT: PASS comments on the exact head sha; merge with the head sha pinned).
6. Deploy to live from the throwaway clone with the real D1 ids.
7. Tag "voter-list-X-deployed" and write the release row in releases.csv and the register.

Commands (run one at a time; the machine has little free memory):
- bun test --isolate (the tests; always with --isolate)
- bun run typecheck
- bun run build:pages (builds the Pages bundle)
- bun run gen:keys and bun run gen:prod-keys (make signing keys; never print them)
- bun run smoke:pareto (a smoke run of the main journeys)
- bun run dev (local, port 8787)

Rollback: the Cloudflare dashboard, Pages project voter-list, Deployments, roll back to the previous deployment id (see section 2). Data rollback: D1 time travel to the bookmark written down in step 2. Bookmarks used so far: 1 Dec before 0.26.1 was 00000006-00000000-00005134-ea109551b9d240e64e20ab97f87ddafd; 2 Dec before 0.27.0 was 00000008-00000000-00005135-19b58c871c91d7875f8719c342fdcab8.

Version rule: package.json and public/version.json must carry the same version. The "commit" field in version.json is the parent of the commit that bumped the version, not the bump commit itself.

## 6. Tests

- bun test --isolate: about 1,457 pass, 3 fail per file (the three Windows path-scan tests; same on main; pending.csv line 86).
- CI: .github/workflows/test.yml runs on pull requests. It never deploys.
- Browser journeys on live: unchecked.
- Proven live journey (organizer signs in, uploads a list, voter answers, audit trail verifies): unchecked, not done by a person on live.

## 7. Audit history

Every merge needed two independent AUDIT: PASS comments on the exact head. Many rounds first failed and then passed (detail in audits.csv and in docs/AUDIT-ROUND-0 to AUDIT-ROUND-29):
- PR15 FAIL then PASS. PR19, PR20, PR24, PR25, PR27, PR28 and PR31 each FAIL then PASS.
- PR21 FAIL, FAIL, then PASS.
- PR33 (0.27.0): auditor B failed it twice and then passed on head a075132; auditor A passed three times.
- The earlier Attendance chunk (0.2.x to 0.3.12) went through 16 audit rounds, which is why there are so many small 0.3.x versions.

## 8. Owner rulings that apply

- Cloudflare only; Vercel is locked.
- Townhall is for USA homeowners associations only, dollars only (1 Dec). US words: association, unit, bylaws, phone number, inspector of elections, annual meeting, email, enroll, canceled.
- No tick-box or "I agree" anywhere; a link to the terms only (23 Nov). Gentle wording; no blunt "We do not".
- Wording must say only what the code really does (fairness wording rule, 29 Oct).
- Payments only through IT Services and Moneypenny credits; the money switch stays off until the owner decides (gate G2).
- Suite rule v1.2 (23 Nov) says participants' data is kept 24 hours and winners and chain 365 days. Whether this product follows it, and what RETENTION_DAYS is set to on live, is unchecked.
- The standing host address host@townhall-records.com is part of the product.

## 9. Known faults and pending work

- Live version.json releasedAt is blank (null).
- CHANGELOG headers for every version still say "not deployed yet", including 0.26.1 and 0.27.0, which are live. CHANGELOG also dates 0.1.0 as 17 Nov while git first shows it on 21 Nov.
- Three Windows-only test failures (pending.csv line 86).
- Open pending items: VL-1 to VL-4; pending.csv lines 61, 64, 86, 134, 145, 146, 156 to 158, 163, 164, 167, 168, 209, 216, 241, 250, 264, 295; checklist-50 items 19, 20 and 25.
- The wrangler.toml placeholder ids mean a deploy cannot run from the plain clone (by design).
- KNOWLEDGE.md (about 42 KB) lists the limits that were accepted on purpose; read it before "fixing" anything that looks odd.
- Money, Meetings, Elections and Results are dark; switching any on is an owner decision.

## 10. Where to find more

- Repo files: README.md (deploy plan), KNOWLEDGE.md (accepted limits), ASSUMPTIONS.md, CHANGELOG.md, docs/ELECTIONS.md, MEETINGS.md, PROXIES.md, RESULTS.md, SNAPSHOT.md, ATTENDANCE-SERVICE.md, SMOKE-PARETO.md, GAPS-AND-PLAN.md, AUDIT-ROUND-0 to 29.
- ops-register: releases.csv, audits.csv, pending.csv, tests.csv, checklist-50.csv, state/STATE-TOWNHALL-2026-12-02.md, state/STATE-CLOUDFLARE-2026-12-02.md.
- Other dossier files: townhall-other.md (attendance, meeting, election repos and the hoa site), platform-cloudflare-domains.md, machines-and-routes.md.
- Memory notes: market-focus-per-product-2026-12-01, central-payment-ledger-rules-2026-11-01, gentle-words-no-agree-rule-2026-11-23.

## 11. First 5 steps for a fresh session

1. Read GATES.md and NOW.md in ops-register, then this file.
2. Check live: open voterlist.townhall-records.com/version.json and confirm 0.27.0.
3. Run "git status" and "git log -3" in C:\ct\voter-list; make sure you work on a branch, never on main.
4. For any change: bump the version in package.json and public/version.json together, write the CHANGELOG entry, run bun test --isolate one command at a time.
5. For a deploy: follow section 5 in order, ask the owner for the go if money, a new address or a dark module is touched, and write the register rows (releases.csv, VERSIONS.csv, this file) the same day.
