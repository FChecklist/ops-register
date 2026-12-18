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
| 0.9.0-2 | RULE PACKS: a data structure in the engine, one pack per jurisdiction (HOA per US state; RWA per Indian state; bylaw overrides per organization), same fields: notice period, quorum, voting method, proxy rules, election cycle, record keeping, source citation, verified status (VERIFIED / DRAFT / UNKNOWN). Fill only what can be cited from the existing knowledge pack; everything else UNKNOWN or DRAFT-FOR-LAWYER. Start with the states already on the site (RWA Maharashtra, Karnataka, Delhi; the HOA states already covered) | each field has a source or is UNKNOWN; a test fails if a VERIFIED field has no source | Lawyer review for DRAFT items (owner) |
| 0.9.0-3 | Console: the organizer picks market and state once; every module (Voter list, Attendance, Meetings, Elections) reads that rule pack; one common home with the four modules per organizer, Voter list as the focus, as the owner decides the pricing layout | test that each module reads the chosen pack; test that a module refuses to run with an UNKNOWN field it needs | Pricing layout decision (owner) |
| 0.9.0-4 | Apex: serving townhall-records.com directly (no redirect to home.; home. then redirects to the apex) | none in code | OWNER ONLY (below) |

OWNER-ONLY steps for 0.9.0-4 (we do not change DNS or Pages routes):
1. In Cloudflare, for the Pages project townhall-site, add townhall-records.com as a custom domain (Workers & Pages, townhall-site, Custom domains).
2. Remove the Page Rule or redirect that sends townhall-records.com and www to home.townhall-records.com.
3. Keep home., hoa., rwa., strata. and console. as they are (they already answer 200).
4. Check: https://townhall-records.com/ serves the generic page, https://www.townhall-records.com/ redirects to the apex, and the home. host still answers.
Rollback: re-add the redirect rule; the Pages deployment rollback id is recorded before any change.

Dependencies: 0.9.0 starts after 0.8.1 is live. The price decision (K8) goes into the console pricing layout only after the owner answers.

## Release 0.8.2 (site track): approved pricing (DEC-P06-008)

Order: 0.8.1 first, as prepared (gates, app USD 19, pricing page unchanged, K8 stated). Do not delay 0.8.1 for this.

0.8.2 contents, each with tests first:
1. Site pricing page (`site/pricing.html`): Voter list $19 as the big "Most popular" card; "Add to your Voter list" cards for Attendance (+$9, pack $28), Meetings and Elections (packs $33.50 and $48.50, list $67 and $97), all four $68 (list $136); list prices crossed out beside the pack prices; Meetings and Elections sold only with the Voter list.
2. App pricing (`packages/engine/src/pricing.ts`) and its tests: the per-event prices change to the approved packs; upgrades charge the difference only. Test: each pack price, each upgrade difference, and that Meetings and Elections alone are refused.
3. Console: the pack chooser entry (reads the pricing above; no payment is taken while payments are off).
4. India (DEC-P06-009): the same list in rupees at a fixed rate of 1 USD = 90 INR, whole rupees, one named constant with a comment citing DEC-P06-009. Figures: Voter list Rs 1,710; Attendance add-on Rs 810; Voter list + Attendance Rs 2,520; + Meetings Rs 3,015 (list Rs 6,030); + Elections Rs 4,365 (list Rs 8,730); all four Rs 6,120 (list Rs 12,240); Meetings list Rs 3,510 and Elections list Rs 6,210 only as crossed-out list prices. Tests pin every figure.
5. Release notes name DEC-P06-008; K8 closes in 0.8.2.
6. Audits (one pair), CI green, rollback ids read with wrangler for each deployed project, live checks, registry rows per deployed track.

Payments stay OFF. The payment SQL (docs/payments/0013) stays owner-only; it is not run.

## App release 0.3.8 (apps/api): mask officials on public JSON and public routes (DEC-P06-017)

Decision DEC-P06-017 (13 Dec 2026, coordinator under owner delegation, recommended option): mask officials in public JSON and public routes the same way as the public event page (owner ruling (a), 11 Dec, extended). The app is not deployed anywhere, so no live change. Build as 0.3.8 after site 0.8.3 ships; branch, tests, CI, two audits, no deploy in this step.

Known exposure (audit A-e0522e8, 11 unauthenticated paths return a full official name): GET /api/events/:id, /template, /log, /api/r/:id (chronology and embedded JSON), public Record tab on /e/ (Listed text), public JSON handler (handler.ts around 148-154).

Exact file list to confirm and change (from the audit notes; the 0.3.8 session confirms it with a grep before editing):
- apps/api/public/assets/event.js (public event page, already masked in 0.3.7; check Listed text)
- apps/api/src (public routes and JSON handler for /api/events/:id, /template, /log, /api/r/:id; handler.ts around lines 148-154)
- packages/engine/src/lifecycle.ts (chronology, around line 80)
- packages/engine/src/masking.ts (reuse maskName; do not change its rule)
- packages/engine/src/render.ts, packages/engine/src/pdf.ts (already masked; confirm no new leak)
- apps/api/test/event-official-mask.test.ts and new public-route tests
Do NOT change: packages/engine/src/replay.ts and the signed log (signed; cannot be edited without breaking the hash chain; sealed reports keep raw names, owner decision needed).
Also in 0.8.3 follow-up list: apps/api/test/site-hoa.test.ts DEC-P06-011 comment kept (option a); comment-only fix in 0.8.4 or with 0.9.0.

## Added 13 Dec 2026: ChatGPT audit evaluation (see CHATGPT-AUDIT-EVALUATION-2026-12-13.md)

- P06-A: reconcile the diverged branches `fix/townhall-085` (site 0.8.5, live) and `fix/townhall-089` (app 0.3.9): 14 ahead, 4 behind; list the four commits missing from 089; one release branch, CI green, two audits.
- P06-B: official-name design decision: serve-time masking only, or the forward-only hash design (HMAC plus encrypted name); evaluate separately signed redacted representation and salted commitments. Owner decision.
- P06-C: deploy plan and operations: real D1 id, cron worker with heartbeat and failed-invocation alert, TARGET host, secrets list, TEST_MODE unset, migrations 0001 to 0011, GATE O-LIVE live checks. Owner go.
- P06-D: one authoritative subdomain register (SUBDOMAINS.md, `_middleware.js`, live resolution); confirm the meeting and election file locations in voter-list.
- P06-E: owner: lawyer review of HOA and RWA packs; decide the private-data retention period.
- P06-F: fix the retention contradiction between PRIVACY.md and COMPLIANCE-MAP.md; check the implementation matches.
- P06-G: external re-audit only after P06-A and P06-C, with corrected scope.

See also the 13 Dec ChatGPT portfolio audit evaluation: portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md (visibility, versions in the live table, audit round limit).

## Owner decision 18 Dec 2026 (chat): Elections standalone list price is USD 69

The owner ruled that the Elections standalone list price is USD 69 (Rs 6,210 at 1 USD = 90 INR), not USD 59. Found by the Gemini P06-001 review and confirmed by the PM: NEXT_ACTIONS.md already lists Rs 6,210 for Elections, and the 17 Dec decision pack shows USD 59 on site/elections.html. Meetings stays USD 39 (Rs 3,510). Work to do (builder, then two audits on the exact commit): change every USD 59 Elections figure on the public pages and in the tests to USD 69, check that the packs still add up (Voter List + Attendance USD 28 + Elections USD 69 = USD 97 list, Rs 8,730), and keep the rupee figures as they are. Not done yet. Source: owner message in the PM session, 18 Dec 2026.
