> ROUND 2 (2026-12-18 05:13 UTC, GitHub UTC). In round 1 some AIs could open only this one file and not the links inside it. So this version carries the registry evidence INSIDE this file and lists RAW file links for the code. If a link still does not open, say exactly which one, and judge only from what is inside this file. Do not invent anything you could not read.

# SELF-CONTAINED PROMPT P06-002 for Gemini: Townhall Records (P06)

PROMPT ID: P06-002
STORED AT: ai-prompts/P06/prompts/P06-002-Gemini.md
YOUR REPLY WILL BE STORED AT: ai-prompts/P06/replies/P06-002-R-Gemini.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 04:58 UTC. Its GitHub commit time is the official issue time. You cannot see a clock, so copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.

## THE FIVE QUESTIONS
- WHAT: act as a senior auditor, a senior tester and a senior developer, each independently. Tell the owner where we are going wrong and where we are going right in Townhall Records. Do a desk-check smoke test (not a real test) to find gaps.
- WHERE: only the files and pages listed below. Nothing else.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of P06 and then Phase 2 (commercial release: payments, legal, real-money tests). The owner is not a coder: be plain.
- WITH WHOM: alone. Do not read other AIs' replies. The project manager (Claude) will check each of your claims against the code. You are not the final judge.
- WHEN: answer in one reply. Order: 1 read, 2 desk-check, 3 findings, 4 what is right, 5 suggestions.

## OBJECTIVE OF THIS PRODUCT
Let a society run meetings, attendance, voter lists and records in simple steps, keep a signed log, and protect residents' personal data.

## TARGET AUDIENCE
Resident welfare associations, housing societies and strata bodies who hold meetings, elections and records, and the residents who attend.

## WORK COMPLETED (as written by the project manager: check it, do not trust it)
Site, voter list and attendance are live. Officials' names masking and privacy changes are being merged. The full test suite has not been shown green as one run.

## WORK TO BE DONE
One privacy release candidate (masking, retention, removed officials, free-text, locations marked 'to be confirmed'), a price decision, a key rotation by the owner, and decisions on Meetings and Elections (no DNS yet).

## WHERE TO READ (all public GitHub unless stated)
Repos:
  - https://github.com/FChecklist/townhall-records  (townhall-records (site, voter list, attendance, records))
Registry files for this product (ops-register, branch master):
  - https://github.com/FChecklist/ops-register/blob/master/projects/P06/CURRENT_STATUS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P06/KNOWN_ISSUES.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P06/NEXT_ACTIONS.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P06/PRIVACY-RETENTION-FINDING.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P06/DECISION-PACK-MASKING-PRICE-139-2026-12-17.md
  - https://github.com/FChecklist/ops-register/blob/master/projects/P06/SUBDOMAIN-REGISTER.md
Also read: https://github.com/FChecklist/ops-register/blob/master/ai-prompts/GUARDRAILS.md , VERSIONS.csv, tests.csv, audits.csv, PROJECTS.json in the same repo.
Live pages (open them if you can; say if you cannot):
  - https://home.townhall-records.com/version.json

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
Line 1: PROMPT ID: P06-002
Line 2: AI: Gemini | Model/version you are | Issue time copied: 2026-12-18 04:58 UTC | Your time: <UTC, AI-stated, unverified>
Then:
A. VERDICT: ten lines at most.
B. WHAT IS RIGHT: bullets.
C. FINDINGS: a table with columns: Finding ID (P06-002-F01, F02...), UTC time, Role (Auditor/Tester/Developer), File path or URL, Version or commit (if known), VERIFIED or GUESS, Severity (Critical / Major / Minor), Note (plain words).
D. SIMPLICITY CHECK: table of screen, pass/fail, why.
E. CUT / FREEZE / DEFER and OWNER DECISIONS.
F. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. Everything else is Minor.


## EVIDENCE COPIED INTO THIS FILE (registry files, cut at 6000 characters each)

