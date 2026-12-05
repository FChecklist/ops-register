# Bingo 1.8.2 builder report (5 Dec 2026)

- Repo: FChecklist/corporate-bingo, branch `bingo-1.8.2-console-only`, base live 1.8.1 `d4b7c35` (same tree as master `8d4c97a`).
- Head: `55a2a6997406daaf7993ab5d8c31b9497c6264db`
- PR: https://github.com/FChecklist/corporate-bingo/pull/21 (not merged, not deployed)
- Builder: Claude Sonnet 5.5. Code in C:\ct\b-bingo182; tests on the partner laptop only (C:\work\g3\b-bingo182).

## What changed (52 files)
1. Pay through the console: `pages/wrangler.toml` PAY_VIA_CONSOLE = "1"; `/api/payments/status` gives `viaConsole` + `consoleOrigin`. Housie 1.17.4 port: `hasConsolePayment` in `apps/edge/src/cancel.ts`; `reopenGame` refuses a cancelled console-paid game (409 `console-credit`) whatever the flag; cancel preview, summary and cancel mail say Moneypenny Credits. Pay mode is "unknown" until status answers (8 s limit): pay.js / site.js show no pay link, only a try-again line; zc.js hides its own credit offer unless viaConsole is false. Console go-live gate (CONSOLE_DECISIONS: refuse to reopen a cancelled console-paid game, tested on the game side) is met.
2. No own Razorpay: `common.js` no longer loads checkout.razorpay.com. `/api/checkout`, `/api/proforma`, `/api/payments/test|paytest|verify`, `/api/paylink/<id>/checkout` answer 410 `pay-in-console` (gentle console line) when the flag is "1"; `placeOrder` refuses too. Short `/pay`, `/paylink`, `/paytest` pages go to the console. No Cloudflare secret touched.
3. Small bugs: service worker cache `cb-game-v34` (zsw.js); step 2 switch questions (inv, room) now show Completed; `?flow=new` date change patches the time list in place instead of redrawing (pack/zc-flow.js, MANIFEST hash updated).
4. Refund: the exact owner sentence on index, guide, trust, terms 2.3, brochure print page, make_site.py, make-legal-pages.mjs, pay/site/console screens, About steps 7 and 8, AI facts/link/functions. "(or Rs ...)" in ai-go.ts is now "(or ₹...)".
5. Version 1.8.2: version.json, package.json, apps/edge/package.json, releases.json (plain-words note), CHANGELOG.md, docs/KNOWLEDGE.md, all page footers and site-shell.gen.ts. The repo has no VERSION-MAP file.

## Tests (all on the partner laptop, bun --isolate, one file at a time)
- New `apps/edge/test/console-only-1-8-2.test.ts`: head 20/20 pass; base d4b7c35 0 pass / 20 fail.
- New `apps/web/test/console-only-1-8-2.test.ts`: head 7/7 pass; base fails each fix (no Razorpay loader, SW v34, switch questions Completed, flow=new, pay-mode cards).
- Updated: `console-bingo.test.ts` (declared state now "1", roll-back "0" kept); `pages.test.ts` (#norefund and About 7/8 expect the owner sentence) — 132/132 pass.
- Full suite on head: 158 files. 151 clean on the first pass. Re-run alone: mark139 56/56, no-address 4/4, private-site 3/3, pages 132/132 (their first-pass failures came from two overlapping copies of the run plus partner memory pressure; the second copy was stopped).
- Same failures on head and base (pre-existing, partner environment, not from this change): ai-mail.test.ts 1 fail, google-signin.test.ts 20 fail, cache-versioning.test.ts 2 fail (build/_headers on Windows).

## Falsify
- Base runs: every new test fails on d4b7c35 (edge 0/20, web all 7 new checks red).
- Mutation (partner): removed the `hasConsolePayment` line in `reopenGame` -> edge test 17 pass / 3 fail (reopen refused, flag 1 / 0 / unset all red); restored with `git restore`, tree clean after.

## Open items
- OWNER: US$ gap. Bingo targets the USA, but Moneypenny / IT Services charge in INR. No currency path invented; paid Bingo stays behind the console until the owner decides.
- Bingo PDF report rule (S0394) is not in this round.
- Older own-paid credit texts keep the old wording: NO_REFUND_LINE in credit.ts, the legacy credit mail in cancel.ts, zc.js creditnote/movecant for own-paid games, packages/billing invoice text.
- Consent K3 text unchanged. `_headers` CSP still allows checkout.razorpay.com. TERMS_VERSION not bumped although terms 2.3 changed. autoupdate.js clear() does not include `cb-game-`.
- The zc-flow.js fix must also go into the console source before the next vendor-pack, or it will be overwritten.
- The console must actually refund Bingo cancels as Moneypenny Credits (console 0.4.7 side).
- Partner proxy 127.0.0.1:3128 was down; code reached the partner by git bundle.

## Fix round 1 (M1), 2026-12-05

- Head: 432faccdf9b9c4400500251e404cf57f0545ea2f (from 55a2a699).
- Terms version bumped 2026-11-01 -> 2026-12-05 (date 5 December 2026) in brand.ts TERMS_VERSION, game-core documents.ts TERMS_VERSION/TERMS_DATE, consent-text.json, consent.js, terms.html (version line, data-version, 3 meta descriptions); test pins in account/branding/pages tests updated.
- Old consents kept: brand.ts PREVIOUS_TERMS_VERSIONS=["2026-11-01"]; hasConsent (co-host K5 gate) accepts current or previous version.
- New tests: terms.test.ts M1 (page data-version and version line == TERMS_VERSION == 2026-12-05, consent-text + consent.js match); consent.test.ts (2026-11-01 row honoured, unknown version not).
- Partner (C:\work\g3\bld-bingo182-r1, frozen install, one file at a time): terms 14/0, consent 24/0, account 8/0, branding 34/0, web pages 132/0.
- Falsified: brand.ts reverted to 2026-11-01 -> terms.test 4 fail incl. M1 test; restored.
- L1-L5 untouched.
