# PAY1-B19 audit report

- Auditor: PAY1-B19 (independent, read-only; no edits, pushes, merges, deploys or PR comments)
- Project: corporate-console, FChecklist/corporate-console PR 35
- Version: 0.4.18 (PAY-FIX-1 round 19)
- Head SHA audited: 5ca7b45f99b6c4e3cd482939e91c97b8e4d00d21 (verified with gh pr view 35; base claude/master-console-complete-882589 at 9bbe244a405ffaceeeb68697bb4997200d8e5e8d)
- CI on head: run 50621167607, conclusion success, headSha 5ca7b45 (verified from the log)

## VERDICT: FAIL

Five Major findings (below). Each is a payer-visible or documented statement that is untrue, or a test name or self-description the PR makes that the code or CI log contradicts.

## Major findings

1. Payer text untrue in a reachable state (documented as a known limit, not fixed).
   - A game-page status poll that started from a quote with status `awaiting_payment` (`packages/game-pack/zc-flow.js:790`, `payWatch()`) has neither `pay.captureIssued` nor `pay.windowDone` set.
   - If that poll then fails, `packages/game-pack/zc-flow.js:833` and `:837` show `PAY.notNow` = "Payment is not available just now. The game stays as it is." (`functions/_lib/pay-core.ts:56`, `zc-flow.js:227`).
   - A payment may already have been captured through a payee link, so "Payment is not available just now" is false for that payer.
   - The PR states this itself at `CHANGELOG.md:12` and in the PR body. Disclosure does not make the text true.

2. Payee help line contains a new "Try again" instruction on a payment path.
   - `public/pay-link.html:22`: "Something not working? Try again, or contact support and say which game."
   - The PR's own rule forbids "try again" in payer strings (`tests/payfix1-words-scan.test.ts:20`, R1 at `:55`). But that scan's file list (`:43-52`) omits `public/pay-link.html`, so the scan never sees this string.
   - `tests/plain-errors.test.ts:114` says "the payee page never tells the payer to try again". That comment is false at head.
   - `CHANGELOG.md:14` documents the string.

3. A test name and two documents say R5 is "SKIPPED in CI". CI reports it as a pass.
   - `tests/payfix1-refusal-table.test.ts:259`: name "(SKIPPED in CI: needs a Moneypenny checkout beside this repo)".
   - The test returns early at `:261` and passes. Run 50621167607 log, bun test job: "(pass) R5 the code list: ... (SKIPPED in CI ...)".
   - The same "skipped" claim appears at `CHANGELOG.md:29` and in the PR body ("The refusal-table test R5 is skipped in CI").

4. Untrue self-descriptions in the CHANGELOG and PR body.
   - PR body: "CHANGELOG 0.4.18 rewritten as 17 bullets, each with a file and line." Bullet 16 (`CHANGELOG.md:28`) cites run ids, not a file and line. Bullet 14 (`:26`) cites `releases.json:4` but its migration sentence has no file and line.
   - PR body: "Known limits (also in CHANGELOG 0.4.18)". Two items, "Moneypenny line numbers cited in comments" and "whether the payment window's 'failed' event means ...", do not appear in `CHANGELOG.md` (grep finds neither).

5. Newly added generated docs quote the forbidden sentence.
   - `docs/payfix1-wording-diff.md` is new in this PR (not in base). It contains "...so it has not started and nothing has been taken from you..." at `:14`, `:42`, `:67`, and "Nothing has been taken." at `:41`, `:69`.
   - They are quoted as removed wording, not as a current message. The owner's rule says "no text says 'nothing has been taken'", so I count it under the literal rule. Owner may decide it is acceptable quoting.

## Minor findings

