AUDIT: PASS
Head audited: a3e0b364f7b5888eec1da6890917df4ab3a7d24a (independent session)

Repo FChecklist/corporate-tambola, PR 84, base master at 3a66f2ec1f0c66a02aa362ea40be4b783929ab76 (the PR 83 merge). Round 2: the only question is whether merging master into the branch changed anything of substance since round 1 (head 3e474e4c1885f4d0ae093f2f37eeaf565ef96216, PASS with 1 Medium). Nothing was installed, built or run by the auditor; judged from the diffs, the files at the new head and CI. The round-1 audit (tambola-84.md) stays the detailed record for the code itself; this file covers the merge.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
M1 (carried over from round 1, unchanged and still accurate). The tick-box clean-up is not complete outside the 21 scenarios of batch1-ui. None of these files was touched by the merge (0 of them appear in the old-head to new-head diff), and at the new head they still wait directly for a consent tick box:
- tools/sim2/scenarios/ui/s01-auth.mjs:75-76 and :96 (`#k2slot input[data-box]`; line 76 still asserts "shown the Terms box (unticked)")
- tools/sim2/scenarios/ui/s03-team.mjs:224-225 (`[data-cbc='K6'] input[data-box]`)
- tools/sim2/family-smoke.mjs:27 and :31, tools/sim2/look-smoke.mjs:30 and :36, tools/sim2/pdf-shots.mjs:49
Small correction to the round-1 text: in s01-auth the second place is line 96 only (round 1 wrote 96-97), and family-smoke also waits on line 27. Not a regression, not in the 21-scenario batch. Needs a follow-up.

### Minor
m1 to m6 of round 1 stand as written (soft notice wording check, quiet return of checkInUi, flow=old coverage note, duplicate checkInUi copies, no VERSION / CHANGELOG entry for test tooling, product tick boxes that are not consent boxes). Line numbers at the new head: kit.mjs:97 / :103 / :104 (the three new checks), kit.mjs:172 (flow=old), kit.mjs:251-257 (checkInUi). In the product, master moved the round-1 references in apps/web/public/z.js down by 2 lines (check-in block now 1005-1013, claim hint 895, dead RULE constant 315); apps/web/public/zc.js:33 and :442 are unchanged.
m7 (new, record only). The Chrome scenario run that round 1 relied on (rulecheck-harness run 51305895369, 14 PASS / 4 FAIL / 3 ERROR) tested head 3e474e4c, before master's wording changes to z.js and zc.js. No rerun on a3e0b364 was found. The static cross-check below found no dependency on a changed label, but that is reading, not a run.

## The four points asked

### (1) Head: CONFIRMED
`gh pr view 84 --json headRefOid` gives a3e0b364f7b5888eec1da6890917df4ab3a7d24a. State OPEN, base master. The commit is a merge with two parents: 3e474e4c1885f4d0ae093f2f37eeaf565ef96216 (the audited head) and 3a66f2ec1f0c66a02aa362ea40be4b783929ab76 (master, PR 83 merge). Compare audited head to new head: status "ahead", ahead by 13, behind by 0, so the push was a fast-forward, not a force-push. The 13 commits are the 11 commits of PR 82 and PR 83 from master, their merge commits, and this one merge commit.

### (2) The merge changed nothing of substance: CONFIRMED
Three diffs were compared line by line (index and @@ lines left out):
- The PR's own diff before (1c2d10e0...3e474e4c) against the PR's own diff now (`gh pr diff 84`, same as 3a66f2ec...a3e0b364): 329 lines each, same 6 files (tools/sim2/lib/beacon.mjs, tools/sim2/scenarios/ui/kit.mjs, s07-play.mjs, s18-multiwin.mjs, s20-hostcalls.mjs, s21-realhousie.mjs). Exactly one pair of lines differs, the setupSendUi doc comment: before `"the box (K5) first, then "Send me a code"` to `"the K5 notice first, then "Send me a code"`; now `"the box (K5) first, then "Send a code"` to `"the K5 notice first, then "Send a code"`.
- Master's diff (1c2d10e0...3a66f2ec) against the audited-head-to-new-head diff: 2725 lines each, 68 files each. Exactly the same one pair of lines differs (the same comment, seen from the other side). So everything else that changed between the two heads is byte-for-byte what master brought.
- kit.mjs old head against new head: one line, kit.mjs:160, a doc comment. Merged line: `/** Host first-open, e-mail step: the K5 notice first, then "Send a code". */`. It keeps PR 84's "K5 notice" and takes PR 83's "Send a code", as the builder said. No code on that line.

Assertions: the PR diff adds the same 3 `t.check(` lines as before (kit.mjs:97, :103, :104) and removes or edits none. Count of added or removed `t.check(` lines: 3 before, 3 now.

