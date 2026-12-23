AUDIT: PASS dcb9b4ea7e1d27fdab514c98fab615750ab57f8d
Head audited: dcb9b4ea7e1d27fdab514c98fab615750ab57f8d (independent session)

Repository FChecklist/corporate-console, pull request 39, branch fix/decision-console-wording-2026-12-23, base claude/master-console-complete-882589 at e2af242b516d3fcc293495aab5e37359829af2c1 (still the tip of the base branch; PRs 37 and 38 are merged; PR 39 is open, mergeable, "clean"). Work order WO-03. Audit date 23 Dec 2026. Read-only: nothing pushed, merged, commented, deployed or edited.

How it was checked: head confirmed with gh; fresh clone at the head under audit-clones/console-39; the whole diff (54 files, +272 -74) read line by line; changed source read in context; CI job logs for the exact head read. No install and no local test run (see "Not verified").

Counts: Critical 0, Major 0, Medium 2, Minor 8.

## Critical
None.

## Major
None.

## Medium

M-1. "auto-deleted" is not on every timer text (REG-S0442 claim is overstated).
- packages/report/src/report.ts:136 (the PDF game report a customer receives): "This winners record is the audit record. It is kept for 365 days and then deleted." This is a timer sentence and it still says "deleted". The same pattern in the Account table WAS changed in this PR ("... then auto-deleted.", public/screens/account.js:11), so the PDF is now inconsistent with it. packages/report is not on the work order's do-not-touch list.
- Status labels for the timer's result still read "Data deleted": public/core/status.js:13, packages/game-pack/zc-flow.js:289, public/screens/nextgame.js:9. These are labels, not sentences; the owner should say whether the label follows the rule.
- The new test does not catch either: its guard is only /(?<!auto-)deleted within 24 hours|participants have been deleted/ (tests/wording-wo03.test.ts D-15).
- What is right: no customer text says "erased" (all "erase" hits at head are code names or comments; tests/customer-text-guard.test.ts is untouched), and no sentence was changed to "erased". Not a wrong statement, so Medium, not Major. Needs a follow-up (or a fix before merge if the owner wants the row closed in full).

M-2. The mutation proof is not on record for this head.
- .github/workflows/test.yml:76-77: the mutation step runs only on workflow_dispatch with ids. The only run on this head (51380771619, event pull_request) skipped it. The builder's PR body says the 9 mutations were applied by hand and that tools/falsify-run.mjs could not run on the builder's machine.
- What was checked here instead (static): each of the 9 wo03-*.json "find" strings occurs exactly once in its file at the head and zero times on the base, and each mutated value is asserted by tests/wording-wo03.test.ts. The re-pointed wording-g-no-refunds-back.json also matches once. So the claim is believable, but it was not reproduced by CI or by this audit.

## Minor

m-1. Commit trailer. Both commits (75a8dc0de82c, dcb9b4ea7e1d; 2 of 2) end with "Co-Authored-By: Claude Opus 5.5 <[the Claude noreply address]>". The owner's rule requires "Claude Sonnet 5.5". Recorded as Minor per the task, not a failure.

