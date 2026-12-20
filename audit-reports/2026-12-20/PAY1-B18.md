# PAY1-B18 audit report

- Agent id: PAY1-B18 (independent read-only auditor; no separate runtime id was assigned)
- Project: corporate-console, FChecklist/corporate-console PR 35, version 0.4.18
- Head SHA audited: 215503179e11e73b419c900262f0f3d0b579c436 (verified with gh api: PR 35 headRef fix/payfix1-pay-timeout-wording, state open)
- Code commit: 7ff4b44401a2bcaa0f85053e486498507fee2b42 (ancestor of head; head adds commit 2155031, which changes only CHANGELOG.md, test.yml and two generated docs)
- Base: 9bbe244a405ffaceeeb68697bb4997200d8e5e8d (ancestor of head)
- VERDICT: FAIL (6 Major groups; see below). The payer claim rule itself holds in code; the failures are false statements in CHANGELOG, comments, test names, the PR body and the workflow provenance.

No repository file was edited, pushed, merged, deployed or commented on. No workflow_dispatch was triggered. No secrets were printed or written.

## Method and evidence

- Repo cloned to the local scratch folder and checked out at the head SHA. Files read: functions/_lib/pay-core.ts (full), public/pay-link.js, public/pay-link.html, packages/game-pack/zc-flow.js (diff and payment functions), public/core/errors.js, public/screens/ui.js, build.mjs, seo.mjs, .github/workflows/test.yml, CHANGELOG.md 0.4.18, releases.json, docs/payfix1-wording-diff.md, docs/payfix1-status-diff.md, PR body (full text via gh api).
- CI logs for the exact head: run 50615521767 (job 156181313147 bun test; job 156181313448 pay proof), downloaded with gh api .../actions/jobs/<id>/logs. Artifact pay-proof-50615521767 downloaded (status-head.json, proof-head.txt, tsc.log, targeted.log).
- Partner laptop check (item e) run in new folder C:\work\g3\pay1-b18 (shallow clone of the PR branch, bun 1.4.4). Folder deleted afterwards; no other folder touched.

## Builder claims versus evidence

| Claim | Result |
|---|---|
| Full suite `bun test --isolate tests`: 1709 pass, 0 fail | CONFIRMED on head run 50615521767 (log: "1709 pass / 0 fail / Ran 1709 tests across 108 files"). Also 1709 on run 50614799309. |
| Targeted four files: 31 pass, 0 fail | CONFIRMED (pay-proof targeted.log: "31 pass / 0 fail / Ran 31 tests across 4 files"). |
| tsc ok | CONFIRMED for head: step passed with pipefail and tsc.log is empty. The 7ff4b44 run had no pipefail on that step, so its tsc result could not have failed. |
| Status harness: 1413 scenarios | CONFIRMED: status-head.json has 1413 rows. |
| Status harness: 31 identical / 160 changed / 1222 words-only | ARITHMETIC CONSISTENT (31+160+1222=1413) but NOT REPRODUCED: the live 0.4.17 dump is in neither the repo nor the artifact, so the split cannot be recomputed. INCOMPLETE for this sub-claim. |
| "Run 50614799309 on commit 7ff4b44" | INACCURATE PROVENANCE: that run checked out refs/pull/35/merge = merge commit 24b6ad6 ("Merge 7ff4b44 into 9bbe244"). Head run likewise checked out 8934e6e ("Merge 215503 into 9bbe244"). Because base 9bbe244 is an ancestor of both heads, the merged tree equals the head tree, so the counts are valid for the tree, but the recorded commit is not the commit named. See M6. |
| Base proof, mutation check | Not run, as stated in the PR body. No base-proof script exists (grep). |

## Partner laptop check (item e): poll-fallback-after-capture mutation

- Mutation (scratch copy only): in packages/game-pack/zc-flow.js payCheckOnce, `const failWords = pay.captureIssued || pay.windowDone ? PAY.claim : PAY.notNow;` replaced by `const failWords = PAY.notNow;` (the poll never shows the claim, even after a capture was issued).
- Unmutated, `bun test --isolate tests/payfix5-round5.test.ts`: 10 pass, 0 fail (GREEN).
- Mutated, same file: 8 pass, 2 fail. R15-2 (zc-flow poll after a finished window) and R15-3 (pending pay call, then refused poll keeps the claim) went RED with the expected claim text missing. The mutation is caught.
- First attempt on the partner laptop failed before any test ran ("Cannot find package whatwg-mimetype", a partial bun install). A second `bun install` completed (exit 0) and both runs above used it. This was a laptop install problem, not a repo defect.
- The mutation is not in tools/mutations and the PR CI does not run it (no ids were given).

## Item (a): every payer-visible string and its states

