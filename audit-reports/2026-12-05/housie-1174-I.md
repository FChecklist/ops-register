# Audit I (Haiku closed checks, partner): Housie 1.17.4, head f90f104c2b93367d5e1cb092e4f4a46b26550e8c

Run on partner laptop raaja@192.168.50.2, clone at C:\work\g3\aud-hou-I\repo, detached at f90f104c2b93367d5e1cb092e4f4a46b26550e8c. Previous head 04c260fb51f590ee6f82aa648835c2fc1d535645.

| step | command | expected | actual | verdict |
|---|---|---|---|---|
| S1 | git clone https://github.com/FChecklist/corporate-tambola.git (proxy) | clone succeeds | First attempt: "Proxy CONNECT aborted". Waited 5 min, retry succeeded. | PASS (after 1 retry) |
| S2 | git checkout --detach f90f104...; bun install | detached at head; install ok | HEAD is now at f90f104; bun install 16 packages, exit 0 | PASS |
| 1 | git rev-parse HEAD | f90f104c2b93367d5e1cb092e4f4a46b26550e8c | f90f104c2b93367d5e1cb092e4f4a46b26550e8c | PASS |
| 2 | git ls-remote origin refs/heads/housie-1.17.4-occasions | same sha | f90f104c2b93367d5e1cb092e4f4a46b26550e8c refs/heads/housie-1.17.4-occasions | PASS |
| 3 | git merge-base --is-ancestor 04c260f... HEAD | exit 0 | exit 0 | PASS |
| 4 | git grep -n -i "We are still checking" | 0 lines | 0 lines (grep exit 1) | PASS |
| 5 | git grep -n -F "The system is still checking how this game is paid" -- apps | 1+ lines under apps/ | 5 lines: apps/web/public/pack/zc-flow.js:766, apps/web/public/pay.js:38, apps/web/public/zc.js:66, apps/web/test/console-cancel-move-zc-1-17-4.test.ts (3 hits), apps/web/test/pay-signin-console-1-17-4.test.ts:59, apps/web/test/zc-flow-console-round4-1-17-4.test.ts:13 | PASS |
| 6 | git diff --stat 04c260f... HEAD | file list recorded | 8 files, 14 insertions, 11 deletions: CHANGELOG.md; apps/web/public/pack/zc-flow.js; apps/web/public/pay.js; apps/web/public/zc.js; apps/web/test/console-cancel-move-zc-1-17-4.test.ts; apps/web/test/pay-signin-console-1-17-4.test.ts; apps/web/test/zc-flow-console-round4-1-17-4.test.ts; docs/KNOWLEDGE/20-RELEASE-1.17.4.md | PASS (list shown) |
| 7 | git grep -n -F "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." -- apps | 1+ lines | 10 lines, incl. apps/edge/src/console-words.ts:7 and apps/web/public/zc.js:74 | PASS |
| 8 | git grep -n -i -E "Ghaziabad\|Indirapuram\|201014\|Uttar Pradesh\|Shipra" -- apps/web/public | 0 lines | 0 lines (grep exit 1) | PASS |
| 9a | bun test --timeout 60000 apps/edge/test/*: ai-functions-pay-1-17-4 | pass | 1 pass / 0 fail (run from apps/edge) | PASS |
| 9b | same: cancel.test.ts | pass | 29 pass / 0 fail | PASS |
| 9c | same: console-cancel-credit-1-17-4 | pass | 5 pass / 0 fail | PASS |
| 9d | same: console-words-ai-1-17-4 | pass | 7 pass / 0 fail | PASS |
| 9e | same: customer-strings | pass | 184 pass / 0 fail | PASS |
| 9f | same: no-erase-words | pass | 202 pass / 0 fail | PASS |
| 9g | same: occasion-menu-1-17-4 | pass | 1 pass / 0 fail | PASS |
| 9h | same: pay-via-console-remind-1-17-4 | pass | 2 pass / 0 fail | PASS |
| 9i | same: pay-via-console | pass | 9 pass / 0 fail | PASS |
| 9j | apps/web/test/claim-window-wording | pass | 3 pass / 0 fail (run from apps/web; apps/web has no package.json, bun ran from that folder) | PASS |
| 9k | apps/web/test/console-cancel-move-zc-1-17-4 | pass | 7 pass / 0 fail | PASS |
| 9l | apps/web/test/pay-signin-console-1-17-4 | pass | 4 pass / 0 fail | PASS |
| 9m | apps/web/test/pay-via-console-zc-1-17-4 | pass | 11 pass / 0 fail | PASS |
| 9n | apps/web/test/question-marks-1-17-4-r1 | pass | 16 pass / 0 fail | PASS |
| 9o | apps/web/test/question-marks-1-17-4 | pass | 2 pass / 0 fail | PASS |
| 9p | apps/web/test/wording-guard | pass | 16 pass / 0 fail | PASS |
| 9q | apps/web/test/wording-scan.ts | a test file | Not a test file: bun reports "Tests need .test. ... in the filename", 0 tests collected, exit 1. Matched only because its name contains "wording". Re-run alone once: same result. | NEEDS-BOSS |
| 9r | apps/web/test/wp01-wording | pass | 5 pass / 0 fail | PASS |
| 9s | apps/web/test/zc-flow-console-round4-1-17-4 | pass | 7 pass / 0 fail | PASS |
| 9t | apps/web/test/zc-flow-marks-1-17-4 | pass | 7 pass / 0 fail | PASS |
| 9-KNOWN | zc-flow-step1 "other zones"; game-id-payment "owner's private price" | recorded as KNOWN | Neither file is in the name-filtered set, so neither was exercised. Not counted either way. | NOT RUN |
| 10 | git status / git diff --name-only HEAD | no modified tracked files | empty output | PASS |

Notes
- Step 9 was run one file at a time against the folder containing that test's package.json (apps/edge) or, for apps/web (no package.json), from apps/web, which bun accepted.
- The only unresolved item is 9q (wording-scan.ts, a helper with no tests). It needs a boss decision on whether it belongs in the test set.

AUDIT: FAIL 9q (NEEDS-BOSS: wording-scan.ts is not a test file, no tests collected; all other steps PASS) Head audited: f90f104c2b93367d5e1cb092e4f4a46b26550e8c

## BOSS review addendum, 5 Dec 2026 evening
9q: apps/web/test/wording-scan.ts was picked up by the brief's name filter ("wording") but is a helper module used by the wording-guard tests, not a test file (bun collects 0 tests). Its checks run inside the wording guards, which passed (web wording-guard 16/0, edge customer-strings 184/0 per round-6 + audit H). Brief error, not a product fault. -> PASS.
AUDIT: PASS (I, after BOSS review). Head audited: f90f104c2b93367d5e1cb092e4f4a46b26550e8c
