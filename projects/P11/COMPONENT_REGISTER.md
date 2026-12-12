# Component register: Lal Kitab Horary / Jyotish (LALKTB), version 0.1.0 (draft, not released)

**Priority:** P11 (Jyotish / Lal Kitab). Project code LALKTB, listed in the LALKITAB group of [PROJECTS.json](../../PROJECTS.json) (needs_confirmation). Checklist: [CL-LALKTB](../../checklists/CL-LALKTB.csv) (100 points). Profile: [PROJECT_PROFILE.md](PROJECT_PROFILE.md). Status: [CURRENT_STATUS.md](CURRENT_STATUS.md). Blockers: [BLOCKERS.md](BLOCKERS.md).
**Date:** 12 Dec 2026.
**Evidence sources:** `FChecklist/jyotish-engine` main, read through a shallow clone (depth 50) at `C:/ct/_scratch/jyotish-engine-s-a2` and `gh api` (PR lists and PR file lists for PRs 1 to 5). `FChecklist/jyotish-code` (rules/ listing and commit log only; root listing not retrieved in this pass). Registry files: `tests.csv`, `releases.csv`, `VERSIONS.csv`, `checklists/CL-LALKTB.csv`, `projects/P11/*.md`. Template: `templates/COMPONENT_REGISTER_TEMPLATE.md`.
**Read-only note:** inspection only. No tests, builds or installs were run. No commit, push, PR, message, deploy, DNS change or database write was made. This file is the only file written.
**Branch and SHA audited:** engine main `51a90f3f56f739ead3a13ff8d9e780013bf7349b` (PR 9 merge, 11 Dec 2026 02:43 UTC; 177 tracked files). Registry worktree branch `docs/S-A2-p11-audit-2026-12-12` at `04396f7`.
**Personal data present:** yes. The owner's first name appears in public engine docs (CLAUDE.md and others). It is not quoted here. Birth values were not found by pattern scan; one note in docs/DECISIONS.md records their removal. Owner to decide whether the name stays.

## Summary (24 components)

