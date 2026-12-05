# Housie 1.17.4 fix round 6 - builder report (5 Dec 2026)

- Repo: FChecklist/corporate-tambola, branch `housie-1.17.4-occasions`.
- Base head: 04c260fb51f590ee6f82aa648835c2fc1d535645.
- New head: **f90f104c2b93367d5e1cb092e4f4a46b26550e8c** (pushed, normal push, no PR, no deploy).
- Version stays 1.17.4.
- Fixes audit F, finding F1 (PAY_TRY "we" wording).

## Change
- Old: "We are still checking how this game is paid. Please try again in a moment."
- New: "The system is still checking how this game is paid. Please try again in a moment."
- Nothing else changed: no prices, seller, brand text, flags or behaviour.

## Files changed (8)
- apps/web/public/zc.js (PAY_TRY)
- apps/web/public/pack/zc-flow.js (PAY_TRY)
- apps/web/public/pay.js (PAY_TRY)
- apps/web/test/console-cancel-move-zc-1-17-4.test.ts (TRY and 3 waitFor patterns)
- apps/web/test/pay-signin-console-1-17-4.test.ts (1 waitFor pattern)
- apps/web/test/zc-flow-console-round4-1-17-4.test.ts (TRY)
- CHANGELOG.md (E8 text, plus "Fix round 6" note)
- docs/KNOWLEDGE/20-RELEASE-1.17.4.md (E8 text, plus "fix round 6" note)

## Checks
- `git grep -n -i "We are still checking"` returns nothing.
- The added lines have no we/our/us hits.
- Note, not changed: the zc-flow.js hash in pack/MANIFEST.json (09cd48...) did not match the file at 04c260f either. It was already stale before this round. It is left as is, per the "keep everything else identical" brief.

## Tests (machine=partner, C:\work\g3\b-hou6\repo, clone at f90f104, run one file at a time)
| File | Pass | Fail |
|---|---|---|
| apps/edge/test/customer-strings.test.ts | 184 | 0 |
| apps/edge/test/no-erase-words.test.ts | 202 | 0 |
| apps/web/test/wording-guard.test.ts | 16 | 0 |
| apps/edge/test/ai-functions-pay-1-17-4.test.ts | 1 | 0 |
| apps/edge/test/ai-paylink.test.ts | 5 | 0 |
| apps/edge/test/console-cancel-credit-1-17-4.test.ts | 5 | 0 |
| apps/edge/test/console-words-ai-1-17-4.test.ts | 7 | 0 |
| apps/edge/test/double-pay.test.ts | 5 | 0 |
| apps/edge/test/game-id-payment.test.ts | 3 | 1 (pre-existing, see below) |
| apps/edge/test/no-participant-payment.test.ts | 4 | 0 |
| apps/edge/test/occasion-menu-1-17-4.test.ts | 1 | 0 |
| apps/edge/test/pay-via-console-remind-1-17-4.test.ts | 2 | 0 |
| apps/edge/test/pay-via-console.test.ts | 9 | 0 |
| apps/edge/test/pay.test.ts | 59 | 0 |
| apps/edge/test/payfirst-price.test.ts | 3 | 0 |
| apps/edge/test/payfirst.test.ts | 27 | 0 |
| apps/edge/test/paylink.test.ts | 19 | 0 |
| apps/edge/test/paypages.test.ts | 5 | 0 |
| apps/web/test/claim-window-wording.test.ts | 3 | 0 |
| apps/web/test/console-cancel-move-zc-1-17-4.test.ts | 7 | 0 |
| apps/web/test/pay-country.test.ts | 13 | 0 |
| apps/web/test/pay-persist.test.ts | 6 | 0 |
| apps/web/test/pay-signin-console-1-17-4.test.ts | 4 | 0 |
| apps/web/test/pay-via-console-zc-1-17-4.test.ts | 11 | 0 |
| apps/web/test/question-marks-1-17-4-r1.test.ts | 16 | 0 |
| apps/web/test/question-marks-1-17-4.test.ts | 2 | 0 |
| apps/web/test/wp01-wording.test.ts | 5 | 0 |
| apps/web/test/zc-flow-console-round4-1-17-4.test.ts | 7 | 0 |
| apps/web/test/zc-flow-marks-1-17-4.test.ts | 7 | 0 |

**About the game-id-payment failure:**
- The failing case is "a game with the owner's private price: still just the game ID ..." (expected 200, received 400).
- It fails the same way with the round-5 files (04c260f `apps/` checked out on the partner).
- So it is not caused by this round. It is not in the known-failure list in the brief, so the auditor should look at it.

The known zc-flow-step1 "other zones" failure was not in this run's file list.

## Falsify (machine=partner)
- I put "We are still checking ..." back in apps/web/public/pay.js and ran customer-strings: **RED**, 183 pass / 1 fail on `apps/web/public/pay.js`.
- I reverted with `git checkout -- apps/web/public/pay.js` (tree clean) and ran it again: 184 pass / 0 fail.