Claim sentence (MSG.claim, pay-core.ts:52; client copies pay-link.js:6, zc-flow.js:226). Emitted only from: afterCapture("claim"/"pending"/"review") (pay-core.ts:81-84), which is reached from start routes (:369-380, capture call sent at :367), the two confirm routes (:319-320, :390-391, :302, :288, :429 catch with WINDOW_PATHS), settle() after a capture (:203-205). Client: payCall for pay, buy and confirm (zc-flow.js:853, :859, :808), payCheckOnce only when captureIssued or windowDone (:833), payee confirm (pay-link.js:42-45). Each traced path is permitted. No path where quote, link creation, payee look or start, or /pay/check shows the claim was found (pay-core.ts:349-350, :353, :420-422, :298 discards settle result; zc-flow.js:862 link uses notNow).

Other payer strings checked for truth in each state:
- "Payment is not available just now. The game stays as it is." (NOTNOW): permitted anywhere (no claim, no "nothing taken"). Minor truth caveat in m1.
- "The payment window reported a problem. This page is checking the payment status." (pay-link.js:8, :46; zc-flow.js:811): truthful, the window did report failed.
- Help line "Something not working? Try again, or contact support and say which game." (pay-link.html:22): shown only from pay-link.js:53 after the page's own look failed. Contains no availability claim. Truthful in that state.
- "Reload this page" (pay-link.js:53 reloads): truthful.
- "The game's status cannot be shown just now..." (statusUnknown, pay-core.ts:58): used on review states only; truthful.
- "This payment cannot start just now. Please ask for help." (startBlocked): read routes with NO_CREDIT codes; no money claim; truthful.
- "Your payment needs help. Please do not pay again. Contact support and say which game." (noCredit): capture routes only; permitted.
- "Paying for games is not open yet." and rate-limit words: truthful.
- zc-flow.js:224 label "Open the payment window again": shown in game page waiting box (zc-flow.js:911) AND on the payee page (pay-link.js:70). See M1.
- Searched shipped code for "nothing has been taken", "nothing was taken", "not charged", "taken from you", "no money": none in functions/, packages/, public/. They appear only as removed (old) strings in docs/payfix1-wording-diff.md and CHANGELOG history, and inside test files that forbid them.

## Item (c): CHANGELOG 0.4.18, releases.json, PR body (sentence-level)

See the findings below. releases.json: releasedAt null (line 4) and "round 17" note (line 5) confirmed. No migration change (git diff 9bbe244 HEAD -- migrations is empty). Wording-diff summary (10 files, 7 change words, 22 removed, 24 added) confirmed against the diff.

## Item (d): .github/workflows/test.yml

- Actions pinned by full SHA (checkout 11d5960a..., setup-bun 0c5077e5..., upload-artifact ea165f8d...). CI log confirms the downloads of those exact SHAs.
- Top-level `permissions: contents: read`. No `secrets.` reference. No injection: the dispatch input `inputs.mutation` goes through an env variable (test.yml:10-13, :76-77), not into the script text.
- Minor: `for id in $MUT_IDS` and `$ids` are unquoted (test.yml:80-81), so word splitting and globbing apply to dispatch input (maintainer-only input).
- Provenance: test.yml:66-67 "Record the commit under test" records the merge commit (8934e6e in run 50615521767 artifact proof-head.txt), not the PR head. See M6 / m2.
- The pay-proof job runs on pull_request, so fork PR code runs `bun install` lifecycle scripts; no secrets are exposed. Minor, informational.

## Findings

### Major (any one = FAIL)

M1. False label claim, in CHANGELOG and PR body.
- CHANGELOG.md:34 says "Open the payment window again" appears only in the game page's waiting box and "It is not on the payee page."
- The PR body (section "What changed", residual label) repeats "game page waiting box only".
- Code: public/pay-link.js:70 sets `go.textContent = "Open the payment window again"` on the payee page.

M2. Untrue rate-limit statement in CHANGELOG.
- CHANGELOG.md:14: "The rate limit reads 'Too many requests just now. The game stays as it is.' (MSG.slow)."
- Code: functions/_lib/pay-core.ts:288 returns afterCapture("claim") when the payee confirm is rate-limited (the claim sentence, not MSG.slow). Only the other payee routes get "slow" (pay-core.ts:288 and 291-292).

