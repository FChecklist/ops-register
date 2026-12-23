AUDIT: PASS
Head audited: f7dd5edbf0aab99110912bf667cfe219f1549480 (independent session)

Repo FChecklist/itservices-site, pull request 18, base master 71c5b74029c750fe84a90f1509d32893c1de0eeb. Head confirmed with the GitHub API (open, not draft, mergeable, one commit). Audited 23 Dec 2026.

## How it was checked
- Whole diff read (5 files: build.py +5 -3, test/refund-page.test.js +47 new, CHANGELOG.md +8, static/version.json, KNOWLEDGE-MAP.md).
- The base commit and the exact head were exported with `git archive` into a scratchpad folder (the builder's worktree C:\ct\build\wo04-its-refund was only read; it sits at the audited head with a clean status). `build.py` was run on both copies and every file under `dist/` compared.
- The new test file was run with the bun already on this machine (it imports `bun:test`, so node alone cannot run it; nothing was installed) on the head copy, on the base copy, and on six mutated copies.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. build.py:183 (Terms page, section 5, unchanged by this pull request): still says "there is no refund after payment". After this pull request the refund page and the Terms page disagree on a legal point. The builder left it alone because it is outside the work order, and says so plainly in three places (pull request body owner question 2, CHANGELOG 0.3.3 "Not changed", results CSV row P1-REFUND-ONE). Honest, but P1-REFUND-ONE ("one refund sentence everywhere") is only fixed for the refund page of this repository. The owner should answer question 2 before or together with a deploy, so the two legal pages do not go live in conflict.

### Minor
1. build.py:116 (refund page version line "Version 3.0 · Effective 29 October 2026"): the legal wording changed but the page's own version and effective date did not. Left unchanged as ordered and raised as owner question 3 in the pull request body. Needs the owner's answer, not a code defect.
2. test/refund-page.test.js: the test pins the three places and the two forbidden phrases, but not the rest of the page. A mutated copy with section 3 (Custom software) altered still passed 5 of 5. "Nothing else changed" is therefore proved by the diff (see below), not by the test. Acceptable for this work order; a later wording change to section 3 or 2.4 to 2.8 would not be caught by this file.
3. KNOWLEDGE-MAP.md:11: the version line jumps from 0.2.2 (4 Dec) to 0.3.3; it was stale before this pull request (0.3.0 to 0.3.2 never recorded there). The new text "built, not deployed" is correct. The next line still reads "Status: Live", which is about the site, not this version; could be misread.

## Check by check (the seven points in the task)
1. Three replacements, character by character: CONFIRMED. In the built head page the sentence "A cancelled or unused amount stays with your account as credit for 365 days; a wrong or double charge is refunded in full." occurs exactly 3 times (0 on the base page), pure ASCII, with the semicolon and the full stop. Token-level comparison of the built refund page, base against head, shows exactly four changed text runs and no changed tag:
   - opening lines: "...you pay per order: there is no refund after payment, and the order can be rescheduled..." became "...you pay per order, and the order can be rescheduled to any date within 365 days of payment. <the sentence> Custom software follows your written quotation."
   - table cell "No refund" became the sentence;
   - heading "2.3 After payment: no refund" became "2.3 After payment";
   - 2.3 text "Once the payment is made, no refund is given, and a paid order cannot be cancelled for money back." became the sentence.
   Across the whole `dist/` tree only two files differ between base and head: `refund/index.html` and `version.json`. Page title, description, structured data, footer and all other pages are byte-identical.
2. "no refund" on the page: CONFIRMED absent. 0 matches, case-insensitive, both in the raw HTML and in the tag-stripped text. (Section 2.6 keeps its old words "the payment is not refunded" for an order unused after 365 days; that is a different phrase, unchanged, and consistent with the 365-day credit.)
3. Section 3 "Custom software": CONFIRMED unchanged (build.py:135, not in the diff; identical in the built page). The DRAFT exists only in the pull request body and is clearly marked DRAFT with the note that it would turn a refund promise into credit. Sections 1, 2.1, 2.2, 2.4 to 2.8 and 4 are also unchanged.
4. The test is a real test: CONFIRMED. It runs `build.py` and reads the built page, so it exercises the code that produces the page. Results on scratch copies:
   - head: 5 pass, 0 fail;
   - base with the new test file: 3 pass, 2 fail (sentence test and "no refund" test), matching the builder's "2 of 5 fail before";
   - semicolon changed to a comma in section 2.3: fails;
   - full stop dropped in the table cell: fails;
   - "with the game" form put in the opening lines: fails twice (sentence count and the "with the game" test);
   - "NO <b>Refund</b>" put in another table cell (mixed case, split by a tag): fails;
   - a fourth copy of the sentence added: fails (count must be exactly 3);
   - section 3 altered: passes (see Minor 2).
   All three places are asserted separately (intro paragraph, the "One order" table row, the 2.3 heading plus paragraph).
5. Devanagari mark and wording rules: CONFIRMED. `test/site-rules.test.js` is not in the diff; the mark is present once and first in the body on both base and head pages; the new test builds the mark from code points so the file does not hold it. No "I / my", no "Rs" or "INR", India appears only as a place (seller description, unchanged). No personal data, keys, prices, payment code, switches or seller identity touched; no existing test changed or deleted.
6. Terms page conflict: CONFIRMED stated honestly (see Medium 1).
7. Pull request body: CONFIRMED honest. It says not deployed, "Do not merge without the owner's answer", no workflows so no check runs, the local run is the only test evidence, no live or browser check. Commit trailer is `Co-Authored-By: Claude Sonnet 5.5`, as the owner asked. Version 0.3.3 is consistent in CHANGELOG.md, static/version.json (released 2026-12-23) and KNOWLEDGE-MAP.md.

## CI
`gh pr checks 18` reports no checks on the branch; the head commit has 0 check runs and 0 statuses; the repository has no `.github/workflows` folder at the head. So there are no required checks and nothing is green or red. The evidence is local only: the builder's run and this audit's own run of the one test file.

## Point table
| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| REG-S0611 | FIX | CONFIRMED | Exact sentence in the three places, no "no refund" on the built page, test fails before (2 of 5) and passes after (5 of 5), mutations caught. |
| P1-REFUND-ONE | FIX | CONFIRMED (refund page only) / NEEDS OWNER | Refund page fixed; Terms section 5 still says "there is no refund after payment", disclosed as owner question 2. |
| REG-S1740 | FIX | CONFIRMED | IT Services part only; the "with your account" form is used and "with the game" is absent and tested; other sites are other work orders. |
| REG-S0611-SEC3 | NEEDS-OWNER-WORDS | NEEDS OWNER | Section 3 unchanged; it fits neither sentence; DRAFT only in the pull request body, with its effect (refund promise becomes credit) stated. Not a hidden spec change. |

## Not verified
- The full suite (185 of 185) was not re-run here; only `test/refund-page.test.js` was run. `test/site-rules.test.js` was confirmed unchanged by the diff, not by running it.
- No CI exists, so no independent machine ran any test.
- Nothing live: no deploy, no browser, no check of the public address. The page was judged from `build.py` and its built output on a local copy.
- The owner's decision D-06 itself was not read by this auditor; the sentence was compared with the wording quoted in the audit task.
- Whether the non-game form is right for every service sold through this site (the work order says so) is the owner's call, not checked here.
- Registry rows (VERSIONS.csv, releases.csv) are only proposed in the pull request body; not written and not audited.
- The test was run with bun on an exported copy of the exact head, not with node and not inside the builder's worktree.
