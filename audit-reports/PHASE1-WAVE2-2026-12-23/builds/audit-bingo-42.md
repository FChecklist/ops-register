AUDIT: PASS (head 1a984444b3b6af383ddb6bd111ab8a497fe53ed4)
Head audited: 1a984444b3b6af383ddb6bd111ab8a497fe53ed4 (independent session)

Repository FChecklist/corporate-bingo, pull request 42, branch fix/decision-bingo-copy-legal-2026-12-23, base master 94721324d308db69f34bab60fcb172a77c4b9d13 (PR 41 merged). Work order WO-12. Audit date 24 Dec 2026. Read-only: nothing pushed, merged, commented, deployed or edited in any repository. No personal value (phone number or e-mail address) is printed in this file; they are counted only.

Finding counts: Critical 0, Major 0, Medium 2, Minor 7.

## How this was checked

- Head confirmed through the GitHub API: 1a984444b3b6af383ddb6bd111ab8a497fe53ed4, open, base master 94721324d3. Six commits; no force-push event on the pull request.
- Whole diff read (55 files, 231 added lines, 94 removed). Fresh clone in `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\bingo-42`. A second worktree was used for the mutation and the base run and then removed.
- Tests run here with bun 1.3.14 (the CI version), from outside the clone, absolute paths, one process at a time. No install: the dependency folders of `C:\ct\bingo` were linked in for the runs and the links removed afterwards. Because the runs started outside the clone, the repository's `bunfig.toml` preload (`tests/runner-preload.ts`) was not loaded here; CI loads it.
- Logs and scripts: `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\bingo-42-notes` (pr.diff, chk.py, chk.out, t-*.log, mut-m2.log, base-wo12.log, body.txt with contacts masked).

## Critical

None.

## Major

None.

## Medium

### M1. An edited test line now switches off two assertions that ran on the base
- `packages/billing/test/billing.test.ts:153`. The builder put a `//` comment in the middle of a one-line row of assertions: `expect(h).not.toContain("Refunds are not given"); // WO-12 (D-06 A): ... expect(h).toContain("A paid game can be cancelled ... refunded in full."); expect(h.indexOf("Terms and conditions")).toBeGreaterThan(h.indexOf("TOTAL"));`
- Everything after `//` is a comment. Two checks that ran on the base no longer run: (1) the rendered invoice page contains the refund sentence, (2) the terms page comes after TOTAL.
- The base file had a comment on the line above warning about exactly this ("on its own line so the assertions below run"); the builder removed that warning line and re-created the fault.
- The invoice text itself is right: `packages/billing/src/index.ts:124` holds the exact sentence, and the new test checks the `INVOICE_TERMS` list. But no test now checks the rendered invoice HTML for the sentence. This is a weakened existing test that the builder's report does not mention ("Pins moved on purpose" lists billing.test.ts as a pin move only).
- Suggested: move the comment to its own line.

### M2. "demo game" is still shown to a customer on one reachable console screen; the REG-S1000 claim is wider than the change
- `apps/web/public/zc.js:1123`: the sign-in heading still reads "Start your demo game" when the page is opened with `demo=1`. The builder changed the very next line (1124, now "Free up to 10 people.") but not the heading. The screen is reachable: `apps/web/public/signin.js:14` sends a free hand-off to `/zc.html?new=1&demo=1`.
- `apps/web/public/site.js:24` and `:27` also still say "Start your demo game" (button text and its label). No current page has the `payBtn` element, so this looks like unreachable old checkout code; not proven unreachable in a browser.
- The new guard does not catch it: its banned list has "Start a demo game", "Demo game, 10 people" and "A demo game is a real game", not "Start your demo game" (`apps/web/test/wo12-copy-legal-1-9-3.test.ts:66`).
- The builder's statement "the console no longer calls the free game a demo game" is therefore not fully true. Also still present and disclosed by the builder as a DRAFT: the demo-pass messages (`zc.js:1246-1247`, `guide.js:151`). Behind the switched-off `DEMO_GAME` flag and not shown today: `zc.js:1070` and `apps/edge/src/demo.ts:47,49`.
- Not rated Major: one heading on a low-traffic sign-in screen, no money or legal effect. Suggested: reword `zc.js:1123` in a follow-up and add the phrase to the banned list.

