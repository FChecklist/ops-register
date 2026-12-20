# PAY1-A18 audit report

- Auditor: PAY1-A18 (read-only; no separate runtime agent id was issued, so the auditor id is the reference)
- Project: corporate-console
- PR: FChecklist/corporate-console #35 (OPEN), head branch fix/payfix1-pay-timeout-wording, base claude/master-console-complete-882589 (9bbe244)
- Version under audit: 0.4.18 (NOT deployed)
- Head SHA (verified with gh pr view 35): 215503179e11e73b419c900262f0f3d0b579c436
- Code commit: 7ff4b44401a2bcaa0f85053e486498507fee2b42 (code is identical to head; 7ff4b44..head changes only .github/workflows/test.yml, CHANGELOG.md and two docs)
- Base for proof: bb19c41

## Verdict: FAIL

Seven Major findings. Each one is an untrue statement that this change adds or newly claims (CHANGELOG, code comments, PR body, releases.json). The payer-message logic itself was traced and holds (see "Verified"). The fixes are text and metadata fixes plus a rerun of CI on the real head.

## Findings

### Major

1. **CHANGELOG.md:34 (0.4.18 "Label." paragraph): untrue.** It says "Open the payment window again" appears only in the game page's waiting box and "is not on the payee page". The payee page sets that exact text: `public/pay-link.js:70` (`go.textContent = "Open the payment window again"`). The game-pack copy (`packages/game-pack/zc-flow.js:224`, shown at `:911`) is correct; the claim about the payee page is not.

2. **functions/_lib/pay-core.ts:214 and :220 (new comments): untrue cross-references.** They say "PROVEN_START, proof in CHANGELOG.md" and "Full table in CHANGELOG.md". Neither CHANGELOG.md nor docs/ contains such a proof or table (no "PROVEN", no table of start refusals). Line 221 (`PROVEN_START`) rests on that missing proof.

3. **CI provenance is not the claimed commit: CHANGELOG.md:36 and PR body lines 14-15.** The CHANGELOG says run 50614799309 measured "commit 7ff4b44"; the PR body says run 50615521767 is "on the final head" and run 50614799309 "on 7ff4b44". Both are `pull_request` runs, so `actions/checkout` built the PR merge ref. The job's own artifacts record `proof-head.txt` = `8934e6ee9540b5cb30e958726adfcdadd9184b4a` (run 50615521767) and `24b6ad6400e937035131f63a9b2f4e64f0e05f71` (run 50614799309). The numbers are real (see "Verified"); the commit attribution is not.

4. **CHANGELOG.md:32: untrue.** "`/pay/event` and `/pay/credits` are not covered by the status-diff harness." Only `/pay/event` is absent. `tools/payfix1/status-dump.ts:165` probes `POST /pay/credits` 31 times and records the row `ratelimit|credits-31st`, which is included in the 1413-row diff.

5. **PR body, line 3: untrue.** "**Base:** cl2494 (the PR base, unchanged)". There is no such ref. The real base is `claude/master-console-complete-882589` at `9bbe244a405ffaceeeb68697bb4997200d8e5e8d` (`gh pr view 35`).

6. **PR body: truncated sentences.** Ten lines end in a literal "..." mid-word (body lines 1, 2, 5, 6, 8, 10, 11, 12, 14 and 19, e.g. "...CHANGEL...", "...Targeted `payfix12-rel...", "...so none w..."). The truncation hides the commit and test details that the findings above are about. This was an earlier FAIL reason.

7. **releases.json:10 (0.4.17 entry added by this PR): untrue value.** `releasedAt` is `2026-12-12T08:09:31.142Z`. The live console (`https://console.corporatetambola.com/version.json`, version 0.4.17, commit `d8abc5f16c58`, the same commit the CHANGELOG names) reports `releasedAt` `2026-12-12T08:30:56.010Z`.

### Minor / observations (not counted as FAIL by themselves)