### FILE projects/P06/CURRENT_STATUS.md
```
# P06 current status (as of 12 Dec 2026)

| Item | Status | Evidence |
|---|---|---|
| Site, voter list, attendance live | Live (GET checks at 4 Dec 2026 registry rows) | VERSIONS.csv |
| Full test suite on site 0.8.0 | **NOT RUN** (plan section 40: "no full suite run") | plan section 40 |
| Checklist CL-TOWNHALL | Built 1, Audited 2, Live 2, Open 8, Proven 0 | [INDEX](../../checklists/INDEX.md) |
| 100-step count | Townhall 16 YES / 6 NO / 49 LATER / 29 OWNER (not rescored) | plan section 39 |
| Officials' names masked in two public data links | Passed to a session; check branch and tests. Signed log unchanged. | plan section 25; section 32 |
| Public key hash in a public repo | Found; **rotation is owner-only**. Rotation steps to be written; do not copy the value. | SESSIONS-24H section 3 step 4 |

Proven: 0 points.

USB status: NOT STARTED. Evidence: no USB register for this product exists in ops-register (12 Dec 2026). Product repo docs not inspected in this session (UNKNOWN).

```

### FILE projects/P06/KNOWN_ISSUES.md
```
# P06 Townhall: known issues for 0.8.0 (12 Dec 2026)

| # | Issue | Status | Decision or evidence |
|---|---|---|---|
| K1 | Free-text fields (designation, authority, note, group label) show on public pages | Follow-up, 0.8.1 | DEC-P06-002 (revised): hide in 0.8.1 after the console form switch |
| K2 | Team-tab masking notice missing on the public event page | Follow-up, 0.8.1 | Listed; not in 0.8.0 |
| K3 | Signed log and its embedded report data keep original names (by design) | Accepted | DEC-P06-001 option 1, DEC-P06-003. Notice shown on pages that show the log |
| K4 | Payment SQL docs/payments/0013 old USD 5 and 15 labels | OWNER only | Not run. BLOCKERS.md |
| K5 | Old sealed reports could hold raw names | CLOSED on evidence | Live voter-list D1 (61171e0a-0cf7-4ef8-99ee-d239dad583a7): 0 rows in res_results, mtg_results, publications, el_officials, societies, el_elections, mtg_meetings (read-only counts, 12 Dec 2026, by coordinator) |
| K6 | The Organizer's Team tab shows masked names only. The Organizer cannot see the full names they typed. The staff route `GET /api/events/:id/officials/full` exists but no screen calls it | Known, note only (audit A8 M12, 12 Dec 2026). Wire into the edit view in 0.8.2 | audit-p06-A8 |
| K7 | Consent: the "I agree" box is hidden and pre-ticked on the first sign-in screen and on Recreate (owner order 10 Dec 2026, f532c75). Owner answer pending. A variant with a visible unticked box on Recreate is on branch variant/recreate-visible-box (not merged) | CLOSED, owner-accepted (DEC-P06-006, keep hidden) | audit-p06-A8 blocker |
| K8 | Price: app USD 19 per meeting and per election (DEC-OWN-005) does not match the public pricing page (Meetings $39, Elections $59). Owner decision pending | OWNER decision pending | audit-p06-B8 F1 |
| K9 | release.json "stage: live" is set to the true state only at deploy time (M11) | Pending deploy | audit-p06-A8 M11 |
| K11 | The HOA site footer (hoa.townhall-records.com) still says "Website version 0.8.0" after site 0.8.1 | Known, by design: the HOA pages in `site/hoa/` are the frozen 0.4.0 American HOA pages. They are not regenerated by `scripts/make-site.ts`, and the 0.5.1 test compares them byte for byte with the 0.5.0 file (apps/api/test/site-home.test.ts). Site track footer 0.8.1 applies to home, rwa and strata. No DEC was needed: this is how the frozen pages were built (site/hoa is frozen). Owner may choose to regenerate them later. | 12 Dec 2026, site 0.8.1 deploy 1169dc1a |

## K11 update (12 Dec 2026, 0.8.2)

The HOA pages (hoa.townhall-records.com, the frozen 0.4.0 pages in site/hoa) are NO LONGER byte-frozen. Reason: one price scheme on every site page (DEC-P06-011, owner "PRICING IS APPROVED"). They keep their 0.5.0 headings in the same order (the freeze test pins that structure), and they now take the approved packs and the 0.8.2 footer. The freeze test (apps/api/test/site-home.test.ts, 0.5.1 (b)) pins the new price text and footer.

```