## Minor

1. Stale page builder still holds blunt refund wording. `tools/make-legal-pages.mjs:21` (refund page description, "there is no refund after ..."), `tools/make-legal-pages.mjs:130` ("We do not give refunds: the payment becomes credit."), `tools/legal/refund-policy.frag.html:2,5,8` and `tools/legal/terms.frag.html:50`. None of this is in a served page today (checked: no such wording in `apps/web/public` apart from the consent sentence K3). The builder edited two other lines of the same file and the CHANGELOG says the page builders "carry the same words"; that is only partly true. Running this old builder would bring the lines back.
2. Pull request body is stale after the revert. Owner question Q1 says "Terms 2.1, 2.3 and 7.1 changed in wording": at the head, 7.1 is not changed (token diff of terms.html shows only 2.1, 2.3 and the contents entry of 2.3). The proposed `releases.csv` row says "copy and footer edits": there is no footer edit at the head. The title of commit a472fe0 also says "no mobile in the footer" (history only).
3. Terms text changed, Terms version not. `apps/web/public/terms.html` 2.1 and 2.3 changed while `TERMS_VERSION` stays 2026-12-12. The builder raises this as owner question Q1; recorded here so it is not lost. Related: Terms 2.1 no longer states "up to 3 such games in 24 hours" (matches D-05 A), while `apps/edge/src/demo.ts:11,47` still holds a 3-a-day limit for the switched-off demo path; if `DEMO_GAME` is ever switched on, that limit would apply without being in the Terms.
4. Bingo's Terms 2.3 heading ("Credit") now differs from the vendored common document, `vendor/game-core/packages/wording/src/documents.ts:69` ("Credit instead of a refund"). Expected until WO-06 publishes the one document; noted so the two are brought together then.
5. `apps/edge/src/credit.ts:194`: the credit-lapse e-mail lost ", and refunds are not given". No test renders this e-mail; only the static banned-word scan covers it. The new guard as a whole is a static text scan (it reads source files); the rendered paths are covered by the moved pins in `cancel.test.ts`, `credit.test.ts` (real cancel e-mails) and `pages.test.ts` (console screens in happy-dom).
6. `KNOWLEDGE.md:5` live-status paragraph still says the default branch holds 1.9.0 (PR 38). Stale before this pull request and not corrected by it (already noted in the PR 41 audit).
7. `apps/web/test/pages.test.ts:1627`: an older `//` comment on the same line already switches off one assertion (`#cancelresched` text). Present on the base, not introduced here; the builder edited this line and left it.

## Answers to the points asked

(a) Refund sentence and "no refund" wording
- The exact sentence "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." was matched character for character in every non-test place it appears: `apps/edge/src/ai-facts.ts:17`, `ai-functions.ts:43,44`, `ai-link.ts:147`, `console-words.ts:6,7`, `credit.ts:68`, `worker.ts:890`, `releases.json:8`, `apps/web/public/index.html:107`, `guide.html:37`, `terms.html:34` (section 2.3), `trust.html:32`, `partner-terms.html:51`, `pay.js:74`, `site.js:100,123`, `zc.js:732,808,948,1009,1010`, `packages/billing/src/index.ts:124`, `apps/web/tools/make_site.py`, `apps/web/tools/brochure-print.html`, `tools/make-legal-pages.mjs` (2 lines). A search for partial variants found no near-miss copy (only two test pins that hold part of the sentence on purpose).
- Gone at the head: "Refunds are not given" (invoice, brochure source), "instead of a refund" (Terms 2.3 heading and its contents entry, partner terms), ", and refunds are not given" (lapse e-mail), the 5 Dec "Moneypenny Credits ... same kind, same currency" wording.
- Remaining "no refund" wording in customer text: only the recorded consent sentence K3 (`apps/edge/src/consent-text.json:11`, `apps/web/public/consent.js:12`, `apps/edge/src/pay.ts:493`), which the owner said stays. The rest is code comments, old specs in `docs/`, sim2 scenario names and the stale builder in Minor 1.
- Consent sentences: `consent-text.json`, `consent.js`, `pay.ts`, `legal.ts`, `brand.ts` are not in the diff. K3 and every other recorded consent sentence are unchanged.
- Terms 2.4 (failed, wrong or double payment) is unchanged and agrees with the second half of the sentence.

