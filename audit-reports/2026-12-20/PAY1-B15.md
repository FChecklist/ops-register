# PAY1-B15 audit report

- Auditor: PAY1-B15 (independent, read-only; no edits, merges, deploys or GitHub comments)
- Project: corporate-console, FChecklist/corporate-console PR 35 ("PAY-FIX-1 round 15", console 0.4.18)
- Head SHA audited: 5da94beeb6bcba592c749cc6f812f282818c5c1c (confirmed with `git rev-parse` on `refs/pull/35/head`)
- Base: 9bbe244a405ffaceeeb68697bb4997200d8e5e8d

## Verdict: FAIL

Two Major findings (untrue statements in CHANGELOG.md). Under the audit rule, any Major means FAIL.

## Findings by severity

### Major

**M1. CHANGELOG.md:45 states a wrong status for `/pay/buy`.**
The row "POST /pay/pay, POST /pay/buy (game start)" says a start answer with reason `insufficient_credits` gives 402 "You need a few more credits for this game." on both routes. The code returns that 402 only on `/pay/pay`: `functions/_lib/pay-core.ts:374-376`. `/pay/buy` falls through to the buy frame or the claim words (`pay-core.ts:377-380`). The head status dump scenario `variant|buy-reason-insufficient` returns 503 `busy` with the claim words, not 402. The changelog row is untrue for `/pay/buy`.

**M2. CHANGELOG.md:63 names the wrong error code for the no-pack quote.**
It says a quote with no pack is now "404 `no_pack_covers`". The code returns `no_pack` (`functions/_lib/pay-core.ts:226`). The status dump agrees (`code|quote|no_pack_covers` gives 404 `no_pack`), and CHANGELOG.md:75 and `docs/payfix1-status-diff.md` also say `no_pack`. The changelog contradicts itself and is untrue at line 63.

### Minor (fix in the next round; not counted toward the verdict on their own)

**m1. CHANGELOG.md:8, "In plain words", second-last sentence.** It says "A quote whose status cannot be read shows 'The game's status cannot be shown just now...'". A quote whose Moneypenny call fails shows "Payment is not available just now. The game stays as it is." (`pay-core.ts:428-429`, read route). Only the review and paid-but-not-yet-told states show the status words. Read literally, the sentence is untrue. Reword it to say "review or not yet told".

**m2. Client wording on a network failure of a capture-capable call.** `public/pay-link.js:14-15` and `packages/game-pack/zc-flow.js` (`payCall`, failText `PAY.claim` on `/pay/pay`, `/pay/buy`, `/pay/link/confirm`) show the claim sentence when the request never reached the server. The client did send a capture-capable call, so this fits "a capture call was issued". Accepted, but the owner should know it is an interpretation.

**m3. Pre-existing, not added by this PR (PR residual P2).** After a finished payment window, `/pay/confirm` and `/pay/check` can answer 403 "The size of this game has changed. Please open your game again to see the new price." (`pay-core.ts` ownership check `mine`). That reads as an invitation to reopen and pay again, with no claim sentence. Unchanged from live 0.4.17.

**m4. No lockfile tracked.** `git ls-files` shows no `bun.lock`. CI pins bun 1.4.4 (`.github/workflows/test.yml:19`); this audit ran bun 1.3.14 (the PR body says the same). Not payer-visible.

**m5. No VERSION file.** The registry rules name a `VERSION` file, and this repo has none. Version lives in `package.json` (0.4.18) and `releases.json` (0.4.18, `releasedAt: null`), which agree.

## Checks that passed

- **Head SHA:** `5da94beeb6bcba592c749cc6f812f282818c5c1c` matches the required head.
- **Full suite (on the head):** `bun test --isolate tests`, bun 1.3.14: **1707 pass, 0 fail, 108 files, exit 0**. No timing flake (R13) appeared in this run. The PR body's "1707 pass" is correct.
- **Type check:** `tsc --noEmit -p tsconfig.json`, exit 0.
- **PR body numbers:** new test files have 13 (refusal table), 7 (words scan) and 5 (release) tests, as stated. The fixture has 118 codes, as stated. The status scenarios are 1413 in total; 31 identical, 160 status or code changes (124 status + 36 code only), 1222 words only, as stated.
- **Generated docs (d):** `docs/payfix1-wording-diff.md` and `docs/payfix1-status-diff.md` were regenerated from their generators (`tools/payfix1/wording-diff.mjs`, `status-diff.mjs`) with fresh dumps (head tree, and live tree `d8abc5f16c58` with the same fixture copied in). Both match the committed files byte for byte.
- **Claim rule (a) in the harness:** the claim sentence appears only on the start routes (`/pay/pay`, `/pay/buy`) after the start call was sent, on the window routes (`/pay/confirm`, `/pay/link/confirm`), and on the payee-confirm rate limit (a window route). It appears zero times on quote, link create, link info and start, `/pay/check`, or the status poll before a window has finished. `/pay/check` never produces the claim (`pay-core.ts:421-422`). It has no `/pay/status` route.
- **No "nothing taken" wording in payer-visible code (b):** a search of the tree (excluding tests and docs) finds no "nothing has been taken", "not charged", "no money" or similar. The only hits are removed-side lines in `docs/payfix1-wording-diff.md` and historical CHANGELOG entries. The old "nothing has been taken" sentence in `docs/PAY_STEP.md` was removed by this PR.
- **PROVEN_START codes:** read `src/gamepay.js` at MoneyPenny commit 27eeccd (read-only `gh api`). `no_item` (line 38, `catalogueItem`), `price_changed` (214) and `account_frozen` (217) come before any write. `ensureAccount` (221) runs before `game_ref_used` (223). `trySettle` returns `stayOpen` on `insufficient_credits` (110) before any capture, and `no_pack_covers` (157) comes later. The PR's "no capture before refusal" argument holds for these five codes.
- **Release state:** `releases.json` 0.4.18 has `releasedAt: null`, so the build keeps reporting 0.4.17 until the deploy stamp. Consistent with the PR text (not run as a build).

## Not verified

- The six mutation checks (A to F) in the PR body were not re-run.
- Live 0.4.17 behaviour comes only from the harness, not a live system.
- MoneyPenny live triggers, keys, FX minute, and the other-repo copies (R6) are outside this repo.
- The base proof on bb19c41 was not re-run.

## Machine notes

- Start: free RAM 0.49 GB, free C: 3.12 GB (both above the floors).
- The first `/c/ct/bun-lock` (created 12:47) was younger than 45 minutes, so I waited. Another holder re-took it at 13:16. I took the lock with a plain `mkdir` at 13:37:13, ran `bun install`, `tsc`, the suite and the two dumps, and released it afterwards.
- The work dir `/c/ct/pay1-b15` and the live-tree copy were removed after the run.
