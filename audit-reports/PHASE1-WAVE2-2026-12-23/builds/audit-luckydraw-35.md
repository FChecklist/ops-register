AUDIT: PASS
Head audited: 1e61b39779a7117a7d50c4bafc521a550d4a7d73 (independent session)

Repo FChecklist/corporate-luckydraw, pull request 35, base branch `feat/luckydraw-on-engine-2026-10-31` at ebf151a0697b6f9d746d3409ddb222d215a9a09a. Head confirmed through the GitHub API (open, not draft, mergeable, 3 commits ahead of base, 0 behind, 34 files, +173 / -37). Audit date 23 Dec 2026. Method: the whole diff read; the head tree downloaded from GitHub into the scratchpad (no local worktree is at this head) and searched with my own patterns; CI run and job logs read. Nothing installed, built or run from the repo; nothing pushed, merged or commented.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. `apps/web/test/no-tickbox-confirmations.test.ts:36-37` (CONFIRM_BOX) and `:52-55` (scan). The guard can pass while a confirmation tick box exists. It reads one line at a time and flags a checkbox only when the same line also holds `data-box`, `required`, agree, consent, confirm, understand or accept. A new tick box with neutral words (for example "Yes, cancel this game"), a tick box whose label or `required` is set on the next line, or one built in script over several lines, passes. The product has exactly one tick box today (`apps/web/public/pack/runbar.js:56`, "Prize given"), so an allow-list of tick boxes (fail on every other checkbox) would be complete and simple. Today's state is clean by my own search, so this is a weakness of the guard for the future, not a missed box now.
2. `apps/web/public/helpdesk-accept.js:59-60`. The Help Desk invitation page shows "By tapping Allow you agree to the five points above." above an `Allow` button, and the server records a consent time and wording hash for it (`apps/edge/src/helpdesk.ts:295`). This is an agree button under the owner's wider rule ("no tick boxes or agree buttons anywhere"). It is not in the Lucky Draw rows of the results CSV (the Bingo rows list the same thing as ALREADY-OK), the guard does not catch it ("you agree", and `>Allow<`), and `docs/KNOWLEDGE.md:3` and `CHANGELOG.md` say "no agree wording in the product". It is not a tick box and it is outside the console and join flows of the 23 Dec decision, so it does not fail this PR, but it should be an owner question (keep as a real permission grant, or reword to a plain statement plus one button), not left unlisted.
3. `apps/web/test/no-tickbox-confirmations.test.ts:96-102` (TB-LD-03) and `:103-109` (TB-LD-02). The proof that the server check is unchanged is a pin of the source line as text. No test anywhere sends `/api/helpdesk/accept` or `/api/partner/enroll` without `consent: true` and expects HTTP 400 (every existing call in `apps/edge/test` and `apps/web/test` sends `consent: true`). The `needs()` change is likewise checked as source text (`not.toContain("data-box")`), with no page run. By reading the diff the behaviour is unchanged (see the table), so this is a weak test, not a wrong change.

