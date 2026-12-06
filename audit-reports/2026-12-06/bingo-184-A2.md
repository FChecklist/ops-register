# Bingo 1.8.4 audit A2 (independent)

Repo FChecklist/corporate-bingo, branch release/1.8.4, head 9d2d2414a21b3e6e9b3a3498521dbcc0de16fba7 (checked, matches).
Run on the partner laptop, folder C:\work\g3\aud-bingo184-A2 (fresh clone through proxy, bun 1.4.4, bun install first).

| # | Check | Result |
|---|-------|--------|
| 1 | zc-flow.js currency list: `curLabel` shows "US$" for USD, option value stays "USD"; INR label stays "₹ INR" (`c[1].trim()+" "+c[0]`, unchanged from 1.8.3) | PASS |
| 2 | No visible "USD" text in apps/web/public. Every "USD" is a code value, comment, cookie/localStorage value or analytics value (v.js `shown()` feeds `act()` only). Switch buttons in common.js:208 and site.js:21 render "₹ INR" / "US$" | PASS |
| 3 | currency-label.test.ts: 1 pass. Reverted zc-flow.js to HEAD~1: 1 fail (curLabel missing). Restored: 1 pass, tree clean | PASS |
| 4 | bingo-1-8-4.test.ts: 9 pass, 0 fail, 36 expects | PASS |
| 5a | TB.PACKS byte-identical to corporate-tambola main common.js (8 sizes, INR + US$) | PASS |
| 5b | US$ price card: "Tax: None added", "No tax added · billed in US dollars"; TB.GST_ON=false; no GST line | PASS |
| 5c | PAY_VIA_CONSOLE: no pay route or pay screen changed vs 1.8.3 (e6037d3). Only change: creditTick and ledgerCTick now run whatever the flag (the declared audit 1.8.3 L2 fix, in lifecycle.ts/worker.ts). Not a pay-flow change | PASS (note) |
| 5d | CSP in _headers: no razorpay host. Only razorpay diff vs 1.8.3 is a docs/KNOWLEDGE.md line | PASS |
| 5e | Version 1.8.4 in version.json, package.json, apps/edge/package.json, pack/MANIFEST.json | PASS |

Verdict: BINGO-184-A2 PASS
