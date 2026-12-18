> ROUND 2 (2026-12-18 05:13 UTC, GitHub UTC). In round 1 some AIs could open only this one file and not the links inside it. So this version carries the registry evidence INSIDE this file and lists RAW file links for the code. If a link still does not open, say exactly which one, and judge only from what is inside this file. Do not invent anything you could not read.

# SELF-CONTAINED PROMPT P10-002 for Copilot (Microsoft): Vastu Draw (P10)

PROMPT ID: P10-002
STORED AT: ai-prompts/P10/prompts/P10-002-Copilot.md
YOUR REPLY WILL BE STORED AT: ai-prompts/P10/replies/P10-002-R-Copilot.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 04:58 UTC. Its GitHub commit time is the official issue time. You cannot see a clock, so copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.

## THE FIVE QUESTIONS
- WHAT: act as a senior auditor, a senior tester and a senior developer, each independently. Tell the owner where we are going wrong and where we are going right in Vastu Draw. Do a desk-check smoke test (not a real test) to find gaps.
- WHERE: only the files and pages listed below. Nothing else.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of P10 and then Phase 2 (commercial release: payments, legal, real-money tests). The owner is not a coder: be plain.
- WITH WHOM: alone. Do not read other AIs' replies. The project manager (Claude) will check each of your claims against the code. You are not the final judge.
- WHEN: answer in one reply. Order: 1 read, 2 desk-check, 3 findings, 4 what is right, 5 suggestions.

## OBJECTIVE OF THIS PRODUCT
Draw a plan on one simple screen, save it safely on the device, see correct 16-zone and 12-zone results, optionally share by a relay, and export. Nothing is lost silently.

## TARGET AUDIENCE
Vastu consultants and home owners who draw a floor plan and see zone and direction results on a laptop or phone.

## WORK COMPLETED (as written by the project manager: check it, do not trust it)
Version 1.2.0 went live on 18 Dec 2026 (astro layer, owner's own table). Unit tests 170, browser tests about 245.

## WORK TO BE DONE
Phone tests, privacy page details (operator name, age wording), owner decisions on contact and on a degree-ring convention, relay deploy keys, minor items from audits.

## WHERE TO READ (all public GitHub unless stated)
Repos:
  - https://github.com/FChecklist/vastu-draw  (vastu-draw (app, sync-relay, tests))
Registry files for this product (ops-register, branch master):
  - https://github.com/FChecklist/ops-register/blob/master/projects/P10/CURRENT_STATUS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P10/NEXT_ACTIONS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P10/BLOCKERS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P10/RESEARCH-PUBLIC-REPOS-2026-12-17.md
  - https://github.com/FChecklist/ops-register/blob/master/checklists/CL-VDRW.csv
Also read: https://github.com/FChecklist/ops-register/blob/master/ai-prompts/GUARDRAILS.md , VERSIONS.csv, tests.csv, audits.csv, PROJECTS.json in the same repo.
Live pages (open them if you can; say if you cannot):
  - https://vastu-draw.pages.dev/version.json

## RULES (full text in GUARDRAILS.md)
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file or page) or GUESS (you did not). Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you actually saw the output. 'Smoke test' here means a desk-check on paper: walk each screen and flow in the code and pages and say where it would break. It is not a real test.
- Do not read the replies/ folders. You must judge on your own.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name the file and line, not the value.
- No legal wording for the product. Say 'draft for the owner and a lawyer'.
- Your suggestions and code patches are leads only. Nothing you write is merged or deployed without CI and two independent audits.

## YOUR TASKS
1. As SENIOR AUDITOR: check the claims above against the repos and registry files. List what is right and what is wrong.
2. As SENIOR TESTER: for each main screen and flow, walk through it on paper. Look for: data shown but not saved, errors swallowed, false 'success' messages, double-submit, reload losing data, two tabs, offline, slow or failed server, wrong maths, wrong money. List the gaps.
3. As SENIOR DEVELOPER: read the code that does each flow. Point to the exact file and line where a flaw lives. You may write a small patch or a test inside the reply as text.
4. SIMPLICITY CHECK: for each main screen say pass or fail on: one clear main action; plain words (no jargon); an error tells the user what to do next; a first-time user can finish the main task alone.
5. List what to cut, freeze or defer so Phase 1 finishes sooner, and what the owner must decide.