6. Round label. `CHANGELOG.md:4` and the `releases.json` 0.4.18 note say "round 18". This PR is round 19.
7. `CHANGELOG.md:22` (bullet 12) says the ownership check "throws" at `pay-core.ts:336`. Line 336 returns a 403 (`size_changed` / `not_yours`). The 503 comes from the catch at `pay-core.ts:426-429` after `ownGame` (`:334`) throws.
8. `CHANGELOG.md:16` (bullet 8) says the "Open the payment window again" button shows at `zc-flow.js:911`. It shows only when `pay.frame` is set.
9. `tests/plain-errors.test.ts:111` name says "the help line is shown only after a failed look". The body (`:111-119`) never asserts it. The comment at `:114` is false (see finding 2).
10. The builder's inventory is incomplete. `git diff 7ff4b44 5ca7b45` also changes `.github/workflows/test.yml` (checkout ref, pipefail, mutation-id validation), `CHANGELOG.md`, `docs/PAY_STEP.md` (restored to base) and the `docs/payfix1-*.md` headers. Payer strings are unchanged (verified below).
11. `CHANGELOG.md:28` says earlier runs have "the same tree as the head". Those counts come from merge commits 24b6ad6 (7ff4b44) and 8934e6e (2155031), not from 5ca7b45. The head's own run counts are not cited in the CHANGELOG.
12. `public/_redirects:1` header changed from 0.4.18 to 0.4.17. Defensible (the file dates from 0.4.17). Note only.

## Observations (pre-existing, not added by this PR)

- "nothing has been taken" still appears in base history: `CHANGELOG.md:191` (0.4.6 section), `docs/PAY_STEP.md:49` (kept identical to base as instructed), `tools/mutations/paychain-busy-message-old.json`, `tests/pay-step.test.ts:99,140`. Owner decision.
- The 31 / 160 / 1222 status split (`CHANGELOG.md:27`) is not reproduced here; no status dump artifact was downloaded.

## Verified true

- Head SHA matches. Diff `7ff4b44..5ca7b45`: code changes are comments only in `pay-core.ts` (`:85-88`, `:214-220`) and `zc-flow.js` (`:831-836`). Other changes are test names, the `releases.json` note and timestamp, and the `_redirects` header. No payer string or behaviour changed.
- `docs/PAY_STEP.md` is identical to base (`git diff --quiet 9bbe244 5ca7b45`). No migration changed.
- Claim sentence (`MSG.claim`) at `pay-core.ts:52`. `captureSent` set at `:317`, `:367`, `:388`. `/pay/check` is a read and sets no flag (`:414`). Read routes (`softError` at `:238-244`) never produce the claim. Window routes produce it, including the catch at `:426-429`.
- Rate limit: payee confirm answers claim at `:288` after the window (allowed). Other 429s use `MSG.slow` (`:65`).
- Labels: `zc-flow.js:224` (definition), `:911` (use), `public/pay-link.js:70` (use). Pay-link `:8`, `:46`, `:53` match.
- Status harness: `tools/payfix1/status-dump.ts:165` covers `/pay/credits` only in a rate-limit loop. No `/pay/event` in the harness.
- Counts from CI logs: run 50621167607 (head): `bun test --isolate tests` 1709 pass, 0 fail, 108 files; targeted 31 pass, 0 fail, 4 files; status dump 1 pass; tsc step passes; artifact `pay-proof-50621167607` exists. Runs 50614799309 and 50615521767: 1709 / 0 and 31 / 4 files, merge commits as stated.
- Release timestamp: live https://console.corporatetambola.com/version.json reports version 0.4.17, releasedAt 2026-12-12T08:30:56.010Z, which matches `releases.json`.
- No `bun.lock` is tracked (lockfile claim correct).

## Mutation check on partner laptop (192.168.50.2)

- Folder C:\work\g3\pay1-b19 (new). Shallow fetch of pull/35/head; HEAD = 5ca7b45f99b6c4e3cd482939e91c97b8e4d00d21. bun 1.4.4. `bun install` (14 packages, no lockfile in repo; generated bun.lock deleted with the folder).
- Mutation: `zc-flow.js:833` changed to `const failWords = PAY.notNow;`, so the poll never shows the claim after a capture.
- Baseline (unmutated): `tests/payfix1-words-scan.test.ts` 7 pass / 0 fail. `tests/payfix5-round5.test.ts` 10 pass / 0 fail.
- Mutated: words-scan 5 pass / 2 fail (R3 client and R7 caught). Round5 8 pass / 2 fail (R15-2 "claim after a finished window" and R15-3 "claim after a pending pay" caught).
- Folder deleted. Each bun run finished before the next step, so no bun process of mine remains.

## Not done or not verified

- Full suite was not run on the partner laptop (only the two files above); CI is the source for the full-suite claim.
- No CI artifact contents were downloaded (`pay-proof-*`).
- Process note: an early background filesystem search over `C:\ct` listed other workspaces' folder names. I stopped it at once and opened none of them.