m-2. tools/mutations/wo03-select-always.json produces invalid JavaScript. It replaces "if (showAll) box.append(sel);" with "box.append(sel); if (false)" and the next source line starts with "else" (packages/game-pack/zc-flow.js:544-545), giving "if (false) else ...", a syntax error. The mutation is "caught" because the file no longer parses, not because the assertion fires. The assertion itself (#zf-size must be absent until "See all sizes") is real and would catch an honest version of this mutation.

m-3. What's-new history still shows the old sentences to the public (builder disclosed this). releases.json userNote of 0.4.7 ("... comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day ...") and 0.4.8 feed version.json and the /changes page. The new test exempts version.json on purpose. Owner to say whether history may keep the old refund words.

m-4. The fixed sentence and the code say slightly different things (owner's words, applied as ordered; for the owner's information). The sentence says the amount "stays with the game as credit"; the code returns the credit to the payer's Moneypenny account (functions/_lib/cancel-credit.ts:1-4; Billing shows it under "Your credit" and uses it for any next game). "a wrong or double charge is refunded in full" has no automatic path in the console (cancel-credit.ts:2: a refund never goes back as money); the double-charge handling belongs to WO-07 (D-02, D-10).

m-5. Size step accessibility. The cup group and the full list both carry aria-label "Size of your game" (zc-flow.js:537 and :542); when both are shown a screen reader hears two controls with one name. Tested in happy-dom only, no real browser.

m-6. Branch name differs from the work-order row (row: fix/decision-console-copy-2026-12-23; PR: fix/decision-console-wording-2026-12-23). No effect on the code.

m-7. The DRAFT for REG-S1355 ("My games" to "Your games") lists the menu, phone bar, page title and copy file, but "My games" is also inside sentences and a button: public/core/steps.js:54 ("Open My games to see it."), public/screens/playerview.js:19 and :21 ("Back to My games"), public/screens/mygames.js:23 (heading). If the owner approves the draft these must change too. Nothing was applied, so no harm now.

m-8. D-06 and D-15 tests are word-for-word pins that read source and a real build (right for wording rows, but they do not drive the screens). The D-07 test does drive the real step-2 code in happy-dom. The D-05 test passes on the base by design (it pins ALREADY-OK rows).

## Checks asked for in the task

(a) Exact sentence. "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." matches the common brief character for character in: public/screens/billing.js:10 (NO_REFUND), functions/_lib/cancel-credit.ts:26 (CANCEL_CREDIT_WORDS), public/core/status.js:44 (after "This game was cancelled. "), packages/game-pack/zc-flow.js:310 (same, then " You can make a copy of it any time."). No old refund sentence is left in public/, functions/, packages/ customer text.

(b) Payment code, prices, hand-off, switches. functions/_lib/cancel-credit.ts: 2 lines changed, the doc comment and the string constant; no logic (the constant is only returned as `words`, line 269). No change to wrangler.toml, .github, config/, contract/, vendor/, migrations/, pay-core.ts, packages/bridge, public/screens/signin.js, build.mjs or any switch. report-core.ts and retention.ts: one sentence each. No price number added anywhere in source (the rupee figures appear only in the test fixture).

(c) Size step. Nothing was removed: the full list (#zf-size) is still built from every size the game sends (zc-flow.js:542-543) and is shown when "See all sizes" is pressed, when the game offers none of 100/250/500, or when the chosen size is not a cup (line 535). Cups are only the game's own sizes filtered to 100/250/500 (line 534); labels and prices are the game's (k.label). who.allSizes is a screen flag only: what is saved is still audienceSettings(who.card, who.upTo, idKind) (line 557). Default is still the smallest size (line 523). whoProblems validation unchanged. No other test or screen in this repo picks a size through #zf-size (searched: only zc-flow.js and the new test use it); the pay step's own list is untouched. "Most chosen" sits only on 250; no GST line, no money-back line.

(d) "auto-deleted". Present on: COPY_LINE (retention.ts:7), PRIVACY_LINE (seo.mjs:10), public/index.html:23, public/pay-link.html:25, public/copy/en.json:18, Account table (account.js:11-12), deleted-game banners (status.js:45, zc-flow.js:312), report e-mail (report-core.ts:51), shared screens (zc-flow.js:10, 223, 276, 389). No sentence says "erased". Gaps: see M-1.

(e) NEEDS-OWNER-WORDS. "My games", "REHEARSAL GAME 1/2/3" and the free-game status line are unchanged in the diff (tests/flow-pack.test.ts still expects "REHEARSAL GAME n"). Drafts are in the PR body only. Nothing invented.

(f) Wording rules. Added source lines contain no "I/my", no "Rs", no "USD", no we/our/us, no tick box, no Accept button. tests/mark139.test.ts (Devanagari mark) is not in the diff and passed in CI. New userNote for 0.5.1 uses "you".

(g) New test fails on base / passes on head. Not run locally (see "Not verified"). Static proof for base: the strings the D-06, D-15, D-07 and V1 tests assert are absent on the base (NO_REFUND and CANCEL_CREDIT_WORDS hold the 5 Dec sentence; no "auto-deleted within 24 hours" in retention.ts; no #zf-cups, "Most chosen" or "See all sizes" in zc-flow.js; no 0.5.1 in releases.json), so 4 of the 5 tests must fail there; D-05 passes on base as the builder says. Head: CI job "bun test --isolate" on dcb9b4e shows all 5 tests of tests/wording-wo03.test.ts "(pass)".

(h) Release files. package.json 0.5.1; releases.json top entry 0.5.1 with releasedAt null (repo rule: stamped at deploy); CHANGELOG.md "## 0.5.1 - 23 Dec 2026"; docs/KNOWLEDGE.md "## 0.5.1 (23 Dec 2026 ...". All list the point ids and say NOT deployed. Older release tests only shift index by one or swap the sentence; no assertion was deleted or weakened.

(i) Secrets and personal data. No e-mail address, phone number, key or token in any added line (the one "token"-pattern hit is the fake build commit "0123456789ab" in the new test).

(j) Trailer: see m-1 (2 commits).

(k) Follow-up risk: game repos (Housie, Bingo, Lucky Draw) that copy packages/game-pack/zc-flow.js will get the cups when they re-vendor. Any browser test there that picks a size through #zf-size must first press "See all sizes" (#zf-allsizes) or pick a cup ([data-cup]); otherwise the list is not in the page when the default size is 100. Those repos were not checked here.

## CI on the exact head (run 51380771619, event pull_request)
- "bun test --isolate": pass. 1771 pass, 0 fail, 113 files, checkout "HEAD is now at dcb9b4e".
- "pay proof (tsc, targeted tests, status dump, mutations)": pass. Type check clean, targeted payment tests 52 pass 0 fail, status dump 1 pass; commit recorded dcb9b4ea...; the mutation step did not run (dispatch only).
- No other checks exist on this head.

## Point table

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| REG-S1481 | ALREADY-OK | CONFIRMED | No "free demo" size label, no "no payment needed", no "Rs 0" in customer text; FREE_LINE is "Free up to 10 people" on base and head. |
| REG-S0499 | FIX | CONFIRMED | Exact D-06 sentence in all four places; D-06 test fails on base (static), passes in CI. |
| REG-S1145 | ALREADY-OK | CONFIRMED | No "try it first" / "up to 20 people" in customer text; the hits in config/games.json are an internal comment field. |
| REG-S0964 | CANNOT | CONFIRMED | The open parts are code (game-id check, link back) and the home repo; outside a text-only order. |
| REG-S0590 | ALREADY-OK | CONFIRMED | "Try it first" is absent from the customer text of the build sources. |
| REG-S1000 | ALREADY-OK | CONFIRMED | Same; no change needed in this repo (G-2/G-4 tests untouched and green). |
| REG-S0532 | FIX | CONFIRMED | Cups 100/250/500, "Most chosen" on 250, "See all sizes"; every size still reachable; no price held; D-07 test drives the real code. |
| REG-S1142 | ALREADY-OK | CONFIRMED | No price number in console source; cup prices come from the game's own list. |
| REG-S0442 | FIX | WEAK TEST | Changed lines are right and no "erased" remains, but the PDF line (report.ts:136) and the "Data deleted" labels were missed and the test cannot see them (M-1). |
| REG-S1740 | FIX | CONFIRMED | Console part: one sentence, word for word. |
| P1-REFUND-8 | FIX (console part) | CONFIRMED | This repo only; the other 7 repos are not in this PR. |
| P1-REFUND-ONE | FIX (console part) | CONFIRMED | Same sentence everywhere in the console; old ones remain only in What's-new history (m-3). |
| REG-S0444 | NEEDS-OWNER-WORDS | NEEDS OWNER | "REHEARSAL GAME n" unchanged; draft only. |
| REG-S0455 | NEEDS-OWNER-WORDS | NEEDS OWNER | Free-game status line unchanged; draft only. |
| REG-S1355 | NEEDS-OWNER-WORDS | NEEDS OWNER | "My games" unchanged; draft's place list is incomplete (m-7). |

## Not verified
- The new test was NOT run locally on base or head. Bun is on this machine, but the clone has no node_modules (the test needs happy-dom), the audit brief forbids installs, and the machine had about 850 MB free RAM and 1.2 GB free disk. Base failure is shown by static comparison; head pass is from the CI log.
- The 9 mutations were not executed (not in CI, not here); checked statically only (M-2).
- No real browser, phone or screen reader; the size step was judged from code and the happy-dom test.
- No live site, live database, e-mail or payment was touched or read.
- The game repos that vendor the shared setup screen were not checked for tests that use #zf-size.
- The vendored player-view pages (public/view-*) and owner-funnel were not searched for retention wording (the repo's own wording tests also skip them).
- The PR body says a CI comment follows; PR comments were not read.
- ops-register rows (VERSIONS.csv, releases.csv) are not part of this PR and were not checked.
- The clone stays at C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\console-39 and working notes at C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\pr-audits\tmp39 (disk is nearly full; both can be removed).
