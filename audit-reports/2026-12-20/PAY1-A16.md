# PAY1-A16 audit report

- Project: corporate-console, FChecklist/corporate-console PR 35, version 0.4.18
- Agent id: not provided in the brief (launcher to fill in)
- Audited head SHA: 232bf638da05bbddf57e77a09ddbd9605f5e5944 (verified with git rev-parse; PR 35 head matches)
- Code commit: 4ede570b032c1a85b5617187d5ebd0e7a4b0c82f (ancestor of head, verified)
- Proof base: bb19c41 (exists, verified)
- Machine: RAM free 0.51 to 0.53 GB (threshold 0.40); C: free 2.83 GB (threshold 1.5). Lock /c/ct/bun-lock taken and released by me. Work clone /c/ct/pay1-a16 deleted; node_modules was a junction to a sibling clone, removed by link only.

## Verdict: FAIL

One Major finding (rule: any Major = FAIL). Tests, proofs and the generated docs are otherwise consistent with the claims.

## Findings

### Major

**M-1. The payee page adds an always-visible availability claim.** `public/pay-link.html:22`
The help line now reads "Something not working? The payment page is not available just now. If it still does not work, write to hello@corporatetambola.com." It is static HTML, shown in the normal state where the page works, and it asserts unavailability that the page never checks. Live 0.4.17 said "Something not working? Press Try again, or ask the person who sent you this link for a new one..." Judgment: the line is untrue in the normal state and was added by this change, so it is Major under the brief's rule. It is not a money claim. The CHANGELOG and PR body describe it accurately but do not flag it as a claim.

### Minor

**m-1. CHANGELOG 0.4.18 table row is ambiguous about the buy frame.** The row "client: status poll after a quote, the buy frame, or a pending start" lists the buy frame among no-claim triggers. A buy call sets `pay.captureIssued` (`packages/game-pack/zc-flow.js:768`), so a poll failure after a buy frame shows the claim. The claim is permitted there, so this is wording, not an untrue claim.

**m-2. CHANGELOG plain words say "in that request" for a client-side rule.** The poll rule uses per-page state (`zc-flow.js:768`, `zc-flow.js:833`), not the server request. Wording only.

## Checks performed and results

- Head and base: SHAs verified. PR 35 head and base match the brief.
- Targeted round-16 tests on head (`payfix5-round5`, `payfix1-words-scan`): 17 pass, 0 fail.
- Full suite on head: `bun test --isolate tests`, bun 1.3.14: 1708 pass, 0 fail, 108 files. Matches the claim.
- `tsc --noEmit -p tsconfig.json`: exit 0.
- Base proof, four files as in the PR (refusal-table, words-scan, round5, release) on bb19c41 sources: 15 pass, 16 fail over 31 tests. Matches the PR. The release file fails to load there (`SyntaxError: Export named 'publicReleases' not found`). My earlier two-file run (8/9) was partial; the four-file run is the correct proof.
- Mutations on `packages/game-pack/zc-flow.js` (each restored; tree clean afterwards):
  - M1, poll falls back to windowDone only: 3 tests fail (R3 client, R7, R15-3). This matches the PR's mutation G.
  - M2, window guard removed (poll always claims): 6 tests fail.
  - M3, capture line dropped (`captureIssued = true` removed): 2 tests fail (R7, R15-3).
- Prior-round failure (1), real pending path: `payClick("pay")` sets captureIssued at send time (`zc-flow.js:768`), the pending answer keeps the claim, and a refused poll keeps it (`zc-flow.js:833`). R15-3 passes on head and fails on M1 and M3. Fixed.
- Prior-round failure (2), CHANGELOG errors: verified fixed. `/pay/buy` 402 is only on `/pay/pay` (`pay-core.ts:375-376`). The no-pack quote is 404 `no_pack` (`pay-core.ts:355`, `ownWords("no_pack_covers")` returns code `no_pack`). The failed-quote words match.
- Docs regenerated at code commit 4ede570b032c:
  - `docs/payfix1-wording-diff.md` is byte-identical to the committed file.
  - `docs/payfix1-status-diff.md` (live d8abc5f16c58 dump vs head dump, 1413 scenarios) is byte-identical to the committed file.
- Claims spot-checked and true: the claim sentence only on capture or window routes (`pay-core.ts:81-84, 243, 302, 320, 370, 377, 380, 391`); quote, link create, look, start and check never send it (`pay-core.ts:339-357, 396-406, 414-424`); `settle()` results on quote and check are replaced by the status words (`pay-core.ts:349-351, 422`); the link-info settle result is discarded (`pay-core.ts:298`); `PAY_FAILED` now ends "Please ask for help" (`public/core/errors.js:16`); organizer-link fallback and toast match (`public/screens/ui.js:80-82`); csrf wording matches (`pay-core.ts:60`); the 30-second timeouts exist at head and not in live; the removed "Nothing has been taken" and "nothing has been taken from you" texts are in live (`d8abc5f16c58:packages/game-pack/zc-flow.js:226-227`, `d8abc5f16c58:public/pay-link.js:5,12`) and absent at head; `docs/PAYMENTS.md` is unchanged since base; CI pins bun 1.4.4 (`.github/workflows/test.yml:19`), and the CHANGELOG correctly marks this UNVERIFIED.
- Not done exhaustively: a sentence-by-sentence pass over the whole CHANGELOG 0.4.18 and PR body. I checked the claims above and the status and wording tables; the rest of the text was not independently re-verified.

## Hostile table of payer-visible claim sites

| Site | Words | Capture or window before it? | Result |
|---|---|---|---|
| `pay-core.ts:81-84` `afterCapture` (pending, review, claim) | claim | yes (start, confirm, link confirm) | PASS |
| `pay-core.ts:243` `softError` route "start" or "window" | claim | yes | PASS |
| `pay-core.ts:370, 377, 380` start answers | claim | start call was sent | PASS |
| `pay-core.ts:302` link not open on confirm | claim | window finished | PASS |
| `pay-core.ts:349, 422` settle results on quote and check | status words | n/a (replaced) | PASS |
| `pay-core.ts:298` settle on link info | none (discarded) | n/a | PASS |
| `pay-core.ts:353-355` quote review and no-pack | status or no_pack words | n/a | PASS |
| `pay-core.ts:428-429` catch | claim only if captureSent or window route | yes | PASS |
| `zc-flow.js:833` poll failure | claim if captureIssued or windowDone | yes | PASS |
| `zc-flow.js:849-859` pay and buy failure | claim (failText or server message) | start sent | PASS |
| `zc-flow.js:808` window confirm failure | claim | window finished | PASS |
| `zc-flow.js:790` quote failure | server message, never claim | n/a | PASS |
| `zc-flow.js:862` link create failure | notNow | none | PASS |
| `pay-link.js:42, 45` confirm failure and pending | claim | window finished | PASS |
| `pay-link.js:53, 72` info or start failure | server message or notNow | none | PASS |
| `pay-link.html:22` help line | "The payment page is not available just now" | none, always shown | FAIL (M-1) |
| `errors.js:16`, `ui.js:80` fallback texts | "Please ask for help" | none | PASS |

## Files touched and cleanup

- No GitHub writes. PR 35 was read only (`get`).
- Temp outputs in `/c/ct` deleted. Work clone `/c/ct/pay1-a16` deleted. Junction removed; sibling `/c/ct/aud-console-a2/node_modules` intact.
- The bun lock `/c/ct/bun-lock` was taken by me and released.
