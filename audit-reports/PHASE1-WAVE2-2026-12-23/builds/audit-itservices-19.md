AUDIT: PASS 62d623639820e4cdea6b9e6dcebad781656ff314
Head audited: 62d623639820e4cdea6b9e6dcebad781656ff314 (independent session)

Repo FChecklist/itservices-site, pull request 19, branch fix/decision-terms-refund-2026-12-23, base master dea7fed0f80adc1ae8f87e453376ed52a9396e7b. Head confirmed twice (GitHub API and the branch tip in a fresh clone): open, not draft, mergeable, one commit. Audited 23 Dec 2026. Nothing was pushed, merged, commented, deployed or edited.

## How it was checked
- Whole diff read (5 files: build.py +9 -2, test/refund-page.test.js +40 -2, CHANGELOG.md +7, static/version.json, KNOWLEDGE-MAP.md). Pull request body read in full.
- Fresh clone of the exact head in a new empty folder (`...\scratchpad\p1\audit-clones\itservices-19\head`); master exported with `git archive` into `...\itservices-19\base`. Scripts and the working directory were kept in a separate folder (`...\itservices-19\run`); every command used absolute paths.
- `build.py` was run on both copies (by the test file) and every file under `dist/` compared byte for byte, then token by token for the files that differ.
- Tests run with the bun already on this machine (1.3.14; nothing installed): the refund test file on head, on the master copy with the new test file, on nine mutated copies, and the whole suite on head.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. build.py:121 (refund page line "Version 3.1 · Effective 29 October 2026"). The version number moved to 3.1 but the date is still the old one, on purpose. If this is deployed as it stands, the live refund page will say that wording first published now has been in effect since 29 October 2026, which is not true. Nothing stops that: there is no build or deploy step that sets the date, and the new test accepts any date after "Version 3.1 · Effective " (a mutated copy with a made-up date passed 10 of 10, and so does the old date). The builder states this plainly in the code comment (build.py:116-119), the CHANGELOG and the pull request body (point REG-S0611-EFFDATE, NEEDS-OWNER-WORDS). It is the correct handling of "do not invent a date", so it is not a defect of the pull request, but it is a hand step that must not be forgotten: the date must be set before or at deploy. OWNER QUESTION, deploy blocker.
2. build.py:184 (Terms page line "Version 1.1 · Effective 29 October 2026"). The legal wording of Terms section 5 changes in this pull request, but the Terms page's own version and date do not. The Terms page itself says, in its closing section, that an updated version applies from its effective date, so after a deploy the changed refund term would claim to apply from 29 October 2026. Left unchanged as ordered ("nothing else on the Terms page changes") and raised by the builder as OWNER-DECISION 3 (recommended: Version 1.2 with the deploy date, set together with the refund page date). OWNER QUESTION, to be answered before deploy; not a code defect.

### Minor
1. build.py:137 (refund page section 2.6: "A paid order that is not used within 365 days from the date of payment lapses, and the payment is not refunded."). Unchanged, disclosed as OWNER-DECISION 1. The builder's reasoning is sound: this is the end of the 365-day credit, it does not contradict the sentence (credit for 365 days, then it lapses), and sections 2.5, 2.7 and 2.8 agree with it. OWNER QUESTION (keep, or reword), not a defect.
2. build.py:205 (`/paytest/` page: "This ₹1 test buys nothing and is not refunded.") and functions/_testmail.js:17 and :22 ("A payment test is not refunded."). Unchanged, disclosed as OWNER-DECISION 2. The reasoning is sound: the ₹1 test is not an order for a service, so the credit sentence does not fit it, and putting the sentence there would promise credit for a test payment. One point for the owner to be aware of: the page links to the Refund Policy right beside these words, and the policy now says a wrong charge is refunded in full; the two do not conflict (a test paid on purpose is not a wrong charge), but the owner should confirm. OWNER QUESTION, not a defect.
3. test/refund-page.test.js:65-69. The site-wide check forbids only the exact words "no refund after payment". Other forms ("No refunds", "non-refundable", "not refunded") on a page other than the refund page would not be caught; the stricter "no refund" check (line 32) covers the refund page only. It has to stay narrow while the two "not refunded" texts above are kept, so this is acceptable, but the test name should not be read as "no page says no refund".
4. test/refund-page.test.js:58-63. The Terms test pins section 5 and the count of the sentence, not the rest of the Terms page: a mutated copy with section 7 altered passed 10 of 10. "Nothing else on the Terms page changed" is proved by the built-output comparison below, not by the test. Same limit as noted for PR 18.
5. static/version.json ("released":"2026-12-23") and KNOWLEDGE-MAP.md:11-13. The "released" field holds the build date for a version that is not deployed (the note says "Not deployed", same convention as 0.3.3). It is not an invented deploy date, but if the deploy happens on a later day this field and the CHANGELOG heading will show the build day; decide at deploy. KNOWLEDGE-MAP still reads "Status: Live" on the line after "built, not deployed" (about the site, not this version; unchanged, could be misread).
6. Registry and database records for 0.3.4 are only proposed in the pull request body (VERSIONS.csv, releases.csv); no `VERSION` file exists in the repo (the version lives in static/version.json and CHANGELOG.md). Not part of this pull request; the triple-sync is still open.

