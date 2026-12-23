AUDIT: PASS (head a250342f9e0ad23533bba431aa1251f5bf9fbd01)
Head audited: a250342f9e0ad23533bba431aa1251f5bf9fbd01 (independent session)

Repository FChecklist/ops-register, pull request 371, branch fix/decision-registry-sentences-2026-12-23, base master fb487f0342f0cfef5bdaca9e30736afe60a2e625. Audited 23 Dec 2026. Read-only: nothing pushed, merged, commented or edited in the repository.

Findings: Critical 0, Major 0, Medium 3, Minor 9. Owner questions 3.

No personal value (address, mailbox name, phone digits, customer name) is printed in this file. Places are given as file and line or row only.

## How it was checked

- Head confirmed with `gh pr view` (a250342f, OPEN, MERGEABLE, 4 commits, 54 files, +1365 / -1087). No force-push event on the pull request. All four commits have one parent.
- Fresh clone under scratchpad p1/audit-clones/ops-371 (head checked out with autocrlf off; master fb487f03 as a second worktree). Every script was run with `python -I -X utf8`, absolute paths, from a neutral folder.
- Owner answers taken from: the decision pack and work orders on branch audit/wave2-builds-2026-12-23 (decision-pack-2026-12-23.md, work-orders-2026-12-23.md and .csv), the settled-answers block of p1/WO-COMMON-BRIEF.md, and the task text.
- Whole diff read. Every changed CSV parsed on both sides and compared cell by cell. Every changed file compared byte-wise for line-ending style.
- Builder's results file read: p1/build-results/wo01-registry.csv (42 rows: FIX 35, ALREADY-OK 6, NEEDS-OWNER-WORDS 1).

## Critical

None.

## Major

None.

## Medium

M1. The contact clean-up is not complete, and the new check cannot see what is left. Nothing below was added by this pull request (all of it is already on master), but the release rows say "personal contact values removed from the public registry" and the check "no webmail or personal-company address in any file" passes.
   - HANDOVER-2026-12-07.md:31 still holds the full business e-mail address of one named outside person (a brochure recipient at another company). The tool only looks for three domains, so it passes.
   - checklists/REG-MDFILES.csv:164 still holds a cut-off form of the removed personal-company mailbox (mailbox name plus the first letters of the domain).
   - The mailbox names of two removed personal webmail addresses remain without the domain at: pending.csv:361, checklists/REG-PENDING-BY-PRODUCT.csv:197, dossier/rajatsir-startup.md:123, plans/P8-startup-coach-commercial-release-plan-2026-12-10.md:155 and :207, audit-reports/2026-12-20/P09-A20.md:23, audit-reports/2026-12-10/steps/P2-infisuite-outlook-excel-100.csv:83. In pending.csv:361 the name sits next to "[redacted e-mail]", so the address is easy to rebuild.
   - audit-reports/2026-12-20/P09-A20.md:23 also keeps the first five digits of the owner mobile inside a list of search words.
   - A customer's full name stays at pending.csv row 357, checklists/REG-PENDING-BY-PRODUCT.csv row 52, checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv row S0947 and one line of checklists/STEPS-1000-SUMMARY-2026-12-05.md (the address beside it was redacted). The tracker file holds it too but is deliberately untouched.
   - Effect: AUD-XPD-01 should not be marked done for the registry on this pull request alone. A small follow-up (or one more commit here, with a new audit of the new head) should redact these lines and widen the tool.

M2. Seventeen register rows that mirror the reworded rules were left with the old text, so checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv now disagrees with the Tambola Standard and the checklists it copies from.
   - Mirrors of Tambola Standard rules reworded in this PR: S0442 (W3, still ends "(needs owner call X2)"), S0447 (W8), S0452 (W13), S0454 (W15), S0458 (F3), S0461 (F6), S0466 (F11), S0497 (L4), S0498 (L5). In a one-line-per-row file these are lines 443, 448, 453, 455, 459, 462, 467, 498, 499.
   - Mirrors of checklist points reworded in this PR: S0603 (CL-MONEYPENNY-PAYMENTS-07, still "Three-cup prices wired into checkout", which is the price list D-07 A retired), S0611 (CL-ITSERVICES-04), S0633, S0634, S0635, S0638, S0640, S0643 (CL-RULES-WORDS-01, 02, 03, 06, 08, 11).
   - These ids are not on the WO-01 point list (several belong to D-06 and D-15 rows of other work orders), so this is not a missed FIX row. It is a consistency gap: a builder who reads the register row instead of section 0c gets the old rule. S0603 is the one that matters most.