- m1. CHANGELOG.md:6 and releases.json:5 say "round 17"; the PR title, body and head commit say "round 18".
- m2. public/_redirects:1 header says "Version: 0.4.18 ... Date: 2026-12-11", but these forwards shipped in 0.4.17 (commit a47c931, 11 Dec). Header metadata is wrong.
- m3. functions/_lib/pay-core.ts:370-380 (`/pay/pay` branch): any unpaid answer that is not `insufficient_credits` or `price_changed` gets the claim (503), including a `review` answer at :370. The quote branch comment (pay-core.ts:352-353) says review covers non-payment reasons too. This is allowed by the letter of the rule (a start call is a capture call), but the claim can appear on a non-payment refusal. Worth a deliberate decision.
- m4. .github/workflows/test.yml:2-3 (pre-existing, not added here): "Two tests fail on the unchanged base too". The head run shows 0 fail (1709 pass), so the comment is stale.
- m5. .github/workflows/test.yml (pre-existing, inherited by pay-proof): the repo has no bun lockfile (none at base or head). Both jobs run an unlocked `bun install` ("Saved lockfile" in both run logs), so the tool versions behind the proof are not pinned.
- m6. .github/workflows/test.yml, pay-proof step "Mutation check": `for id in $MUT_IDS` and `$ids` are unquoted. The input reaches the shell via `env:` (no expression injection) and only on `workflow_dispatch`; low risk, but quote it.
- m7. docs/PAY_STEP.md: the 0.4.6 release entry was edited in place to change what the organizer reads. A historical release record should not be rewritten.

## Verified (no finding)

- **Claim sentence (`MSG.claim`, pay-core.ts:52) call sites, server.** `afterCapture("claim"|"pending"|"review")` is reached only after a capture call (`captureSent = true` at pay-core.ts:317 for the link confirm, :367 before the game start/buy call, :388 for `/pay/confirm`; `/pay/link` at :403 does not set it, which is correct), or on the window routes (`/pay/confirm`, `/pay/link/confirm`), or in the catch when `captureSent || WINDOW_PATHS` (pay-core.ts:426-429). Read routes (`/pay/quote`, `/pay/link`, `/pay/link/info`, `/pay/link/start`, `/pay/check`) return `softError(...,"read")` or `statusUnknown`, and `settle()` results on those routes are replaced (pay-core.ts:350, 353, 421-422) or ignored (`/pay/link/info`). No read route can emit the claim.
- **Client call sites.** `CLAIM`/`PAY.claim` is used only on confirm calls (`public/pay-link.js:42,45`; `zc-flow.js:808`), on pay/buy failures after the call was sent (`zc-flow.js:853,859`), and in `payCheckOnce` (`zc-flow.js:833`) only when `pay.captureIssued || pay.windowDone`. Quote, link creation, look and start fall back to `notNow` (`zc-flow.js:761` default; `pay-link.js:12` default).
- **Poll after a pending pay keeps the claim**: `zc-flow.js:768` sets `captureIssued` on pay/buy/confirm before fetch; `:833` uses it. Mutation A (below) confirms the test covers it.
- **pay-core.ts:50-51 comment** and **pay-link.js:46 comment** are accurate for the code that follows.
- **Help line**: `public/pay-link.html:22` is `hidden` by default; `pay-link.js:53` reveals it only when the page's own look fails. The "Reload this page" button reloads (`pay-link.js:53`).
- **releases.json 0.4.18 note** and **"72 hours"** removal: the note's claims ("a quote never shows it", "a failed payment window shows a status line and checks the status") match `pay-core.ts:350-353` and `pay-link.js:46`.
- **CHANGELOG line citations** (`pay-core.ts` 52, 353, 421, 426-429; `zc-flow.js` 224, 811, 833, 911; `pay-link.js` 46, 53): all accurate at the head.
- **0.4.17 claims** (new in this PR): `/terms` returns 302 to `home.corporatetambola.com/terms`, and `/privacy` returns 302 to `/terms#privacy` on the live console (checked), and `home.corporatetambola.com/terms` has `id="privacy"`. `commit d8abc5f16c58` exists and is an ancestor of base. Only the releasedAt value (Finding 7) is wrong.
- **Migrations**: `git diff 9bbe244 HEAD -- migrations` is empty.
- **No banned payer text**: no "nothing has been taken" or "nothing was taken" in payer-visible code (only in historical CHANGELOG/docs entries that quote old wording). "It works for 7 days" is removed from the toast (`ui.js`).
- **CI counts (exact head 215503179, run 50615521767; code commit run 50614799309)**: full suite 1709 pass, 0 fail, 108 files (both runs; step log); targeted four files 31 pass, 0 fail, 4 files (both runs); `tsc --noEmit` no output (pass); status dump 1413 scenarios (artifact `pay-proof-50615521767`, 1413 rows, identical to the partner re-run; see below).
- **Workflow**: top-level `permissions: contents: read`; no secrets referenced; `inputs.mutation` passed via `env:`; all three `uses:` pinned to SHAs that match tags (`actions/checkout@11d5960` = v4.4.0, `oven-sh/setup-bun@0c5077e` = v2.2.0, `actions/upload-artifact@ea165f8` = v4.6.2); `pipefail` on the tee'd steps.