(b) PR 41 follow-ups
- M2: mutation run here on a fresh worktree of the head with only `if (!s.checking)` removed from the report loop (`apps/web/public/zc.js:1770`): "Download report gives a file with the header row only" FAILS, the other 4 pass (mut-m2.log). The second new test (after the pause, the win is in the file) keeps the first from passing by accident. Confirmed.
- M1: the 1.9.2 change is wording only: the CHANGELOG heading, the `releases.json` title and the test's header comment and describe name. The 1.9.2 body text, changes list and the three older tests are untouched. Confirmed.

(c) Privacy (counts only)
- Files changed, whole file, base versus head: e-mail addresses 171 and 171; 10-digit numbers 276 and 276. No file's set of values changed.
- Whole repository tree, base versus head: e-mail addresses 1125 and 1125 (210 distinct, 0 new); digit runs of 10 to 14 digits 1906 and 1906 (714 distinct, 0 new).
- Added lines of the diff: 3 e-mail addresses (1 distinct) and one 10-digit number. Removed lines: the same 3 and 1, identical values. They sit on lines that already carried them (the single-line terms.html). The pull request adds no phone number and no e-mail address.
- terms.html compared by tokens, not by line: the only differences are the contents entry "2.3 Credit", the heading "2.3 Credit", 2.1 ("people: an Organizer can make up to 3 such games in 24 hours." to "people.") and the refund sentence in 2.3. No contact token changed.
- Revert: the `<footer class="ck-foot">` block of all 22 pages that have one is byte-identical to the base once the version line is normalised; `site-shell.gen.ts` differs by the version line only; `apps/web/tools/site_shell.py` and `contact.html` have no net change; the two footer tests are gone from the new guard. REG-S1360 is completely removed at the head. In history only: commit a472fe0 wrote 3 number occurrences each into contact.html and terms.html (values already in the base tree, per-file totals lower than the base); 1a98444 undoes it.

(d) Free wording, prices, switches
- "up to 20" and "Try it first": none in customer text. "20 people" appears only for rehearsals (unchanged, after payment) and in AI roster limits.
- "demo": see M2.
- Price table and cups: `index.html` differs only by the refund sentence and the version line; the cups row (100, 250, 500 with the 3 December prices) and "See all sizes" are untouched. `pricing.html` differs by the version line only. `packages/shared` is not in the diff.
- Not in the diff: `pages/wrangler.toml`, `apps/edge/wrangler.toml`, `apps/cron/wrangler.toml`, `pay.ts`, `console-pay.ts`, `pay-flag.ts`, `cancel.ts`, `approvals.ts`, `demo.ts`, `rehearsal.ts`, `consent-text.json`, `legal.ts`, `.github`, `vendor`. No switch (CLAIM_HOLD, PAY_VIA_CONSOLE, TEST_MODE, DEMO_GAME, SEND_ENABLED, RAZORPAY_INTERNATIONAL, MAIL_FROM), price code, payment flow or secret is touched.
- Every non-test file changed that is not a page, e-mail text or document, with what changed in it:
  - `apps/edge/src/console-words.ts`: one string constant and its comment.
  - `apps/edge/src/credit.ts`: one string constant, its comment, and the lapse e-mail body string (line 194). No logic.
  - `apps/edge/src/ai-facts.ts`, `ai-functions.ts`, `ai-link.ts`, `apps/edge/src/worker.ts` (line 890, AI manifest text): string text only. The retention part of worker.ts is not touched.
  - `packages/billing/src/index.ts`: one invoice terms string and its comment.
  - `apps/web/public/zc.js`: string text and one comment (lines 732, 808, 948, 1004, 1009, 1010, 1124, 1140, 1553). The button keeps its id and handler.
  - `apps/web/public/pay.js`, `site.js`: string text only.
  - `apps/web/public/zsw.js`, `autoupdate.js`: saved-game key cb-game-v44 to cb-game-v45.
  - `apps/edge/src/site-shell.gen.ts`: version line.
  - `apps/web/tools/make_site.py`, `tools/make-legal-pages.mjs`, `apps/web/tools/brochure-print.html`: string text.
  - `tools/sim2/scenarios/ui/s05-pay.mjs`: one scenario check follows the new sentence (not run in CI).
  - `version.json`, `package.json`, `apps/edge/package.json`, `apps/edge/src/releases.json`: version records.