Dependence on labels PR 83 renamed: none found.
- Master's changes under tools/sim2 are three comment or label lines: gen-houses.mjs:2 (comment), kit.mjs:160 (comment, the conflict), s02-console.mjs:127 ("Choose myself" became "Choose your own"). s02-console.mjs is not a PR 84 file and PR 84 code does not call that chip.
- Every word pair and word triple that master removed from product files (apps/web/public, apps/edge/src, packages) and did not put back was searched for in the string and pattern literals of the 5 PR scenario files and in s25-release150.mjs. The search does catch "Choose myself" in the old s02-console.mjs (control). In the PR files it gave three hits, all harmless: s18-multiwin.mjs:88 and s20-hostcalls.mjs:147 are the scenario's own titles, and s18-multiwin.mjs:143 matches a server error sentence ("share the winner position"), where the removed product text was an unrelated help question ("What if I share the common link ...").
- The selectors PR 84's new code uses all exist at the new head: `#ckshow`, `#ckokn`, `#ckokm`, `#ckcode`, `#cksubmit` (apps/web/public/z.js:1005-1013), `#zcsure`, `#zcsuretick`, `[data-y]` (apps/web/public/zc.js:442), `/zc?flow=old` (zc-mode.js and zc.html not touched by master), `[data-cbc]` notice blocks and `window.CBConsent.notice` (consent.js not touched by master).
- The only id master removed from the pages is `roleOk` (a tick box replaced by the note `roleNote`); no tools/sim2 file in this PR uses it. That change goes the same way as this PR (no tick box).

Round-1 Medium: still described accurately, see M1 above.

### (3) CI on the exact head: GREEN
`gh pr checks 84`: typecheck pass (20 s), each-file pass (13 m 32 s). Both are jobs of run 51325306666, event pull_request, head SHA a3e0b364f7b5888eec1da6890917df4ab3a7d24a, conclusion success. No other check ran. Master has no branch protection ("Branch not protected"), so nothing is formally required by GitHub; the two named as required both ran and are green. The repo CI does not run the tools/sim2 Chrome scenarios.

### (4) Owner wording rules: nothing new
The PR's added lines are the same as in round 1 apart from the one comment. A search of the added lines for "I", "my", "Rs", "Accept" and "India" gave no hit. The PR adds no tick box and no Accept button; it adds a check that fails when a consent tick box is on the screen. No product page, price, payment code, legal text, switch, secret or personal data is in the PR's own diff. Master's product wording changes (PR 82, PR 83) were audited under their own pull requests and are not judged here.

## Table

| point_id | builder outcome | auditor verdict | one-line reason |
|---|---|---|---|
| Merge of master (PR 83) into the branch | merge commit, fast-forward push, one conflict | CONFIRMED | two parents 3e474e4c and 3a66f2ec; ahead 13, behind 0 |
| Conflict in kit.mjs (setupSendUi doc comment) | keeps "K5 notice", takes "Send a code" | CONFIRMED | kit.mjs:160, comment only, the single line that differs |
| "No other change beyond what master brought" | claimed in the merge message | CONFIRMED | old-to-new diff equals master's diff except that one comment pair |
| Kit fix 1: no tick box (tickTerms, tickKind, tickIfAny, joinForm) | FIX | CONFIRMED | code identical to round 1; kit.mjs:97-126 |
| Kit fix 2: beacon relay | FIX | CONFIRMED | tools/sim2/lib/beacon.mjs identical to round 1 |
| Kit fix 3: openConsole asks for flow=old | FIX | CONFIRMED | kit.mjs:172 identical; page still exists |
| Kit fix 4: checkInUi + pause question | FIX | CONFIRMED | kit.mjs:251-257 and s20-hostcalls.mjs:109 identical; ids still in z.js and zc.js |
| Scenario outcomes (14 PASS, 4 FAIL, 3 ERROR) | from the run on 3e474e4c | CONFIRMED for the old head only | not rerun on a3e0b364 (m7) |
| S18-01, S18-05, S18-02, S25-01, S21-05, S21-06, S21-03 | test drift / wording / rule change / needs check | NEEDS OWNER (as round 1) | product facts still hold at the new head: zc.js:33 HIDE_ADVANCED true, z.js "Won by Ticket", "Claim now in", claim hint at z.js:895, dead RULE at z.js:315 |
| Round-1 Medium M1 | not in scope of the PR | CONFIRMED still open | the five files are untouched and still wait for a tick box |

## Not verified
- The Chrome scenarios were not run on the new head by anyone the auditor could find; the 14 / 4 / 3 result belongs to head 3e474e4c. Whether master's wording changes move any scenario from PASS to FAIL rests on the static search above only.
- The static label search covers string and pattern literals; it cannot see a dependency on layout, tap-target size or timing (master changed several sizes to 44 px).
- The content of master's own changes (PR 82, PR 83) was not audited here.
- The per-scenario check counts in the builder's CSV, the two sim-stack restarts and the cause of the S21-06 click timeout remain unverified, as in round 1.
- Nothing was installed, built or executed locally (per the brief).
