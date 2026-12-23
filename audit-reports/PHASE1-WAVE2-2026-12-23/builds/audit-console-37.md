AUDIT: PASS
Head audited: 183e1837ec947f912460bf1404892c0da4f8ae98 (independent session)

Repo FChecklist/corporate-console, PR 37, base `claude/master-console-complete-882589` at 2f3ddcf9c2eb3e8fc39920e38b3af72f74b468e9. Head re-read at the end of the audit: unchanged. Whole diff read (39 files, +201 / -65, four commits f15475c, dcac6b9, 3bbd946, 183e183). No install, build or test was run by the auditor (brief step 7).

## Findings by severity

### Critical
None.

### Major
None.

### Medium
None.

### Minor
1. `public/core/app.css:93-94` (`.tile.soon`, `.soonword`) and `public/core/chooser.css:11` (`.gcard.soon`): style rules for the removed "soon" tiles and cards are now dead. Nothing shows them; clean-up only.
2. `public/screens/create.js:16` `NOT_OFFERED = "That game is not offered here. Please choose one of the games below."`: this sentence is new wording written by the builder, not an owner-approved line. It replaces "That game is coming soon...", which rule C7 bans, and it breaks no wording rule (no I / my, no we / our). It is also now shown for a direct link to a game that is in test mode or not built, not only for a hidden game (create.js:91). The owner may want to approve the words.
3. `tools/mutations/c0419-*.json` (4 new) and the re-pointed `tools/mutations/screens-create-no-soon-tile.json`: the header of `tests/release-0-4-19.test.ts:1` says "FALSIFIED BY" these, but no CI step ran them (the "pay proof" job runs tsc, 52 targeted payment tests and the status dump; its log shows no c0419 run) and the builder did not run tests locally. By reading, each one would be caught (see the table), and every `find` string is present in the head files, but that is a reading, not a run.
4. Stale documents: `docs/CONTRACT_V1.md:52` still says the console "can show Accept / Decline"; `docs/KNOWLEDGE.md:68` still describes the sign-in line only as "a line of three links". The new 0.4.19 section at `docs/KNOWLEDGE.md:10-14` is correct.
5. `tests/release-0-4-19.test.ts:2`: "Change ID: unverified (the PR number is the change id)". Honest, but the change id should be filled in when the registry rows are written.
6. `public/sw.js:8` cache name stays `console-shell-v8` although shell screens changed. The worker is network-first since 0.4.10 (sw.js:46-50), so an online browser gets the new screens; only an offline browser can show the old words. The builder disclosed this. `tests/release-0-4-16.test.ts:42` pins v8.

## The three points the task asked to judge

- Loosened old test (`tests/wording-g.test.ts:65`, from `/tick|agree|accept/i` to `/tick|\bI agree\b|accept/i`): JUSTIFIED. The row text (decision 40, 1 Nov) gives the exact sentence "By continuing, you agree to ...". The owner's own compare sheet of 2 Dec (`C:\ct\ops-register\state\COMPARE-GAMES-2026-12-02.md:88` and `:179`) prescribes for the console: delete the box and show that same sentence. The owner rule bans tick boxes, "I agree" and Accept buttons, not the word "agree"; the old test went further than the rule. The test still bans a tick box (`input[type=checkbox]` count 0, `#si-consent` null), "tick", "I agree" and "accept", and it gained three stronger checks (exact sentence, below the button, three links with addresses). The old mutation `wording-g-agree-box-back` still applies. Net: stronger, not weaker.
- Removed "Coming soon / Opening soon" tiles that the 29 Oct ruling asked for: JUSTIFIED. Rule C7 ("anything the engine cannot do is HIDDEN, no 'coming soon', no stub") is in the owner's standard of 2 Dec (`C:\ct\ops-register\state\TAMBOLA-STANDARD-2026-12-02.md:132`), later than 29 Oct, and the row text says the same. The repo already followed it elsewhere (`tests/status-matrix.test.ts:40` bans "coming soon"; G-6 of 2 Dec removed it from the built Games bar). The canonical `public/gamesbar.js:19` still holds the note, pinned as a shared source; the built bar drops it (`tests/wording-g.test.ts:98`, unchanged).
- Force-push: the PR timeline shows four "committed" events and no force-push event, so any force-push happened on the builder's own new branch before the PR was opened. The base branch was not touched. Not a finding. (The auditor cannot prove what happened before the PR existed.)
- Payment core: NOT CHANGED. No file under `functions/` is in the diff; `pay-core.ts` and `cancel-credit.ts` are untouched. The only payment-named file is `tests/payfix12-release.test.ts:46-49`, a release-list index shift (0.4.19 on top, 0.4.18 second, both unstamped). No price, seller identity, TEST_MODE, switch, secret, personal data, workflow file or Devanagari-mark code changed. `config/games.json`, `packages/`, `vendor/`, `contract/` untouched.

