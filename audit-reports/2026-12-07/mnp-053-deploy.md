# Moneypenny 0.5.3 (US$ wording) - release record, 7 Dec 2026

- PR FChecklist/moneypenny #12, branch mnp-wording-053, audited head f9477ca (base master 8aa213b = 0.5.2).
- Change: 4 payer-facing messages "pay in USD" -> "pay in US$" (gamepay.js:344, gate.js:115-116, spend.js:76), contract openapi regenerated, version 0.5.3, test/usd-wording.test.js (fails on 0.5.2 source: falsified).
- Not changed on purpose: codes, API fields, bad_currency catalogue text, Razorpay payload, invoice currency line (render.js:31, owner has not decided).
- Tests: all 31 test files run one at a time, 0 fail; word scan clean.
- Audit A (Sonnet, falsification): PASS. Audit B (Haiku, YES/NO 8 questions): PASS.
- Replica (partner C:\work\g3\replica, fake data, fake Razorpay): rebuilt at f9477ca; US$ game (order USD 3400) and INR game (order INR 239900) both: order through IT Services rail -> mock Razorpay -> pay -> quote paid:true. PASS x2. (Replica fx had gone stale; reset by hand to the fake rate 92 - replica-only.)
- Deploy: Worker version 643d82f3-af8c-4e86-b382-ba18d988be60 (7 Dec 2026 11:05 UTC). Rollback: 8d40df9c-ee4f-4420-adfd-925666b8c4dc (confirmed live before deploy).
- Live checks (no payment): /health db true, rail ok true; custom domain 200; console/housie/bingo/luckydraw version.json 200.
- OPEN LIVE FINDING: live /health says ok:false, fx stale since 2026-12-04T10:46Z. New INR orders at a non-fixed price are refused (rate_stale); US$ unaffected.