## HOW TO REPLY (use exactly this format, one reply)
Line 1: PROMPT ID: P10-002
Line 2: AI: Copilot (Microsoft) | Model/version you are | Issue time copied: 2026-12-18 04:58 UTC | Your time: <UTC, AI-stated, unverified>
Then:
A. VERDICT: ten lines at most.
B. WHAT IS RIGHT: bullets.
C. FINDINGS: a table with columns: Finding ID (P10-002-F01, F02...), UTC time, Role (Auditor/Tester/Developer), File path or URL, Version or commit (if known), VERIFIED or GUESS, Severity (Critical / Major / Minor), Note (plain words).
D. SIMPLICITY CHECK: table of screen, pass/fail, why.
E. CUT / FREEZE / DEFER and OWNER DECISIONS.
F. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. Everything else is Minor.


## EVIDENCE COPIED INTO THIS FILE (registry files, cut at 6000 characters each)

### FILE projects/P10/CURRENT_STATUS.md
```
# P10 Vastu Draw (VDRW): current status, 12 Dec 2026

Read this first. It is the single source for counts.

| Item | Status | Evidence |
|---|---|---|
| Live version | 1.0.4 (deploy 762ae030, rollback f5b33aed = 1.0.3; 1.0.3 deploy f5b33aed, rollback 64a65102) | live /version.json read 12 Dec 2026; DEPLOYS.md |
| Checklist count (one number) | 84 of 100 points YES (Built, with evidence); 16 NO (9 owner-blocked, 7 open; 041 counted separately as closed by owner decision) | checklists/CL-VDRW.csv (single source; recounted 14 Dec 2026)
| Before 12 Dec | 51 YES, 49 NO | same file, before this pass |
| Retired figures | "49 of 100 YES, 37 open, 14 owner" and "20 PASS, 16 NO, 6 PARTIAL, 58 NOT CHECKED" | no source file; not used |
| Built vs audited vs live vs proven | YES means Built with evidence. Audited 0 of 100 by a full pass. Live proof 0 of 100 (device tests not done). Proven 0. | GATES.md |
| Live checks (12 Dec) | Pages 200, privacy and terms 200, robots and sitemap 200, no noindex, no phone number on privacy page | audit-reports/2026-12-12/vdrw-live-check.txt |
| Merged 12 Dec | vastu-draw PR 8 (palette test), PR 14 (docs: free-use wording, sync privacy list, terms draft, plan note) | GitHub |
| Branch protection on main | Not set. API 403: private repo on current plan. | owner item 7 |
| Device tests (phone and laptop) | Not done. Owner needed. Phone internet (Tailscale) must work first. | projects/P10/BLOCKERS.md |
| Sync | Not available in the live app. Relay not deployed. Live sync tests cannot run. | 1.0.1 notes; CL-VDRW-055, 084, 085 |
| Known gaps before any relay release | Relay idle timer resets on writes only (not reads, not live connections); worker.js header says "without use". Fix with the relay. | CL-VDRW-083; audit 85f578c |
| Privacy wording | DEC-P10-001 approved 12 Dec 2026. Wording in vastu-draw PR 15 (version 1.0.3). Not live until the coordinator uploads (live 1.0.2). | BLOCKERS decision 1 |
| Branch protection | ACCEPTED LIMITATION (private repo, plan limit). | BLOCKERS decision 7 |
| Relay 7-day timer | Documented rule (save or delete). Relay release later, not in 1.0.3. | BLOCKERS relay section |

Proven: 0 points.
Next: owner answers in projects/P10/BLOCKERS.md; device tests when owner is ready; no release until owner and gate.

## Decisions
- DEC-P10-001 (12 Dec 2026): privacy wording for sync approved (owner delegated recommended option, via coordinator). Record only; the text is in vastu-draw PR 15.

USB status: NOT STARTED. Evidence: no USB register for this product exists in ops-register (12 Dec 2026). Product repo docs not inspected in this session (UNKNOWN).

## USB status (Universal Software Blueprint)

- Five registers written in vastu-draw (PR 26, docs only): docs/technical/COMPONENT_REGISTER.md, COMPONENT_WIRING_MAP.md, FILE_PATH_REGISTER.md, SCREEN_REGISTER.md; docs/quality/REQUIREMENT_TRACEABILITY_MATRIX.md.
- Component status (24, exact count from docs/technical/COMPONENT_REGISTER.md): VERIFIED COMPLETE 2 (C08 palette, C23 release); IMPLEMENTED - NOT VERIFIED 16; NOT APPLICABLE 3 (C03, C06, C16); BLOCKED 1 (C15 sync); NOT STARTED 1 (C11 conditional scenarios); IN PROGRESS 1 (C12 workflow).
- Logic documents (PROCESSING_LOGIC, BUSINESS_LOGIC, CONDITIONAL_SCENARIOS, WORKFLOW_SPECIFICATIONS, CALCULATION_RULES): MISSING. Data dictionary: MISSING. Gap, see NEXT_ACTIONS.
- Quality gates: GATES.md applies; checklist count 69 of 100 YES with evidence.

## Verified count (12 Dec 2026)

- Checklist CL-VDRW: 70 of 100 YES with evidence (was 69). New: 045 (one photo per place, vastu-draw PR 30). Partial: 054 (CI ten-step walk, PR 31; live device run is owner). Blocked: 051 (relay).

- 12 Dec 2026 (later): verified count 74 of 100 with evidence: 089 (export and re-import, PR 33), 090 (altered file, PR 34) added; 045 repaired (PR 35) and counted again. 044 still NO (five 0.13.1 fixes open).

- 12 Dec 2026 (later): Vastu Draw 1.0.7 deployed (ee4493f1, rollback f92efdc1). Verified count 75 of 100 (026 added with live evidence).

## Canonical count, 13 Dec 2026
The count of YES points is the number in `checklists/CL-VDRW.csv`: 78 today (75 built, 3 judgement). The 79 in the afternoon report is row 100 (commercial status report) in ops-register PR 209; the 70 above is an old section. After PR 209 merges the CSV shows 79. Proven is 0 (no device run yet).

```

