AUDIT: PASS
Head audited: 747666d7c3c635cea0e5e8f24d4bfb73211ff410 (independent session)

Repo FChecklist/corporate-home, PR 30 "Merge live Home 2.6.6 (7e873b11) into default branch", base `home-bar-qa` at a3427830a81aa218b6cd9c8e07062a47f892c116. Audited 23 Dec 2026. The auditor did not build, push, merge, deploy or comment. Read-only: local worktree C:\ct\build\w-home-merge (HEAD = the audited sha, clean), `gh` API, and two plain GETs of the live site.

PASS covers the merge mechanics only. One item NEEDS OWNER before the merge is approved (Medium 1): the merge removes owner-approved legal text from the default branch. The auditor does not decide it.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. **NEEDS OWNER: owner-approved legal wording of 21 Dec is dropped from the default branch.** `terms.html:38` (Payments, second paragraph).
   - What is lost (exact text, on base a3427830, from PR 27 merged 21 Dec 2026 as 51f23cc, never deployed):
     "Payments are non-refundable once confirmed. If a payment is taken but the service is not delivered, contact support with your order reference, and it will be resolved as set out in these terms."
   - What stands in its place (live 2.6.6 text, identical to 7e873b11):
     "A paid game can be cancelled until its start time. It then stays with the Organizer as Moneypenny Credits for a new game of the same kind, in the same currency, within the same 365 days from the date of payment. Unused Moneypenny Credits lapse at the end of day 365, and an e-mail is sent before it lapses." plus a new paragraph "A game that is stopped because it is outside these terms (section 8): the payment stays as credit."
   - Why this is a decision, not a tidy-up: the two texts say different things to a paying customer. The 21 Dec text says no refund at all, with a support route only when the service is not delivered. The live text gives a right to cancel before the start time and keep the value as Moneypenny Credits for 365 days, and says nothing about non-delivery or an order reference. They are not two wordings of one rule.
   - Also lost with it: the test guard for the 21 Dec sentence. In the head, `tests/refund-words.mjs:23` pins `REFUND_LINE` to the live text, and `strayRefundSentences` (line 53) would now flag "Payments are non-refundable once confirmed." as a stray refund sentence. So putting the 21 Dec wording back later needs a test change as well as a terms change (a separate legal PR, as the PR body says).
   - What is NOT lost: nothing a customer sees changes. Live /terms already shows the Housie 2.3 text (checked, see below). The 21 Dec text was never live.
   - The owner must say which text is the rule: (a) the live Housie 2.3 cancelled-game wording stays and the 21 Dec approval is withdrawn, or (b) the 21 Dec non-refund wording is still wanted and goes in again as its own legal PR on top of this merge. The PR body labels (a) as "A (recommended)". Because this reverses an explicit owner approval of legal text, the standing "option A is the default" rule should not be taken as the answer silently; the owner's merge approval should name this point.
   - The builder disclosed this clearly in the PR body ("Owner note (not decided here)") and in the merge commit message. No concealment.

### Minor
1. `CHANGELOG.md:5` and `:13` (head): the 2.6.6 and 2.6.5 headings still say "NOT deployed", and line 11 says "Audits: pending re-audit", although 2.6.6 is live. Inherited byte-for-byte from live commit 7e873b11, not introduced by the merge. Fixing it here would break the "identical to live" claim, so it belongs in a later docs PR.
2. `version.json:7-8` (head): entries 2.6.5-01 and 2.6.4-01 still carry `"pr": "pending"`. Same origin as above (live copy).
3. No CHANGELOG line records this merge itself (23 Dec). PR 20 did not add one either, so this follows the earlier method; the registry `releases.csv` row proposed in the PR body would carry it.
4. `tests/refund-words.mjs:7-8` (head): the header comment still describes the 5 Dec sentence ("A cancelled paid game comes back as Moneypenny Credits ..., valid for 365 days"), which is now one of the banned phrases. Comment only; `.mjs` files are not scanned (TEXT filter, line 39), so no test effect.
5. PR body says the default branch had "10 commits live lacked". Counting without merge commits it is 5 (72ea86c, 3edc7ef, da607e1, 9268625, 1d42f0e); 10 is right with merge commits. Wording only.
6. Live `/version.json` reports `"dirty": true` for the 2.6.6 build (commit 7e873b11). So the repo cannot prove that every served byte equals the commit; see "Not verified". Not caused by this PR.

## Table

