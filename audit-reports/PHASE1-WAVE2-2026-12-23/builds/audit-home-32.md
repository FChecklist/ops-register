AUDIT: PASS f97f391f04f2232d93b914622b0cb83512059249
Head audited: f97f391f04f2232d93b914622b0cb83512059249 (independent session)

Repo FChecklist/corporate-home, PR 32, branch `fix/decision-home-wording-2026-12-23`, work order WO-02, release 2.6.8.
Base: `fix/audit-fails-2026-12-23-home-on-live` (PR 31, head 426516e48cfdf04cf575e37344ebef88a7eab525, which is also the merge base). PR 31 sits on PR 30 (`merge/live-home-266-into-default-2026-12-23`, head 747666d7), which targets `home-bar-qa`. All three are OPEN.
Scope audited: `git diff 426516e...f97f391` only (25 files, +156 -48, 5 commits, no force-push in the PR timeline).
Method: fresh clone at `...\scratchpad\p1\audit-clones\home-32`, base worktree at `...\audit-clones\home-32-base`; plain Node build and plain Node tests run locally (node v26.3.1, no installs); browser tests taken from the CI log of the exact head. Read-only: nothing pushed, merged, commented or edited in the repository.

## Findings

### Critical
None.

### Major
None.

### Medium
None.

### Minor
1. Commit trailer. All 5 commits of PR 32 (4391394, b022449, 0fa5fb5, e9b6e18, f97f391) end with `Co-Authored-By: Claude Opus 5.5 <[the Claude noreply address]>`. The owner's rule in the common brief is `Claude Sonnet 5.5`. 5 of 5 commits affected. Fixing it would need a history rewrite (force-push), which the rules forbid, so it is recorded only.
2. `tests/terms-2-3-sentence.mjs` (changed here, lines 33-35) is not run by CI and is not in `npm test` (`.github/workflows/ci.yml` runs refund-words and audit-fails only; 0 hits for its output in the CI job log). The gap existed before this PR. I ran it by hand: 4 checks pass on the head, and it fails on the PR 31 tree ("cancelled-game case carries the owner's D-06 sentence exactly once"). The same sentence is covered in CI by the two other files, so the row is not unguarded.
3. The contact guard is narrower than its name. `tests/audit-fails-2026-12-23.mjs:187` `PHONE = /tel:|\(\+91\)|\+91[- ]?\d|"telephone"/` would not see a bare ten-digit number written without `tel:` or `+91`, and the group reads only the 11 pages and `llms.txt` (not `lang/en.json`, `site.js`, `sw.js`, `version.json`, the share picture). Also, in the refund, free and price groups, `texts(d)` reads `llms.txt` and `version.json` from the source root even on the `dist` pass (line 131); `tests/refund-words.mjs` does read the built copies. I checked the whole tree and `dist/` by hand (see (b)): clean.
4. Left-over words. `pricing.html:242` still says "Write or call. Replies come by e-mail." in the same call-to-action box from which the phone link was removed. The builder disclosed it and offered a DRAFT; no wording was invented. `contact.html` "Write or call" is correct (the phone is there).
5. Change outside the two items, disclosed: in `version.json` the history note 2.6.1-02 was merged into 2.6.0-01 so that the language note stays in the 10 newest on /changes. I checked by script: both old texts are kept word for word (joined by "In 2.6.1:"), 20 notes before and after, only id 2.6.1-02 is gone. Also the new public note 2.6.8-01 says the Terms page carries "the one payment sentence that every Corporate Games site uses"; that is true only once the D-06 pull requests of the other sites are merged.
6. Branch name. The work order names `fix/decision-home-copy-2026-12-23`; the PR branch is `fix/decision-home-wording-2026-12-23`. No effect on content.
7. Two builder summary lines are stronger than the head: "mobile only in the contact card" and "no other refund sentence on any page". The head still has the phone in the Grievance Officer block of `/privacy` (`privacy.html:51`) and the section 8 credit sentence on `/terms` (`terms.html:38`). Both are disclosed in the PR body and results CSV as owner questions, and both test exemptions are explicit (`audit-fails` line 196; `TERMS_2_3` in `refund-words.mjs`). Listed as owner questions below, not as defects.

