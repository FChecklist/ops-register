# Corporate Housie 1.17.8 builder report (6 Dec 2026)

Repo FChecklist/corporate-tambola, branch `release/1.17.8`, head `69b5a29` (on master 348612e = live 1.17.7). PR https://github.com/FChecklist/corporate-tambola/pull/56. NOT deployed.
Built/tested on partner laptop, folder C:\work\g3\bld-housie1178 (git bundle from main laptop), tests one file at a time.

## Fix (as handoff-identity-rca.md)
1. keep.js: `ctz-email`, `ctz-phone` in TAB (tab-only in a console tab; a set in the tab stays in the tab and does not end tab mode). signin.js hand-off removes `ctz-email`, `ctz-phone`, `ctz-login-email` from sessionStorage.
2. zc.js bootstrap (~2476): console tab -> `S.email = wh.email || ""` (no device fallback).
3. zc.js: console tab contact e-mail prefills only from whoami e-mail; pack/zc-flow.js step 5 reads CTK (tab-only, empty after hand-off) and fills from whoami e-mail if empty.
4. worker.ts `orgEmail(env, org, sealedOnly)`: /api/whoami passes true -> only `orgmail/<org>`. Mail paths keep the old fallback. Optional bridge.ts orgmail write: not done.
5. Version 1.17.8: package.json, releases.json, CHANGELOG, docs/KNOWLEDGE/24-RELEASE-1.17.8.md + README; release-1-11-2 pins moved by one.

## Tests
- apps/web/test/console-handoff.test.ts: new case (stale device ctz-email, no orgmail; header/contact carry no old address; device copy untouched) 4/4 pass.
- apps/edge/test/whoami-email-1-17-8.test.ts (new): org without orgmail but with game contact -> whoami `{kind:"master"}` 1/1 pass.
- Falsified: keep.js TAB without ctz-email/ctz-phone -> 1 fail; whoami without sealedOnly -> 1 fail; restored -> pass.
- Also pass: release-1-11-2 (15), release-1-11-1-docs (15), releases (2), version-stamp (4), console-free-path (6), console-audit-fixes (8), signin-one-page (10), console-bridge (13), ai-mail (14). Full suite not run.

Not changed: prices, payment flow, PAY_VIA_CONSOLE, brand.