(e) Release files
- 1.9.3 in `version.json` (date 2026-12-23), `package.json`, `apps/edge/package.json`, `apps/edge/src/releases.json` (top entry, date 2026-12-23, commit "unverified"), `CHANGELOG.md` (lists all 19 point_ids with their outcome, "Not deployed"), `KNOWLEDGE.md` ("not deployed"), `site-shell.gen.ts`, saved-game key cb-game-v45 in both `zsw.js` and `autoupdate.js`. Consistent.
- Footer version line: every one of the 22 pages with a footer says 1.9.3; no file still says "Version 1.9.2, released". For 17 pages plus `site-shell.gen.ts`, including `privacy.html` and `refund-policy.html`, the head file with the version put back is byte-identical to the base. `terms.html` differs only as listed in (c).

(f) `apps/edge/src/ai-functions.ts:44` still ends "Moneypenny Credits are used in the console. Never promise a refund." Unchanged in the code. (It now follows a sentence that promises a refund for a wrong or double charge; that is the builder's owner question, not a defect.)

(g) Tests
- Run here on the head, each file its own process: `apps/web/test/wo12-copy-legal-1-9-3.test.ts` 7 pass 0 fail; `apps/web/test/claim-hold-not-won-1-9-2.test.ts` 5 pass 0 fail; `apps/web/test/bingo-1-8-3.test.ts` 4 pass; `apps/web/test/pages.test.ts` 132 pass; `apps/edge/test/bingo-1-8-3.test.ts` 15 pass; `cancel.test.ts` 29 pass; `console-only-1-8-2.test.ts` 20 pass; `credit.test.ts` 29 pass; `terms.test.ts` 14 pass; `packages/billing/test/billing.test.ts` 26 pass. All 0 fail.
- Run here on the base 94721324d3 with the new guard file copied in: 6 fail, 1 pass (the rehearsal pin, an ALREADY-OK row). The builder's "fail before" is confirmed for the 7 tests that remain.
- Mutation run here: see (b).
- Read from CI, not run here: the full suite. Run 51410956427, event pull_request, head 1a984444..., conclusion success: each-file pass (198 files, 2685 passed, 0 failed, bun 1.3.14), typecheck pass (0 type errors), zgame-source pass. No other job exists in the workflow. The builder's "28 files 391 pass" on the partner laptop was not repeated.
- Changed assertions in existing tests: version and saved-game pins moved (still exact values); the refund sentence pins moved to the new sentence; `console-only-1-8-2.test.ts` banned-wording list now allows the owner's phrase and bans the 5 Dec phrase; `terms.test.ts` swaps the old heading pin for two new pins. One real weakening: M1.

(h) Commit trailers: all 6 commits end with "Co-Authored-By: Claude Sonnet 5.5" and the Claude noreply address. Nothing to record.

Owner wording rules in the added lines: no "I / my" (only the K3 quote inside a test), no "Rs", no tick box or Accept button, no street, city, state or pin, no we/our/us added, no change to the Devanagari mark or its test.

## Points table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S0361 | FIX | CONFIRMED | Exact sentence on every customer path; blunt lines gone; guard fails on the base |
| REG-S0499 | FIX | CONFIRMED | "stays with the game as credit for 365 days" everywhere; old wording gone |
| REG-S1740 | FIX | CONFIRMED | Pages, console, e-mails, AI texts, invoice carry the same sentence; rendered-invoice check lost (M1) |
| P1-REFUND-8 | FIX | CONFIRMED | Bingo part only, as stated |
| P1-REFUND-ONE | FIX | CONFIRMED | Bingo part only; brochure.pdf not rebuilt, as stated |
| REG-S1000 | FIX | WEAK TEST | Terms 2.1 and the main console texts fixed; "Start your demo game" left at zc.js:1123 and not in the guard (M2) |
| REG-S0372 | ALREADY-OK | CONFIRMED | `rehearsal.ts` not in the diff; 3 rehearsals, 20 people, 402 when unpaid; pin passes on the base |
| REG-S0941 | ALREADY-OK | CONFIRMED | Cups and "See all sizes" present and untouched; live not checked |
| REG-S1142 | ALREADY-OK | CONFIRMED | Price code not in the diff; price tests green in CI; live not checked |
| REG-S1456 | ALREADY-OK | CONFIRMED | No we/our/us added; the page-walking tests are green in CI; not re-derived here |
| REG-S0444 | OWNER-DECISION | NEEDS OWNER | Wording pass has no exact words in the pack |
| REG-S0455 | OWNER-DECISION | NEEDS OWNER | Same |
| REG-S1355 | OWNER-DECISION | NEEDS OWNER | Same |
| REG-S0431 | OWNER-DECISION | NEEDS OWNER | Sender address is a live setting and no exact address is given |
| P1-CONTACT | OWNER-DECISION | NEEDS OWNER | Same |
| REG-S1360 | OWNER-DECISION | NEEDS OWNER | Fully reverted at the head; reason holds (the privacy rule against writing the number into new lines) |
| REG-S0912 | CANNOT | CONFIRMED | Depends on WO-06; legal links not in the diff |
| REG-S0907 | CANNOT | CONFIRMED | Same |
| REG-S0494 | CANNOT | CONFIRMED | Same |

## Not verified

- Nothing live: no live site, live database, real e-mail, real payment or deployed version was looked at. Live prices, the live capabilities answer and the live we/our/us scenarios were not checked.
- No real browser. Console and page tests use the repository's happy-dom harness.
- The full 198-file suite was read from CI, not run here. The local runs did not load the repository's test preload.
- The builder's partner-laptop logs (`C:\work\p1-snap`) were not read.
- `brochure.pdf` was not opened; it still has the old text until it is rebuilt (WO-15).
- The sim2 scenarios were not run (not part of CI).
- `trust.html` was not regenerated with the generator; it was compared to the base by tokens only (the one sentence changed) and CI's `ai-enablement` test is green.
- Whether `site.js:24,27` can be reached on any live page was judged from the page sources only (no page has the `payBtn` element).
- Whether the hosted consent records need a new Terms version for the changed 2.1 and 2.3 text is the owner's question Q1, not judged here.
- Which checks GitHub treats as required was not read here (the branch-protection request timed out; the PR 41 audit recorded that master has no branch protection). All three jobs of the workflow are green on the exact head.

## Delta audit on 27ab8bb0

DELTA AUDIT: PASS (head 27ab8bb0b83ac9b77d2141040bd82ef7260852cf)
Head audited: 27ab8bb0b83ac9b77d2141040bd82ef7260852cf (independent session, 24 Dec 2026). Scope: only the change since 1a984444b3b6af383ddb6bd111ab8a497fe53ed4. Read-only; nothing pushed, merged, commented, deployed or edited in any repository.

Finding counts for the delta: Critical 0, Major 0, Medium 0, Minor 2. Both Mediums of the first audit (M1, M2) are closed.

How this was checked
- Head confirmed through the GitHub API: 27ab8bb0b83ac9b77d2141040bd82ef7260852cf, open, base 94721324d3. One new commit, whose only parent is 1a984444 (no rewrite of the audited history).
- Tests run here with bun 1.3.14, from outside the clone, one process at a time, dependencies linked in from `C:\ct\bingo` and the links removed afterwards. Mutations were made on a separate worktree of the new head, which was then removed. Logs: `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\bingo-42-notes` (delta.diff, d-billing.log, d-wo12.log, d-cw.log, d-mutA.log, d-mutB.log, d-mutC.log).

Every file changed since 1a984444 (4 files, 6 lines added, 5 removed)
- `packages/billing/test/billing.test.ts` (lines 153-154): the WO-12 comment is now on its own line; the row of assertions has no comment inside it.
- `apps/web/public/zc.js` (line 1123): heading text only.
- `apps/web/public/site.js` (lines 24 and 27): button text and its aria-label only.
- `apps/web/test/wo12-copy-legal-1-9-3.test.ts` (line 66): one phrase added to the banned list.

(1) M1, closed
- `billing.test.ts:154` now runs all five assertions. On the new head the file passes: 26 pass, 0 fail.
- Mutation A (the invoice sentence in `packages/billing/src/index.ts:124` changed by one word): "page 2 is a separate printed page with the terms" FAILS on the `toContain` of the exact sentence; 25 pass, 1 fail.
- Mutation B (the words "Terms and conditions" placed before the totals in the rendered invoice, `index.ts:192`): the same test FAILS on the order assertion (`toBeGreaterThan`); 25 pass, 1 fail.
- So both assertions that were switched off at 1a984444 run again and each can fail.

(2) M2, closed
- `zc.js:1123`: the heading shown with `demo=1` now reads "Free up to 10 people". `site.js:24` (button text) and `site.js:27` (button text and aria-label) now read "Free up to 10 people". No "Start your demo game" is left anywhere in `apps/web/public`.
- "Start your demo game" is on the banned list (`wo12-copy-legal-1-9-3.test.ts:66`). Mutation C (the old heading put back in `zc.js:1123`): the guard FAILS; 6 pass, 1 fail. On the new head the guard passes 7 of 7, and `customer-words.test.ts` passes 7 of 7 (the builder's reason for not using "Start your free game" is consistent with that test; the failing variant itself was not re-run here).
- Other "demo game" wording for customers: none reachable. What remains is (a) code comments; (b) `zc.js:1070` and `apps/edge/src/demo.ts:49`, both behind the `DEMO_GAME` flag, which is off and not in the diff; (c) the demo-pass link messages (`zc.js:1246-1247`, `guide.js:151`: "demo link", "Your demo is ready"), which the builder disclosed as a DRAFT owner question in the pull request and left unchanged on purpose. Unchanged from the first audit.

(3) Nothing else changed
- Version stays 1.9.3: `version.json`, both `package.json`, `releases.json`, `CHANGELOG.md`, `KNOWLEDGE.md`, `site-shell.gen.ts`, the saved-game key and every page are not in the delta; no file says "Version 1.9.2, released". No switch, price, payment, consent or legal file is in the delta.
- Privacy (counts only): added lines of the delta hold 0 e-mail addresses and 0 digit runs of 10 or more digits. For each of the four files the counts and the values are identical before and after (site.js 0 and 1, zc.js 0 and 14, the guard test 0 and 0, billing.test.ts 10 and 15; the latter are the fixtures that were already there).
- Trailer of the new commit: "Co-Authored-By: Claude Sonnet 5.5" with the Claude noreply address. All 7 commits of the pull request now carry it.
- CI on the exact head, run 51416685972 (event pull_request, head 27ab8bb0..., success): typecheck pass, each-file pass (198 files, 2685 passed, 0 failed), zgame-source pass. Read from CI, not run here.

Minor (delta)
1. `zc.js:1123-1124`: with `demo=1` the heading and the first words of the paragraph under it now both read "Free up to 10 people". Same in the `site.js:27` card (small label and button). Repeated wording, no wrong statement; `site.js` is the old checkout code that no current page reaches.
2. The banned-phrase check reads `zc.js` only, so the two `site.js` texts fixed here have no guard of their own.

Still open from the first audit (unchanged by this commit): Minor 1 to 7 above, and the builder's owner questions.

Not verified (delta)
- Nothing live, no real browser; the full suite was read from CI. The local runs did not load the repository's test preload.
- The updated pull request text was not re-read for this delta.
