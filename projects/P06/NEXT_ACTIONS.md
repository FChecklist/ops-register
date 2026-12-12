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
