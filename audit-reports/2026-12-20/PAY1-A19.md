# PAY1-A19 audit report

Auditor: PAY1-A19 (read-only). Partner-laptop helper agent: ac0e0ed823554b420.
Project: corporate-console (FChecklist/corporate-console), PR 35, console 0.4.18, PAY-FIX-1 round 19.
Head audited: 5ca7b45f99b6c4e3cd482939e91c97b8e4d00d21 (verified: gh api pulls/35 head.sha; branch fix/payfix1-pay-timeout-wording).
Code commit for generated docs: 7ff4b44401a2bcaa0f85053e486498507fee2b42. Docs commit: 2155031.
PR base: 9bbe244a405ffaceeeb68697bb4997200d8e5e8d. Proof base: bb19c41.

## VERDICT: FAIL (6 Major, 6 Minor; 2 checks INCOMPLETE)

No payer string, payer response or payer behaviour changed in the code diff 7ff4b44..5ca7b45. The failures are untrue statements the change adds or newly claims (CHANGELOG, PR body, test names, workflow comment, releases note).

## Checks done

- Code diff 7ff4b44..5ca7b45 (12 files): code changes are comment-only in functions/_lib/pay-core.ts (lines 88, 214, 218) and packages/game-pack/zc-flow.js (lines 831, 836). Other changes: test names, a releases.json note and releasedAt value, the public/_redirects header comment, and the test.yml workflow. No payer string, response or branch changed. PASS for the "no payer behaviour changed" part.
- THE RULE (claim sentence): server pay-core.ts:52 claim, sent only via afterCapture("claim") on start routes (captureSent at :367, :388), on window routes (WINDOW_PATHS, catch at :426-429, rule at :428), and on read routes only as the owner-allowed rate-limited confirm (:288). /pay/check is a read (:414, catch gives notNow). Client: zc-flow.js:833 uses the claim only if pay.captureIssued (set at :768 before the call) or pay.windowDone (set at :808, :811). zc-flow.js:849 start uses claim for pay/buy, notNow for link create. pay-link.js:6, :42-45 use CLAIM only on confirm. Behaviour matches the rule. One note, see Minor M-2.
- Live version: https://console.corporatetambola.com/version.json reports 0.4.17, releasedAt 2026-12-12T08:30:56.010Z, which equals releases.json. CHANGELOG 0.4.17 date claim: PASS.
- CI on exact head: run 50621167607, event pull_request, head 5ca7b45, conclusion success. Job "pay proof": tsc pass, targeted 4 files 31 pass / 0 fail (CI log), status dump, artifact pay-proof-50621167607 present (11865 bytes, not expired). Job "bun test --isolate": 1709 pass, 0 fail, 108 files, no UNEXPECTED FAILURE. Numbers match the CHANGELOG and PR body for the head run.
- Generated doc docs/payfix1-wording-diff.md: regenerated with node tools/payfix1/wording-diff.mjs d8abc5f16c58 7ff4b44401a2... -> byte-identical to the committed blob at head. PASS.
- Generated doc docs/payfix1-status-diff.md: INCOMPLETE (see I-1).
- docs/PAY_STEP.md: head blob == PR base 9bbe244 blob (0.4.6 record unchanged by this PR). PASS for "the PR does not alter the 0.4.6 record". The base record itself contains the phrase "nothing has been taken from you" (pre-existing, see M-2).
- Migrations: git diff 9bbe244 5ca7b45 -- migrations is empty. PASS. No bun.lock tracked. PASS.
- Partner laptop (raaja@192.168.50.2, bun 1.4.4, one file at a time, folder deleted): head tree four files (refusal-table 13, words-scan 7, plain-errors 8, pay-core 35) all pass; base bb19c41 same files pass (62 total vs 63 at head: the extra head test is R7 in words-scan). Mutations: M1 (poll always notNow) KILLED by payfix1-words-scan (2 fails) and payfix5-round5 (2 fails). M2 (read route sends claim) KILLED by payfix1-refusal-table (3 fails) but SURVIVED pay-core.test.ts (35 pass). M3 (help line visible by default) SURVIVED plain-errors.test.ts; the helpnext check is in tests/payfix12-release.test.ts:60-63, which the agent did not run (see M-3).
- Workflow .github/workflows/test.yml: actions pinned by full SHA (checkout 11d5960a..., setup-bun 0c5077e5..., upload-artifact ea165f8d...). Top-level permissions contents: read. No secrets. Checkout ref github.event.pull_request.head.sha at lines 23 and 35. workflow_dispatch input "mutation" is passed through env (MUT_IDS) and every id is checked against [A-Za-z0-9._-] before use. No expression injection. Minor note M-4.
- Citations checked (all exact unless noted): pay-core.ts 52, 65, 221, 223, 238, 260, 288, 317, 367, 388, 414, 421, 426-429; startBlocked text at :72 matches CHANGELOG item 9; zc-flow.js 224, 790, 811, 833-837, 911; pay-link.js 8, 46, 53; pay-link.html:22 (helpnext hidden by default); status-dump.ts:165 (/pay/credits covered, /pay/event not); refusal-table 260-261 (R5 skipped in CI).

## Findings by severity

### Major (FAIL)

M-1. CI provenance is untrue (CHANGELOG.md, 0.4.18 item 16; PR body "Earlier runs"). The text says pull_request runs check out the PR merge commit, whose tree equals the head tree, and cites runs 50614799309 (merge 24b6ad64...) and 50615521767 (merge 8934e6ee...). Facts from the GitHub API: run 50614799309 has head_sha 7ff4b44 and run 50615521767 has head_sha 215503179e. Tree comparison: 7ff4b44 differs from 5ca7b45 (12 files), and 215503179e differs from 5ca7b45 (10 files). So the "same tree as head" statement is false, and those runs do not test this head. Also the present-tense statement "pull_request events check out the PR merge commit" is untrue for this head: .github/workflows/test.yml:23 and :35 use ref github.event.pull_request.head.sha.

