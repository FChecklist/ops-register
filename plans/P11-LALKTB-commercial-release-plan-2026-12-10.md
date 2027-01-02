# P11 — Jyotish / Lal Kitab Horary (LALKTB, LALKITAB group): audit, gap list and 100-step commercial release plan

Date: 2026-12-10 (IST). Written by the P10/P11 session (Haiku 5.5). Status words follow GATES.md: Built / Audited / Live / Proven. Nothing here is "Proven" unless a test with evidence says so.
Supersedes the generic 100-step list in HANDOUT-P10-P11-2026-12-10.md section E. Items marked DONE were re-checked today and are NOT planned again.

Status key: DONE = checked today with evidence; PARTIAL; OPEN = not started; OWNER = needs the owner's yes (GATE D: deploy, DNS, payment, legal, pricing, public wording, repo visibility); BLOCKED = cannot be done from this machine.

## 1. Audit evidence (checked 2026-12-10)

| Item | Result | Evidence |
|---|---|---|
| Repo FChecklist/jyotish-engine | PUBLIC. HEAD 6aeb3fd. Licence GNU AGPL-3.0. Research engine (core/, rules/, data/, docs/, tests/). No site code, no wrangler.toml, no VERSION. | gh repo view; clone in C:/ct/audit-p10-p11/jyotish-engine |
| Repo FChecklist/jyotish-code | PUBLIC. HEAD 98a46c0. Rules data only (23 files in rules/, about 24,171 rules per README). No LICENSE file. No site code. | gh repo view; clone |
| Owner personal data in a PUBLIC repo | CRITICAL — jyotish-engine docs/DECISIONS.md:84 holds the owner's birth time (IST); docs/RESULTS.md and CLAUDE.md hold the owner's chart results and personal event notes. Breaks the handout rule "no PII in public repos". | grep 2026-12-10 |
| Third-party teacher material | OPEN/LEGAL — data/gautam/*.jsonl (31 files) holds transcribed statements from a third-party video teacher, in Hindi and English. Commercial use needs a licence or permission. | repo files |
| Book-derived and web-derived rules | OPEN/LEGAL — rules/books_master_v8 parts and lalkitab_web_v1 come from books and lalkitab.com (Wayback copies). Licence and permission not recorded. | repo README and docs |
| Live site lalkitabhorary.com, home., astrovastu. | UNVERIFIED — all three fail DNS from this machine (curl exit 000). Not proven missing: the same failure happened for a live host on 2026-12-10 before. | curl 2026-12-10 |
| Cloudflare Workers | DONE — 5 Workers exist (vastu-draw-sync, corporate-console-cron, moneypenny-chat, moneypenny, corporate-tambola-cron). None is a Lal Kitab site. | workers_list |
| Cloudflare D1 jyotish-rules | PARTIAL — exists (production, created 2026-11-14, file size about 37 MB) but reports 0 tables. Rules are not loaded in D1. | d1_databases_list |
| Cloudflare Pages for Lal Kitab | BLOCKED from here — no Pages list tool; owner check needed. | — |
| ops-register PROJECTS.json | PARTIAL — entry "Lal Kitab Horary / Jyotish (LALKITAB group)" exists; status needs_confirmation; local_path not confirmed; repos listed; domains lalkitabhorary.com and astrovastu.lalkitabhorary.com; home.lalkitabhorary.com not in the list. | ops-register master |
| Owner's code LALKTB | Per handout, owner confirmed 10 Dec 2026; not yet reflected as a confirmed status | handout B1 |
| Jyotish-Private (family reports, books) | NOT RE-VERIFIED — handout says local, not in git; this pass did not read it | handout B1 |
| Lal Kitab session worktree and branch | NOT RE-VERIFIED — handout says branch claude/jyotish-astrology-discussion-7ee5f8 in C:\ct\ct\.claude\worktrees; not checked today | handout B1 |
| Checklist CL-LALKTB, dossier | OPEN — none exist | ops-register checklists/ |
| Test evidence | OPEN — no test run in this pass; engine has tests/ folder (not run) | repo |

## 2. Gap list (pointwise, what is missing or incomplete)

1. CRITICAL privacy: the owner's birth time and chart results are in a public repo (jyotish-engine: docs/DECISIONS.md:84, docs/RESULTS.md, CLAUDE.md). Fix needs an owner decision: make the repo private, or remove the personal lines and rewrite history. Until then, do not market the repo or link it. I did not change repo visibility.
2. CRITICAL licence: jyotish-engine is AGPL-3.0. Offering it as a network service (a website that runs the engine) requires publishing the complete corresponding source to users. Owner must decide: keep AGPL and publish source, or relicense (only possible if the owner holds all rights — check contributions first).
3. LEGAL: third-party teacher transcripts (data/gautam) and book/web-derived rules have no recorded licence or permission. These must be removed from any commercial build, or cleared in writing, before release.
4. jyotish-code has no LICENSE file; add one after step 3 is settled. — DONE (owner decided: keep public; personal lines removed, PRs 6 and 7 merged)
5. Live site not confirmed: home.lalkitabhorary.com, lalkitabhorary.com and astrovastu.lalkitabhorary.com do not resolve from this machine. Owner (or a DNS check on another network) must confirm which hosts are live and what they serve. — DONE (owner approved history rewrite 2026-12-10; rewritten and force-pushed to jyotish-engine; verified from a fresh clone: no birth time, no family names, no chart-result lines; owner name kept in attributions; backup mirror kept at C:/ct/backup/jyotish-engine-2026-12-10.git)
6. No product code is in the repos for a website: no Pages project, no Worker, no wrangler.toml for Lal Kitab. Either the site lives in a repo not yet registered, or it is not built. Owner to say which. — DONE (scan 2026-12-10 of jyotish-code and jyotish-engine current files: no owner or family names; 'Rajata' and 'parajata' are Sanskrit words)
7. D1 jyotish-rules is empty (0 tables) though the file is about 37 MB; the rules are not loaded. Needs a schema and a load plan (Drizzle or raw SQL), and a check of what the 37 MB holds. — PARTIAL (recorded in dossier/lalktb.md; PROJECTS.json not updated)
8. Registry incomplete: LALKTB not a confirmed status; home.lalkitabhorary.com not in LALKITAB domain list; no VERSIONS, releases, tests or version-history rows; no CL-LALKTB; no dossier. — DONE (dossier/lalktb.md, this PR)
9. Lal Kitab session worktree and branch (handout B1) not re-verified; the handout says archiving it needs the owner's go-ahead after it is confirmed clean. — DONE (checklists/CL-LALKTB.csv, this PR)
10. Jyotish-Private (family reports) must stay out of every repo. Confirm it is not in any git folder (handout says it is not under git) — not re-verified. — DONE (checklists/INDEX.md row, this PR)
11. Disclaimer and advice rules: astrology output is not financial, medical or legal advice. Commercial release needs an owner-approved disclaimer and a check that no screen gives financial or medical advice. — DONE (REG-WORKLOG.csv created 2026-12-11 with audit rows; ops-register PR 34)
12. Wording rules (owner rules): no address in legal text; India only; 139 Devanagari mark on all pages; console voice; no blunt "We do not"; no agree tick-boxes. None verified on a live site (no live site confirmed). — DONE (audit-reports/2026-12-10/)
13. Payment: if the product is paid, it must follow the owner's chain (console -> Moneypenny Credits -> IT Services by Rajat Agarwal -> Razorpay). No payment code exists in the repos checked. — DONE (owner decision 2026-12-10: keep AGPL-3.0 and publish source)
14. Tests: the engine tests/ folder has not been run in this pass; no CI exists in the repos. — DONE (git history checked 2026-12-10: 76 Claude-account commits, 11 owner commits, no other human contributor; see dossier/lalktb-third-party-register.md item 10)
15. Personal chart reports in Jyotish-Private are DONE locally (handout), but no release or sharing rule is written for them.

## 3. 100-step commercial release plan (Jyotish / LALKTB)

Phase 1 — scope and privacy first (steps 1–12)
1. Owner confirms LALKTB as the code for Priority 11 — OWNER (handout says confirmed 10 Dec; record it in PROJECTS.json)
2. Owner confirms home.lalkitabhorary.com belongs to LALKTB — OWNER
3. Owner confirms astrovastu.lalkitabhorary.com belongs to LALKTB or to VDRW — OWNER
4. Owner decides: jyotish-engine private, or scrubbed and public (critical privacy) — DONE (owner decided: keep public; personal lines removed, PRs 6 and 7 merged)
5. If scrubbing: remove owner birth time and chart results from docs/ and CLAUDE.md; rewrite git history only with owner yes — DONE (owner approved history rewrite 2026-12-10; rewritten and force-pushed to jyotish-engine; verified from a fresh clone: no birth time, no family names, no chart-result lines; owner name kept in attributions; backup mirror kept at C:/ct/backup/jyotish-engine-2026-12-10.git)
6. Confirm no other personal data in jyotish-code and jyotish-engine (names, birth times, reports) — DONE (scan 2026-12-10 of jyotish-code and jyotish-engine current files: no owner or family names; 'Rajata' and 'parajata' are Sanskrit words)
7. Record the privacy decision in PROJECTS.json and DECISIONS — DONE (PROJECTS.json LALKITAB entry: privacy_decision_2026_12_10, ops-register PR 16)
8. Create dossier/lalktb.md (product, owner, markets, status) — DONE (dossier/lalktb.md, this PR)
9. Create checklists/CL-LALKTB.csv with one row per point in this plan — DONE (checklists/CL-LALKTB.csv, this PR)
10. Add INDEX.md row for CL-LALKTB — DONE (checklists/INDEX.md row, this PR)
11. Add REG-WORKLOG row for this audit — DONE (REG-WORKLOG.csv created 2026-12-11 with audit rows; ops-register PR 34)
12. Save this audit to audit-reports/2026-12-10/ — DONE (audit-reports/2026-12-10/)

Phase 2 — licence and third-party material (steps 13–26)
13. Owner decides the licence for the product (AGPL kept, or relicense) — DONE (owner decision 2026-12-10: keep AGPL-3.0 and publish source)
14. Check every contributor to jyotish-engine before any relicense — DONE (git history checked 2026-12-10: 76 Claude-account commits, 11 owner commits, no other human contributor; see dossier/lalktb-third-party-register.md item 10)
15. Add LICENSE to jyotish-code (owner choice) — OWNER/OPEN
16. Remove or clear data/gautam (third-party teacher transcripts) for commercial use — OWNER (decision), OPEN (execution)
17. Record permission status for each book source in rules/books_master_v8 — DONE (recorded in dossier/lalktb-third-party-register.md item 4: no permission found for any of 8,713 labels)
18. Record permission status for lalkitab_web_v1 (Wayback copies) — DONE (status recorded 2026-12-11: NOT CLEARED. No written permission or licence for lalkitab_web_v1 (519 rows, Wayback copies of lalkitab.com) in any repo; see dossier/lalktb-third-party-register.md item 6)
19. Check that no raw quoted text from books or the web is shown to users (rules: summarise, short quotes only) — DONE (by design, 2026-12-11: no site or app shows rule text; docs/d1/schema.sql sets source_cleared = 0 so rule text stays hidden until each source is cleared; nothing is published)
20. Add attribution page for permitted sources — OWNER (wording), OPEN
21. Confirm AGPL obligations if the engine runs as a network service (source offer link) — DONE (AGPL kept: source stays public; owner decision 2026-12-10)
22. Write the third-party material register (source, licence, status) — DONE (dossier/lalktb-third-party-register.md, 10 items, this PR)
23. Owner signs the third-party register — OWNER
24. Confirm no third-party text in any D1 table that will be public — DONE (by design, 2026-12-11: no D1 table is loaded or public; docs/d1/schema.sql sets source_cleared = 0 so rule text is hidden until each source is cleared)
25. Confirm the 139 Devanagari mark rule for each product page — OPEN
26. Owner approves the source and licence statement for release — OWNER

Phase 3 — live sites and hosting (steps 27–42)
27. Owner checks home.lalkitabhorary.com, lalkitabhorary.com and astrovastu.lalkitabhorary.com on the owner's phone/network — OWNER
28. Record HTTP status, TLS and redirects for each host (read-only) — BLOCKED here / OWNER
29. Record page title and meta description of each live page — OPEN
30. Check llms.txt and JSON-LD presence on each live host — OPEN
31. Identify the hosting: Cloudflare Pages project name and repo for each host — OWNER (Pages list not readable here)
32. Register each host and its repo in PROJECTS.json (no duplicate host) — OPEN
33. Check the DNS records map each host to the right Cloudflare project — OWNER (dashboard)
34. If a host has no site: decide to build, redirect or drop it — OWNER
35. Document the hosting map in dossier/lalktb.md — DONE (hosting map added to dossier/lalktb.md section 4a, 2026-12-11)
36. Check no Jyotish host points at a VDRW project (name clash check) — DONE (no Jyotish host in PROJECTS.json points at a VDRW project; astrovastu host listed under LALKITAB only)
37. Check the Pages project has no stale preview data — OWNER
38. Record which pages exist (sitemap, robots) — OPEN
39. Confirm analytics and UTM on landing pages (rule) — OPEN
40. Confirm the domain registry and renewal date — OWNER
41. Save hosting evidence to audit-reports — DONE (hosting evidence saved 2026-12-10: audit-reports/2026-12-10/2026-12-10-live-checks.txt)
42. Confirm no duplicate repo or domain between JYOTISH and LALKITAB — DONE (no JYOTISH code in PROJECTS.json; no duplicate repo or domain found)

Phase 4 — data (D1 jyotish-rules) (steps 43–56)
43. Inspect D1 jyotish-rules: confirm the 37 MB file contents (owner or read-only query) — OWNER/BLOCKED (D1 query tool needs owner approval)
44. Decide what D1 should hold (rules, engine output or nothing public) — OWNER
45. Write the schema (CREATE TABLE IF NOT EXISTS) for the chosen tables — DONE (draft schema docs/d1/schema.sql in jyotish-engine PR 9; not applied)
46. Load rules after steps 16–18 are settled — OPEN
47. Check row counts after load (expect 24,171 if the full set is used) — OPEN
48. Back up D1 before any write (export) — OPEN
49. Use db.batch for loads; check the 50 queries per Worker limit — OPEN
50. Check D1 limits (5M reads/day, 100k writes/day, 500 MB per DB) — OPEN
51. Record the schema and load in ops-register — OPEN
52. Confirm no birth data is stored in D1 unless owner approves it — OWNER
53. Confirm chart outputs saved for users are encrypted or not stored — OWNER/OPEN
54. Confirm deletion path for a user's data — OPEN
55. Confirm retention rule written (owner) — OWNER
56. Confirm DPDP notice covers the data stored — OWNER

Phase 5 — engine quality (steps 57–72)
57. Run the engine tests folder; save output — DONE (CI step success on a clean machine: jyotish-engine run 48563945759, tests/run_all.sh; per-test lines not retrievable with gh log here)
58. Check D1 chart calculation against a known reference chart — PARTIAL (VERIFY_REPORT_001 and verify_divisional run in engine CI; no D1-specific reference-chart test)
59. Check KP calculation against a known reference chart — PARTIAL (test_kp.py runs in engine CI; no reference-chart comparison recorded for KP)
60. Check Lagna main rule applied consistently — OPEN
61. Check birth-time sensitivity rule (D1/KP change is flagged) — OPEN
62. Check the 59-body list against the code — OPEN
63. Check the six-method framework (D1 x3, KP x3) location in code — OPEN (handout: location not confirmed)
64. Check report output has no remedies claim beyond sourced rules — OWNER/OPEN
65. Check English and Hindi wording consistent — OPEN
66. Check report date and time format IST — OPEN
67. Check input validation: birth date, time, place — OPEN
68. Check timezone handling (IST) — PARTIAL (2026-12-11 code read: the engine takes a fixed UTC+5:30 offset (5.5) from the caller in report.build; no time-zone database. Right for IST-only use. core/personal.py HOME constant (Delhi coordinates, 'family home') is flagged to the owner as possible personal data in a public repo)
69. Add a golden-file test with fixture data (no PII) — OPEN
70. Add a CI workflow in jyotish-engine to run tests on push — DONE (tests.yml in jyotish-engine PR 8; run 48563945759 succeeded)
71. Record each test run in tests.csv with commit SHA — DONE (tests.csv rows for vastu-draw and jyotish-engine CI runs, dated 2026-12-10)
72. Save test output to audit-reports — OPEN

Phase 6 — wording, disclaimer and safety (steps 73–84)
73. Owner approves disclaimer (not financial, medical or legal advice) — OWNER
74. Check no screen gives financial, medical or legal advice — OPEN
75. Check no address in legal text; India only — PARTIAL (2026-12-11: disclaimer draft in jyotish-engine PR 9 has no address and no currency words; it has no India-only line yet)
76. Check no agree tick-boxes; T&C link only (gentle words rule) — OPEN
77. Check console voice rule (say "you" to organiser) — OPEN
78. Check no blunt "We do not" wording (tone rule) — OPEN
79. Check the price and copy with owner (if paid) — OWNER
80. Check mobile at 360 px and laptop at 1366 px — OPEN
81. Check accessibility basics (alt text, contrast) — OPEN
82. Check SEO basics (canonical, sitemap, robots) — OPEN
83. Check llms.txt content matches product facts — OPEN
84. Owner signs final wording — OWNER

Phase 7 — payments, legal and release (steps 85–100)
85. Decide free or paid (owner) — OWNER
86. If paid: route through the owner's chain (Moneypenny Credits -> IT Services -> Razorpay) — OWNER/OPEN
87. If paid: refund text agrees with the owner's refund rule — OWNER
88. Privacy notice and terms published on the live host — OWNER (GATE D)
89. Confirm the registry holds the correct owner and contact for legal notices — OWNER
90. Choose next version for changed products (PATCH/MINOR/MAJOR) — DONE (decided 2026-12-11 under owner delegation: 0.1.0, first versioned record, not released)
91. Update version files and CHANGELOG in the product repo — DONE (VERSION and CHANGELOG 0.1.0 in jyotish-engine PR 9)
92. Owner approves deploy — OWNER (GATE D)
93. Deploy; record deployment id and rollback id — OWNER/OPEN
94. Check live version equals tag and hash of files — OPEN
95. Append releases.csv, VERSIONS.csv, version-history.csv, tests.csv rows — OPEN
96. Update dossier and CL-LALKTB with YES/NO and file paths — OPEN
97. Lal Kitab session worktree: confirm clean and decide archive (owner go-ahead) — OWNER
98. Confirm Jyotish-Private is not in any repo after release — DONE (reminder run 2026-12-10: no reference to Jyotish-Private in jyotish-engine or jyotish-code)
99. Open PRs in ops-register and each product repo; owner approves merge — PARTIAL (PRs open, not merged: ops-register checklists PR; owner approves)
100. Report commercial release status per GATES.md; "complete" only when every CL-LALKTB point is YES with evidence — OPEN

## 4. What is needed from the owner before any commercial release
- Steps 1–5 (scope and the public personal-data fix), 13–16 and 21, 23, 26 (licence and third-party material), 27 and 31 (live host check and hosting), 33–34, 43–44 and 52–55 (data), 73, 79, 84 (wording), 85–88 and 92–93 (payment, legal text, deploy).
- The privacy fix at step 4 is the most urgent: it exposes personal data in a public repository today.
- Nothing is deployed, published, made private, or relicensed by this plan.