| point | builder claim | verdict | reason |
|---|---|---|---|
| 0. Head sha | PR head is 747666d7 | CONFIRMED | `gh` API: head 747666d7c3c635cea0e5e8f24d4bfb73211ff410, base home-bar-qa a3427830, state open, mergeable. Worktree HEAD equals it. |
| 0b. Method as PR 20 | normal merge of the live commit | CONFIRMED | Head is a two-parent merge commit: parents a3427830 (base) and 7e873b11a844d5be8cb149d9abd8648a6928ba09 (live). No force push, no deletions. PR 20 merged live ce27a94 the same way (there with no conflicts); merge-base of the two lines here is ce27a94. |
| 1. Identical to live except 4 files | only ci.yml, docs/STATUS-2026-12-12-1520GMT.md, tests/falsify.mjs, tests/refund-words.mjs differ | CONFIRMED | `git diff 7e873b11 747666d7 --stat`: exactly those 4 files, 32 insertions, 5 deletions. Diff limited to *.html, *.js, *.css, *.json, *.txt, *.svg, functions, tools, _headers: empty. Tree has 82 files vs 81 (the one added doc). All 4 differing files are CI, docs or tests; none is served. |
| 1b. Live is 7e873b11 / 2.6.6 | background claim | CONFIRMED | GET https://home.corporatetambola.com/version.json: version 2.6.6, commit 7e873b11a844d5be8cb149d9abd8648a6928ba09, builtAt 2026-12-12 (dirty: true, Minor 6). Live /terms Payments and Game rules sections are string-identical to head `terms.html`; "non-refundable" does not occur on live /terms. |
| 2a. Conflict terms.html | live wins; 21 Dec wording dropped | CONFIRMED | Head `terms.html` equals 7e873b11 (not in the 4-file diff). Base to head changes: Payments paragraph (line 38), Game rules line (line 40), cache marks site.css?v=11 and gate.js?v=3. |
| 2b. Conflict tests/refund-words.mjs | live TERMS_2_3, REFUND_LINE, HOUSIE_2_3_CANCEL win; default's two extra banned phrases kept; header says so | CONFIRMED | Head lines 22-25, 48-53. Against live the only code change is OLD_WORDS gaining `/comes back as Moneypenny Credits/i` and `/Unused credits end at the end/i` (stricter, not weaker); neither phrase occurs in the live text. Header lines 2-3 record the merge. |
| 2c. Auto-merges | falsify.mjs both sides kept; STATUS doc kept; ci.yml step renamed | CONFIRMED | falsify.mjs: live T13 (v=11) and T32 breaks plus default's T21 break on `changes[0].id` (= "2.6.5-01"; the find string exists in head version.json line 7). ci.yml: only the step name at line 35 changed, same command `node tests/refund-words.mjs`. The new step name is neither side's text, but the default-side name would have been false. |
| 3. Dropped 21 Dec refund wording | disclosed, not decided | NEEDS OWNER | See Medium 1. |
| 4a. Version | 2.6.6 | CONFIRMED | `version.json` 2.6.6, `package.json` 2.6.6, `package-lock.json` changed with it, `sw.js` cache home-v20, CHANGELOG has a 2.6.6 entry; all are the live copies. CI build step passed (the build refuses when CHANGELOG lacks the version). |
| 4b. No test weakened | implied | CONFIRMED | Against live: one test list made stricter, one break retargeted (T21, from PR 28, still green in "break it"). Against base: REFUND_LINE swapped to the live text and three live sentences allowed, which is the conflict resolution itself, not a hidden loosening; T32 and tests/terms-2-3-sentence.mjs added from live. No assertion deleted. |
| 4c. No secrets, no payment code, prices, seller identity | implied | CONFIRMED | Pattern scan of the full base-to-head diff for keys, tokens, passwords, private keys: no hit. No price, payee, Razorpay line or payment code in the diff. The phone and e-mail on terms.html are unchanged, already public lines. Wording rules: no "I / my", no "Rs", no tick box or Accept button, Devanagari mark line unchanged. |
| 4d. Registry / releases | rows proposed in PR body, not written by this PR | CONFIRMED (not in scope of this repo) | Proposed releases.csv row uses `unverified` for unknown ids, which is the rule. The registry itself was not checked (see Not verified). |
| 5. CI on the exact head | green except the information-only job | CONFIRMED | Run 51304999971, event pull_request, head sha 747666d7..., run conclusion success. See below. |

## CI detail (head 747666d7c3c635cea0e5e8f24d4bfb73211ff410)
- success: typecheck, build, link check, tests
- success: break it, part 1/6, 2/6, 3/6, 4/6, 5/6, 6/6
- success: break it, language system
- success: break it and see red
- failure: outside links answer (information only). This job is declared `continue-on-error: true` in `.github/workflows/ci.yml:94-97` (it runs `node tests/live-links.mjs` against outside sites), so it does not fail the run. It fails the same way on the base branch commit a3427830. It is not caused by this PR.
- Required checks: none are configured. `home-bar-qa` has no branch protection (API answers "Branch not protected") and the repo has no rulesets. So GitHub enforces nothing; by the owner's rule (green CI means required checks) the nine functional jobs above are the ones that matter, and all nine are green on the exact head. GitHub shows merge state "unstable" only because of the information-only job.
- No job was skipped or cancelled.

## Not verified
- That every byte served on home.corporatetambola.com equals commit 7e873b11. The live build reports `dirty: true`. Checked only: live version.json (version and commit) and the Payments and Game rules sections of live /terms. Other live pages, scripts and styles were not compared.
- The Cloudflare Pages deployment id and rollback id of live 2.6.6 (the STATUS doc says deploy bcf62a05, rollback 7b6aebbf; not checked).
- The owner's 21 Dec approval and 23 Dec "live wins" decision themselves: taken from the PR 27 and PR 30 bodies and the merge commit message; no owner message was read.
- That the live cancelled-game text matches Corporate Housie (Tambola) terms 2.3 and the Housie refund policy word for word (the other repo and site were not read).
- Tests were not run locally (no installs or builds, per the brief); judged from the diff and CI.
- ops-register rows (VERSIONS.csv, releases.csv, tests.csv) and any app_versions database row: not read; this PR does not write them.
- Decisions DEC-P05-004 and DEC-P05-005 cited by the live line: not read.
