# Audit: Corporate Lucky Draw 1.6.2, B2 (closed checks)

Repo: FChecklist/corporate-luckydraw, PR #18
Head audited: cb2101d73b4f7cfd8edc2a432517f55919837e44
Base for diff: c308a5b
Method: fresh clone, checkout of the head only, read-only greps. No product code changed.

| # | Check | Answer | Proof |
|---|-------|--------|-------|
| 1 | `git diff c308a5b..cb2101d --stat` lists only test files | YES | Only one file changed: `apps/web/test/id-invite-pages.test.ts` (2 insertions, 1 deletion). |
| 2 | `id-invite-pages.test.ts` asserts openCheckout does NOT start its own checkout | YES | `apps/web/test/id-invite-pages.test.ts:150` asserts `function openCheckout(pack) {\n if (CONSOLE_ONLY \|\| PAYVIA !== false) { location.href = CONSOLE; return; }`, so the own-checkout lines after it never run. |
| 3 | No `checkout.razorpay.com` in built pages, and no script loader | YES | `git grep "checkout.razorpay.com"` over html/js/ts (excluding tests) returns no hits. No `<script src>` or `createElement("script")` loads Razorpay. `apps/web/public/common.js:194` only checks `if (window.Razorpay)` and never loads it. The other Razorpay hits are body text and comments. |
| 4 | Payments status returns `viaConsole: true` when `PAY_VIA_CONSOLE` is "1" | YES | `apps/edge/src/pay.ts:432`: `... viaConsole: (env as any).PAY_VIA_CONSOLE === "1", consoleOrigin: CONSOLE_ORIGIN ...` |
| 5 | Own-order and direct-Razorpay routes refuse when `PAY_VIA_CONSOLE` is "1" | YES | `apps/edge/src/pay.ts:433`: `if ((env as any).PAY_VIA_CONSOLE === "1" && req.method === "POST" && OWN_ORDER.test(p)) return json({ error: PAY_IN_CONSOLE, code: "pay-in-console", console: CONSOLE_ORIGIN + "/" }, 410);`. `OWN_ORDER` (`pay.ts:423`) covers `/api/checkout`, `/api/proforma`, `/api/payments/(test\|paytest\|verify)` and `/api/paylink/<id>/checkout`. Also `apps/edge/src/pay.ts:70`: `placeOrder` throws `PAY_IN_CONSOLE` when the flag is "1". |
| 6 | Customer-facing text (html, excluding tests) with whole words we / our / us, case-insensitive | Hits, Low | 45 lines, listed below. Most are the country "US" (for example "US dollars", "US privacy laws"). The rest are "we" or "us" in legal fragments and the terms, all Low per the brief. |
| 7 | Exact refund sentence present | YES | `apps/edge/src/credit.ts:68` (`NO_REFUND_LINE`) holds the full sentence. The same sentence is also in `apps/edge/src/worker.ts:868`, `apps/edge/src/console-words.ts:6`, `apps/edge/src/ai-link.ts:151` and `apps/edge/src/releases.json:12`. |
| 8 | Version 1.6.2 in package.json and the visible version string | YES | `package.json:3`: `"version": "1.6.2"`. Visible: `apps/edge/src/site-shell.gen.ts:18` and the public pages, for example `apps/web/public/about.html:46`: `<p class="ck-version" id="siteVersion">Version 1.6.2, released 5 Dec 2026</p>`. |

Judging: steps 1, 4, 5, 7, 8 are YES. Step 3 shows no script loader. Step 6 hits are Low. Step 2 is YES.

## Step 6 hit list (file:line, Low)

apps/web/public: brochure.html:37, index.html:10, index.html:92, index.html:110, pricing.html:4, pricing.html:8, pricing.html:9, pricing.html:37, terms.html:34, trust.html:30
apps/web/tools: brochure-print.html:76
tools/legal (fragments that build the legal pages): privacy.frag.html:4,5,10,13,14,15,17,29,30,31,36,38,42; refund-policy.frag.html:2,5,7,9,10; terms.frag.html:5,7,9,13,15,19,21,27,29,31,32,37,39,41,43,47

Note on step 6: the grep used `-w` on `we|our|us`, so the "US" hits are the country name, not the pronoun. The legal fragments state the legal entity in the first person ("we", "us"), which is the drafted wording and not a defect for this audit.

## Verdict

AUDIT: PASS Head audited: cb2101d73b4f7cfd8edc2a432517f55919837e44