## Check by check (the points in the task)
(a) The exact sentence, character for character: CONFIRMED. "A cancelled or unused amount stays with your account as credit for 365 days; a wrong or double charge is refunded in full." (122 characters, pure ASCII, semicolon and full stop) occurs exactly once on the built Terms page, inside section 5 (0 times on master), and exactly 3 times on the built refund page (unchanged from master). "with the game" is on neither page. Built Terms section 5 at head:
   "Only digital products are sold. For an online software service you pay per order, and the order can be rescheduled to any date within 365 days from the date of payment. A cancelled or unused amount stays with your account as credit for 365 days; a wrong or double charge is refunded in full. See the Cancellation and Refund Policy."
   The old words ": there is no refund after payment" and "A wrong or double charge is refunded." are gone from the source and the built page.
   Whole `dist/` tree, master against head (39 files each, same names): exactly three files differ, each in one text run and no tag:
   - `terms/index.html`: the section 5 paragraph only (version line, the other 10 or so sections, title, description, footer identical);
   - `refund/index.html`: "Version 3.0" became "Version 3.1" only; date and everything else identical, so section 3 "Custom software" is unchanged (build.py:140, not in the diff);
   - `version.json`.
   `shipping/index.html` is byte-identical and still reads "Version 3.0 · Effective 29 October 2026".
(b) Other "no refund" wording: CONFIRMED that the builder's list is complete. Sweep of every built page and of every source file outside `dist/` for "no refund", "not refunded", "non-refundable", "refund is/will not", "money back", "not returned", "final sale", "forfeit" (any case, tags stripped): on built pages only two hits, refund section 2.6 and the `/paytest/` line; in source the same two (build.py:137, build.py:205) plus functions/_testmail.js:17 and :22. All other hits are comments, CHANGELOG history, test names, or internal accounting code and docs/REFUNDS.md (a staff procedure, not customer wording). "no refund" itself is on no built page. See Minor 1 and 2: owner questions, not defects.
(c) The new tests fail on master and pass on the branch: CONFIRMED by running them.
   - head: 10 pass, 0 fail (33 expect calls);
   - master copy with the new test file: 6 pass, 4 fail (Terms sentence; "no refund after payment" on no page; same sentence on both pages; Version 3.1), matching the builder's claim. The fifth new check (the mark on the Terms page) passes on master too, as it should;
   - whole suite on head: 190 pass, 0 fail, 13 files, matching the builder's claim;
   - mutated copies of head (source changed, then rebuilt by the test): semicolon to comma in Terms section 5: fails; "with the game" form in Terms: fails; old words back in mixed case ("NO Refund after payment"): fails; refund line back to 3.0: fails; Shipping line moved to 3.1: fails; sentence moved out of section 5 into section 4: fails; sentence twice on Terms: fails; a made-up effective date on the refund line: passes (Medium 1); Terms section 7 altered: passes (Minor 4).
   The tests run `build.py` and read the built pages, so they exercise the code that makes the pages. No existing assertion was weakened or deleted: the five earlier tests are untouched; only the header comment and one import line changed.