M3. One line in the new phrasebook states a personal-data rule the owner did not give in words. state/TAMBOLA-STANDARD-2026-12-02.md:48 says "Under D-25 A a winner record holds the ID only (no name, mobile or e-mail)."
   - The source is conflict note 4 of the work-orders plan, not an owner answer. The plan itself lists it as a conflict with D-15 row S0291 ("winners kept 365 days: name, mobile, e-mail if any").
   - It follows from D-25 A, and it is a rule note, not customer text, so it is not invented customer wording. But it is written as settled in the one file every text work order copies from (WO-11 and WO-14 will build on it).
   - See owner question Q3.

## Minor

m1. Commit trailers: all 4 of 4 commits (e53854e4, 6d73d4e4, 8b761f4a, a250342f) end with "Co-Authored-By: Claude Opus 5.5". The common brief asks for "Claude Sonnet 5.5". Recorded as asked, not a failure.

m2. Branch name differs from the work order: the order says fix/decision-registry-rules-2026-12-23, the branch is fix/decision-registry-sentences-2026-12-23.

m3. "Old text kept in the note" is true only for part of the change. It is true for the 21 register rows (column what_where_why_how) and the four TEST-HOUSIE-4MODES steps (column evidence). It is not true for the 14 Tambola Standard rules, the 12 checklist rows (CL-HOME-03, CL-ITSERVICES-04, CL-MONEYPENNY-PAYMENTS-07, CL-RULES-MONEY-PROCESS-01 and -04, CL-RULES-WORDS-01/02/03/06/08/11, checklist-50 row 2) or the BOSS-PROMPT price line: there the old text is only in git history. The README update rule allows that, but releases.csv says "old text kept in row notes" for the whole release. The old text quoted in row S1350 is not word for word (the mailbox value was replaced by a description), which is right for privacy.

m4. Checklist fields changed beyond the wording, all on record in the diff but only the first is named in the PR text:
   - CL-RULES-MONEY-PROCESS-04 status Built to Open (named in the PR and in CHECKLIST-VERSIONS).
   - CL-RULES-MONEY-PROCESS-01 release_date 2026-11-23 to 2026-12-03 and owner_needed "payment yes later" to "none".
   - CL-HOME-03 owner_needed "payment yes later" to "none", next_action rewritten.
   The payment go (D-04) is still the owner's; "none" on these two rows should not be read as "no owner step left".

m5. The new tool is a text-presence check, which is fair for a text registry, but it is narrow in three ways.
   - Contact check: three e-mail domains and numbers with a +91 or wa.me prefix only. It would miss any other personal domain, a bare ten-digit number, and a mailbox name without its domain (this is why M1 passes).
   - It must be run from the repository root (relative paths, no anchoring). A missing file reads as empty and gives FAIL, so the failure mode is safe.
   - Nothing runs it automatically: the repository has no workflow folder and the pull request has no checks.

m6. Weak proof for eleven FIX rows. REG-S0934, S0954, S0959, S1153, S1448, S1504 (D-17), S1174 (D-20), S0997 (D-21), S1450 (D-22), S0424 (D-25) and S0320 cite the check "phrasebook section 0c exists" (S0320: the price check). The tool does not test that the D-17, D-20, D-21, D-22 or D-25 lines are present. I read them by eye at state/TAMBOLA-STANDARD-2026-12-02.md:76-83 and they are there. These rows are "recorded", not "fixed": the build is in the product work orders, as the section heading says.

m7. "Once" means one source plus copies. The refund sentence sits once in section 0c (checked), and is also written out in full in rule L6 of the same file, register rows S0499 and S0621, CL-RULES-MONEY-PROCESS-04, the tool, and (non-game form) CL-ITSERVICES-04. Every copy is exact. A later change of the sentence has to touch all of them; the tool would catch a miss in four of them.

