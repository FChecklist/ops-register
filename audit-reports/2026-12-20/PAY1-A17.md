# PAY1-A17 audit report

- Auditor: PAY1-A17 (independent, read-only). Agent id: not exposed to this agent (self-identified as PAY1-A17).
- Project: corporate-console (FChecklist/corporate-console), PR 35, version 0.4.18
- Audited head SHA: **dd33f17ae939b01a428e6828241e7d0f28a9479b** (verified by `git rev-parse` of the fetched `refs/pull/35/head` and by `gh pr view`)
- Code commit: c92b7f09170191bcc2ca40a7e63965e6af0764d7 (ancestor of head; round 17 code/JS change is only `public/pay-link.js` and `public/pay-link.html`)
- Proof base: bb19c41
- Started 2026-12-20 15:08 IST, finished about 15:45 IST

## VERDICT: FAIL

Three Major findings (CHANGELOG row, PR body test count, PR body elisions and an untrue completeness sentence). No Critical. Everything the rule was written to protect checks out on the code; the failures are in the documents the change adds.

## Machine and process
- Preconditions: RAM free about 0.66 GB (at least 0.40 GB), C: free 2.8 GB (at least 1.5 GB). Both met.
- Lock: `C:/ct/bun-lock` was held by another process (created 15:07:16). I polled and it was released by 15:08:47. I took it with plain `mkdir` at 15:09:52, and released it (`rmdir`) at the end. I did not remove any lock I did not create.
- Process deviation (disclosed): at about 15:14 I ran one short `bun -e` (a read of a JSON file, no output) while the full suite was running. That broke the one-bun-process rule for about a second. No result depends on it.
- Work folder `C:/ct/pay1-a17` deleted. Logs are in the scratchpad folder `C:/Users/Dell/AppData/Local/Temp/claude/972e491d8bc6c3ad/790b200d-f456-4b98-a8d7-f8f9af120725/scratchpad/` (`full-head.log`, `tsc-head.log`, `base-proof.log`, `mut-M1.log`, `mut-M2.log`, `mut-M3.log`, `wording-regen.md`, `status-regen.md`, `pr35-body.txt`).

## Checks run (all on head dd33f17 unless noted)
| Check | Result |
|---|---|
| Full suite `bun test --isolate tests` | 1709 pass, 0 fail, exit 0 (matches builder count) |
| `tsc --noEmit -p tsconfig.json` | exit 0, no output |
| Targeted: payfix1-refusal-table, payfix1-words-scan, payfix5-round5, payfix12-release, payfix1-round3, payfix1-round4 | 43 pass, 0 fail |
| Base proof: bb19c41 + the four files from head (per PR body command) | 15 pass, 16 fail, and 1 error reported by bun (PR body does not mention the error) |
| Mutation M1: poll drops `captureIssued` (`zc-flow.js:833`) | killed, 3 fail (R3 client, R7, R15-3) |
| Mutation M2: server catch always claims (`pay-core.ts:428` `claimRoute = true`) | killed, 3 fail (network-failure table tests, thrown-error stand-in, ownership-check-throws test) |
| Mutation M3: payee help line visible in normal state (`pay-link.html:22` `hidden` removed) | killed, 1 fail (payfix12-release help-line test) |
| Each mutation restored with `git checkout` | yes |
| Regenerate `docs/payfix1-wording-diff.md` (`node tools/payfix1/wording-diff.mjs d8abc5f16c58 c92b7f0...`) | identical to committed file (0 diff lines) |
| Regenerate `docs/payfix1-status-diff.md` (dumps from live d8abc5f16c58 and head; `status-diff.mjs` with c92b7f0 as head sha) | identical to committed file (0 diff lines) |
| Moneypenny line references in CHANGELOG (`src/gamepay.js` at 27eeccd: 38, 102, 157, 214, 217, 221, 223, 232) | all match |
| CHANGELOG test counts (13, 7, 6, 10), 108 test files, 118 fixture codes | match |
| PR body "targeted files: 31 pass" (payfix12-release, plain-errors, payfix5-round5, payfix1-words-scan) | **does not match: 39 pass, 0 fail** (see M2) |
| Quoted payer sentences in CHANGELOG 0.4.18 vs code (mechanical scan) | all current sentences found verbatim in code. Non-matching quotes are old wording, labelled as removed (CHANGELOG 84, 86, 87, 88, 89) |

## Claim-sentence call sites traced (client and server)
Server (`functions/_lib/pay-core.ts`):
- `afterCapture("claim")` (`:81-84`) is reached only from: `/pay/pay` and `/pay/buy` after `captureSent = true` (start call sent); `/pay/confirm` and `/pay/link/confirm` (window finished, `WINDOW_PATHS` at `:265`); `slowFor` on `/pay/link/confirm`; the outer catch when `captureSent` or a window path (`:426-428`); `review` and `pending` answers, which only follow a sent capture or confirm.
- Read routes (quote, link create, payee info and start, ownership-only failures, `/pay/check`) use `softError(...,"read")` and get `ownWords` or `notNow`. `/pay/check` no longer uses the claim (round 15, `:413-422`).
- No "nothing has been taken" text on any payer path in the head. Round 17 removed the BUSY sentence that existed in the default branch. Verified on the checked-out head.