### FILE projects/P10/NEXT_ACTIONS.md
```
# P10 next actions (VDRW, Vastu Draw)

Updated 12 Dec 2026. Source for the flowchart rows is the Gaps sheet, portfolio/FLOWCHART-GAPS-2026-12-12.csv, product "6. Vastu Draw" (9 rows). Each row is decided once below. Counts come from checklists/CL-VDRW.csv.

## Flowchart rows: decision

| Row | Gap (short) | Decision | Evidence or link | Owner needed |
|---|---|---|---|---|
| R08 | Live site matches the release commit | CLOSED for 1.0.5 (checked live 12 Dec). Repeats on every release as CL-VDRW-096 | live /version.json 1.0.5; CL-VDRW-096 | no |
| V03 | Start or open a plan; draw by hand; import | PARTLY NEW. Draw-by-hand is tested in CI (vastu-draw PR 25: two clicks make a wall). Import (PDF or image) is NEW, next step | vastu-draw PR 25 | no |
| V05 | Plan saved locally in drawing format 2; reload | CLOSED when PR 25 passes in CI: saved copy is format 2 and the wall is still there after reload | vastu-draw PR 25 CI | no |
| V06 | Plan synced to another device | ALREADY TRACKED: CL-VDRW-055, 066. Needs the relay deployed and two owner devices | BLOCKERS item 2 and flowchart owner ask | yes |
| V07 | Relay deletes the plan after 7 days (alarm) | ALREADY TRACKED: CL-VDRW-083. Live deletion test needs the relay deployed. Code rule already checked (7 days after last save or delete) | BLOCKERS "Relay timer" | yes |
| V10 | Old mobile number in git history | CLOSED: owner decision, no history rewrite (repo private; number was public earlier) | projects/P10/BLOCKERS.md facts section | no |
| V11 | Opens the drawing app (no sign-in) | CLOSED: smoke test loads the app with no console errors and no sign-in step (vastu-draw PR 24, CI SUCCESS) | vastu-draw PR 24 CI | no |
| V14 | Docs say "1.0.0 first paid release" | CLOSED: fixed in vastu-draw PR 14 (VERSIONING and terms draft say free) | vastu-draw PR 14 | no |
| V17 | Contact e-mail spelling and address type | ALREADY TRACKED: BLOCKERS item 8 (grievance email spelling). Owner only | projects/P10/BLOCKERS.md | yes |

## Step order (builder, no owner needed)

1. Merge and deploy: vastu-draw PR 23 (1.0.6, attribution link, CL-VDRW-026) on coordinator deploy; PR 24 (Playwright smoke) and PR 25 (draw and reload test) after CI.
2. Import test (V03): open a PDF or image plan in CI with a small fixture; check the plan loads. Two audits before merge.
3. Remaining builder test rows: CL-VDRW 044, 045, 051, 054, 056, 057, 058, 077–079, 089, 090. Each as a real browser test in CI where it is a UI check, otherwise a node test. Two audits per change.
4. Relay rows (055, 083, 084, 085) wait for the relay release and the owner's go.

## Owner-only (see projects/P10/BLOCKERS.md)

- Two-device sync test (V06) and live deletion test (V07): both need the relay deployed.
- Device tests (CL-VDRW 059–070), grievance email spelling (V17), compass and wording sign-offs (accepted by delegation, recorded in DEC-P10-004).

## Wiring gaps (from the USB registers, once)

1. Unused or unclear files: sync-relay/pages/functions/r/[[path]].js and sync-relay/pages/wrangler.toml are the Pages side of the relay; which Pages project uses them is UNKNOWN (no access). Owner or coordinator to confirm.
2. Missing tests: import of PDF, image and DXF (no test; flowchart V03); compass 10-degree message (no test; CL-VDRW-073); ten-step walk beyond steps 1 and 2 (CL-VDRW-054); sample page; compare view; area chart; report output (CL-VDRW-053 scans text only).
3. Missing documents: LOGIC_DOCS (processing logic, business logic, calculations, conditional scenarios, workflow specifications) and a data dictionary. The conditional scenarios are the compass messages.
4. Per-file last-changed commits are not in FILE_PATH_REGISTER (recorded as approximate). Fix with one git log pass.
5. Relay Durable Object storage: storage is UNKNOWN until the relay is deployed and read.

## Added 13 Dec 2026: ChatGPT portfolio audit actions (see portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md)
- P10-A: merge ops-register PR 209 so CL-VDRW.csv and the report both show 79; the repository is public by owner decision (DEC-PORT-001).
- P10-B: owner: turn Tailscale off on the phone for the device rows; Cloudflare relay binding and Worker deploy; evidence files.

```