m8. Record rows: VERSIONS.csv says "PR pending" (will be stale after merge); tests.csv carries commit 8b761f4a, not the head a250342f (the head commit only adds the four record rows; I re-ran the tool on a250342f, see below); releases.csv rollback_id is "unverified (revert the PR commits)"; VERSIONS.csv gets a new row for 0.1.9 instead of an in-place update, which matches the eight earlier ops-register rows in that file.

m9. Small wording leftovers, none against an owner answer.
   - Register row S1350 (rule 64) no longer mentions the 96-hour hold, while rule F11 still says "report hold at most 96h".
   - "Rs 0" still appears, but only as a quoted label that must not be shown (0c P4, W8, S1374, S1481, CL-RULES-WORDS-06).
   - BOSS-PROMPT.md:93 still writes "Rs 1,972 (write with rupee sign)" on the line this PR edited; that text is older than this PR.
   - The builder's results file (outside the repository) has a stray local tool path inside the AUD-XPD-01 note.

## What was confirmed (by the task's check list)

(a) Wording against the owner's answers.
   - Game refund sentence: exact, character for character, at every place it appears (0c P1, L6, S0499, S0621, CL-RULES-MONEY-PROCESS-04, tool). No near-miss variant of "cancelled or unused amount" exists anywhere in the head tree.
   - Non-game form: exact with "with your account" (0c P2, CL-ITSERVICES-04, tool); limited to pages of products that are not games.
   - Double charge (0c P3, MY8, S0534, S1367): matches the owner's answer on the D-06 / D-10 conflict.
   - Court seat "New Delhi, India": allowed in the legal document only (0c P6, W13, L4, CL-RULES-WORDS-08). The betting clause is recorded as kept.
   - Consent: word list item 7 keeps the server-recorded consent sentences and the Help Desk "By tapping Allow you agree" line as they are; choosing tick boxes stay.
   - "Free up to 10 people", "GST is not applicable", "See all sizes", 250 "Most chosen", the retention table and "auto-deleted", and the D-12 word list all match the pack.
   - The three places the builder left for the owner's words are really left out: S1322 keeps a rule text that repeats D-25 A and is marked NEEDS-OWNER-WORDS; W15 keeps the present customer line until a new one is approved; the report-promise text is not written. The three DRAFT sentences are only in the pull request text; a search of the head tree finds none of them.

(b) Rows and files.
   - 27 changed CSV files parsed on both sides: same header, same column counts, same first-column order, no row lost or deleted in any of them. Rows added only in VERSIONS.csv, releases.csv, tests.csv, version-history.csv (one each).
   - Register: 23 rows changed = 21 reworded + 2 contact redactions (S0947, S1360). All ids kept.
   - Line endings: 0 of 51 existing files changed style. The two CRLF files stay CRLF (audit-reports/2026-12-10/steps/P2-infisuite-outlook-excel-100.csv, checklists/CL-TOWNHALL-100.csv); pending.csv keeps its mix of 15 CRLF lines; no byte-order mark added or removed; final-newline state unchanged everywhere.
   - Five checklist versions go 1.0.0 to 1.1.0 with a dated change note (CL-HOME, CL-ITSERVICES, CL-MONEYPENNY-PAYMENTS, CL-RULES-WORDS, CL-RULES-MONEY-PROCESS).

(c) Contact details.
   - 37 files carry redactions: 32 change nothing else, and 5 also carry wording changes (BOSS-PROMPT.md, PROJECTS.json, checklist-50.csv, pending.csv and the register). Proved by rebuilding the head text from master with only the redactions applied; UAT-1M-2026-12-07/results/code-verify.log was checked span by span (three number formats, nothing else).
   - E-mail addresses: master 2,831 occurrences, 51 distinct, 91 files; head 2,668 occurrences, 41 distinct, 84 files. Ten distinct addresses are gone completely: 8 webmail and 2 on personal-company domains.
   - Phone-like numbers: master 1,335 occurrences in 32 files; head 81 in 16 files. The owner mobile: 1,259 occurrences on master in every spelling, 0 on head.
   - The pull request ADDS nothing: 0 distinct addresses and 0 distinct numbers on head that are not on master; no file where either count went up; 0 phone-like values on added lines; the pull request text holds 0 addresses and 0 numbers.
   - What remains on head, by kind:
     - product mailboxes on the owner's product domains (about 2,500, almost all one hello@ mailbox inside UAT result files), kept as the builder said;
     - 129 placeholder addresses (example, test and similar domains) in 34 files;
     - about 25 demo addresses on made-up domains in register, audit and version rows;
     - 1 tooling address;
     - 1 outside person's address (M1).
   - The 81 phone-like values left are GitHub comment ids and test numbers in test scripts (NOW.md:216, UAT runner, replica-tests scripts, audits.csv, releases.csv, pending.csv, dossier/dpdp.md and the register audit files). None is the owner number.
   - D-30: the backup workers.dev address is untouched (0 changed lines mention workers.dev). Product mailboxes were not removed anywhere except one value in rule 64 that is now described in words.

