# Corporate Lucky Draw 1.6.3 - audit B (closed checks)

Repo: FChecklist/corporate-luckydraw, PR #19
Head audited: b08c56e5aa04e9e221e727d5ecb83a50fe4475d4
Checkout: local clone of C:/work/ld163 at C:\ct\aud-ld163-b2 (GitHub clone unreachable, network timeout). No code changed.

| Step | Answer | Proof |
|---|---|---|
| 1. cb2101d is an ancestor of HEAD | YES | `git merge-base --is-ancestor cb2101d HEAD` exit code 0 |
| 2. `git diff cb2101d..HEAD --stat` touches only pay-flag, pay-with-credit, status route, version files, tests | NO | 39 files. In scope: `apps/edge/src/pay-flag.ts`, `apps/edge/src/credit.ts` (pay-with-credit), `apps/edge/src/pay.ts` (status route and own-order guards), version files, tests. Out of scope: `apps/edge/src/console-adapter.ts` (payOff now uses isOne), `apps/edge/src/console-origin.ts` (goLiveState now uses isOne). Version-footer edits also touch `site-shell.gen.ts` and 29 `apps/web/public/*.html` pages. |
| 3. `apps/edge/src/pay-flag.ts` exists; only exact "1" counts as on | YES | `export const isOne = (v: unknown): boolean => v === "1";`. Caveat: the route gate `ownPayClosed(env)` closes for any value except unset, "" or "0", so odd values also close pay (fail closed, as the file's comment states). |
| 4. pay-with-credit refuses 410 when the console takes payment, including with console keys missing | YES | `apps/edge/src/credit.ts:232`: `if (ownPayClosed(env)) return json({ error: PAY_IN_CONSOLE, code: "pay-in-console", console: CONSOLE_ORIGIN + "/" }, 410);` No CONSOLE_PUBKEYS check in the gate. |
| 5. Own-order routes refuse on "1" | YES | `apps/edge/src/pay.ts:434`: `if (ownPayClosed(env) && req.method === "POST" && OWN_ORDER.test(p)) return json({ ... }, 410);` and `apps/edge/src/pay.ts:71`: `if (ownPayClosed(env)) throw new Error(PAY_IN_CONSOLE);` in placeOrder. |
| 6. gameday-copy, rights-pages, setup-choices each have at least one real test/it call | YES | gameday-copy.test.ts: 2 test/it calls; rights-pages.test.ts: 3; setup-choices.test.ts: 2 (grep of line-start `test(`/`it(`). |
| 7. No `checkout.razorpay.com` in a page script src | YES | Only hit under apps/web or apps/edge/src is `apps/web/test/console-only-1-6-2.test.ts:21`, which asserts it is absent from common.js. No page loads it. |
| 8. Exact refund sentence present | YES | `apps/edge/src/console-words.ts:6` (MONEYPENNY_CREDIT_LINE); `apps/edge/src/credit.ts:71` (NO_REFUND_LINE); `apps/edge/src/worker.ts:868`. Full sentence matches verbatim. |
| 9. 1.6.3 in version.json, package.json, releases.json, CHANGELOG top | YES | version.json:3 `"version": "1.6.3"`; package.json:3 `"version": "1.6.3"`; apps/edge/src/releases.json:3 `"version": "1.6.3"` (top entry, date 2026-12-05); CHANGELOG.md:7 `## 1.6.3 - 5 Dec 2026` (first release heading). |

Result: 8 of 9 YES. Step 2 is NO.

AUDIT: FAIL 2 Head audited: b08c56e5aa04e9e221e727d5ecb83a50fe4475d4