## The checks asked for

(a) Refund sentence. `terms.html:38`, Payments, second paragraph, ends with exactly `A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full.` Compared by fixed-string match (`git grep -cF`): 1 hit in `terms.html`, 0 in every other page, `llms.txt`, `lang/`, `version.json`. Other hits are records and tests only (CHANGELOG 1, docs/KNOWLEDGE.md 2, three test files 1 each), all identical. The three 2.6.6 sentences ("A paid game can be cancelled until its start time ... lapses.") are gone from the tree outside tests and history notes. No "no refund", "non-refundable" or "not refunded" wording on any page; the only other refund words on pages are the unchanged links to the Housie refund policy (footers, `pricing.html:240-241`, `terms.html:38`) and the unchanged section 8 line "A game that is stopped because it is outside these terms (section 8): the payment stays as credit." The rest of the Payments paragraph (payee, Razorpay, "No GST is charged") is unchanged.

(b) Mobile number (counts and file names only).
- Base 426516e, files holding the owner's ten digits: 404.html 2, changes.html 4, contact.html 4, for-hr.html 4, games.html 4, how-it-works.html 4, index.html 8, llms.txt 1, offline.html 2, pricing.html 4, privacy.html 6, terms.html 4, tests/cases.mjs 3. (index.html: footer, call-to-action line, first screen, two JSON-LD `telephone` fields.)
- Head f97f391: contact.html 2 (one `tel:` link and its text, inside `<dt>Phone</dt><dd>` of the contact card, line 36), privacy.html 2 (Grievance Officer block, line 51), tests/cases.mjs 2 (existing link-format and contact-page checks; one fewer than base).
- Head, `tel:` or `"telephone"` anywhere else: none. `sitemap.xml`, `sw.js` cache list, `site.js`, `lang/en.json`, `_headers`, `functions/`, share picture: none on base or head. `site.css` and `tests/language.mjs` each match a ten-digit pattern that is a z-index and a build epoch, not a phone.
- Built site (`dist/` built locally from the head): contact.html 2, privacy.html 2, nothing else.
- So the head has the mobile in the contact card AND in the Grievance Officer block of /privacy. The second is the builder's owner question 3.