(d) PROJECTS.json: valid JSON on head; same top-level keys plus "emails_note"; "emails" is an empty list; 0 addresses, 0 phone-like numbers, 0 secret-like strings; no key holding a secret value.

(e) Prices and legal lines against the pack and the 3 December ruling (pending.csv OWNER-RULING-3DEC, master line 384).
   - ₹ table 2,399 / 3,499 / 4,699 / 5,899 / 7,099 / 11,799 / 17,699 / 29,499 and US$ 34 / 51 / 67 / 84 / 101 / 169 / 253 / 421: identical in 0c, BOSS-PROMPT, CL-RULES-MONEY-PROCESS-01, S0618, checklist-50 row 2 and CL-HOME-03 (cups). No price is changed.
   - BOSS-PROMPT price line, INVOICE-SPEC tax line (D-18 A, with a "Before 23 Dec" note) and the pending.csv "games price list" row (CLOSED, D-07 A) follow the answers.
   - No live switch is named as changed; the 0c section says so.

(f) Tool tools/registry-wording-check.py. Read in full: it only reads files, runs `git show` and `git grep`, prints check names with PASS or FAIL, never a value, and writes nothing. Re-run by me against revisions in the fresh clone:
   - master fb487f03: 0 PASS, 44 FAIL, exit 1.
   - head a250342f: 44 PASS, 0 FAIL, exit 0.
   - My two outputs are identical to the builder's saved before and after files. The clone was clean afterwards.

(g) README.md has a file-table row for each of the three new files (the tool and the two evidence files). No new .md file was added.

(h) Secrets: 0 secret-like patterns on the 1,365 added lines; none in PROJECTS.json.

(i) Builder's open items: the history question is listed below as Q1; rule 64's retry times are under "Not verified".

Other points looked for and not found: no deleted or weakened test, no tracker edit (project-1526/PHASE1-1526-TRACKER.csv is not in the diff), no product repo, no payment code, no change to seller identity, no "I / my", no tick box or Accept wording added, the Devanagari mark rule kept in the word list.