| ID | Name | Status | Evidence |
|---|---|---|---|
| LALKTB-C01 | Product definition and requirements | IN PROGRESS | CLAUDE.md, docs/SPEC.md; CL-LALKTB-001 owner-blocked |
| LALKTB-C02 | System architecture | IN PROGRESS | docs/RUNBOOK.md, tech/DESIGN.md; no deploy config on main |
| LALKTB-C03 | Version control and change management | IMPLEMENTED - NOT VERIFIED | VERSION 0.1.0, CHANGELOG.md; PRs 1 to 5 open |
| LALKTB-C04 | Database architecture | IN PROGRESS | docs/d1/schema.sql (draft, not applied) |
| LALKTB-C05 | Database rules and constraints | IN PROGRESS | schema.sql PK, NOT NULL, source_cleared default 0; no code enforces it |
| LALKTB-C06 | Data models and relationships | IN PROGRESS | core/atoms_store.py, core/apply_rules.py, core/influence.py |
| LALKTB-C07 | File management and storage | BLOCKED | data/gautam (30 files); CL-LALKTB-016, 017, 018 |
| LALKTB-C08 | File paths and dependencies | IN PROGRESS | core/activation.py:23 absolute Linux path; unpinned CI installs |
| LALKTB-C09 | Input specifications | IN PROGRESS | core/guide.py:26, core/report.py:24 |
| LALKTB-C10 | Input validation | NOT STARTED | no birth-data validation found; CL-LALKTB-067 Open |
| LALKTB-C11 | Authentication, authorization and access control | NOT STARTED | no auth code on main; CL-LALKTB-052, 053 owner-blocked |
| LALKTB-C12 | Output specifications | IMPLEMENTED - NOT VERIFIED | core/guide.py:22 text_view; tests/test_daily.py |
| LALKTB-C13 | Processing logic | IMPLEMENTED - NOT VERIFIED | core/report.py:24 build; CI run 48563945759 on unreachable SHA |
| LALKTB-C14 | Business logic | IMPLEMENTED - NOT VERIFIED | core/guidance.py, core/daily.py, core/shortterm.py |
| LALKTB-C15 | Business rules | IN PROGRESS | ~24,171 rules in jyotish-code/rules; runnable share 34.4% (docs/STATUS.md) |
| LALKTB-C16 | Conditional scenarios | IMPLEMENTED - NOT VERIFIED | core/yogas.py, core/gochara.py, core/personal.py |
| LALKTB-C17 | Workflow orchestration | IN PROGRESS | core/guide.py:26 run(); .github/workflows/tests.yml |
| LALKTB-C18 | Calculations and decision logic | IMPLEMENTED - NOT VERIFIED | core/strength.py, core/kp.py, core/activation.py; no accuracy measured |
| LALKTB-C19 | Reports and analytics | IN PROGRESS | core/report.py; tune/*.py backtests; no measured accuracy |
| LALKTB-C20 | In-app and system notifications | NOT STARTED | no code on main; daily send chain is external (CLAUDE.md) |
| LALKTB-C21 | Email integration | NOT STARTED | no email code on main |
| LALKTB-C22 | SMS and messaging integration | NOT STARTED | no code on main |
| LALKTB-C23 | External APIs, webhooks and payments | NOT STARTED | no API, webhook or payment code on main; CL-LALKTB-079 owner-blocked |
| LALKTB-C24 | Frontend UI/UX | NOT STARTED | no HTML, JS or CSS in the 177 tracked files |

Counts: VERIFIED COMPLETE 0. IMPLEMENTED - NOT VERIFIED 6. IN PROGRESS 10. NOT STARTED 7. BLOCKED 1. FAILED 0. NOT APPLICABLE 0.

**Standard fields used in every section:** unique ID, purpose, business objective, functionality, inputs, outputs, business logic, rules and restrictions, dependencies, database dependencies, source code file paths, API dependencies, security requirements, error scenarios, test cases, actual implementation status, version history.

---

## Layer 1: Product governance

### LALKTB-C01 Product definition and requirements
- Unique ID: LALKTB-C01
- Purpose: state what the product is and what it may claim.
- Business objective: Lal Kitab Horary and Jyotish products under the LALKITAB group. Not live, no release promised ([PROJECT_PROFILE.md](PROJECT_PROFILE.md)).
- Functionality: engine scope docs only. No product requirements document for the commercial app is on main.
- Inputs: UNKNOWN at product level. Engine inputs are in C09.
- Outputs: UNKNOWN at product level. Engine outputs are in C12.
- Business logic: see C14 and C15.
- Rules and restrictions: CLAUDE.md hard rules (no death dates, medical diagnoses or investment advice; no accuracy claim without a locked test set).
- Dependencies: dossier/lalktb.md (CL-LALKTB-008). Not read in this pass.
- Database dependencies: none in repo.
- Source code file paths: CLAUDE.md, README.md, docs/SPEC.md, docs/WHY.md, docs/DECISIONS.md, docs/OPEN_QUESTIONS.md.
- API dependencies: none.
- Security requirements: privacy rules in CLAUDE.md; CL-LALKTB-004 and 005 (privacy decision, history rewrite on 10 Dec).
- Error scenarios: docs/STATUS.md lists open items (KP ayanamsa not wired, dasha levels, accuracy not measured).
- Test cases: UNKNOWN. No acceptance criteria are written for product requirements.
- Actual implementation status: IN PROGRESS. CL-LALKTB-001 (owner confirms LALKTB) is still NO, Blocked (owner).
- Version history: VERSION 0.1.0 (draft, not released), CHANGELOG.md, PR 9.

### LALKTB-C02 System architecture
- Unique ID: LALKTB-C02
- Purpose: describe how the engine modules fit together.
- Business objective: rule-based engine; AI only on top of reports (CLAUDE.md).
- Functionality: Python modules: 33 in core/, 14 in tune/, plus tech/engine.py, engine_legacy/, rules/normalise_all.py. No server, no frontend.
- Inputs: family JSON path, date, output directory, rules globs (CLI, core/guide.py:26).
- Outputs: text and JSON files in the output directory (core/guide.py:26-35).
- Business logic: see C13 and C18.
- Rules and restrictions: docs/RUNBOOK.md. Cloudflare Workers deploy is stated only in CLAUDE.md; no wrangler or Worker config on main, so UNKNOWN.
- Dependencies: PyJHora and pyswisseph, unpinned (.github/workflows/tests.yml).
- Database dependencies: none on main (draft D1 schema only).
- Source code file paths: docs/RUNBOOK.md, tech/DESIGN.md, core/charts.py, core/guide.py, core/report.py.
- API dependencies: none (both libraries are local calculation packages).
- Security requirements: private birth JSON path read from CLI; never in git (core/guide.py docstring).
- Error scenarios: legacy engine crashes above 66 degrees latitude (docs/STATUS.md; engine_legacy/).
- Test cases: tests/run_all.sh (33 test and verify scripts, incl. core/test_houses.py) run in CI.
- Actual implementation status: IN PROGRESS.
- Version history: 0.1.0 draft (PR 9).

### LALKTB-C03 Version control and change management
- Unique ID: LALKTB-C03
- Purpose: track versions and changes through git PRs.
- Business objective: reviewable, versioned changes; no direct push to main (ops rules).
- Functionality: VERSION file (0.1.0) and CHANGELOG.md on main. PRs 6 to 9 merged. PRs 1 to 5 open and unmerged.
- Inputs: commits and PRs.
- Outputs: CHANGELOG.md entries; registry rows in releases.csv and VERSIONS.csv.
- Business logic: release gate per CL-LALKTB (owner approval pending).
- Rules and restrictions: branch protection state UNKNOWN (not checked).
- Dependencies: GitHub (FChecklist org).
- Database dependencies: none.
- Source code file paths: VERSION, CHANGELOG.md, SAVE.md, docs/STATUS.md. version.json exists only in open PRs 1 and 3.
- API dependencies: GitHub API (gh).
- Security requirements: history rewritten and force-pushed 10 Dec (CL-LALKTB-005); a backup mirror exists outside the repo (not inspected).
- Error scenarios: version conflict. PR 1 titles itself v0.1.0, PR 3 titles itself v0.3.0, main is 0.1.0.
- Test cases: none for the change process.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: PRs 6, 7, 8, 9 merged (10 to 11 Dec 2026); PRs 1 to 5 open.

## Layer 2: Data engine

### LALKTB-C04 Database architecture
- Unique ID: LALKTB-C04
- Purpose: store rule records for the D1 database.
- Business objective: rule records only; no birth data or chart results (schema header).
- Functionality: one draft table `rules` in docs/d1/schema.sql (not applied). Open PRs 1 and 2 add migrations/0001 to 0003 (not on main).
- Inputs: rule rows from rule files. The loader is not on main (CL-LALKTB-046 Open).
- Outputs: none on main. No D1 write code exists.
- Business logic: none in the database.
- Rules and restrictions: rule text hidden until source_cleared = 1.
- Dependencies: Cloudflare D1 database `jyotish-rules` (PROJECTS.json). Its 37 MB content is UNKNOWN; inspection is owner-blocked (CL-LALKTB-043).
- Database dependencies: table `rules` (draft).
- Source code file paths: docs/d1/schema.sql.
- API dependencies: Cloudflare D1 (no code on main calls it).
- Security requirements: owner decision on what D1 holds (CL-LALKTB-044); no birth data (CL-LALKTB-052).
- Error scenarios: none tested. Backup before write is open (CL-LALKTB-048).
- Test cases: none for the schema. Row-count check is open (CL-LALKTB-047).
- Actual implementation status: IN PROGRESS.
- Version history: draft in PR 9 (0.1.0); migrations in open PRs 1 and 2.

### LALKTB-C05 Database rules and constraints
- Unique ID: LALKTB-C05
- Purpose: enforce keys and default visibility on rule rows.
- Business objective: third-party rule text stays hidden until each source is cleared.
- Functionality: PRIMARY KEY on id; NOT NULL on source_file and source_cleared; source_cleared default 0; indexes idx_rules_system and idx_rules_cleared.
- Inputs: rule rows (C04).
- Outputs: none.
- Business logic: source_cleared gates display. No code on main reads source_cleared (grep: only schema.sql and CHANGELOG.md mention it).
- Rules and restrictions: CL-LALKTB-019 and 024 record the rule as built by design.
- Dependencies: C04.
- Database dependencies: rules table.
- Source code file paths: docs/d1/schema.sql.
- API dependencies: none.
- Security requirements: display gate is not enforced in code; there is no display code yet.
- Error scenarios: none tested.
- Test cases: none.
- Actual implementation status: IN PROGRESS.
- Version history: 0.1.0 draft (PR 9).

### LALKTB-C06 Data models and relationships
- Unique ID: LALKTB-C06
- Purpose: define the in-memory rule and atom models.
- Business objective: normalised, runnable rules feed the report.
- Functionality: atom parsing and loading (core/atoms_store.py); row normalisation and loading (core/apply_rules.py); chart views and fit (core/influence.py); group members.
- Inputs: rule JSONL rows and AI atom files (rules_glob, ai_atoms_glob).
- Outputs: normalised rules, house-sign shares, fit results.
- Business logic: rule normalisation (docs/STATUS.md): 15 percent parsed on 14 Nov, 34.4 percent runnable on 15 Nov (ledger).
- Rules and restrictions: malformed atoms raise Bad (core/atoms_store.py:9).
- Dependencies: C15 rule files.
- Database dependencies: none.
- Source code file paths: core/atoms_store.py, core/apply_rules.py, core/influence.py, core/rules_norm.py.
- API dependencies: none.
- Security requirements: none beyond C09.
- Error scenarios: UNKNOWN relationship errors (no relational model on main).
- Test cases: tests/test_atoms_store.py, test_apply_rules.py, test_group_atoms.py, test_lagna_atom.py, test_rules_norm.py.
- Actual implementation status: IN PROGRESS.
- Version history: main at 0.1.0.

### LALKTB-C07 File management and storage
- Unique ID: LALKTB-C07
- Purpose: keep data files used by the engine and the rule base.
- Business objective: commercial use only where licence is cleared.
- Functionality: data/ on main has 2 CSVs (zodiac directions, incl. an owner original copy) and data/gautam (30 JSONL files, about 29 MB, third-party teacher transcripts in a public repo). Rule files (21, in jyotish-code/rules) are not in the engine.
- Inputs: files read by tune/convert scripts. Runtime readers of data/gautam: UNKNOWN.
- Outputs: none.
- Business logic: licence gate. lalkitab_web_v1 (519 rows, Wayback copies) is NOT CLEARED (CL-LALKTB-018).
- Rules and restrictions: no raw book or web text shown to users (CL-LALKTB-019). Clearing or removal of data/gautam is owner-blocked (CL-LALKTB-016).
- Dependencies: GitHub; jyotish-code (last push 16 Nov 2026).
- Database dependencies: none.
- Source code file paths: data/gautam/*.jsonl, data/astro_vastu_zodiac_directions.csv, data/astro_vastu_zodiac_directions_owner_original.csv, data_manifest/README.md.
- API dependencies: none.
- Security requirements: third-party licence; owner decision (CL-LALKTB-013, 020, 023).
- Error scenarios: not applicable to storage itself; licence risk is the error.
- Test cases: none.
- Actual implementation status: BLOCKED (owner decision on data/gautam and on the source register).
- Version history: data added in commits be63b62 to 527a71d (Nov 2026).

### LALKTB-C08 File paths and dependencies
- Unique ID: LALKTB-C08
- Purpose: make module and data paths resolve on any machine.
- Business objective: runs from a fresh clone (CI on a clean machine).
- Functionality: core/activation.py:23 sets the default path `/home/claude/jyotish-code/rules/nakshatra_ages_v1.jsonl`, an absolute Linux path outside the repo. core/guide.py uses bare imports (`import report`, `import daily`), so scripts only run from core/. tests/run_all.sh calls `../core/test_houses.py`.
- Inputs: CLI paths (FAMILY.json, OUTDIR, rules globs).
- Outputs: files in OUTDIR.
- Business logic: none.
- Rules and restrictions: .gitignore (10 lines; contents not read in this pass).
- Dependencies: PyJHora and pyswisseph, unpinned (tests.yml).
- Database dependencies: none.
- Source code file paths: core/activation.py, core/guide.py, core/guide_personal.py, tests/run_all.sh, .github/workflows/tests.yml.
- API dependencies: none.
- Security requirements: no secrets found by grep for password, token, api_key or secret in .py and .md files.
- Error scenarios: default path breaks everywhere except the owner's Linux machine.
- Test cases: none for path resolution.
- Actual implementation status: IN PROGRESS (broken default path; see wiring map).
- Version history: main at 0.1.0.

## Layer 3: Control engine

### LALKTB-C09 Input specifications
- Unique ID: LALKTB-C09
- Purpose: define what the engine accepts.
- Business objective: birth date, time and place per person, plus an as-of date.
- Functionality: family JSON with a `people` map, each with `birth` (YYYY-MM-DD HH:MM:SS), `lat` and `lon` (core/guide.py:26-27). report.build takes y, m, d, H, M, S, tz, lat, lon, birth_time_grade, ayanamsa (default LAHIRI), asof, rules_glob, ai_atoms_glob (core/report.py:24).
- Inputs: see functionality. Values for the owner were removed from the repo (PRs 6 and 7). The timezone is fixed at 5.5 (IST) in core/guide.py.
- Outputs: report dict (C12, C19).
- Business logic: birth_time_grade ('unknown' default) controls sensitivity.
- Rules and restrictions: IST only (CL-LALKTB-068 Open). Hard-coded 5.5 means non-IST users are not supported.
- Dependencies: C08 for paths.
- Database dependencies: none.
- Source code file paths: core/guide.py, core/report.py, core/guide_personal.py.
- API dependencies: none.
- Security requirements: birth data stays in a private file, not in git (CL-LALKTB-006 scan).
- Error scenarios: invalid JSON or date is not caught (see C10).
- Test cases: tests/test_report.py (scope UNKNOWN for input cases).
- Actual implementation status: IN PROGRESS.
- Version history: main at 0.1.0.

### LALKTB-C10 Input validation
- Unique ID: LALKTB-C10
- Purpose: reject bad birth date, time, place and rule input.
- Business objective: no wrong chart from bad input.
- Functionality: only atoms_store.py raises an error (Bad) on malformed atoms. No validation of birth date, time, latitude or longitude was found.
- Inputs: C09.
- Outputs: none.
- Business logic: none written.
- Rules and restrictions: CL-LALKTB-067 (birth date, time, place) and CL-LALKTB-068 (timezone) are Open.
- Dependencies: C09.
- Database dependencies: none.
- Source code file paths: core/atoms_store.py (partial).
- API dependencies: none.
- Security requirements: input rules from C09.
- Error scenarios: uncaught exception on bad JSON or date (code reading, not run).
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

### LALKTB-C11 Authentication, authorization and access control
- Unique ID: LALKTB-C11
- Purpose: control who can run the engine or see outputs.
- Business objective: needed before any hosted product.
- Functionality: none on main. A grep for login, password, token, session and auth found no auth code. The engine runs as a local CLI.
- Inputs: none.
- Outputs: none.
- Business logic: none.
- Rules and restrictions: owner decisions on user data retention, encryption of saved outputs and deletion path (CL-LALKTB-053, 054, 055) are open or blocked.
- Dependencies: hosting choice (CL-LALKTB-031, 033) owner-blocked.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none. Cloudflare Access or similar: UNKNOWN.
- Security requirements: to be set by owner before hosting.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

## Layer 4: Processing engine

### LALKTB-C12 Output specifications
- Unique ID: LALKTB-C12
- Purpose: produce user output of exactly 3 do and 3 don't per person per day and per Sun-sign period.
- Business objective: short, no predictions, no reasons in the user view (CLAUDE.md).
- Functionality: core/guide.py text_view (line 22) prints DO and DON'T lines. person_guidance (line 8) returns a `user` part and an `engine` part (rule IDs and reasons, internal). report.build returns sections events, dos, donts, remedies, precautions.
- Inputs: report dict, date.
- Outputs: text view and JSON files in OUTDIR.
- Business logic: C14.
- Rules and restrictions: CLAUDE.md output shape; remedies labelled as tradition claims; CL-LALKTB-064 (no remedy claims beyond sourced rules) is owner-blocked.
- Dependencies: C13, C14.
- Database dependencies: none.
- Source code file paths: core/guide.py, core/guide_personal.py, core/daily.py, core/report.py, docs/REPORT_CONTRACT.md.
- API dependencies: none. The daily chat send chain is outside the repo (CLAUDE.md).
- Security requirements: engine part must not reach users.
- Error scenarios: none specified in code.
- Test cases: tests/test_daily.py, test_daily_conflict.py, test_guidance.py (no test named for the 3 and 3 count itself: UNKNOWN).
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: main at 0.1.0.

### LALKTB-C13 Processing logic
- Unique ID: LALKTB-C13
- Purpose: compute the chart and technique outputs.
- Business objective: accurate calculation by library, not re-derived (CLAUDE.md).
- Functionality: core/report.py build; core/charts.py natal (PyJHora wrapper, D1 to D60); core/houses.py build (six house systems); core/dasha.py (Vimshottari maha and antar); core/panchang.py; core/ashtakavarga.py; core/transit.py; core/strength.py (shadbala); core/kp.py; core/zodiac.py.
- Inputs: C09.
- Outputs: report dict.
- Business logic: maths delegated to PyJHora and pyswisseph.
- Rules and restrictions: Lahiri default (CLAUDE.md). Unverified: nodes, dasha dates, KP cusps, panchang end-times (docs/STATUS.md).
- Dependencies: PyJHora, pyswisseph.
- Database dependencies: none.
- Source code file paths: core/report.py, core/charts.py, core/houses.py, core/dasha.py, core/panchang.py, core/ashtakavarga.py, core/transit.py, core/strength.py, core/kp.py, core/zodiac.py.
- API dependencies: PyJHora and pyswisseph (libraries, not network APIs).
- Security requirements: none beyond C09.
- Error scenarios: legacy engine crash above 66 degrees latitude (engine_legacy/). KP ayanamsa not wired (docs/STATUS.md).
- Test cases: tests/test_kp.py, test_report.py, test_house_signs.py, test_nakshatra.py, test_strength.py, test_dasha_rules.py; tests/verify_divisional.py, verify_dasha.py, verify_antardasha.py, verify_panchang.py, verify_ashtakavarga.py, verify_transit.py. CI record: tests.csv row for jyotish-engine (LALKTB), PASS, run 48563945759, SHA e9a8bb5ec. That SHA is not on main (see wiring map). Per-test lines not retrievable.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: main at 0.1.0; CI added in PR 8.

### LALKTB-C14 Business logic
- Unique ID: LALKTB-C14
- Purpose: turn fired rules into daily and monthly guidance.
- Business objective: 3 do and 3 don't per person, daily and per Sun-sign period.
- Functionality: core/guidance.py guidance (line 19) with a BLOCK word filter (line 15); core/daily.py day_items and top (cap); core/shortterm.py month_items; core/colour.py colour_items; core/guidance_rules.py; core/apply_rules.py apply (line 19); core/influence.py fit (line 142).
- Inputs: report, date, rule globs.
- Outputs: weighted candidate items, then top items.
- Business logic: weight score; top N cap.
- Rules and restrictions: docs/GUIDANCE_RULES.md; BLOCK word list in core/guidance.py.
- Dependencies: C06, C15, C18.
- Database dependencies: none.
- Source code file paths: core/guidance.py, core/guidance_rules.py, core/daily.py, core/shortterm.py, core/colour.py, core/apply_rules.py, core/influence.py, core/guide.py.
- API dependencies: none.
- Security requirements: none beyond C12.
- Error scenarios: BLOCK filter drops items by keyword; effect on output not measured.
- Test cases: tests/test_guidance.py, test_daily.py, test_daily_conflict.py, test_colour.py, test_planet_colors.py, test_influence.py, test_apply_rules.py.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: main at 0.1.0.

### LALKTB-C15 Business rules
- Unique ID: LALKTB-C15
- Purpose: hold the rule base and its restrictions.
- Business objective: every rule tracked in the calculation ledger (CLAUDE.md "nothing left out").
- Functionality: rule files are in FChecklist/jyotish-code/rules (21 files: books_master_v8 parts 01 to 06, classified_v1 to v5, atoms_ai_v1 to v7, lalkitab_web_v1, nakshatra_books_v1, outer_planets_v1, nakshatra_ages_v1). CLAUDE.md states 24,171 rules. Runnable share 34.4 percent per docs/STATUS.md (ledger). Owner colour rules CSV exists only in open PR 3.
- Inputs: rule files.
- Outputs: runnable rule count (tune/coverage.py).
- Business logic: rule parsing and classification (see C06).
- Rules and restrictions: no rule text shown until source cleared (C05). Permission not cleared for lalkitab_web_v1 and book sources (CL-LALKTB-017, 018).
- Dependencies: jyotish-code (repo is public per GitHub; docs/STATUS.md and CURRENT_STATUS.md disagree, see notes).
- Database dependencies: rules table (draft, C04).
- Source code file paths: core/rules_norm.py, tune/coverage.py, docs/CALCULATION_LEDGER.md, docs/GUIDANCE_RULES.md, docs/RULE_CLASSIFY.md.
- API dependencies: none.
- Security requirements: licence clearance before any display.
- Error scenarios: about two thirds of rules not runnable; transit-condition parser missing for about 850 transit rules (docs/STATUS.md).
- Test cases: tests/test_rules_norm.py, test_group_atoms.py.
- Actual implementation status: IN PROGRESS.
- Version history: rule files in jyotish-code, last commit 98a46c053 (16 Nov 2026).

### LALKTB-C16 Conditional scenarios
- Unique ID: LALKTB-C16
- Purpose: decide which yogas, conditions and sensitivity cases apply.
- Business objective: scenario flags for the report.
- Functionality: core/yogas.py yoga (line 16) and combust; core/gochara.py assess (line 5); core/personal.py condition (line 65); report._sens (birth-time sensitivity, plus or minus 4 minutes, core/report.py:11).
- Inputs: chart positions, Moon sign, birth-time grade.
- Outputs: flags and sensitivity results in the report.
- Business logic: house and sign relations.
- Rules and restrictions: birth-time sensitivity rule open as checklist point CL-LALKTB-061.
- Dependencies: C13.
- Database dependencies: none.
- Source code file paths: core/yogas.py, core/gochara.py, core/personal.py, core/report.py.
- API dependencies: none.
- Security requirements: none beyond C09.
- Error scenarios: unknown birth time (grade unknown) widens results; not measured.
- Test cases: tests/test_yogas.py, test_dignity.py, test_outer.py, test_lagna_atom.py.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: main at 0.1.0.

### LALKTB-C17 Workflow orchestration
- Unique ID: LALKTB-C17
- Purpose: run the steps in order for each person and date.
- Business objective: daily and monthly output produced on schedule.
- Functionality: core/guide.py run() (line 26) loops people, calls report.build, guidance, then writes outputs. CI workflow runs tests on push and pull request. The daily send chain (06:00) is described in CLAUDE.md and lives outside the repo.
- Inputs: family JSON, date, rule globs.
- Outputs: OUTDIR files; CI pass or fail.
- Business logic: sequence only.
- Rules and restrictions: CLAUDE.md session rules.
- Dependencies: C13, C14, C12.
- Database dependencies: none.
- Source code file paths: core/guide.py, core/guide_personal.py, .github/workflows/tests.yml.
- API dependencies: GitHub Actions. Send chain: UNKNOWN (not in repo).
- Security requirements: private input file.
- Error scenarios: no try and except in run(); one failing person stops the batch (code reading).
- Test cases: none for run(). tests/test_daily.py refers to guide only.
- Actual implementation status: IN PROGRESS.
- Version history: main at 0.1.0.

### LALKTB-C18 Calculations and decision logic
- Unique ID: LALKTB-C18
- Purpose: compute scores and decisions from chart factors.
- Business objective: decision output backed by measured numbers (CLAUDE.md).
- Functionality: core/strength.py ratios and is_strong (ratio at least 1.0, line 12); core/activation.py age status (uses the path in C08); core/numerology.py energies; core/kp.py lords; core/house_signs.py; core/influence.py shares.
- Inputs: chart, age, birth nakshatra, names (numerology).
- Outputs: scores and flags.
- Business logic: thresholds set in code.
- Rules and restrictions: "no validated signal, say so" (CLAUDE.md). No accuracy measured (docs/STATUS.md).
- Dependencies: C13, C06.
- Database dependencies: none.
- Source code file paths: core/strength.py, core/activation.py, core/numerology.py, core/kp.py, core/house_signs.py, core/influence.py.
- API dependencies: none.
- Security requirements: none beyond C09.
- Error scenarios: KP ayanamsa not wired; accuracy above chance not shown.
- Test cases: tests/test_strength.py, test_activation.py, test_numerology.py, test_kp.py, test_house_signs.py, test_influence.py.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED.
- Version history: main at 0.1.0.

### LALKTB-C19 Reports and analytics
- Unique ID: LALKTB-C19
- Purpose: produce the per-method report and measure its performance.
- Business objective: measured accuracy on unseen data only (CLAUDE.md).
- Functionality: core/report.py build (report sections); tune/event_backtest.py, tune/diary_score.py, tune/coverage.py, tune/fit.py (14 tune scripts; not in tests/run_all.sh).
- Inputs: report dicts, event lists.
- Outputs: report JSON; coverage counts.
- Business logic: backtest scoring.
- Rules and restrictions: no accuracy claim until a locked test set exists (CLAUDE.md).
- Dependencies: C13, C18.
- Database dependencies: none.
- Source code file paths: core/report.py, tune/event_backtest.py, tune/diary_score.py, tune/coverage.py, tune/fit.py.
- API dependencies: none.
- Security requirements: event data must not contain personal data.
- Error scenarios: events, dos and donts sections were marked not_built in early notes and later built_unvalidated (docs/STATUS.md).
- Test cases: none in run_all.sh for tune/. UNKNOWN.
- Actual implementation status: IN PROGRESS (no measured accuracy).
- Version history: main at 0.1.0.

## Layer 5: Communication engine

### LALKTB-C20 In-app and system notifications
- Unique ID: LALKTB-C20
- Purpose: tell the user or owner when output is ready.
- Business objective: daily message to the chat (CLAUDE.md).
- Functionality: none in repo. The daily send chain is described in CLAUDE.md only.
- Inputs: none on main.
- Outputs: none on main.
- Business logic: none on main.
- Rules and restrictions: no messages without owner approval (ops rules).
- Dependencies: C17. Send chain: UNKNOWN.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none on main.
- Security requirements: owner approval before any send.
- Error scenarios: none on main.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

### LALKTB-C21 Email integration
- Unique ID: LALKTB-C21
- Purpose: send email to users or the owner.
- Business objective: UNKNOWN for LALKTB (no email plan in the P11 files read).
- Functionality: none on main (no SMTP or email provider code).
- Inputs: none. Outputs: none.
- Business logic: none. Rules and restrictions: NOT APPLICABLE on main; any send needs owner approval.
- Dependencies: none on main.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none on main.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

### LALKTB-C22 SMS and messaging integration
- Unique ID: LALKTB-C22
- Purpose: send SMS or chat messages to users.
- Business objective: UNKNOWN for LALKTB.
- Functionality: none on main.
- Inputs: none. Outputs: none. Business logic: none.
- Rules and restrictions: owner approval per ops rules.
- Dependencies: none on main.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none on main.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

### LALKTB-C23 External APIs, webhooks and payments
- Unique ID: LALKTB-C23
- Purpose: connect to third-party services and take payment.
- Business objective: UNKNOWN for LALKTB. Price and copy owner-blocked (CL-LALKTB-079).
- Functionality: none on main. No webhook, payment or HTTP client code found (grep for webhook, stripe, razorpay, fetch, requests). PyJHora and pyswisseph are local libraries.
- Inputs: none. Outputs: none. Business logic: none.
- Rules and restrictions: no keys in repo (grep for api_key and secret found none).
- Dependencies: Cloudflare connector named in CLAUDE.md; not in code.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none on main.
- Security requirements: secrets only as environment variable names.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

## Layer 6: Human interface

### LALKTB-C24 Frontend UI/UX
- Unique ID: LALKTB-C24
- Purpose: the screen the user sees.
- Business objective: short, plain, friendly output; voice and disclaimer rules (CL-LALKTB-073 to 078).
- Functionality: none on main. The 177 tracked files contain no HTML, JS or CSS. Output is plain text only (C12).
- Inputs: none. Outputs: none.
- Business logic: none.
- Rules and restrictions: disclaimer draft in docs/drafts/DISCLAIMER.DRAFT.md (not published, owner approval open).
- Dependencies: C12, C17.
- Database dependencies: none.
- Source code file paths: none. docs/drafts/DISCLAIMER.DRAFT.md is a draft text only.
- API dependencies: none.
- Security requirements: none on main.
- Error scenarios: none.
- Test cases: none (CL-LALKTB-065 to 078 Open or owner-blocked).
- Actual implementation status: NOT STARTED.
- Version history: disclaimer draft in PR 9.

## Cross-layer checks (security, testing, monitoring, backup, recovery)
- Security: no auth, no secrets in code by grep. Third-party data licence open (C07). Git history rewrite done 10 Dec; the mirror is outside the repo and was not inspected.
- Testing: 33 scripts in tests/run_all.sh, run by CI on push and PR (tests.yml). One PASS row in tests.csv (see wiring map).
- Monitoring: none found. UNKNOWN.
- Backup: mirror at `C:/ct/backup/jyotish-engine-2026-12-10.git` (CL-LALKTB-005). Not inspected.
- Recovery: no runbook for recovery found. UNKNOWN.

---

## Wiring map (real code only)

Chain: Frontend > Input > Validation > Authorization > API or server function > Processing logic > Business rules > Database operations > Output > Notifications > Reports > Audit record.

1. Frontend: NONE on main (C24).
2. Input: family JSON and date from CLI, core/guide.py:26 run(); birth fields to core/report.py:24 build().
3. Validation: NONE for birth fields (C10). Only core/atoms_store.py:9 (Bad) for atoms.
4. Authorization: NONE (C11). Access is local file access only.
5. API or server function: NONE. Entry points are CLI `__main__` blocks: core/guide.py:36, core/report.py:90, core/guide_personal.py:23.
6. Processing logic: core/charts.py:12 natal(); core/houses.py build(); core/dasha.py; core/panchang.py; core/ashtakavarga.py; core/transit.py; core/strength.py.
7. Business rules: core/apply_rules.py:19 apply(); core/influence.py:142 fit(); rule files from rules_glob (jyotish-code, not on main).
8. Database operations: NONE on main. Draft table `rules` in docs/d1/schema.sql, not applied. No table is written or read by code.
9. Output: core/guide.py:22 text_view() (3 do and 3 don't); JSON to OUTDIR.
10. Notifications: NONE on main (C20 to C22).
11. Reports: core/report.py build() sections; tune/*.py backtests (not run in CI).
12. Audit record: NONE in code. Audit lives in the ops-register CSVs (tests.csv, releases.csv), written by hand.

**Unconnected components:** C10, C11, C20, C21, C22, C23, C24 (no code). C07 is present but blocked. The engine chain runs only CLI to text file.
**Missing connections:** Input to Validation; Validation to Authorization; Processing to Database (no reads of rules from D1); Output to Notifications; Reports to Audit record (manual only).
**Duplicate logic:** colour logic in core/colour.py and core/planet_colors.py on main, plus core/colour_rules.py, core/avoid_colours.py and core/owner_calc.py in open PRs 1, 3 and 4. Two guidance entry points: core/guide.py and core/guide_personal.py. engine_legacy/ repeats older engine code.
**Broken dependencies:** core/activation.py:23 absolute path `/home/claude/jyotish-code/...`. core/guide.py bare imports (must run from core/). PyJHora and pyswisseph unpinned in .github/workflows/tests.yml. Rule files not in repo: engine cannot run rules without jyotish-code checked out at the right path. Fixed IST timezone in core/guide.py.
**Unused functions:** UNKNOWN (no call-graph analysis was run). core/guide_personal.py and engine_legacy/ are not referenced by tests/run_all.sh (grep only).
**Orphaned tables:** `rules` in docs/d1/schema.sql is defined but never created. D1 `jyotish-rules` content is UNKNOWN (CL-LALKTB-043).
**Unused endpoints:** none (no endpoints exist).
**Missing tests:** D1 chart reference (CL-LALKTB-058); KP reference chart (CL-059); golden file with fixture data (CL-069); input validation (CL-067); timezone (CL-068); guide.run() end to end; 3 and 3 output count.
**Test evidence:** `tests.csv` row for jyotish-engine (LALKTB), CI PASS, run 48563945759, SHA `e9a8bb5ec`. `git cat-file` and `gh api` show this is a merge commit from 10 Dec 2026 14:18 UTC. GitHub compare with main reports "No common ancestor", so the SHA is not in the history of current main (history rewritten; CL-LALKTB-005). The PASS cannot be tied to main 51a90f3.

**Top three broken items**
1. The only PASS record cites SHA e9a8bb5ec, which is not reachable from main 51a90f3.
2. core/activation.py:23 hard-coded absolute Linux path; default fails on any other machine.
3. Third-party data in a public repo: data/gautam (30 files, about 29 MB) and rule sources under licence NOT CLEARED (CL-LALKTB-016 to 018). Owner decision open.

**Other discrepancies noted**
- projects/P11/CURRENT_STATUS.md says jyotish-code is private and CL-LALKTB status shows 0 YES. GitHub reports jyotish-code as PUBLIC. The checklist file has 28 YES, 32 Blocked (owner), 1 Blocked, 39 Open (100 points).
- Open PRs 1 and 3 each set a different version in version.json (v0.1.0 and v0.3.0) against VERSION 0.1.0 on main.

---

## Verified status in plain English

- Nothing is verified complete. No component has a passing, tested acceptance record that is reachable from main.
- The engine is a local command-line tool. It writes text and JSON files. There is no website, API, login, database write, email, SMS or payment code on main.
- The CI workflow runs 33 test and verify scripts on a clean machine. The one PASS record cites commit e9a8bb5, which is not in the history of main after the 10 Dec history rewrite.
- Calculations rely on PyJHora and pyswisseph. Accuracy against real outcomes has not been measured.
- Rule base: about 24,171 rules in a separate repo; about a third are runnable.
- Licence: third-party books, web copies and teacher transcripts are not cleared for commercial use. Owner decision open.
- Privacy: birth data was removed from current files on 10 Dec. History was rewritten. Owner name remains in public docs.
- Open PRs 1 to 5 add colour, aspect and calculator code plus migrations. None is merged.
- Hosting is not decided. No live site is confirmed (checklist point 28 and VERSIONS.csv).
- Next blocking step is owner decisions on hosting, licence, privacy of stored data and merge of PRs 1 to 5.

---

## Template reconciliation (12 Dec 2026)

Compared with `templates/COMPONENT_REGISTER_TEMPLATE.md` (present in the worktree; tracked on this branch; the file is not on a `master` ref in this clone, so the read used the worktree copy).

- Location: template says `docs/technical/COMPONENT_REGISTER.md` in the product repo. This file sits at `projects/P11/COMPONENT_REGISTER.md` in ops-register, as the brief required.
- Header: template uses `<PRODUCT NAME> (<PROJ_CODE>), version <X.Y.Z>`. This file uses LALKTB and 0.1.0, plus extra header fields (evidence, read-only note, SHA).
- Component IDs: template uses `<PROJ>-C01` to `C24` with a different set (product constitution, requirements, roles, business rules, data model, ... audit, release, change). This file uses `LALKTB-C01` to `C24` numbered to the 24-component standard (product governance, data engine, control engine, processing engine, communication engine, human interface). IDs do not match the template's names.
- Layers: template layers 1 to 6 are assigned by its own list. This file uses the standard's layers (L1 to L6). Same numbers, different components.
- Field set: template uses 17 columns (ID, name, layer, purpose, owner role, inputs, outputs, rule IDs, logic ref, DB objects, API, screens, files, test IDs, status, evidence, last verified). This file uses the 17 fields of the brief (unique ID, purpose, business objective, functionality, inputs, outputs, business logic, rules and restrictions, dependencies, database dependencies, source code file paths, API dependencies, security requirements, error scenarios, test cases, implementation status, version history). Owner role, screens, rule IDs and last-verified columns are not in this file.
- Table form: template is one wide table. This file uses a summary table plus one section per component.
- Status words: template includes ACCESS REQUIRED as a value note. Not used here; the brief's seven status words only.
- Rules kept: UNKNOWN and NOT APPLICABLE with reason; no secret values; links to sources; input and output spec tables omitted (no input or output IDs exist in the spec; see C09 and C12).
- Not reconciled: the template references `governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md` (present in the worktree, not read in this pass).