(c) Tests.
- Head (local, plain Node): build OK (11 pages, v2.6.8 f97f391); `audit-fails-2026-12-23.mjs` 10 groups passed, 0 failed; `refund-words.mjs` 7 checks passed; `terms-2-3-sentence.mjs` 4 checks passed.
- PR 31 tree with its own tests: all three exit 0.
- PR 31 tree with the head's three test files copied in: `audit-fails` 8 passed, 2 failed, and the two are exactly "refund" and "contact" (free wording, prices, retention words, mark and the four older groups pass); `refund-words` fails at "source"; `terms-2-3-sentence` fails at the D-06 sentence. This matches the builder's claim: red before, green after, for the two FIX themes; the three ALREADY-OK guard groups are green before and after.
- Planted breaks: each of the five new groups has a self-check (2.6.6 line and a near-miss "refunded" for the sentence; "up to 20"/"Try it first"; an old price and a wrong cup; "erased"/"Erasure"; a footer, first-screen and call-to-action phone). The planted number is an obviously fake one (zeros), not the owner's.
- Changed assertions in existing tests, all justified by the decisions: T09 (`tests/cases.mjs:257-258`) went from "first screen shows the phone and e-mail" to "e-mail and no phone"; `refund-words.mjs` `OLD_WORDS` dropped the two broad bans "stays with the game as credit" and "as credit for 365 days" (the owner's sentence contains them) and added three bans for the 2.6.6 sentences; the `HOUSIE_2_3_CANCEL` allow-list was deleted. Net effect is stricter: any refund or credit sentence other than the exact D-06 line, the section 8 line and the listed pointers is still reported as stray.
- Browser tests not run locally. CI run 51381144042 is on the exact head (headSha f97f391..., event pull_request, conclusion success). Job "typecheck, build, link check, tests": T09 218 checks ok, T20 ok, T22 ok (24 checks, cache `home-v22`), T27 ok (110 checks), T31 ok, "32 cases, 3085 checks, 0 failed", refund-words 7 passed, audit-fails "10 groups passed, 0 failed", language system 104 checks 0 failed. "break it" parts 1/6 to 6/6, "break it, language system" and "break it and see red": pass. "outside links answer (information only)": fail, on 403 answers from the console and game sub-sites to the CI runner; the same job fails on PR 31.

(d) Release files. 2.6.8 in `version.json`, `package.json`, `package-lock.json` (2 places), `README.md:5`; CHANGELOG entry "## 2.6.8 (23 Dec 2026) - NOT deployed", change id CHG-HOME-20261223-002, PR #32, point ids listed, stack order stated; `docs/KNOWLEDGE.md` has the 2.6.8 line and a "superseded on 23 Dec 2026" line over the 5 Dec refund ruling. No stale "2.6.7" as the current version (only the 2.6.7 history note). `sw.js:7` `home-v22`; the only other uses are `tests/cases-v2.mjs:337` and `:341`, both `home-v22`; no `home-v21` left outside history. `version.json` has no date field (the build fills `builtAt`), as before.

(e) Devanagari mark. The mark group in `tests/audit-fails-2026-12-23.mjs` is untouched (context lines only) and passes on source and build; T27 untouched and green in CI.

(f) Wording rules. New visible text is the refund sentence and the version note 2.6.8-01 only; everything else is removal. Scan of added visible words in the pages, `llms.txt` and `version.json` for we/our/us, I/my, "Rs", tick box or Accept: 0 hits.

(g) Scope. `terms.html`: 3 hunks only (refund sentence line 38, call-to-action phone line 42, footer line 45). `privacy.html`: 2 hunks, both phone removals (lines 56, 59); the legal text and the Grievance Officer block are unchanged. `pricing.html`: 2 phone removals, no price or cup changed. No change to `consent.js`, games bar files, `functions/`, `_headers`, `_redirects`, `sitemap.xml`, `lang/`, `tools/`. Diff lines naming TEST_MODE, PAY_VIA_CONSOLE, CLAIM_HOLD, DEMO_GAME, SEND_ENABLED, RAZORPAY_INTERNATIONAL, a key, token, secret or password: 0. Footer owner line, trade name, payments line and copyright unchanged. Note: the work order's do-not-touch list names the legal /terms page (WO-06), while its task 1 orders the refund line replaced; the builder changed /terms only for the sentence and the two phone lines, which is the narrowest reading.

(h) Secrets and personal data. Added lines: 0 secrets; e-mail addresses: 0 new (41 re-added on edited lines equal 41 removed, same existing public games address; 1 extra use of that address inside a test pattern); phone numbers: 0 real (2 fake zero-number strings in a test). PR body: 0 phone numbers, 0 e-mail addresses.

(i) See Minor 1: 5 commits with the Opus trailer.

## Rows

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| P1-REFUND-ONE | FIX | CONFIRMED | Exact sentence once on /terms; red on 426516e, green on head; section 8 line is owner question 2 |
| REG-S1740 | FIX (home part) | CONFIRMED | Same change and tests; old 2.6.6 sentences removed and banned |
| REG-S1360 | FIX | CONFIRMED | Footer of all 11 pages has the e-mail and no phone; contact group red before, green after |
| P1-CONTACT | FIX (home part) | NEEDS OWNER | Footer, call-to-action lines, first screen, JSON-LD and llms.txt are clean; the Grievance Officer block on /privacy still has the phone (question 3); one address per product and the WhatsApp link are drafts only |
| REG-S0589 | ALREADY-OK | CONFIRMED | Cups 100, 250, 500 and "See all sizes" on the PR 31 tree; guard green before and after and sees a planted break |
| REG-S0650 | ALREADY-OK | CONFIRMED | Row names the 23 Nov cups, replaced by D-07 A; no 2,872/4,872/7,882 anywhere; the registry row text needs correcting, not the site |
| REG-S0590 | ALREADY-OK | CONFIRMED | "Free up to 10 people" on the five pages and llms.txt; no "up to 20" or "Try it first"; T31 also holds it |
| REG-S1000 | ALREADY-OK (home part) | CONFIRMED | Same guard; console and game parts are other repos |
| REG-S0964 | ALREADY-OK (home part) | CONFIRMED | Home part unchanged since PR 31 (cards carry their own demo value, held by the older bar and link tests); the "free wording" guard cited does not itself test the demo links |
| REG-S0442 | ALREADY-OK | CONFIRMED | No erase/erased/erasure on pages, llms.txt, notes or lang/en.json; "auto-deleted" present on four pages |
| REG-S0444 | ALREADY-OK | CONFIRMED | No page text changed towards blunt words; no new test, scan only (T09/T20 forbid lists still green) |
| REG-S1007 | OWNER-DECISION | CONFIRMED | "Not open yet" is banned by the 4 Dec 2026 order and T31 (green in CI); no exact words in the pack; nothing changed |
| REG-S0455 | NEEDS-OWNER-WORDS | CONFIRMED | /privacy text unchanged; drafts in the PR body only |
| REG-S1355 | NEEDS-OWNER-WORDS | CONFIRMED | No wording invented; drafts in the PR body only |

## Owner questions (not defects)
1. REG-S1007, "paying is not open yet". A: add the draft line and change T31. B: keep today's wording until the D-04 go. Does not block merging: PR 32 changes nothing here and the wording is the same as on live 2.6.6.
2. The section 8 line on /terms ("... the payment stays as credit."). A: keep until WO-06 publishes the one legal document. B: remove now. Does not block merging; it only decides whether P1-REFUND-ONE can be closed as "one sentence only" on home now or after WO-06.
3. The Grievance Officer phone line on /privacy. A: keep. B: remove, e-mail only. Does not block merging (the PR only reduces exposure), but D-16 answer A reads "mobile only on contact pages", so P1-CONTACT and the "only on /contact" statement stay open for home until this is answered.
None of the three blocks merging PR 32.

## Stack order
The order matters: 30, then 31, then 32. PR 32's base is PR 31's branch, and PR 31's base is PR 30's branch; only PR 30 targets `home-bar-qa`. Merging 32 first would put 2.6.8 into PR 31's branch (PR 31 would then carry both releases, and its audited head 426516e would no longer be what merges). After 30 and 31 are merged, PR 32 must be re-pointed at `home-bar-qa` (GitHub does it by itself only if the base branch is deleted on merge) and its diff should still be these 5 commits. Use plain merge commits for 30 and 31: a squash or rebase merge changes the commit ids and will make the stacked PR show conflicts or the lower commits again. If the head of 32 changes for any reason (re-base, conflict fix), this audit no longer covers it.

## Not verified
- No live site, no deployed preview, no real browser on this machine; the browser cases (T01-T32, falsify shards, language system) are taken from CI run 51381144042 on the exact head.
- Which checks are "required": the branches have no branch protection (`gh api .../branches/home-bar-qa/protection` answers "Branch not protected"), so "required" rests on the job names and the owner's rule that information-only checks do not block. All jobs except "outside links answer (information only)" pass.
- The "outside links" job log could not be downloaded per job (empty); the 403 list comes from the run log.
- Typecheck, contrast and the falsify shards were not run locally (no installs); CI only.
- Whether the other Corporate Games sites carry the same D-06 sentence (the claim in version note 2.6.8-01) was not checked here; it belongs to their own pull requests.
- The registry rows, the `app_versions` database row and the Cloudflare rollback id are outside this PR and were not checked.
- The drafts in the PR body were read for invented promises only; their wording is for the owner.