### FILE projects/P10/BLOCKERS.md
```
# P10 Vastu Draw: owner sheet

Updated 12 Dec 2026 by the P10 session. Each item needs one answer from the owner. Recommended answer first.
Plain words: "yes" means approve the recommended answer. Nothing below is done until you say so.

## Decisions (one answer each)

| # | Decision | Recommended answer | Why it matters | Checklist |
|---|---|---|---|---|
| 1 | Privacy page wording for sync. | DECIDED: YES (DEC-P10-001, 12 Dec 2026, owner delegated recommended option). Wording in vastu-draw PR 15 (1.0.3). Coordinator uploads after rollback is recorded. | The page now says what the relay stores and sees. | CL-VDRW-017, 051 |
| 2 | Sync: keep sync shown as "not available yet" for 1.0.x. | YES, keep it off until the relay is deployed and tested live. | The relay is not reachable from the site. Live sync tests cannot run. | CL-VDRW-055, 084, 085 |
| 3 | Rate limit on the sync relay (per IP). | YES, approve the limit when the relay is deployed. | Stops one client from flooding the relay. | CL-VDRW-082 |
| 4 | Sync room-count limit (was "Not now"). | Keep "Not now" until the relay is live. | No data yet to set a number. | CL-VDRW-081 |
| 5 | Compass result wording: keep "estimate" label on the compass result. | YES, keep the estimate label. | The compass method is not sourced. The label stops it looking like a fact. | CL-VDRW-072, 076 |
| 6 | Attribution screen for PaddleOCR, ONNX Runtime and pdf.js. | YES, add a footer link to the licence list. | Apache-2.0 and MIT licences ask for notices to be shown. | CL-VDRW-026 |
| 7 | Branch protection on main (private repo, plan limit). | ACCEPTED LIMITATION (coordinator, 12 Dec 2026, recommended option; no plan upgrade because it costs money). Work stays by pull request. | GitHub refuses this rule on a private repo on the current plan (API 403, read 12 Dec). | CL-VDRW-041 |
| 8 | Grievance contact email: confirm the spelling on the privacy page. | Confirm it is right. | The page shows the owner's email for grievances. A typo means users cannot reach you. | CL-VDRW-016 |

## Device tests (cannot be done from the builder's machine)

These need the owner's phone and laptop. The builder has no access to them. The phone's internet (Tailscale issue) must work first.

Phone (OnePlus, 360 px wide):
1. Open https://vastu-draw.pages.dev on the phone. Note the version shown in the header (should be 1.0.2).
2. Do the ten drawing steps (Details, Trace walls, Rooms, Openings, Photos, Compass, Plan, Report, Compare, Sync). Write "pass" or "fail" for each step.
3. Add about 200 photos to one room. Check the list still scrolls and loads.
4. Run compare on the phone. Write pass or fail.
5. Sync (only after decision 2 is changed by the owner). Otherwise write "not available".
6. Compass: stand at the real main door. Take 3 readings in and 3 out. Write the 6 numbers. Compare with a phone compass app. Write the difference.

Laptop (1366 x 700):
1. Do the ten drawing steps. Write pass or fail.
2. Check keys: arrow keys, R, Delete, Ctrl+Z. Write what happened.
3. Open Compare, then press Delete. Nothing should be deleted. Write what happened.

Send back: the pass or fail list and any bug in plain words. The builder will log each bug with an ID in pending.csv and the audit folder.

## Facts the owner does not need to act on

- Live site: https://vastu-draw.pages.dev serves 1.0.2 (read 12 Dec 2026). Privacy and terms pages return 200.
- Rollback for 1.0.2: 9427f933 (from DEPLOYS.md). Deployment for 1.0.2: 64a65102.
- No deploy has been made in this session. The builder has no Cloudflare upload access here, so any new release needs the owner or the coordinator to upload it.
- Free use and all rights reserved (owner decisions, 10 Dec 2026). The repo is private. The old mobile number is in git history from when the repo was public. No history rewrite (owner decision).
- Search indexing is allowed (owner decision, 10 Dec 2026).

## Relay timer (7-day erase) and relay release

- Rule as coded: a room is erased 7 days after its last save or delete (sync-relay/worker.js). Reads do not reset it. Live connections do not reset it.
- The privacy page now says exactly that (1.0.3). So no wording change is needed for the timer.
- Not in 1.0.3. The relay cannot be tested here (no Workers runtime, no fake clock run), so it is not a patch. It goes to the next relay release, with a comment fix: worker.js header says "without use", which is wrong.
- Relay deploy needs the owner: Cloudflare Worker deploy and the sync feature decision (BLOCKERS 2).

## Flowchart asks (one line each)

- Two-device sync test (flowchart V06): needs the sync relay deployed and two of your devices; say when ready.
- Live deletion test on a test plan (flowchart V07): needs the relay deployed; say when ready to run it.

## Relay: owner instructions (waiting for owner: relay deploy and RELAY binding)

Rows 051, 055, 083, 084, 085 wait for the relay. They need the Pages /r/ function live with a RELAY binding to the Worker vastu-draw-sync. Do this in the Cloudflare dashboard (or wrangler), in this order:

1. Deploy the Worker from sync-relay/ (repo FChecklist/vastu-draw): `wrangler deploy` in that folder (wrangler.toml name vastu-draw-sync). Note the version id it prints.
2. In the Cloudflare Pages project vastu-draw, add a service binding named RELAY that points to the Worker vastu-draw-sync (Settings, Functions, Service bindings).
3. Deploy the Pages project with sync-relay/pages/functions included, from a clean checkout of the agreed commit.
4. Check: `curl -s -o /dev/null -w "%{http_code}" https://vastu-draw.pages.dev/r/abcdef0123456789abcdef0123456789` should not be 404 (the Worker answers).
5. Tell the builder; the five relay checks then run read-only and save reports.