## Partner laptop checks (ssh raaja@192.168.50.2; folder C:\work\g3\pay1-a18; bun 1.4.4, node 22; deleted afterwards)

- **Base proof (bb19c41)**: the four targeted files from this PR, run one at a time with `--isolate` against the base tree, must fail there.
  - `payfix5-round5`: 6 fail, 4 pass (the R15 poll rules and C5 network-failure cases).
  - `payfix1-words-scan`: 3 fail (R1, R3 client, R7).
  - `payfix12-release`: does not load (base has no `publicReleases` export).
  - `plain-errors`: 8 pass (its general rules already hold on base).
- **Head targeted, run one file at a time**: `payfix12-release` 6 pass; `plain-errors` 8 pass; `payfix5-round5` 10 pass; `payfix1-words-scan` 7 pass. Total 31 pass, 0 fail (matches CI).
- **Status harness**: head dump (1413 rows) is identical to the CI artifact (1413 of 1413 rows). Regenerating `docs/payfix1-status-diff.md` from the dumps reproduces the committed doc except its header SHA (the doc says 7ff4b44; I passed 215503179, and the code is identical). Live (d8abc5f) to head: 31 identical, 160 changed (status changed 124, error-code only 36), 1222 words-only, matching the doc. Base (bb19c41) to head: 1285 identical, 16 changed.
- **Mutations on the head** (each one edit that matched exactly once; each caught):
  - A. Poll ignores the capture flag (`zc-flow.js:833` without `captureIssued`): caught by `payfix5-round5` R15-3, and `payfix1-words-scan` R3 and R7.
  - B. Read routes send the claim (`pay-core.ts:240`, read branch of `softError`): caught by `payfix1-refusal-table` (R4, R1+R2, network-failure rows); `payfix5-round5` and `words-scan` do not catch it.
  - C. Catch always sends the claim (`pay-core.ts:428` `claimRoute = true`): caught by `payfix1-refusal-table` (network-failure, thrown-error and ownership-throw rows).
  - D. Help line visible by default (`pay-link.html:22`): caught by `payfix12-release` ("payee help line is hidden...").
- The `mutation` input of the workflow was NOT dispatched; mutations were run locally on the partner instead.
- Not run by me: full suite and tsc (CI results only, verified from the logs above).

## Not verified

- Moneypenny-side claims cited in comments (e.g. `src/gamepay.js:38,157,214,217,221,223`, the "proven" refusal table): those files are not in this repository, so they could not be checked.
- The `d8abc5f` live console `releasedAt` is taken from the public version.json; the console release history was not otherwise checked.
- Whether the payment window's "failed" event means a payment was taken (the PR itself says this is not verified).
