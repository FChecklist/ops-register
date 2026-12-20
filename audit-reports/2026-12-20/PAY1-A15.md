# PAY1-A15 audit: corporate-console PR 35 (PAY-FIX-1 round 15)

- Agent id: PAY1-A15 (independent read-only auditor)
- Project: corporate-console (CORP_TAMBOLA), FChecklist/corporate-console PR 35, branch `fix/payfix1-pay-timeout-wording`, version 0.4.18
- Audited head SHA: `5da94beeb6bcba592c749cc6f812f282818c5c1c` (verified: `git rev-parse HEAD` equals it; `pull/35/head` resolves to it)
- Base for proof: `80d5cf8f1e8b`
- Code commit: `524d0ca7e4928242b0a6f08ab962485905579fe2`; later commit `20c32a2` and head `5da94be` are docs only
- **Verdict: FAIL** (1 Major)

## Findings

### MAJOR-1: the status poll replaces the payment-claim words with the no-claim words after a capture was issued

Path (verified by a temporary probe on the head, since deleted):

1. `POST /pay/pay` sends the start call (a capture call). Moneypenny says paid, the game cannot be told yet, so `settle()` returns `afterCapture("pending")`: 202, `pending: true`, message = `MSG.claim` (`functions/_lib/pay-core.ts:81`, `:205`). The client shows the claim (`packages/game-pack/zc-flow.js:847`) and starts the poll (`:848`).
2. The poll (`zc-flow.js:828-834`) uses `failWords = pay.windowDone ? PAY.claim : PAY.notNow`. No payment window is involved in the pay route, so `pay.windowDone` stays false. The PR also drops the server message from the poll (`:834` now reads `pay.note = failWords`; base was `r.j.message || failWords`).
3. The server refuses the poll, for example with `status === "review"` (`pay-core.ts:421`, `fail(409, "review", MSG.statusUnknown)`) or any `softError(..., "read")` answer. The payer then sees **"Payment is not available just now. The game stays as it is."** and the claim, including "Please do not pay again", is gone.

Probe result, same scenario (start answers 202 pending with the claim; poll answers 409 review):

| Tree | After start | After poll |
|---|---|---|
| PR head `5da94be` (PR client) | claim shown | claim gone; no-claim words shown |
| base `80d5cf8f` client, server answer carrying the claim (what base `/pay/check` sent for review, `afterCapture("review")`) | claim shown | claim kept |

Why it is Major: a capture was issued (the rule allows the claim here) and the change replaces the claim with words that say payment is unavailable and invite a retry. Moneypenny has reported the payment as paid or in review, so "Payment is not available just now" is untrue for that payer, and a payer could pay again. The rule says any untrue claim the change adds is Major.

It is codified by the PR's own test `tests/payfix5-round5.test.ts:130-139` (R15-3). Its name says "before a window has finished", but this path has a capture issued and no window. CHANGELOG rule 1b (`CHANGELOG.md`, 0.4.18 "The rule (round 13)") has the same gap.

Suggested fix (not applied): the client records `pay.captureSent = true` when `/pay/pay` or `/pay/buy` is sent, and `payCheckOnce` uses the claim when `pay.windowDone || pay.captureSent`. The poll must still never show the server's own message, so the claim is chosen client-side.

### MINOR-1: `public/_redirects` header and the CHANGELOG line about it are inaccurate

- `public/_redirects:1` changed from `Version: 0.4.18 | Change ID: unverified` to `Version: 0.4.17 | Change ID: pending`. The file is now identical to live `d8abc5f16c58`, but the release is 0.4.18, so the version comment is out of step with `package.json`, `releases.json` and `CHANGELOG.md`.
- `CHANGELOG.md:97` says "`public/_redirects` is identical to the live file (no change in this release ...)". The file does differ from the base `80d5cf8f` (one line), so "no change in this release" is untrue.

### MINOR-2: `pay.windowDone` is sticky

`packages/game-pack/zc-flow.js:758` sets `windowDone: false`, and it is set to true only at `:806` (paid) and `:809` (failed). It is never reset. After one finished window on a page, a later new start (pay or buy) with a failed poll shows the claim before that attempt's window has finished. The rule's text (a window finished) is met only for the earlier window. Worth a reset on each new payment attempt.

