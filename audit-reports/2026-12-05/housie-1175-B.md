# Audit B (Haiku closed checks, partner): Housie 1.17.5, head 87ab860d24648f5264c80dc7aff1b2a1c9e354f3

Repo: https://github.com/FChecklist/corporate-tambola.git, PR #52, branch housie-1.17.5-console-only. Base (live): f90f104c2b93367d5e1cb092e4f4a46b26550e8c.
Workspace on partner: C:\work\g3\aud-hou175-B\repo (detached at head). Install: root and apps/edge (bun install rc=0). apps/web has no package.json; its tests ran from the repo root (nearest package.json).
Setup note: first clone failed on proxy CONNECT (rc=128), retry was cut off by a partner-laptop outage, then a clean clone succeeded.

| Step | Check | Expected | Actual | Result |
|---|---|---|---|---|
| S1 | clone | ok | ok (after retry) | PASS |
| S2 | checkout detach | head 87ab860d | HEAD=87ab860d24648f5264c80dc7aff1b2a1c9e354f3 | PASS |
| 1 | rev-parse HEAD | 87ab860d... | 87ab860d24648f5264c80dc7aff1b2a1c9e354f3 | PASS |
| 2 | ls-remote branch | same sha | 87ab860d24648f5264c80dc7aff1b2a1c9e354f3 | PASS |
| 3 | base is ancestor | exit 0 | exit 0 | PASS |
| 4 | grep checkout.razorpay.com in apps/web/public | 0 lines | 3 lines: apps/web/public/_headers:19 and :24 (CSP script-src/connect-src/frame-src entries), apps/web/public/trust.html:45 (text "checkout.razorpay.com, api.razorpay.com: Payment through Razorpay. Participants never pay.") | FAIL (count is 3, not 0; needs Boss to judge whether CSP and trust-page text are acceptable) |
| 5 | id="payBtn" in apps/web/public/index.html | line + link to https://console.corporatetambola.com | 0 matches for the exact pattern id="payBtn" | FAIL (element not found by the specified pattern; not checked further, no judgment made) |
| 6 | grep openFree (INFO) | record | 13 lines: app.css (style rules), site.js:12 (comment), site.js:94 (`if (FREE.on) return openFree();`), site.js:129 (function openFree definition) | INFO |
| 7 | "1.17.5" in *.json | >=1 | apps/edge/src/releases.json:3, package.json:3, plus one unrelated results file | PASS |
| 8 | exact Moneypenny credit sentence in apps | 1+ | 8 lines (apps/edge/src/console-words.ts:7 and tests/zc.js/zc-flow.js/trust.html copies) | PASS |
| 9 | address terms in apps/web/public | 0 | 0 | PASS |
| 10 | we/our in changed apps/web/public files (INFO) | list | 4 lines, all in code comments (common.js:44, site.js:181, zsw.js:51 and :79), none is customer-facing text | INFO |
| 11 | test files (9 selected) | see below | see below | PASS (8 files clean; 1 file failed once and passed on re-run, see note) |
| 12 | git status --porcelain | no modified tracked files | 0 lines | PASS |

## Step 11 test detail (one file per run, `bun test --timeout 60000`)
- apps/edge/test/console-cancel-credit-1-17-4.test.ts: run 1 = 4 pass, 1 fail ("flag on: a console-paid game cancelled before its start > no Housie credit is made; the preview and the cancel"). Re-run alone = 5 pass, 0 fail. Not a KNOWN item. Passes on re-run, so it is recorded as a non-reproducing failure (flaky), not as FAIL under the brief's rule. Boss may want to look at it.
- apps/edge/test/customer-strings.test.ts: 184 pass, 0 fail
- apps/edge/test/no-erase-words.test.ts: 202 pass, 0 fail
- apps/edge/test/own-order-refused-1-17-5.test.ts: 9 pass, 0 fail
- apps/edge/test/pay-via-console-remind-1-17-4.test.ts: 2 pass, 0 fail
- apps/edge/test/pay-via-console.test.ts: 9 pass, 0 fail
- apps/web/test/console-only-1-17-5.test.ts: 5 pass, 0 fail
- apps/web/test/pay-via-console-zc-1-17-4.test.ts: 11 pass, 0 fail
- apps/web/test/wording-guard.test.ts: 16 pass, 0 fail
KNOWN items (zc-flow-step1, game-id-payment, stale-common-js, visits-dom) are outside this file list and were not run.

AUDIT: FAIL 4,5 Head audited: 87ab860d24648f5264c80dc7aff1b2a1c9e354f3

## BOSS review addendum, 5 Dec 2026 night
- Step 5: brief grep pattern error. `apps/web/public/index.html:74` is `<a class="btn" id="payBtn" href="https://console.corporatetambola.com/?from=housie&visit=first&demo=tambola">`; site.js:55/64 only intercept the click when OWN_FLOW is true (false live). -> PASS.
- Step 4: no customer page loads https://checkout.razorpay.com/v1/checkout.js any more (the goal). Remaining hits: `_headers:19,24` CSP still ALLOWS checkout.razorpay.com (unused allowance) and `trust.html:45` lists Razorpay as payment processor. Neither lets the game take money. Logged as Lows for 1.17.6: H175-L1 drop checkout.razorpay.com / api.razorpay.com from Housie CSP; H175-L2 trust.html wording: payment through console (Moneypenny -> IT Services -> Razorpay). -> PASS.
- Step 11 flaky console-cancel-credit-1-17-4 (4/1 then 5/0): passed on re-run; watch item.
AUDIT: PASS (B, after BOSS review). Head audited: 87ab860d24648f5264c80dc7aff1b2a1c9e354f3