## Relay: how to read the rollback version (owner)

Before any relay deploy, record the current Worker version so you can roll back:
- Cloudflare dashboard: Workers and Pages, vastu-draw-sync, Deployments or Versions. Copy the id of the current vers ...[cut here; full file at the URL]
```

### FILE projects/P10/RESEARCH-PUBLIC-REPOS-2026-12-17.md
```
# Vastu Draw (P10, VDRW): study of 12 public repositories, with logic, method and decisions (17 Dec 2026)
Scope: Vastu Draw only (not Sumeet Vastu P13, although the zone engine is meant to be shared). The 12 repositories came from a ChatGPT search list; every claim in that list was treated as UNVERIFIED and re-checked against the source by reading only (no cloning, no running, no installing). Full per-repo notes: projects/P10/research/notes-A-astro-engines.md, notes-B-vastu-and-plan-tools.md, notes-C-compass-fengshui-mahavastu.md. This file is the synthesis: what we learned, the method we will use, and what we will never copy.

## 0. Owner rule (17 Dec 2026, typed in the PM chat): CORE = OUR OWN 16-ZONE AND 12-ZONE CHAKRAS
The 16-zone chakra (22.5 degrees per zone, each centred on its direction, order NE, ENE, E, ESE, SE, SSE, S, SSW, SW, WSW, W, WNW, NW, NNW, N, NNE, with the 32 entrance divisions N1..W8) and the 12-zone chakra (30 degrees per zone, boundaries 15 degrees either side of each label, centred on N, N-NE, E-NE, E, E-SE, S-SE, S, S-SW, W-SW, W, W-NW, N-NW) defined by the owner (Bar graph.xlsx and the owner's two layout images, confirmed 17 Dec) are the ONLY zone definitions Vastu Draw uses. Nothing about zones, rules, remedies or MahaVastu is taken from any studied repository: their 16-direction or 16-sector models are UNVERIFIED and are NOT used. From the repositories we keep only generic engineering logic that serves our own core (angle arithmetic and tests, compass pipeline, exact area clipping, plan validator, scoring method, report generation, licence discipline). Everything below is read with this rule.

## 1. Result in one table
| Repo | Licence for closed-source commercial use | Relevance 0-5 | Use it for |
|---|---|---|---|
| vedika-io/xalen-ephemeris | Yes, Apache-2.0 (attribution; exclude the non-commercial Hipparcos crate) | 1 | Only if sun path or rise/set is ever needed; study its NOTICE practice |
| DivineAPI/mcp-indian-astrology | Code MIT; hosted service only with permission (paid) | 1 | Nothing |
| DivineAPI/lal-kitab-api | Samples MIT; API content not without permission | 0 | Nothing |
| qilaidev/metaphysics-engine | MIT (check lunar-javascript and text constants) | 2 | Design patterns: rules file with a lock test, precision flags, structure-only engine |
| mohammadrampurawala/AstroVastuPro_V2 | No (no licence file, dormant) | 1 | Nothing |
| kentang2017/kinvastu | Unclear (MIT claimed, no LICENSE file) | 2 | Warning: a 16-direction ordering bug (a warning for our own tests) and fixed-point scoring |
| itsrajaniket/aihouseplanner | No (README says proprietary) | 2 | Concept of a pure plan validator |
| nitin-rachabathuni/property-design-cad | Own code MIT; dependencies unclear | 3 | Schema idea: 16-direction table, four-level status, report schema |
| onlinecompass/online-compass | MIT, but no compass code (iframe to a vendor site) | 1 | Calibration wording only |
| YuanZHAO321/FengShuiCalculators | Unclear (Apache-2.0 vs MIT; README says it reproduces a third-party site) | 2 | Cross-check Nine Star arithmetic only |
| jc7k/fengshui | No (no licence file) | 2 | Ideas: wall-offset opening placement, boundary refusal, draft flag on rules |
| uiYzzi/fengshui | Code MIT; its kb.md text unclear | 3 | Architecture: AI extracts the plan, deterministic code scores it |
MahaVastu and other 16-zone claims in public repos: none is specified, licensed and verified, so NONE is used. Our own owner-defined 16-zone and 12-zone chakras are the core (section 0).
## 2. What the public code teaches (logic, not code)
1. Zone from bearing is the core, and the zone tables are OURS (section 0); none of the 12 repos does the arithmetic properly. The needed logic: bearing of a point from the centre, minus the north offset, normalised to 0-360, divided by the zone width, with the zone CENTRED on its direction (so the first zone spans minus half-width to plus half-width, not 0 to width). One repo shows the classic failure: a mis-ordered 16-direction list. Our rule: zones are DATA (name, start, end), proven by unit tests on every edge and on the wrap at 360.
2. Area per zone must come from exact geometry: clip the plan polygon against each wedge, not by counting pixels. Results then do not change between runs.
3. Rules as data, with provenance (the method only; the rule CONTENT is ours and comes from our own sources, never from these repos). One record per rule: room or object, direction, verdict level (e.g. recommended, acceptable, avoid, not allowed), source citation, and a practitioner review status (draft / reviewed). A lock test fails if the data changes without a version bump (pattern from metaphysics-engine, re-implemented).
4. Scoring: count only items actually assessed; show the breakdown; no fixed bonus points and no 'unknown = 50' default (both seen in the repos distort the result).
5. Report text is generated from the rule hits with our own authored templates. An LLM may only narrate grounded hits; it must never invent remedies. Never show canned or demo output as a real analysis (one repo silently falls back to demo data when its AI fails).
6. Plan recognition: AI for EXTRACTION only (walls, doors, rooms as a JSON contract), deterministic code for everything after. Our own spike measured wall recall 0.72-0.94, but doors and windows only 5 of 25; the extracted plan must always be shown for the user to correct (already our rule). No 95 percent accuracy claim without an independent benchmark.
7. Plan validator: a pure function (overlaps, bounds, minimum sizes, door exists) with unit tests, using our own numbers.
8. Entrance: derive it from the door opening on the plot boundary in the drawing where possible, with a manual override.
## 3. Compass method for Vastu Draw (re-implement; the one source we looked at is unlicensed and has defects)
- Android: use the absolute orientation event; the plain device-orientation alpha is relative to the start pose and drifts. iOS: use the co ...[cut here; full file at the URL]
```

### FILE checklists/CL-VDRW.csv
```
point_no,point,done_means_YES_when,status,version_now,version_history,release_date,repo,file_path,pr_or_commit,test_file_and_count,audit_ref,pending_ids,next_action,owner_needed,last_updated,from_checklist_50
CL-VDRW-001,"Owner confirms VDRW is the AstroVastu product and what ""commercial release"" means for it",YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,,,Accepted by delegation: VDRW is the AstroVastu product (DEC-P10-002). Note: the astrovastu.lalkitabhorary.com name belongs to the LALKITAB group.,,owner decision needed,no,2026-12-12,0
CL-VDRW-002,PROJECTS.json VDRW entry present on ops-register master,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,commit d09a051,,,,re-check at next release,no,2026-12-12,0
CL-VDRW-003,"Write dossier/vdrw.md (product, live URL, repo, versions, owner)",YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,"dossier/vdrw.md, this PR",,,,re-check at next release,no,2026-12-12,0
CL-VDRW-004,Write checklists/CL-VDRW.csv with one row per point in this plan,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,"checklists/CL-VDRW.csv, this PR",,,,re-check at next release,no,2026-12-12,0
CL-VDRW-005,Add INDEX.md row for CL-VDRW,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,"checklists/INDEX.md row, this PR",,,,re-check at next release,no,2026-12-12,0
CL-VDRW-006,Add README row for plans/ and audit-reports/2026-12-10,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,"README rows in ops-register PR 12, merged",,,,re-check at next release,no,2026-12-12,0
CL-VDRW-007,Add REG-WORKLOG row for this audit,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,REG-WORKLOG.csv created 2026-12-11 with audit rows; ops-register PR 34,,,,re-check at next release,no,2026-12-12,0
CL-VDRW-008,Confirm Pages project name vastu-draw in Cloudflare (owner or dashboard read),YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,no Pages list tool here) / OWNER,,Pages project answers as vastu-draw.pages.dev: HTTP 200 and version.json 1.0.2 read 2026-12-12 (curl); DEPLOYS.md names project vastu-draw. Dashboard settings not read (no tool here).,,needs a step from this machine or the owner,no,2026-12-12,0
CL-VDRW-009,Re-check version.json against VERSION after each release,YES when the evidence named in the note is in the repo or read live,YES — Built,1.1.1,,2026-12-17,FChecklist/vastu-draw,,"2026-12-10: VERSION, version.json and live all 0.13.1; check_version.py OK; PR 57 squash a687abf768843a5e5c8077d1c885385b8add3ce1; deploy b9ef3d4d-9ec8-41fc-bdd4-493b2897fb83; rollback 34db243d-9cd4-46df-8aae-98c7286fb701",,"VERSION 1.0.2 and version.json 1.0.2 on repo main (b5bfa95). Live /version.json = {""app"":""1.0.2"",""drawFormat"":2,""database"":0} read 2026-12-12.; VD-A8 PASS, VD-B8 PASS on d803efc26c505405082ac9f4348c53e167f99201",,re-check at next release,no,2026-12-17,0
CL-VDRW-010,Decide AstroVastu name clash with astrovastu.lalkitabhorary.com,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,,,"Decided by delegation (DEC-P10-003): separate products, names kept. README line merged in vastu-draw PR 20 (merge of 93aef76, two audits PASS).",,owner decision needed,no,2026-12-12,0
CL-VDRW-011,"Product manifest (name, market India, practitioner owner) in dossier",YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,product manifest in dossier/vdrw.md,,,,re-check at next release,no,2026-12-12,0
CL-VDRW-012,Save this audit to audit-reports/2026-12-10/,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,audit-reports/2026-12-10/,,,,re-check at next release,no,2026-12-12,0
CL-VDRW-013,"Choose product licence (proprietary, all rights reserved, or open source)",YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,,,"Owner decision 10 Dec 2026: all rights reserved. LICENSE in vastu-draw repo (served at /LICENSE, 200, read 12 Dec 2026); CL-VDRW-014.",,owner decision needed,no,2026-12-12,0
CL-VDRW-014,Add LICENSE file to vastu-draw repo,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,"owner decision 2026-12-10: all rights reserved; LICENSE in vastu-draw PR 4, awaiting merge approval",,,,re-check at next release,no,2026-12-12,0
CL-VDRW-015,"Draft privacy notice: what the sync relay stores, encryption, 7-day wipe, Cloudflare as processor",YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,"draft only: vastu-draw PR 1, docs/drafts/PRIVACY-NOTICE.DRAFT.md; not published",,,,re-check at next release,no,2026-12-12,0
CL-VDRW-016,Owner approves privacy notice wording,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,owner approved the wording in chat 2026-12-10; published in 1.0.0,,,,re-check at next release,no,2026-12-12,0
CL-VDRW-017,Publish privacy notice page on the live site,YES when the evidence named in the note is in the repo or read live,YES — Built,1.0.8,,,FChecklist/vastu-draw,,"published 2026-12-10 at privacy.html, deployment e236be70; live 200",,privacy page live at 1.0.3 (deploy f5b33aed-ef32-4544-bf80-709e275f71b2); live sha256 matches repo 9d158d8; wording per DEC-P10-001,,re-check at next release,no,2026-12-12,0
CL-VDRW-018,"Draft terms of use (personal use, no warranty of astrological output, not professi ...[cut here; full file at the URL]
```

## CODE LINKS (raw, open each one)
- repo https://github.com/FChecklist/vastu-draw (branch main). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/CHANGELOG.md
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/README.md
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/VERSION
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/package.json
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/sync.js
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/floors.js
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/astro.js
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/index.html
  - https://raw.githubusercontent.com/FChecklist/vastu-draw/main/sync-relay/worker.js