### FILE projects/P06/NEXT_ACTIONS.md
```
1. Builder: write the exact rotation steps for the public key hash. Do not copy the value anywhere. Owner rotates.
2. Builder: run the full test suite for site 0.8.0 on the exact commit; record in tests.csv.
3. Builder: finish the masking branch and its tests; two audits; owner deploy.
4. Owner: decide the meetings and elections launch date (later), not in release 1.

## Flowchart gaps, Townhall rows (12 Dec 2026)

Source: FLOWCHART-GAPS-2026-12-12.csv (product 4, 23 rows). Decision key: CLOSED = evidence now; TRACKED = in an existing step or PR; NEW = no owner needed, to do after the release gate; OWNER = needs the owner; LATER = out of release 1.

| Row | Severity | Box | Decision | Evidence or step | Owner needed |
|---|---|---|---|---|---|
| R04 | Critical | Terms link on every page | NEW | Checklist 65 (NO). Add the link in the site generator, then test | No |
| R26 | Critical | Marketing price = code price | TRACKED | Owner ruling (b): USD 19 (DEC-OWN-005). Code is USD 19. Check public copy on the live check | No (verify only) |
| T18 | Critical | Officials' names unmasked | TRACKED | DEC-P06-001; code fixes on branch ci/townhall-suite-e0522e8. Gate step 1 | No |
| T20 | Critical | Owner pays (test mode) | OWNER | Payments switched off. Owner switches on in test, then one low-value payment | Yes |
| R01 | Major | Suite passes in CI on release commit | TRACKED | CI run 1c2d768: 1400 of 1400 tests pass; typecheck fixed in d797a36 (new run pending) | No |
| R03 | Major | Build passes on release commit | NEW | Add `bun run check:packs` to CI. Lawdata input is the owner's, if the check needs it | Only if lawdata is missing |
| R05 | Major | 139 mark on e-mails and every page | NEW | DEC-OWN-018 says mandatory. Check e-mail templates, then add. Checklist 71 | No |
| R14 | Major | Major audit findings fixed | TRACKED | Gate step 2 (two fresh audits) | No |
| R18 | Major | Live version.json shows release | TRACKED | Release step 4 (live check after deploy) | No |
| R23 | Major | Release branch merged to default | OWNER | Default branch is townhall-items-2026-11-02; owner decides the merge | Yes |
| R25 | Major | Error and uptime watch with a named person | OWNER | Owner names person and tool | Yes |
| T02 | Major | One Log in link to console | TRACKED | CI test "exactly one header Log in link" passes. Timing of console sign-in is owner's | Yes (timing) |
| T06 | Major | Official signs in with passcode | TRACKED | Rate limit passes (Checklist 10). Browser walk later | Yes (timing) |
| T07 | Major | Official runs an election | TRACKED | e2e test passes on 1c2d768. Privacy-scan flake closed by DEC-P06-001 | No |
| T11 | Major | Meetings and elections module | LATER | Not in release 1 (BLOCKERS 5) | Yes (launch date) |
| T17 | Major | Voter casts a vote in browser | NEW (later) | Browser walk after release 1; owner approves the walk | Yes (approval) |
| T24 | Major | Cancellation and refund rule | OWNER | Owner approves the cancellation wording; then test | Yes |
| T30 | Major | Retention period | OWNER | Owner decides the period | Yes |
| R13 | Minor | Second audit PASS on release commit | TRACKED | Gate step 2 | Yes (confirm commit) |
| T03 | Minor | Visitor type: official or voter | OWNER | Owner confirms the two routes for release 1 | Yes |
| T12 | Minor | Official reads saved data in console | LATER | Checklist 18, 24, 30, 36 (LATER) | No |
| T23 | Minor | Rs and US$ tables kept separate | NEW | Add a test that mixes currencies. Checklist 58 | No |
| T28 | Minor | Rate limits on every open write | OWNER | Owner accepts the webhook exception or asks for a limit | Yes |

Owner one-line asks are in projects/P06/BLOCKERS.md.

## Release gate status, 12 Dec 2026 (after audits on 57b74eb)

Both fresh audits FAILED on 57b74eb. Fixed in f4f2011 (double masking; clone names kept raw; template masked; edit form keeps the real name). Audits must run again on the new head.

Still open, blocking the release unless the owner decides:
1. Free-text fields (designation, authority, note, groupLabel) can carry a full name and print on public pages. Code cannot tell a name from a title. OWNER: choose (a) hide these fields on public pages, or (b) accept with a notice.
2. A removed official's full name stays in the public report's embedded JSON (render.ts). Fix needs the removed entries dropped from public JSON. Builder.
3. The signed log (/api/events/:id/log, /api/r/:id/data) keeps raw names. Accepted under DEC-P06-001 (option 1). Notice must be on the pages that link to it. Builder.
4. Old USD 5 / 15 fallbacks in home.js and start.js. Builder: replace with USD 19. Audit B2 finding.
5. CHANGELOG lacks the 0.3.7 masking entries from the branch. Builder, docs.

## Release 0.9.0 package (site track): market sites, rule packs, common console

Status: PLANNED ONLY. Not started. Starts after release 0.8.1 is deployed and its audits and deploy are recorded. Owner request, relayed by the coordinator, 12 Dec 2026.

Estimate (honest): about 4 to 6 working sessions of build and test, plus audits and a deploy. Rule packs are the longest part, because each state must be sourced. Draft-for-lawyer items cannot be verified by us.

| Step | What | Tests first | Owner needed |
|---|---|---|---|
| 0.9.0-1 | SPEC in one docs file in the repo and a registry row: site map (apex generic; hoa = USA; rwa = India; strata as now); "Log in" points to console.townhall-records.com on all three, with `?from=hoa`, `?from=rwa` or `?from=home` so the console opens the right rule set; generic page: what Townhall Records does for HOA and RWA, a chooser "I run an HOA (USA)" / "I run an RWA (India)"; one template for the three sites, market text differs | spec review by audit | No |
| 0.9.0-2 | RULE PACKS: a data structure in the engine, one pack per jurisdiction (HOA per US state; RWA per Indian state; bylaw overrides per organization), same fields: notice period, quorum, voting method, proxy rules, election cycle, record keeping, source citatio ...[cut here; full file at the URL]
```