Client (`packages/game-pack/zc-flow.js`):
- `payCall` sets `pay.captureIssued` before the fetch for `/pay/pay`, `/pay/buy`, `/pay/confirm` (`:768`). `payCheckOnce` uses the claim only when `captureIssued || windowDone` (`:833`), otherwise `notNow`. The server's message is not used by the poll (`:837`).
- Quote and link creation use `notNow` (`payLoad`, `payClick("link")`).
- `pay-link.js`: info and start failures use `NOTNOW`; confirm failures use `CLAIM`; the window "failed" event shows `WINDOW_FAILED` and starts the watch, which shows nothing on failure.

Static HTML: the only availability sentence in `public/` is `pay-link.html:22` (hidden). Its only reveal is `pay-link.js:53`, inside `if (!r.j.ok)`, the same branch that shows the reload button. No other static HTML asserts availability or nothing-taken.

## Findings

### MAJOR
**M1. CHANGELOG ownership-check row says the wrong words for the confirm routes.** `CHANGELOG.md:46`: "the check throws before any capture call: 503 'Payment is not available just now. The game stays as it is.'" The row lists `confirm`. In code, `ownGame` throws `game_unclear_<status>` on any non-200 from the game (`functions/_lib/pay-core.ts:145-149`). For `/pay/confirm`, `mine()` runs before `captureSent = true`, so the exception reaches the outer catch, and `WINDOW_PATHS` (`:265`) includes `/pay/confirm`, so the payer gets the claim sentence (`:426-428`). The behaviour is rule-compliant (the window has finished), but the CHANGELOG states the opposite. An untrue claim in CHANGELOG = Major.

**M2. PR body test count is wrong.** PR body line 12: "Targeted files (payfix12-release, plain-errors, payfix5-round5, payfix1-words-scan): 31 pass, 0 fail." Run at head with exactly those four files: **39 pass, 0 fail**. An untrue claim in the PR body = Major.

**M3. PR body is elided, and it says it is complete.** The stored PR body (`gh pr view 35 --json body`) contains truncated sentences: line 1 ends "...", line 2 "(the code, ...", line 3 "`d8abc...", line 4 "...before ...", line 6 "...was ...", line 7 "...from a buy frame...", line 8 "...found i...", line 26 "...`If mon...", line 28 "...`publicReleases()` in `s...", line 30 "...se...", and line 31 "... more PRs". Line 25 says "Full CHANGELOG 0.4.18 (same text as CHANGELOG.md)", which is untrue because the body reproduces only fragments. Line 8 says "Every sentence of CHANGELOG 0.4.18 and this body was re-read against the code; no other discrepancy was found". That is untrue given M1 and M2. Untrue claims in the PR body = Major.

### MINOR (not FAIL on their own; should be fixed)
- **m1.** `functions/_lib/pay-core.ts:51` (comment above `MSG.claim`) says the claim is shown on "confirm, check, payee confirm, payframe 'failed'". Since round 15, `/pay/check` never shows it, and no server route sees a payframe event. This comment predates the PR (not in the diff from bb19c41), but it now contradicts the code. Fix it.
- **m2.** `public/pay-link.js:46` comment: "the window's 'failed' cannot prove nothing was taken". The wording is negated and not payer-visible, so it is not a claim, but it is the phrase the rule bans. Reword if strict.
- **m3.** Round label: `CHANGELOG.md:6` and `releases.json:5` say "rounds 1 to 15" for a round-17 release.
- **m4.** `CHANGELOG.md:88` states "MoneyPenny's default lifetime is 72 hours". Not verified (I checked only the `gamepay.js` line numbers at 27eeccd).
- **m5.** `public/pay-link.js:53` reveals the help line "The payment page is not available just now" on any failed info look, including `link_expired` or `bad_link`. Where the link is invalid, the page itself is available, so the sentence is not accurate there. The reveal is in the permitted branch, so this is an observation, not a rule breach.
- **m6.** The base proof run reports "1 error" alongside "16 fail" (PR body does not mention it).

### CRITICAL
None.

## Conclusion
Code, mutation coverage, generated docs, and the suite all hold on dd33f17 (round-17 payee help-line fix is correct and only shown after a failed look). The verdict is FAIL because M1 (CHANGELOG), M2 (PR body count) and M3 (PR body elision and "no other discrepancy") are untrue claims added by this change. Corrections needed before a PASS: fix the CHANGELOG ownership-check row for `/pay/confirm`; correct the PR body count to 39 and remove or complete the elided text; and remove the false "same text" and "no other discrepancy" sentences unless they become true.
