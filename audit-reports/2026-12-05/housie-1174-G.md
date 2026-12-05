# Audit G (Haiku closed checks, run on partner laptop): Housie 1.17.4, head 04c260fb51f590ee6f82aa648835c2fc1d535645

Run location: partner laptop, `C:\work\g3\aud-hou-G\repo` (detached checkout). Nothing edited, committed, pushed, or deployed in the product repo.

| step | command | expected | actual | PASS/FAIL/KNOWN/NEEDS-BOSS |
|---|---|---|---|---|
| S1 | `git clone https://github.com/FChecklist/corporate-tambola.git` (proxy 127.0.0.1:3128) | clone succeeds | 1st attempt: `fatal: unable to access ... Proxy CONNECT aborted`. Waited 5 min, retry succeeded | PASS |
| S2 | `git checkout --detach 04c260f...` then `bun install` | HEAD = 04c260f, install exit 0 | HEAD=04c260fb51f590ee6f82aa648835c2fc1d535645; `bun install` 16 packages, exit 0 | PASS |
| 1 | `git rev-parse HEAD` | 04c260fb51f590ee6f82aa648835c2fc1d535645 | 04c260fb51f590ee6f82aa648835c2fc1d535645 | PASS |
| 2 | `git ls-remote origin refs/heads/housie-1.17.4-occasions` | same sha | 04c260fb51f590ee6f82aa648835c2fc1d535645 refs/heads/housie-1.17.4-occasions | PASS |
| 3 | `git grep -n "1.17.4" -- "*.json"` | a version file shows 1.17.4 | `apps/edge/src/releases.json:3` and `package.json:3` both `"version": "1.17.4"` | PASS |
| 4 | `git merge-base --is-ancestor 1da911a HEAD; echo $LASTEXITCODE` | 0 | 0 | PASS |
| 5 | `git grep -n -F "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day."` | 1 or more lines | 10+ lines, incl. `apps/edge/src/console-words.ts:7`, `apps/web/public/zc.js:74` (CON_CREDIT), `apps/web/public/trust.html:24`, tests | PASS |
| 6 | `git grep -n -i -e "games credit" -e "within 365 days of payment" -- pages src public` | 0 lines | Root has no `pages`/`src`/`public` paths, so first run was hollow. Re-run over `apps`: 1 line, `apps/web/public/terms.html:54`, section 2.3 "A paid game can be moved to any date within 365 days of payment, at no extra charge." | **FAIL** (any line = FAIL per brief; the hit is a move-policy sentence, not the refund sentence. Owner/BOSS to decide whether this wording is the old one) |
| 7 | `git grep -n -i -E "Ghaziabad\|Indirapuram\|201014\|Uttar Pradesh\|Shipra" -- pages src public` | 0 lines | Path mismatch as in step 6. Re-run over `apps`: 0 lines | PASS |
| 8 | `git grep -n -E "\bRs\.? ?[0-9]" -- pages/public` | 0 lines | `pages/public` does not exist, so first run was hollow. Re-run over `apps/web/public`: 4 lines, all JS code comments, none rendered customer text: `z.js:295`, `zc.js:132`, `zc.js:511`, `zc.js:968` | **FAIL** (literal: any line = FAIL. Hits are code comments only; no customer-visible "Rs" found in this grep) |
| 9 | `git diff --name-only 1da911a HEAD -- tests` | test files listed, each run | Empty: this repo has no changed files under `tests/`. Equivalent scope run over `apps/`: changed test files = 6 (`apps/edge/test/console-cancel-credit-1-17-4`, `console-words-ai-1-17-4`; `apps/web/test/console-cancel-move-zc-1-17-4`, `pay-signin-console-1-17-4`, `tickets-three-flow`, `zc-flow-console-round4-1-17-4`), plus 16 name-matched files | **NEEDS-BOSS** (scope mismatch: literal step is empty. Equivalent `apps/` run, each file run alone, all green except KNOWN below) |
| 9a | `bun test --timeout 60000 <file>` per file (22 files, apps/*/test) | all pass | 21 files all pass, 0 fail (e.g. console-cancel-credit 5/5, console-words-ai 7/7, pay-via-console-zc 11/11, wording-guard 16/16, question-marks-1-17-4-r1 16/16). `apps/web/test/zc-flow-step1.test.ts`: 5 pass, 1 fail = "the same moment is shown on the clocks of other zones", failed again alone | KNOWN (zc-flow-step1 "other zones" only) |
| 10 | `git status --porcelain` | no modified tracked files | no modified tracked files (only untracked `??` lines filtered) | PASS |

Notes:
- Step 3 also shows `apps/web/public/pack/MANIFEST.json` mentions 1.17.4 in its `local` text. Not used as the version check.
- Steps 6 and 8 were first run against paths that do not exist in this repo (`pages`, `src`, `pages/public`), which gave hollow zero counts. They were re-run over `apps/` and the real hits are recorded above.

AUDIT: FAIL 6, 8, 9 Head audited: 04c260fb51f590ee6f82aa648835c2fc1d535645

## BOSS review addendum, 5 Dec 2026 evening
The three FAILs are brief errors (the BOSS brief named paths `pages`, `src`, `tests` that this repo does not use; tests and pages live under `apps/`). Re-run results above, over `apps/`, decide:
- Step 9: 21 of 22 changed/name-matched test files pass, each run alone, on the partner laptop. The only failure is zc-flow-step1 "other zones", KNOWN pre-existing (also fails on live 1.17.3). -> PASS.
- Step 8: the 4 "Rs" hits are JS code comments (z.js:295, zc.js:132/511/968), not customer-visible text. -> PASS.
- Step 6: terms.html:54 s2.3 "A paid game can be moved to any date within 365 days of payment" is the MOVE (reschedule) policy, not the refund/cancel sentence. It does not contradict the owner refund SOP (cancel -> Moneypenny Credits valid 365 days from cancellation). BOSS keeps it; listed for owner review; register audit B "refund wording differs (housie)" row to be re-checked against the live refund sentence after deploy. -> PASS.
AUDIT: PASS (G, after BOSS review of brief errors). Head audited: 04c260fb51f590ee6f82aa648835c2fc1d535645