### FILE projects/P06/PRIVACY-RETENTION-FINDING.md
```
# P06-F: private retention, what the code does (13 Dec 2026, read-only)

Two documents disagree:
- docs/PRIVACY.md (townhall-records): "The retention period for private data is an open owner/lawyer decision (OPEN-QUESTIONS #4, #18)."
- docs/COMPLIANCE-MAP.md: "Private details are erased automatically after the retention period (default 365 days after the report, never shorter than the pack's record-keeping period); erasure on request any time."

What the code does (apps/api/src/handler.ts at 87cf24d86d27, the 0.3.9 branch; not in any deployed version yet):
1. An automatic retention step exists. It runs inside the internal tick route (POST /api/internal/tick, called every minute by apps/cron/worker.mjs). For each event published before the retention period ends, it destroys the event key (event_keys.wrapped_key set to NULL, destroyed_ms recorded, a key_destroyed log entry written). The private details become unreadable. The public record is not changed.
2. The period is the rule parameter privacy.retentionDays; if missing, the code uses 365 days after the report's publication. retention.years (years times 365) is also honoured, whichever is longer.
3. Erasure on request exists: POST /api/events/:id/privacy/erase (staff, erase_data permission), and the per-subject key path (contacts erased for one person when that person's key is destroyed).

So the statement in COMPLIANCE-MAP is true of the code (automatic erasure after 365 days by default, on the 0.3.9 branch), and the statement in PRIVACY.md is true of the owner's decision (the period is not decided by the owner or a lawyer; 365 is a code default, not an approved value).

One true statement for both documents (to be approved by the owner and lawyer, not written by this session as a legal position):
"Private details are erased automatically by the system once the retention period after publication has passed. The period is set per event by the retention rule. Until the owner and a lawyer confirm the period, the system uses 365 days after publication as the default, which is a technical default and not a confirmed legal period. Erasure on request is also available."

Action for docs: PRIVACY.md should replace "open owner/lawyer decision" with the statement above and mark the 365-day default as unconfirmed; COMPLIANCE-MAP should keep its erasure row but say "default 365 days, unconfirmed by owner or lawyer". Both wordings are for owner and lawyer approval.

Not verified: whether the tick route has run on any deployed environment (no deployed app yet); the live effect depends on the cron worker being deployed (see the deploy plan).

```