M3. Code comments cite proof and tables that do not exist, and overstate a vacuous test.
- functions/_lib/pay-core.ts:214 "(PROVEN_START, proof in CHANGELOG.md)" and :220 "Full table in CHANGELOG.md". CHANGELOG.md contains no such proof or table; the only mention is the sentence at CHANGELOG.md:18.
- pay-core.ts:88 "checked by the refusal table test against the list of Moneypenny codes". In CI, tests/payfix1-refusal-table.test.ts:260-261 returns early ("no sibling checkout: this test passes WITHOUT comparing"), and the test name at :259 ("every code ... is in the fixture (a new code fails here)") is not true in CI.
- The Moneypenny source line numbers cited at pay-core.ts:88, :214-220 are external and cannot be verified from this repo; the PR body's "Not verified" list does not mention them.

M4. Untrue comment and test names about when the status poll shows the claim.
- packages/game-pack/zc-flow.js:831: "the claim is shown only once a payment window has finished (pay.windowDone); otherwise the no-claim words". The code at :833 also shows the claim when pay.captureIssued is true (correct statement on the next line, :832).
- tests/payfix1-words-scan.test.ts:135 (R7) says the poll "uses the claim only after a payment window has finished"; the test's own gate (:142) includes captureIssued.
- tests/payfix1-words-scan.test.ts:108 (R3 client) lists "the status check" among capture-issued calls. pay-core.ts:264 and :418 state that /pay/check is a read that issues no capture.

M5. Untrue route classification in a test header.
- tests/payfix1-refusal-table.test.ts:6 classes "/pay/check" as a "window" route. pay-core.ts (264, 418) and the 0.4.18 CHANGELOG say it is a read. The header also says R1 covers only start and window routes.

M6. Untrue provenance for the test runs.
- CHANGELOG.md:36 and PR body: "Run 50614799309 on commit 7ff4b44" and "Run 50615521767 on the final head". The jobs checked out refs/pull/35/merge (merge commits 24b6ad6 and 8934e6e), not the commits named. Mitigation: base 9bbe244 is an ancestor of both, so the tested tree equals the named commit's tree; the counts stand for the tree.
- The pay-proof artifact records the merge SHA as "the commit under test" (test.yml:66-67; proof-head.txt = 8934e6ee9540b5cb30e958726adfcdadd9184b4a).

M7. Untrue version stamp on live code comment.
- public/_redirects:1 says "Version: 0.4.18" for the /terms and /privacy forwards. CHANGELOG.md 0.4.17 (LIVE, commit a47c931) records these forwards as 0.4.17.

M8. Untrue scope statement in CHANGELOG (borderline; counted Major per the strict rule).
- CHANGELOG.md:19: "Confirm routes: the claim for every failure except already_paid". Not true for the 400 "invalid" answers (pay-core.ts:316, :385), the ownership 403s on /pay/confirm (pay-core.ts:386, :336) or the not-open 503 (pay-core.ts:260). If read as a scoped statement about Moneypenny refusals only, it is accurate; the PR should say so.

### Minor

m1. Poll words can be untrue in one state. zc-flow.js:790 starts payWatch on page load when a quote says `waiting` (awaiting_payment), with captureIssued and windowDone false. If /pay/check then fails, zc-flow.js:833-837 shows "Payment is not available just now. The game stays as it is.", which is untrue if a payment was captured elsewhere (for example through a payee link). The next successful poll corrects it.

m2. Recorded commit under test (see M6): test.yml:66-67 and the pay-proof artifact. Recommend recording `github.event.pull_request.head.sha`.

m3. tests/plain-errors.test.ts:111 name "the page always shows the help line" is stale: pay-link.html:22 hides it and pay-link.js:53 shows it only after a failed look. The name pre-dates this PR but this PR makes it untrue.

m4. test.yml:80-81 unquoted dispatch input (see item d).

m5. No lockfile is committed (git ls-files shows no bun.lock), so CI resolves all transitive dependencies fresh on every run. Pre-existing.

m6. Status-diff split (31/160/1222) is not reproducible from the repo: the live 0.4.17 dump is not stored. Recommend committing the live dump or its hash.

m7. zc-flow.js:837 replaces the server's message for every non-2xx poll answer (client words only). Intended and tested (R15-1, R15-2); noted for completeness.

## Items confirmed true (no finding)

- Claim sentence is never built or shown on quote, link creation, payee look or start, or /pay/check (see item a).
- Forbidden phrases ("nothing has been taken" and variants) are absent from every shipped file.
- Help line text makes no availability claim and appears only after a failed payee look.
- Catch block (pay-core.ts:426-429) gives the claim only when a capture was sent or the route is a window route.
- Head CI for the exact head is green: bun-test job and pay-proof job both succeeded (run 50615521767).
- Workflow hygiene (pinned SHAs, read-only permission, no secrets, env-passed input) as in item d.

## Not done

- Live status-harness dump not available, so the 31/160/1222 split is unverified (INCOMPLETE).
- Dispatch of the tests workflow with a mutation id was not run (not needed; the partner-laptop run covered the poll-fallback mutation).
