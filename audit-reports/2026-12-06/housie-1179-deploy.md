# Housie 1.17.9 deploy record (6 Dec 2026)
Repo FChecklist/corporate-tambola, PR from release/1.17.9, deployed head 0a7a195de822447951f56e6c5ef4eadcee381399 (a later test-only commit adds apps/web/test/create-simple-1-17-9.test.ts).
Rollback id recorded BEFORE deploy: 9fdfcbda-5fcb-47a7-8c0c-e254439b759c (1.17.8, 69b5a29).
Audits: round 1 A FAIL, B FAIL; round 2 A FAIL (interpretation: Classic not preselected), B FAIL (comment proximity); round 3 on 0a7a195: A PASS, B PASS (agents a47fba8052d15b5e3, aabe8bdd806e59def).
Test: bun create-simple-1-17-9.test.ts 3 pass; falsified (3 tickets un-hidden and Classic full:1 -> 2 fail), restored. UAT was run in the repo's DOM harness (real zc.js), NOT on the partner-laptop replica.
Deploy: clean clone C:\ct\dep-housie1179, bun run pages/build.mjs, wrangler@3 pages deploy public (from pages/) -> 6554c7ee.
Live checks: version.json 1.17.9 0a7a195 dirty false; / pricing terms 200; /api/whoami 403; POST /api/checkout 410; no razorpay header; zc.js has the owner-order comments; terms data-version 2026-12-06; home and terms say Moneypenny Credits. No game created, nothing deleted, draft E2ppave not touched.
Owner-ordered default change: Classic sets ties=share. Not changed: new 5-step flow (default for first-time organizers), consent.js version, payments, engine.
