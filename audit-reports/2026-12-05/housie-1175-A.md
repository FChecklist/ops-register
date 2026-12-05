# Housie 1.17.5 independent audit A (5 Dec 2026)

- Repo FChecklist/corporate-tambola, PR #52, branch `housie-1.17.5-console-only`.
- Head audited: 87ab860d24648f5264c80dc7aff1b2a1c9e354f3. Base (live 1.17.4): f90f104c2b93367d5e1cb092e4f4a46b26550e8c.
- Auditor: Sonnet, medium. Did not build it. No commit or push to the product, no deploy, no merge, no Vercel, no secrets read.
- Code read in a new local worktree `C:\ct\aud-hou175-a`. Tests run only on the partner laptop, new folder `C:\work\g3\aud-hou175-A` (repo from a git bundle of base + head; node_modules copied from `dep-h1174\repo`; bun `C:\dev\tools\bun\bun.exe`; proxy 127.0.0.1:3128; one test file at a time). Partner and internet dropped for ~40 min mid-audit; retried every 5 min.

## Verdict
No High, no Medium. Four Low / Info notes below. PASS.

## 1. Every own checkout / order path closed with PAY_VIA_CONSOLE=1

| # | Path | Result | Evidence |
|---|---|---|---|
| 1a | Home `#payBtn` | Now `<a href="https://console.corporatetambola.com/?from=housie&visit=first&demo=tambola">`, same as the hero "Free up to 10 people" | apps/web/public/index.html:74 |
| 1b | Price card "Create your game" / "Start your demo game" | Drawn by `ctaTag` as console links while `OWN_FLOW` is false | site.js:16, :34, :46 |
| 1c | Click handlers | `[data-demo], [data-buy], #payBtn` return early (browser follows link); `#payBtn` listener returns when `!OWN_FLOW` | site.js:55, :64 |
| 1d | `openCheckout` / `startDemo` called any other way | Both go to the console first (`toConsole`) when `!OWN_FLOW`; `openFree` is only reachable from `openCheckout` | site.js:63, :92-93 |
| 1e | `OWN_FLOW` set dynamically? | No. Hard `const OWN_FLOW = false;`, no other assignment anywhere (searched all .js/.ts/.html) | site.js:13 |
| 1f | Other pages / menus / footer | Only `/#how`, `#pay`, `terms.html#payments*` anchors; no page links to pay.html, paytest or an order sheet. Only pay.js / site.js call `/api/checkout` | grep over apps/web/public/*.html |
| 1g | Razorpay loader | Removed from common.js; `TB.pay` with no hop rejects with the console sentence. No .js under apps/web/public names checkout.razorpay.com; no .html has a script from it | common.js:192-194 |
| 1h | Edge: order creation sites | Only `placeOrder` (pay.ts:72) calls `createOrder`; its two callers are `/api/checkout`+`/api/payments/test`+paylink checkout (pay.ts:670) and `/api/payments/paytest` (pay.ts:734). No other order creation in apps/edge | search for createOrder/placeOrder/v1/orders |
| 1i | Edge: payRoute lock | `ownOrderRefusal` runs first in `payRoute`, 410 + console address for checkout, payments/test, paytest, verify, paylink and paylink/checkout, before any write or fetch. Webhook and status stay open | pay.ts:575-585 |
| 1j | Edge: worker lock (unchanged, 1.17.4) | `payViaConsoleBlock` also shuts proforma, org/credit, z/<id>/pay-with-credit, apply-credit, paylink creation | console-adapter.ts:245-247, worker.ts:1074 |
| 1k | Direct Razorpay fallback | `placeOrder` throws for any written value other than "0" (fail closed for typos) | pay.ts:73 |
| 1l | Client "unknown" pay mode | pay.js / zc.js / zc-flow.js treat an unreadable `/api/payments/status` as unknown and show no pay button (1.17.4, unchanged) | pay.js:36-37,146,153; zc.js:64-67; zc-flow.js:765-778 |

### Low / Info notes (none blocks)
- **L1 (Low)** `ownOrderRefusal` and the worker lock test `PAY_VIA_CONSOLE === "1"` exactly (pay.ts:577, console-adapter.ts:247), while `placeOrder` is fail-closed (pay.ts:73). With a mistyped value (e.g. "true") no order is opened (placeOrder throws), but `/api/payments/status` reports `viaConsole: false`, pay.html shows its own Pay button, and `/api/checkout` writes a K3 consent row before answering 502. No money path; cosmetic. Suggest the same `!== undefined && !== "0"` rule in both locks in a later release. Unset flag = old own checkout, by design (rollback).
- **L2 (Info)** CSP still allows checkout.razorpay.com for /pay, /paylink, /paytest (pages/build.mjs:26, apps/web/public/_headers:19,24), and trust.html:45 / trust-page.ts:31 still list checkout.razorpay.com. Nothing loads it any more (builder noted this too).
- **L3 (Info)** index.html loads `/common.js` with no `?v=`. A browser-cached 1.17.4 common.js still contains the loader, but with `OWN_FLOW` false nothing on the home page calls `TB.pay`; game pages get the new file via zsw cache `ct-game-v51`.
- **L4 (Info)** apps/server/src/payments.ts:74 opens Razorpay orders with no flag, and console.js:797 still handles a `raise-limit` answer of mode razorpay. apps/server is the local development server only (its own header, not deployed), and apps/edge has no `raise-limit` route. `#login` with a waiting flow still opens the site's own sign-in sheet (sign-in only, no order; unchanged).

## 2. Nothing else broken (partner laptop, head 87ab860)
| File | Result |
|---|---|
| apps/web/test/console-only-1-17-5.test.ts (NEW) | 5 pass 0 fail (first cold run: 1 test timed out at 30 s while walking public/ on the slow HDD; re-run and restored run 5/5) |
| apps/edge/test/own-order-refused-1-17-5.test.ts (NEW) | 9 pass 0 fail |
| apps/edge/test/customer-strings.test.ts | 184 pass 0 fail |
| apps/edge/test/no-erase-words.test.ts | 202 pass 0 fail |
| apps/web/test/wording-guard.test.ts | 16 pass 0 fail |
| apps/web/test/pay-via-console-zc-1-17-4.test.ts | 11 pass 0 fail |
| apps/edge/test/console-cancel-credit-1-17-4.test.ts (cancelled console-paid game cannot be moved/revived, flag 1 and flag 0) | 5 pass 0 fail |
| apps/edge/test/release-1-11-2.test.ts (version pins, 1.17.5) | 15 pass 0 fail with `--timeout 600000` (default 5 s: the whole-repo mailbox scan timed out on the HDD; static `git grep` at 87ab860 finds 0 hits) |
| apps/edge/test/releases.test.ts | 2 pass 0 fail |
| apps/edge/test/pay-via-console.test.ts | 9 pass 0 fail |
| apps/edge/test/free-launch.test.ts (free up to 10 people) | 18 pass 0 fail |
| apps/edge/test/demo-limit.test.ts | 2 pass 0 fail |
| apps/web/test/console-free-path.test.ts | 6 pass 0 fail |
| apps/web/test/stale-common-js.test.ts | 2 pass 1 fail "payment-done screen ..." |
| apps/web/test/visits-dom.test.ts | 15 pass 1 fail "pressing Create sends at once ..." |

Pre-existing check (builder's claim verified): the same single failure in stale-common-js and in visits-dom
- at f90f104 full tree: stale-common-js 2 pass 1 fail (same test), visits-dom 15 pass 1 fail (same test);
- f90f104 apps/web/public + apps/edge/src with head tests: same.
So both failures are pre-existing, not caused by 1.17.5.

## 3. Wording on changed text
New customer strings: "Payments for this game are made in your console." (edge 410), "Payments for this game are made in the console. Please open the console to pay." (common.js), the four releases.json lines, CHANGELOG and knowledge page. No we/our/us, no Rs, no address words, "Free up to 10 people" unchanged, refund sentence not touched, third person and gentle. Guards customer-strings / no-erase-words / wording-guard green.

## 4. Falsification
Put a checkout.razorpay.com script loader back into `TB.pay` (no-hop branch) in common.js on the partner: console-only-1-17-5 went red (2 fail: "no .js file ... names checkout.razorpay.com" and "TB.pay with no IT Services page opens nothing"). `git checkout -- common.js` restored it (git status clean), re-run 5/5 green. Final partner tree: 87ab860, clean.

## 5. Versions
1.17.5 in package.json, releases.json[0], CHANGELOG.md, docs/KNOWLEDGE/21-RELEASE-1.17.5.md and README index; release test pins moved to 1.17.5. Service-worker cache bumped to `ct-game-v51` (zsw.js; common.js is in its list); site.js `?v=4`. `pack/MANIFEST.json` still says 1.17.4, but pack/ was not changed in this release.

AUDIT: PASS Head audited: 87ab860d24648f5264c80dc7aff1b2a1c9e354f3