### Minor
1. Commit trailer: all three commits (ca18447, 9f45f88, 1e61b39) end with `Co-Authored-By: Claude Opus 5.5`; the owner asked for `Claude Sonnet 5.5`.
2. Agree wording list is narrow (`no-tickbox-confirmations.test.ts:25-34`): it does not know "I am happy", "I know", "I consent", "I acknowledge", "I am 18"; the button rule needs the label written literally between `>` and `<` and is case-sensitive (the old "OK, I understand" on base line 311 is caught by the first-person rule, not by the button rule). It reads only `.js`, `.mjs` and `.html` under `apps/web/public`; texts in `apps/edge/src` (mails, server answers) are covered only by the two pinned lines.
3. Stale comments the guard misses and the builder did not tidy (the same kind as the `google.js:49` comment that was fixed): `apps/web/public/helpdesk-approve.js:2` ("ticks the Terms boxes (the same K1 boxes as the console)"; the page has no box), `apps/edge/src/consent.ts:1` (header still describes ticking boxes), `apps/edge/src/pay.ts:491` (comment quotes K3 as "I agree ... I understand there is no refund", not the live K3 words). Comments only; nothing a person sees.
4. OD-TB-1 is described as the K4 sentence only (`consent.js:14`). The same record family also holds `consent.js:15` K4 B "I am 18 or older." (not shown on screen either, pinned the same way), and `apps/edge/src/consent-text.json:24,27` hold K7 and K9 lines beginning "I agree ..." that exist only on the server (not in `consent.js`, not found on any page under `apps/web/public`). The owner question should name them so answer B, if chosen, covers them.
5. `no-tickbox-confirmations.test.ts:58` (allowedBy): the allow-list matches any agree-wording hit on a line that contains the allowed words, so further agree wording added to the same line of `consent.js` would pass with it. The stale-entry check (`:87-91`) is sound.
6. `apps/web/public/guide.js:130`: the old server words are removed from the help keys in the same release as the server change. If the site and the server go live at different moments, the old refusal would show as an unknown message for that time. The `cb-game-v41` bump (`apps/web/public/zsw.js:10`) covers phones with a saved copy.
7. `apps/edge/src/releases.json:5`: `"commit": "unverified"` for 1.7.1. Honest and the same as the three entries before it; to be filled after merge.
8. Seen while searching, not changed by this PR and not part of its claim: `apps/web/public/guide.js:184` still points a help step at `#sec3 input[type=checkbox]` although no such box exists in `zc.js` at this head; `apps/web/public/partner.js:36` button reads "Get my link and start earning" ("my", partner page, not the console).

## What was checked and found right
- Server behaviour: `apps/edge/src/helpdesk.ts:291` and `apps/edge/src/partners.ts:113` change only the words inside the `error` string. The condition (`consent !== true`), the code `consent-required` (Help Desk), the HTTP 400, the order of checks and every database statement after them are byte-identical. Nothing recorded changes.
- No client or test depends on the old words (searched `apps` and `packages` at head: none left outside the release notes). `apps/web/test/guide.test.ts:32-41` runs the real guide against every server message, so the two new answers are matched by the updated keys through the code path (12 pass in CI).
- `guide.js:448`: tick boxes are skipped in `needs()`; every object still pushed has `fill` or `fix`, so the shortened text builder at `:463` cannot print "undefined". `guide.js:311`: only the label changed; the button still carries `data-ctg="close"`.
- Tick boxes at head, my own search of all 79 `.js`/`.html` files under `apps/web/public` for `checkbox`, `setAttribute('type'`, `.checked`, radio, switch roles, "I agree", "I understand", "I accept", "Accept", "I am happy", "I confirm", "agree", "tick": one tick box only, `pack/runbar.js:56` "Prize given" (it records a hand-over through `game.givePrize`, a choice). `zc.js`, `z.js`, `site.js`, `pay.js`, `paylink.js`, `partner.js`, `helpdesk-approve.js` have none. "Accept" appears only inside "Acceptable use" on the legal pages. No real confirmation tick box is missed.
- The K4 sentence is not shown on a screen: in `consent.js` `C.text` is read only by `C.ticked` (`:35`, `Object.keys`), and `C.html` (`:30-33`) prints only the Terms link line; no file under `apps/web/public` reads `CBConsent.text`. It is pinned to the server copy by `apps/edge/test/privacy-line.test.ts:56` and `apps/edge/test/consent.test.ts:173-176`. The allow-list entry is labelled `consent-record-owner-decision`, says why, names OD-TB-1, and the departure is stated in the test header, CHANGELOG, KNOWLEDGE and the PR body. Honest.
- My port of the guard's rules over the head tree gives one hit, `consent.js:14`, the allow-listed line. The six base hits the builder reports (google.js 49; guide.js 130, 311, 440, 447, 462) each match a rule when the removed lines of the diff are read against the rules.
- Outside the listed work: the 22 HTML files and `apps/edge/src/site-shell.gen.ts` change only "Version 1.7.0" to "Version 1.7.1" in the footer (seller line, GST line and links identical). No change to `pay.ts`, `consent.js`, `consent-text.json`, prices, refund wording, legal text, seller identity, `PAY_VIA_CONSOLE`, `TEST_MODE`, switches, CI workflow, or any existing test (no assertion weakened or deleted; the only test change is the new file). New wording has no "I / my", no "Rs", no place name; the Devanagari mark and its test are untouched (`mark139.test.ts` 48 pass). No secret, key or personal data in the diff. History is linear on the base commit.
- Version 1.7.1 agrees in `version.json`, `package.json`, `CHANGELOG.md`, `docs/KNOWLEDGE.md`, `apps/edge/src/releases.json`, footers and `site-shell.gen.ts` (`version-standard.test.ts` 3 pass, `version-stamp.test.ts` 4 pass). Patch level is right for wording and a guard.
- CI on the exact head (run 51364674900, workflow `ci`, event pull_request, head 1e61b39779a7117a7d50c4bafc521a550d4a7d73): `typecheck` success (`tsc --noEmit`), `each-file` success: "185 files, 2445 pass, 0 fail, 0 file(s) failed"; `no-tickbox-confirmations.test.ts` 6 pass. These are the only two checks on the commit; none skipped, none pending.