### FILE projects/P06/DECISION-PACK-MASKING-PRICE-139-2026-12-17.md
```
# P06 decision pack (17 Dec 2026, builder pass): masking, 139 mark, price

Status: for the owner and PM. No live change made. Code PRs are open, not merged.

## 1. Masking (T18, DEC-P06-001): branch ci/townhall-suite-e0522e8 (head bada419)
- Full suite run locally: 1414 pass, 1 fail, 1415 tests.
- The one failure is "embedded verifier bundle is current with the source": the same stale-bundle defect fixed on the default branch by rebuilding with bun 1.4.4 (townhall-records#33, merged). It is not a masking defect, but this branch does not have that fix.
- Masking call sites found (read-only): officials' names on the public GET (handler.ts:158 maskName), holder added (handler.ts:256, 413, 895), role appointed (238, 840), attendance marked (988-989), report recipients masked by maskEmail (1116). Masked name and masked e-mail are stored in the people table (handler.ts:56).
- Not verified: the live public routes (public GET, report HTML, attendance, check-in, erase) were NOT run against a deployed or local worker in this pass. The privacy page was not compared with the live routes. Checking those needs a running worker; not done.
- Open privacy concern (from code read, not from a test): attendance stores docLast4 (handler.ts:988) and the report keeps a document-type field. The privacy page must say this; the owner must decide whether last 4 digits are kept.

## 2. 139 mark in e-mail (owner rule 2 Dec 2026)
- Before: NOT FOUND. All outbound mail goes through sendMail (apps/api/src/core.ts:125); none of the four callers added the mark.
- Fix: PR https://github.com/FChecklist/townhall-records/pull/35 puts the Devanagari mark १३९ as the first line of every body in sendMail, with apps/api/test/mail-139.test.ts (4 pass; a planted removal fails it).
- Decision for owner: plain text cannot carry the HTML attributes lang="hi" and class="notranslate" that GATES rule 7 names. The PR uses the Devanagari first line only. Confirm this is acceptable for plain-text mail (DEC-OWN-005 accepts plain-text mail for this release).

## 3. Price (DEC-OWN-005 and R26): NOT CHANGED, the ruling is unclear
- DEC-OWN-005 says "Townhall price is $19". The flowchart R26 says owner ruling (b) USD 19, code is USD 19. Neither matches the code today.
- Code (packages/engine/src/pricing.ts): USD 5 per meeting, USD 15 per election; Rs 499 and Rs 1,499 for India.
- Public copy has several price families, not one:
  - Attendance and voter list: $19 (site/attendance.html, site/voter-list.html).
  - Meetings: $39 (site/meetings.html). Elections: $59 (site/elections.html).
  - All four together: $99 (site/pricing.html).
  - Over 1,000 homes tiers: $38, $78, $118, $198 (pricing and product pages).
- The ruling does not say which of these $19 applies to. Changing the code to 19 would make it match only attendance and voter list, not meetings or elections. A single change would also break the public pages.
- Owner decides: (a) which product or products are $19; (b) whether the code should be 19 for meetings and elections (K8 in KNOWN_ISSUES reads it that way); (c) whether the public pricing page stays as it is.
- No code or public copy changed for price in this pass.

```

