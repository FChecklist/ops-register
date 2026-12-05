# Lucky Draw 1.6.2 independent audit A (console only)

- Repo FChecklist/corporate-luckydraw, PR #18, branch luckydraw-1.6.2-console-only
- Head audited c308a5b834e5eeadb9ecc136b36b9c1f02963e92; base 89bc424 (live 1.6.1, version.json commit 89bc424913d5)
- Auditor: Sonnet, independent, not the builder. No commit, push, merge or deploy to the product.
- Code read in local worktree C:\ct\aud-ld162-a. Tests run on the partner in C:\work\g3\aud-ld162-A (base worktree at `_base` inside it), one file at a time.

## Findings

| ID | Sev | Finding |
|---|---|---|
| LD162-A-M1 | Medium | An older suite is red on head but green on base. `apps/web/test/id-invite-pages.test.ts`: "the website's Log in and its checkout go to home and to the console" fails. Line 149 expects `if (CONSOLE_ONLY) { location.href = CONSOLE; return; }`, but head site.js has `if (CONSOLE_ONLY \|\| PAYVIA !== false) {...}`. The behaviour is stricter, not weaker: the visitor still goes to the console. But the builder did not update the assertion and did not re-run the older suites on head, so the PR ships a red test. Fix: update the regex, then re-run the web suites. |
| LD162-A-L1 | Low | Inconsistent flag reads. The 302/410 gate (`legacyPayGate`) uses `effectiveFlag`, which is "1" only when `PAY_VIA_CONSOLE === "1"` AND `CONSOLE_PUBKEYS` is set. With the flag on and the keys missing, `POST /api/z/<id>/pay-with-credit` (game-held credit, no Razorpay) is not in `OWN_ORDER`, so it stays open. Razorpay orders are still blocked by `OWN_ORDER` and by `placeOrder`'s throw. `goLiveState` reports this half-switch. Today's wrangler.toml sets both. |
| LD162-A-L2 | Low | Same as the Housie Low. Every server-side read is an exact `=== "1"` match (status `viaConsole`, `OWN_ORDER`, `placeOrder`, `effectiveFlag`), so values such as "true" or "1 " leave the own-pay path on. The pages fail closed because they act only on a boolean `viaConsole`. |
| LD162-A-L3 | Low | The builder already lists these leftovers: the K3 consent text ("your payment stays as credit"), the credit.ts and pay.ts legacy mails ("stays as credit", "lapses"), and code comments. They are reachable only for games paid through the old checkout before 1.6.2. |

## Check 1: own-pay paths under PAY_VIA_CONSOLE=1
- Bridge list plus `LEGACY_PAY_EXTRA`: pages answer 302 to the console (with `?game=luckydraw&eid=` when the game is known), and `/api/...` answers 410 `pay-in-console`. The same gate is in the worker (`handleCore`) and in the Pages `_middleware.ts`. The webhook is not gated.
- pay.ts: `OWN_ORDER` (checkout, proforma, payments test/paytest/verify, paylink checkout) answers 410 from the raw flag even without the keys, and `placeOrder` throws as a backstop. This covers S0575 (the edge test runs a signed-in organizer of a draft for more than 10 people through every route and gets 410 every time, with 0 payment rows and no Razorpay calls).
- `/api/payments/status` returns `viaConsole` and `consoleOrigin`.
- Pages: pay.js and paylink.js show no pay UI unless `viaConsole === false`. An unknown answer, an error or an 8-second timeout shows a calm line (fail closed). site.js starts with `PAYMODE=""` and `PAYVIA=null` and sends the visitor to the console unless the answer is false. zc.js own-pay block is behind `OWN_PAY = false`.
- No `checkout.razorpay.com` anywhere in apps/web/public. The pay page CSP no longer allows it.
- Reopen: `reopenGame` refuses (409 `console-credit`) whenever a `paidby` via-console note or a `console_paid` row exists, whatever the flag says. It is the only `cancelled_ms=NULL` writer. `cancelPreview` gives `canReschedule:false`.

## Check 2: free flow up to 10
console-free-path (2/0), free-launch, demo10, console-free-arrival (2/0) all green on head. The website Free button already went to the console in 1.6.1 (`CONSOLE_ONLY = true`).

## Check 3: wording on changed lines
No we/our/us, no "Rs <n>", no address words. "address" appears only as e-mail address or network address, and "US" only as the country. "Free up to 10 people" is used. The owner's refund sentence is exact in all 21 added places. No old sentence remains on a customer page.

## Check 4: tests (partner, one file at a time, `bun install` in the audit folder)
- Full run on head, 174 files: 2176 pass. The failing files were rerun after fixing the install (the first copy of node_modules had real directories in place of symlinks, which hid `whatwg-mimetype`).
- New tests on head: edge console-only-1-6-2 28/0; web console-only-1-6-2 7/0; console-paid 25/0.
- Remaining failures, head compared with base:
  - go-live.test.ts: the 3 "console page CSP / pages build" tests fail on base too (needs a built pages output). Already on base.
  - customer-text-1-6-0.test.ts: 1 brochure source hash. Already on base (A-NEW-1009).
  - id-invite-pages.test.ts: 1 fail on head, 0 on base. **New, see M1.**
- Every other older suite is green on head.
- Note: in the second pass, head counts are doubled because bun's path filter also matched the `_base` copy. Failures were attributed by comparing against the base-only run.

## Check 5: falsification
In cancel.ts, the reopen guard was planted to `if (false)`. Result: edge console-only-1-6-2 went to 24 pass / 4 fail. After restoring the file: 28/0, git dirty 0.

## Check 6: versions
version.json, package.json, releases.json (top entry), CHANGELOG and KNOWLEDGE all say 1.6.2. The service worker cache is cb-game-v36. "1.6.1" appears only in code comments.

AUDIT: FAIL LD162-A-M1 Head audited: c308a5b834e5eeadb9ecc136b36b9c1f02963e92