## Table

| point_id | builder outcome | my verdict | one-line reason |
|---|---|---|---|
| TB-LD-01 | FIX | CONFIRMED | `guide.js:311` label is "Continue"; base fails on "I understand"; test is a text check, enough for a label change. |
| TB-LD-02 | FIX | WEAK TEST | `guide.js:440,448,463` correct and consistent; proof is source text only, no page run (Medium 3). |
| TB-LD-03 | FIX | WEAK TEST | Words changed only; check, 400 and records identical by diff; guide matching is exercised by `guide.test.ts`, but no test sends the request without consent (Medium 3). |
| TB-LD-04 | FIX | CONFIRMED | `google.js:49` comment only; code on the line unchanged. |
| TB-LD-05 | ALREADY-OK | CONFIRMED | My search finds no tick box in `zc.js` or `z.js`; `consent.js` prints the Terms link line only. |
| TB-LD-06 | OWNER-DECISION (OD-TB-2) | CONFIRMED | "Prize given" records a hand-over, a choice, not a confirmation; right to leave alone and ask. |
| TB-LD-07 | OWNER-DECISION (OD-TB-1) | CONFIRMED | K4 is not shown on screen and is pinned to the server copy; rewording needs server, page and consent version together. Name K4 B, K7 and K9 too (Minor 4). |
| TB-LD-08 | ALREADY-OK | CONFIRMED | `consent.js` and `pay.ts` are not in the diff; K3 is in "you" form; the guard checks it is still there. |
| (not in CSV) Help Desk `Allow` | not listed | NEEDS OWNER | `helpdesk-accept.js:59-60` "By tapping Allow you agree ..." is an agree button outside the console and join flows (Medium 2). |
| Departure: allow-list not payment-only | disclosed | CONFIRMED | One entry, labelled as waiting for OD-TB-1, documented in four places; a stale entry fails. |

## Not verified
- No test was run by me (no install, low disk and memory). The "fails on base with 6 hits" claim is reasoned from the diff against the guard's rules, not run. CI results are taken from the run log.
- No browser check of the help panel, the greyed-button hint, the Help Desk page or the Refer & earn page with the new words.
- Nothing is deployed; live behaviour, the service-worker update on real phones and the order of site and server deploys are not checked.
- Whether K7 and K9 in `consent-text.json` are shown by any page outside this repo (for example the console site) is not checked.
- `tools/sim2` scenarios (the builder says they still look for `input[data-box]` and are not in CI) were not read.
- Registry rows (VERSIONS.csv, releases.csv, tests.csv) and the database version record are not written by this PR and were not checked.
- Force-push history of the branch cannot be seen from the API beyond the present linear three commits.
- Required-check settings of the base branch were not read; both checks that exist on the head are green.