### Observations (not findings)

- Client network failures on `/pay/pay` and `/pay/buy` show the claim (`zc-flow.js:843`, `:847`, `:853`) even if the request never reached the server. This is pre-existing and a deliberate design (the call may have captured), so it is not added by the PR.
- The repo has no committed lockfile, so `bun install` resolves dependencies at install time.

## Rule compliance: where the claim sentence appears (step 1)

Server (`functions/_lib/pay-core.ts`): the claim is built only by `afterCapture("claim"|"pending"|"review"|"busy")`, `softError(..., "start"|"window")` and the catch block. Every site is reached after a capture call was sent or on a window route:

- `:243` (`softError` claim): start and window routes only
- `:288` (payee confirm rate limit, window), `:302` (link confirm, not open, window)
- `:319-320`, `:391` (confirm, pending, window)
- `:377`, `:380` (start, after `captureSent = true` at `:367`; the window confirm sets it at `:317`, `:388`)
- `:81`, `:82`, `:84` (`afterCapture` itself)
- `:428-429` catch: claim only when `captureSent || WINDOW_PATHS.includes(path)`; `WINDOW_PATHS` is `/pay/confirm` and `/pay/link/confirm` (`:265`). `/pay/check` is removed from it.

`/pay/check`, `/pay/quote`, `/pay/link`, `/pay/link/start` and `/pay/link/info` never produce the claim on the server. `/pay/check` now answers with read words (`:418-422`).

Client (`packages/game-pack/zc-flow.js`, `public/pay-link.js`):

- `zc-flow.js:806` (paid window confirm failure, window finished): allowed
- `zc-flow.js:830` (poll): gated by `pay.windowDone`; see MAJOR-1 and MINOR-2
- `zc-flow.js:843-853` (pay and buy calls): capture-issued, allowed
- `zc-flow.js:856` (link): no-claim words, correct
- `public/pay-link.js:42`, `:45` (payee confirm after window): allowed; `watch()` ignores failures

## Test and run results (step 3)

- Targeted (7 files: payfix1-refusal-table, payfix1-words-scan, payfix12-release, payfix5-round5, pay-core, pay-chain-its, smoke-pay): 519 pass, 0 fail.
- Full suite `bun test --isolate tests`: 1707 pass, 0 fail, 108 files, exit 0 (matches the CHANGELOG count).
- Flake R13 (`tests/rules-410/retention-wording.test.ts`): did not reproduce in the full run; run alone: 9 pass, 0 fail. Classified as not reproduced.
- `tsc --noEmit -p tsconfig.json` (node_modules TypeScript 5.9.3): exit 0, no errors.

## Base proof (step 4)

The PR's seven test files run against `80d5cf8f` source (functions, packages and public restored to base; tests from the head): **18 fail** of 519. The failing tests include R4 (refusal table), R1+R2 (claim sentence routes), network failures on every route, the ownership-check test, settle on status check, R7, R15-1, R15-2, R15-3, and six `S-timeout-*` smoke scenarios. The new tests do fail on base.

## Mutations (step 5)

Each mutation was applied to the head, the targeted seven files were run, and the file was restored (`git diff --quiet HEAD` clean after each):

1. Remove the window guard (`zc-flow.js:830` becomes `const failWords = PAY.claim;`): **6 tests fail** (R3, R7, C5-4, C5-5, R15-1, R15-3).
2. Restore old wording on `/pay/check` (`pay-core.ts:420` back to `softError(codeOf(s), "window")`): **3 tests fail** (R4, R1+R2, network failures on every route).
3. Drop the capture condition (`pay-core.ts:428` becomes `const claimRoute = true;`): **11 tests fail**.

All three are caught. Note that none of these mutations exercises MAJOR-1, so the suite does not catch it.

## Regenerated docs (step 2)