## Point table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S0066, REG-S0100, REG-S0134, REG-S0168 | FIX | CONFIRMED | Register rows and the four TEST-HOUSIE steps now check the report link (D-09 A); status and old text kept; fails on master, passes on head |
| REG-S1350 | FIX | CONFIRMED | Rule 64 uses the report link; the 24 / 36 / 72 hour retry is kept as written and not checked in code |
| REG-S0320 | FIX | WEAK TEST | Registry price records point to the 3 Dec ruling; the row's own text was already right; the memory note is outside the repository |
| REG-S0618, REG-S0650 | FIX | CONFIRMED | CL-RULES-MONEY-PROCESS-01 and CL-HOME-03 and their register rows carry the 3 Dec table |
| REG-S1176 | FIX | CONFIRMED | pending.csv "games price list" row CLOSED with the D-07 A note |
| REG-S0532 | FIX | CONFIRMED | MY6 and S0532 say "See all sizes" and point to the P1 sentence |
| REG-S1296, REG-S1372, REG-S1374 | FIX | CONFIRMED | No demo label, no "up to 20", no zero-rupee step; rehearsals only after payment |
| REG-S1373 | FIX | NEEDS OWNER | Reworded to "free game"; the three-a-day cap is kept and D-05 A does not say whether it stays (Q2) |
| REG-S0462, REG-S0499, REG-S0621 | FIX | CONFIRMED | F7, L6 and CL-RULES-MONEY-PROCESS-04 use the exact sentence; "promise no money back" removed |
| REG-S0943 | FIX | CONFIRMED | Section 0b marked settled, table kept; mirror row S0442 still says "needs owner call" (M2) |
| REG-S1354 | FIX | CONFIRMED | Rule 68 points to the P1 sentence and adds short sentences |
| REG-S0434 | FIX | CONFIRMED | "auto-deleted" in 0c, W3, W15, CL-RULES-WORDS-02 |
| REG-S0294 | ALREADY-OK | CONFIRMED | Row already says payer and invoices are kept as the law requires |
| REG-S1725 | FIX | CONFIRMED | "GST is not applicable" in 0c P5 and INVOICE-SPEC |
| REG-S0934, REG-S0954, REG-S0959, REG-S1153, REG-S1448, REG-S1504 | FIX | WEAK TEST | Recorded off for Phase 1 in 0c (read by eye); the named check does not test the line (m6) |
| REG-S1174 | FIX | WEAK TEST | Console-only recorded; same weak check |
| REG-S0997 | FIX | WEAK TEST | Razorpay international only recorded; same weak check |
| REG-S1450 | FIX | WEAK TEST | "next" default, "share" option, Bingo kept for Phase 1 as the work order asks; same weak check |
| REG-S0424 | FIX | WEAK TEST | ID only recorded and F3 reworded; the three superseded notes are outside the repository; the winner-record line is M3 |
| REG-S1322 | NEEDS-OWNER-WORDS | NEEDS OWNER | Correct outcome; rule text repeats D-25 A only; the panel sentence is a DRAFT in the pull request text, not in the repository |
| AUD-XPD-01 | FIX | WEAK TEST | Owner mailboxes and mobile are gone from the working tree and PROJECTS.json; one outside person's address and several fragments remain and the check passes anyway (M1); history is Q1 |
| REG-S0467, REG-S0530, REG-S0538, REG-S1368, REG-S1423 | ALREADY-OK | CONFIRMED | D-10 A keeps them as written; listed in 0c |
| REG-S0531 | FIX | CONFIRMED | MY5 kept, rupee sign only |
| REG-S0534, REG-S1367 | FIX | CONFIRMED | Double charge refunded in full; spare pack only for a payment kept for another game |

## Owner questions (not defects)

Q1. Old contact values in the public git history (builder's open item).
   - A (recommended): keep the history; rewriting a shared public history breaks every clone and open pull request.
   - B: rewrite the history and force-push (owner only).

Q2. The free-game limit of three games per organizer per day (rule F6, rule 88, row S1373).
   - A (recommended): keep the limit; it was already rule F6 and it stops misuse of the free offer.
   - B: drop the limit together with the old "Demo" offer.

Q3. Winner record under D-25 A (finding M3).
   - A (recommended): confirm that a winner record holds the ID only.
   - B: winners keep name, mobile and e-mail if any, as row S0291 says; line 48 of the Tambola Standard is then reworded.

Also waiting for the owner's words, as the builder says: the "Who can play" panel line, the customer retention line, and the report-link promise (three DRAFT sentences in the pull request text).

## Not verified

- The owner's answers themselves: taken from the decision pack, the work orders, the common brief and the task text. The owner's own message was not seen.
- Rule 64's retry times (24 / 36 / 72 hours) in product code: no product repository was read.
- Whether the free-game daily cap is still in product code.
- That the code price table (TB.PACKS and packages/shared pricing) holds the same numbers as section 0c, as the new text claims.
- The statements about other pull requests inside the new text (Housie PR 85 merged, Bingo PR 40, Lucky Draw PR 35) and the three notes named as superseded (two memory notes and corporate-bingo docs/BINGO_GAME).
- Whether another open pull request also claims ops-register 0.1.9 (master's last ops-register version is 0.1.8; the other open pull requests were not searched).
- Git history: not scanned; the old values are known to remain there.
- Contact scan limits: text files only (13 binary files such as PDF and images were not read); patterns cover standard e-mail addresses and Indian ten-digit mobile numbers with or without a country prefix; street addresses, names and other number formats were not scanned.
- CI: none exists. `gh pr checks` reports no checks on the branch and the repository has no workflow folder. The only test is the local tool run.
- No live site, database, e-mail or payment was touched or checked. Nothing was installed or built.

## Auditor note

During the audit one of my own comparison scripts hung and I stopped it with a command that ends every python.exe process on this laptop. If another session was running Python at that moment (about the time this file was written), it may have been stopped and should be restarted. Nothing in any repository was changed by this.