(d) Devanagari mark on the Terms page: CONFIRMED. Present exactly once and first in the body on the built Terms, refund and shipping pages, on master and on head. `test/site-rules.test.js` is not in the diff and passes in the whole-suite run. The new test builds the mark from code points, so the test file does not hold it.
(e) Secrets, e-mail addresses, phone numbers: CONFIRMED none added. No added line holds an address, a phone number, a key, a token or a secret. (The e-mail and phone in the page footer are on master already and not touched.)
(f) Commit trailer: CONFIRMED. One commit, ending "Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>". Conventional subject `fix(IT_SERVICES): ...`.
(g) Payment code, prices, TEST_MODE, live switches: CONFIRMED untouched. Nothing under `functions/`, `migrations/`, `scripts/`, `tools/`, `wrangler.toml` is in the diff; in build.py only the two version constants, the refund page's version argument, the Terms section 5 paragraph and comments changed. No seller identity, price or switch changed. Wording rules: no "I / my", no "Rs" or "INR", no tick box or Accept button added.
(h) Date handling: CONFIRMED no deploy date invented. Dates in added lines are only "23 Dec 2026" / "2026-12-23" (the build day, in comments, CHANGELOG, version.json and the test header) and "29 October 2026" (the existing date, in the Shipping check and the CHANGELOG). The refund line still takes its date from the existing constant `EFF2`. The builder's statement that no step fills a date is true: dates are fixed strings in build.py and version.json is copied as written. See Medium 1 and 2 for what this leaves open.
Version 0.3.4: consistent in CHANGELOG.md (new top entry), static/version.json and KNOWLEDGE-MAP.md. Pull request body: honest (not deployed, do not merge without the owner's approval, no CI, local evidence only, registry rows not written).

## CI
`gh pr checks 19` reports no checks; the head commit has 0 check runs; the repository has no `.github` folder at the head. So there are no required checks, and nothing is green or red. The only test evidence is local: the builder's run and this audit's own runs.

## Point table
| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| P1-REFUND-ONE (Terms part) | FIX | CONFIRMED | Exact sentence once in Terms section 5, old words gone, only that paragraph differs on the built Terms page; test fails before, passes after, mutations caught. |
| REG-S0611-VER | FIX | CONFIRMED | Refund page reads Version 3.1; Shipping byte-identical at Version 3.0; tested both ways. |
| REG-S0611-EFFDATE | NEEDS-OWNER-WORDS | NEEDS OWNER | No date invented; date must be set by hand at deploy and nothing enforces it (Medium 1). |
| REG-S0611-SEC3 | ALREADY-OK (kept) | CONFIRMED | Not in the diff; identical on the built page. |
| OTHER-NOREFUND-1 (refund 2.6) | OWNER-DECISION | NEEDS OWNER | Reasoning sound; consistent with the 365-day credit. |
| OTHER-NOREFUND-2 (₹1 test page and e-mail) | OWNER-DECISION | NEEDS OWNER | Reasoning sound; a test payment is not an order. |
| OWNER-DECISION 3 (Terms version line) | OWNER-DECISION | NEEDS OWNER | Legal text changed, version and date not (Medium 2). |

## Not verified
- Nothing live: no deploy, no browser, no check of the public address. Pages were judged from `build.py` and its built output on local copies.
- No CI exists, so no independent machine ran any test; all runs were on this one machine with bun 1.3.14 and the local Python.
- The owner's decisions of 23 Dec 2026 were not read at source; the sentence and the answers were taken from the audit task.
- Whether "with your account" is right for every service sold through this site is the owner's call.
- Registry rows (VERSIONS.csv, version-history.csv, releases.csv, tests.csv) and any `app_versions` database row for 0.3.4: not written by this pull request and not audited.
- The e-mail sent by functions/_testmail.js was read as source only; no e-mail was sent or viewed.
- The mutated copies tested the refund test file only, not the whole suite.
- The builder's own worktree was not opened; everything was checked on a fresh clone of the exact head.