- `docs/payfix1-wording-diff.md`: regenerated with `node tools/payfix1/wording-diff.mjs d8abc5f16c58 524d0ca7e4928242b0a6f08ab962485905579fe2`. **Byte-identical** to the committed file. (Running with the default head `HEAD` changes only the header label.)
- `docs/payfix1-status-diff.md`: dumps from `tools/payfix1/status-dump.ts` on the head tree and on live `d8abc5f16c58`, then `node tools/payfix1/status-diff.mjs <live> <head> 524d0ca7e4928242b0a6f08ab962485905579fe2`. **Byte-identical** to the committed file. Caveat: the live commit has no `tests/fixtures/moneypenny-codes.json`, so the head copy was used for both dumps; the output matched the committed doc.

## Hostile table: every payer-visible claim-class sentence vs code (step 6)

| Sentence (source) | Shown on | Capture or window before it? | Result |
|---|---|---|---|
| Claim: "Your payment could not be confirmed. Please do not pay again. If money was taken and no credits appear, contact support and say which game." (`pay-core.ts:52`; `zc-flow.js:226`; `pay-link.js:6`) | pay/buy start failure (`pay-core.ts:243`, `:377`, `:380`); confirm failures (`:319`, `:391`); payee confirm (`pay-link.js:42`, `:45`); paid-window confirm (`zc-flow.js:806`); pay/buy client failure (`zc-flow.js:843`, `:847`, `:853`); catch on capture or window (`pay-core.ts:428`) | yes in all | compliant |
| Claim on status poll | `zc-flow.js:830` gated by `pay.windowDone` | window only | compliant for the window case; MINOR-2 (sticky flag) |
| Claim on status poll after pending pay (capture issued) | not shown; replaced by the no-claim words | capture issued | **MAJOR-1: claim removed** |
| No-claim: "Payment is not available just now. The game stays as it is." (`pay-core.ts:56`; `zc-flow.js:227`; `pay-link.js:7`) | quote and link read failures; catch when no capture; poll before window (`zc-flow.js:834`) | no | compliant, except the pending-pay poll (MAJOR-1) |
| Status: "The game's status cannot be shown just now. Please contact support and say which game." (`pay-core.ts:58`) | quote review (`pay-core.ts:353`), poll review (`pay-core.ts:421`), poll settle failure (`:422`) | quote: none; poll: not shown by the client | compliant; no money claim |
| Help: "Your payment needs help. Please do not pay again. Contact support and say which game." (`pay-core.ts:54`) | start and window routes only | yes | compliant; not on the poll any more |
| Read-route refusal: "This payment cannot start just now. Please ask for help." (`pay-core.ts:72`) | quote, link create, link start (`read` route); the poll's no-credit codes are server-only now | no capture on read routes | compliant (the poll copy is not payer-visible) |
| "This game could not be paid just now. Please ask for help." (`pay-core.ts:71`) | start route, `account_frozen` and `game_ref_used` (proven before any write) | no money moves | compliant; the CHANGELOG notes `game_ref_used` runs `ensureAccount` first, with no money |
| "Payment link copied. ... your game is marked paid by itself." (`zc-flow.js:229`) | link success | no capture | pre-existing, not changed by the PR; unverified copy |
| "The payment window reported a problem. This page is checking the payment status." (`zc-flow.js:228`; `pay-link.js:8`) | failed window | window finished | compliant; claims neither paid nor unpaid |
| "Checking your payment. This page updates by itself." (`zc-flow.js:225`; `pay-link.js:41`) | after paid window | window | compliant |
| "nothing has been taken" (any variant) | search of functions, packages, public, apps | n/a | none found in payment text; "Nothing was changed" (`public/screens/account.js:55`) is an account message, pre-existing and not payment |

## Machine notes

- Lock: `/c/ct/bun-lock` was held by another process (created 12:47, under 45 min old). I waited with a polling script (never removed the other lock). It was released and my `mkdir` succeeded at 13:16:04. I released it with `rmdir` after all runs.
- Resources at start: free RAM about 0.64 GB (threshold 0.40 GB); C: free 2.9 GB, 3.2 GB at the end (threshold 1.5 GB). Both passed.
- Work clone `/c/ct/pay1-a15` (and the temporary `pay1-a15-live` worktree and its junction) deleted after the audit. Repo state on the PR was not changed. No GitHub write, merge, deploy or comment was made.
- Scratch outputs were written to `/c/ct/` and removed.