## Changed assertions in existing tests (all read)
- 20 release tests (`release-0-2-2`, `0-4-2` to `0-4-14`, `0-4-16`, `0-4-17`), `payfix12-release`, `sitemap-content`: version shift only, 0.4.18 to 0.4.19, with 0.4.18 still asserted in second place and unstamped. Not weakened.
- `tests/screens.test.ts:186-196`: the assertions that a soon tile exists with no button were replaced by assertions that no tile and no "soon" text exist; the radio-card list assertions stay. Matches the rule change.
- `tests/hidden-games.test.ts:118-121`, `tests/arriving-link.test.ts:43`: selector renamed to `data-not-offered`, plus exact text and no "coming soon". Stronger.
- `tests/forms-idiot-proof.test.ts:94,99,115`, `tests/screens.test.ts:85`: button looked up by "Say no" / "Say yes" instead of "Decline" / "Accept"; the behaviour assertions are unchanged.
- No test deleted, none skipped.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S1326 | FIX | CONFIRMED | `public/screens/signin.js:30` renders the exact sentence with the same three links under the button; `tests/release-0-4-19.test.ts:19-31` and `tests/wording-g.test.ts:66-68` render the real screen and compare the full text, position and links; old "Read the ..." text fails both. |
| REG-S0475 | FIX | CONFIRMED | `public/screens/create.js:38,90-92` shows live games only and one "not offered" line; `chooser.mjs:28` drops the soon cards; tests render Create for three cases and build the chooser with a non-live game (`release-0-4-19.test.ts:33-61`, `screens.test.ts:186-196`). New note wording is the builder's own (Minor 2). |
| REG-S0495 | FIX | CONFIRMED | `public/core/status.js:62,68`, `home.js:60`, `mygames.js:59-60`: buttons say "Say yes" / "Say no"; ids sent stay accept / decline. `release-0-4-19.test.ts:63-86` renders Home and My games, clicks "Say yes" and checks `accept` is sent. No "Accept" or "Decline" button text remains in `public/`, `functions/`, `packages/`. |
| REG-S0585 | OWNER-DECISION | CONFIRMED | PR 9 is OPEN, head 61ae5ed, base `claude/quirky-tesla-44pwvj` (an older line); no notify-me code in this line. Close or re-cut is the owner's call. |
| REG-S1490 | OWNER-DECISION | CONFIRMED | The row itself says "later"; no demo or test count is defined anywhere in the console. Nothing to build without a definition. |
| REG-S1411 | OWNER-DECISION | CONFIRMED | `public/core/steps.js:4-11` has six steps with Pay as step 6; removing it changes the payment step and the Tambola repo. Not a plain fix. |
| REG-S0229 | OWNER-DECISION | CONFIRMED | Setup hands over to the game through the bridge contract (`ui.js` `openGame`, line 49); embedding the games is a contract change across repos. Payment-stays-on-console part not re-tested here. |
| REG-S0510 | OWNER-DECISION | CONFIRMED | No language dropdown, translations or i18n code in `public/`; needs the owner's languages and text. |
| REG-S0515 | OWNER-DECISION | CONFIRMED | `public/screens/ui.js:19-26` shows IST first and adds "(your time)" outside India; `mygames.js:12` and `billing.js:29` dates are IST only. Which zone comes first is a product choice; a game's own zone needs other repos. |

No OWNER-DECISION row hides a plain fix, and no FIX row hides a product-specification change beyond what the row text and the 2 Dec owner rules call for.

## CI (exact head 183e1837)
Run 51297909505, workflow `tests`, event pull_request, head 183e1837ec947f912460bf1404892c0da4f8ae98, conclusion success.
- `bun test --isolate`: PASS. 1758 pass, 0 fail, 111 files; `tests/release-0-4-19.test.ts` is in the run.
- `pay proof (tsc, targeted tests, status dump, mutations)`: PASS. tsc, 52 targeted payment tests pass 0 fail, status-harness dump 1 pass.
- The base branch has no branch protection (API answer: "Branch not protected"), so GitHub marks no check as required; both checks that exist ran and are green. `report-tick.yml` is not a PR check and did not run.

## Version and records
`package.json` 0.4.19; `releases.json` new top entry with `releasedAt: null` (not deployed); `CHANGELOG.md:9-20`; `docs/KNOWLEDGE.md:10-14`. PATCH bump is right for copy and rule fixes. Registry and database rows are not part of this PR.

## Not verified
- No test, build or mutation was run by the auditor; the tests' pass state is taken from CI on the exact head.
- The four c0419 mutations and the re-pointed `screens-create-no-soon-tile` were never run by anyone (Minor 3).
- Nothing live or in a browser was checked; nothing is deployed. The built `dist` output (chooser page, Games bar) was judged from source and tests only.
- Whether a force-push happened on the head branch before the PR was opened (no trace in the PR timeline).
- The owner's original wording of decision 40 (1 Nov), the 23 Nov rule and the 29 Oct ruling was read only as quoted in the tracker row and in `C:\ct\ops-register` files, not from the owner's own messages.
- The game repos' `consent.js` line (said to be word-for-word the same) was not opened.
- REG-S0229: that payment itself stays on the console (`payGame`) was not re-traced.
- `gh pr diff` was read in full (753 lines); the local worktree at `C:\ct\build\w-console-fix` is at the same head and clean, but a byte-for-byte compare of the two was not completed because local `git` output was cut short by the shell.
