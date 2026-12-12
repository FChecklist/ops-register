# P05 Games: current status

Date: 12 Dec 2026, first status note of this session. Owner for this file: P05 Games session. Plain status only; evidence is in the linked files.

## Step counts (100-step file, not rescored this pass)
- YES 17, NO 11, LATER 13, OWNER 59. Source: REL-GAMES-100-S-B2.csv (shared notes). No count has moved since 11 Dec.

## Release state
- Housie 1.17.14: live, recorded in registry.
- Bingo 1.8.8: live, recorded in registry.
- Lucky Draw 1.6.7: NOT released. Refund wording is held.
- Console 0.4.16: NOT released. PR 30 is red on tests/release-0-3-0.test.ts (test expects 21 releases, version.json caps at 20).
- Home 2.6.5 live; 2.6.6 (Terms wording) prepared, not published.

## Decisions taken (recommended options, see DECISION_REGISTER)
- DEC-P05-001 console test: option a.
- DEC-P05-002 Bingo Terms: option b.
- DEC-P05-003 pricing page: option c.

## What this pass did
- Created owner sheet: [BLOCKERS.md](BLOCKERS.md) (59 OWNER steps).
- Recorded the three decisions above.
- Did NOT fix the 11 NO steps. Did NOT run tests. Did NOT release anything. Reason: each NO step needs a product-repo PR, a test run on the partner laptop, and two audits; none of that is done yet.

## Next (builder, no owner needed)
1. Step 39: Lucky Draw link in console games menu (gamesbar.js shows Coming soon). Product-repo PR.
2. Step 65: console /terms and /privacy return 404. Product-repo PR.
3. Step 77: CSP on bingo blocks inline beacon script. Product-repo PR.
4. Step 83: sitemap.xml 404 on bingo, housie, luckydraw. Product-repo PR.
5. Step 87: registry VERSIONS.csv bingo row says 1.8.6, live is 1.8.8. Docs PR (this type of change).
6. Step 70: console.log of recipient e-mail in corporate-tambola apps/server/src/index.ts:192. Product-repo PR.
7. Step 75 and 81: CI run and second audit on the release commit. Needs partner test slot.

## Owner needed
See [BLOCKERS.md](BLOCKERS.md). Top items: single console sign-in decision (steps 3, 4), phone and laptop tests (step 11), legal text, first launch.

USB status: NOT STARTED. Evidence: no USB register for this product exists in ops-register (12 Dec 2026). Product repo docs not inspected in this session (UNKNOWN).