M-2. Wrong behaviour and citation (CHANGELOG.md 0.4.18 item 12). It says "Ownership check (mine, :336) throws before any capture: 503 'Payment is not available just now...'". In functions/_lib/pay-core.ts, mine() at :333-336 does not throw; it returns fail(403, not_yours or size_changed, MSG.notYours / MSG.sizeChanged). The 503 comes only when ownGame throws, via the catch at :426-429. The item must say that.

M-3. Test name not supported by the test (tests/plain-errors.test.ts, test "the payee page: a failed look-up shows Try again...; the help line is shown only after a failed look"). The body never references helpnext. The only assertion is tests/payfix12-release.test.ts:60-63. Mutation M3 passed plain-errors. The PR renamed this test, so the new name is an untrue claim.

M-4. Round labels contradict each other and the PR body. releases.json:4 note says "round 18"; CHANGELOG 0.4.18 heading says "round 18"; .github/workflows/test.yml:26 says "(round 18)" even though the PR body says the stale header comment was fixed. The commit says round 19, the PR body says "Round 19", the PR title says "round 17".

M-5. CHANGELOG item 15 and PR body say the generated status table is built from "the status dump in artifact pay-proof-50614799309". That artifact exists, but it belongs to run 50614799309 (head 7ff4b44), not to head 5ca7b45. The head artifact is pay-proof-50621167607. The sentence should name the artifact for 7ff4b44.

M-6. Status-table claim not reproduced (CHANGELOG item 15 and PR body). The committed docs/payfix1-status-diff.md says 1413 / 31 / 160 / 1222. Only the 1413 total is reproduced (head dump: 1413 records, sha256 a0c4c7f661a3dc30dc8daf29c1683f3f380865bac0dede4d5677073f864068ab). The live dump cannot be produced because tools/payfix1/status-dump.ts:20 reads tests/fixtures/moneypenny-codes.json, which is absent at live commit d8abc5f16c58. The 31/160/1222 split therefore stays unverified and is not proven by the repo, even though the CHANGELOG marks it UNVERIFIED. Treat as Major unless the owner accepts the "UNVERIFIED" label.

### Minor

M-1m. PR body says "No payer-facing response or string changed in this round". releases.json 0.4.17 releasedAt changed from 2026-12-12T08:09:31.142Z to 08:30:56.010Z. public/core/version.js:6 shows releasedAtIST from version.json, not releasedAt, and live already shows 08:30:56, so user impact is nil. Wording of the PR body should be exact.

M-2. Rule analysis note (for owner decision, not an error in the code): the rate-limited payee confirm (pay-core.ts:288) shows the claim. This is allowed by the literal rule (a payment window finished) and CHANGELOG item 7 states it accurately. Forbidden phrase "nothing has been taken" is present in pre-existing, non-PR content only (docs/PAY_STEP.md:49 0.4.6 record, CHANGELOG pre-existing line 191, tools/mutations/paychain-busy-message-old.json, test fixtures). The PR itself adds that phrase only in docs/payfix1-wording-diff.md (lines 14, 41-42, 53, 67-69, as removed or fixture text) and in test fixtures. Owner should decide if the strict reading "no text says" covers docs and fixtures.

M-3. Test coverage gap: M2 (read route sends claim) is not caught by tests/pay-core.test.ts (35 pass); it is caught only by tests/payfix1-refusal-table.test.ts. M3 is caught only by tests/payfix12-release.test.ts.

M-4. Workflow hygiene: .github/workflows/test.yml line in pay-proof mutation step uses unquoted "for id in $MUT_IDS" (word splitting and glob before validation). Low risk: the case check rejects anything outside [A-Za-z0-9._-], so no injection, but quoting is safer.

M-5. public/_redirects header changed from "Version: 0.4.18" to "Version: 0.4.17". Defensible (the /terms and /privacy forwards came in 0.4.17), but it is a header stamp edit in a PR that is otherwise comments.

M-6. CHANGELOG item 17 and the PR body say no bun lockfile is committed. Verified (no bun.lock tracked). PASS, listed here only because the partner run produced an untracked bun.lock in its throwaway clone (not part of the repo).

### INCOMPLETE

I-1. docs/payfix1-status-diff.md regeneration: live dump impossible from d8abc5f16c58 (missing fixture). Head dump succeeded on partner laptop. Regeneration not done.

I-2. Full mutation set in the CI pay-proof job: no mutation ids dispatched (workflow_dispatch mutation input empty), so falsify-run was not executed. Partner-laptop mutations M1-M3 were run by hand as described above.

## Numbers verified

- Head CI: 1709 pass / 0 fail / 108 files (full suite). Four CI targeted files: 31 pass / 0 fail / 4 files. tsc: pass.
- Partner laptop (different four files, not the CI set): 63 pass at head, 62 at base bb19c41.
- Status dump at head: 1413 records (matches the committed total).
- Live version.json: 0.4.17, releasedAt 2026-12-12T08:30:56.010Z.

## Cleanup

Partner folder C:\work\g3\pay1-a19 and C:\work\g3\pay1-a19b deleted (confirmed by agent). No push, merge, comment, deploy or PR edit was made. Local scratch clone: C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\cc (may be deleted).