### FILE projects/P06/SUBDOMAIN-REGISTER.md
```
# P06 Townhall: subdomain register (authoritative, 13 Dec 2026)

Checked by: the P06 session, read-only (GitHub API for repo and paths, curl for live status, browser User-Agent). "Live" means an HTTP answer on the host at the time of the check.

| host | repo | path in repo | Pages project | live status (13 Dec) | feature switch |
|---|---|---|---|---|---|
| home.townhall-records.com | FChecklist/townhall-records | site/ (generated by scripts/make-site.ts) | townhall-site | live, 200, site 0.8.5 | none |
| hoa.townhall-records.com | FChecklist/townhall-records | site/hoa/ (state pages from scripts/make-hoa-states.ts) | townhall-site | live, 200, 0.8.5 | none |
| rwa.townhall-records.com | FChecklist/townhall-records | site/rwa/ (scripts/make-rwa.ts) | townhall-site | live, 200, 0.8.5 | none |
| strata.townhall-records.com | FChecklist/townhall-records | site/strata/ (scripts/make-strata.ts) | townhall-site | live, 200, 0.8.5 | none |
| voter-list.townhall-records.com | FChecklist/voter-list | src/, public/, migrations/ | voter-list | live, 200, version 0.27.2 | none for the voter list |
| voterlist.townhall-records.com | FChecklist/voter-list | same app | voter-list | live, 200, 0.27.2 | none |
| console.townhall-records.com | FChecklist/voter-list | same app (custom domain on the voter-list project, 3 Dec) | voter-list | live, 200, 0.27.2 | none |
| attendance.townhall-records.com | FChecklist/attendance | public/ (attendance/index.html, attend/index.html) | attendance | live; /attendance/ answers 200 (no 139 mark) | none recorded (separate repo) |
| meetings.townhall-records.com | FChecklist/voter-list (no meetings repo; FChecklist/meetings returns 404) | src/meeting-routes.ts, meeting-core.ts, meetings.ts, meeting-votes.ts, meeting-minutes.ts, meeting-report.ts, meeting-signing.ts, meeting-window.ts, meeting-motions.ts and related stores; public/meeting/index.html | none; no custom domain | NOT LIVE: the host does not resolve | MEETINGS_ENABLED must be "1"; unset = every address answers not found |
| elections.townhall-records.com | FChecklist/voter-list (no elections repo; FChecklist/elections returns 404) | src/elections-routes.ts, elections.ts, elections-count.ts, elections-vote.ts, elections-links.ts, election-signing.ts, election-messages.ts and related stores; public/election/index.html | none; no custom domain | NOT LIVE: the host does not resolve | ELECTIONS_ENABLED must be "1"; unset = not found |
| results (path on voter-list hosts) | FChecklist/voter-list | src/results.ts, src/results-core.ts; docs/RESULTS.md | voter-list | dark (not reachable unless enabled) | RESULTS_ENABLED must be "1"; unset = not found |
| voters.townhall-records.com | not found in the repos checked | none | none | NOT LIVE: reported by the coordinator as no answer; the P06 session did not re-check this host | none |

Notes
- The meetings and elections code is inside the voter-list repo (not in separate repos). The ChatGPT report's file names src/meeting-routes.ts, src/elections-routes.ts and src/results.ts exist; src/meeting-core.ts, src/meeting-messages.ts, src/elections-count.ts and src/elections-vote.ts exist too.
- The three switches are in voter-list wrangler.toml (repo root, comments): leave MEETINGS_ENABLED, ELECTIONS_ENABLED and RESULTS_ENABLED unset until the owner gives the go. TEST_MODE must be unset in production.
- console and voter-list share one app and one Pages project.
- The live status column reflects the 13 Dec checks; re-check before any release.

```

## CODE LINKS (raw, open each one)
- repo https://github.com/FChecklist/townhall-records (branch townhall-items-2026-11-02). Raw files you can open one by one:
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/CHANGELOG.md
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/README.md
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/package.json
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/prototype/index.html
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/site/index.html
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/site/hoa/index.html
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/site/rwa/index.html
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/site/strata/index.html
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/packages/signin/src/memory-store.ts
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/packages/signoff/src/memory-store.ts
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/packages/engine/src/index.ts
  - https://raw.githubusercontent.com/FChecklist/townhall-records/townhall-items-2026-11-02/apps/api/public/offline/index.html
