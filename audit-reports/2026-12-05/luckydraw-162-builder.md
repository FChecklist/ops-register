# Lucky Draw 1.6.2 builder report (console only)

- Repo: FChecklist/corporate-luckydraw, branch `luckydraw-1.6.2-console-only`
- Head: c308a5b834e5eeadb9ecc136b36b9c1f02963e92 (base 89bc424 = live 1.6.1)
- PR: https://github.com/FChecklist/corporate-luckydraw/pull/18 (into feat/luckydraw-on-engine-2026-10-31; repo has no main). Not merged, not deployed.

## Files
- apps/edge/src: console-words.ts (new), cancel.ts, worker.ts, console-origin.ts, pay.ts, credit.ts, ai-facts.ts, ai-link.ts, ai-functions.ts, site-shell.gen.ts
- pages/functions/_middleware.ts, pages/wrangler.toml (PAY_VIA_CONSOLE = "1")
- apps/web/public: common.js (no checkout.razorpay.com), _headers (CSP), pay.js, paylink.js, site.js, zsw.js (cb-game-v36), guide/trust/index/terms html, 23 page footers
- apps/web/tools: brochure-print.html, make_site.py, make-legal-pages.mjs; docs/AI_WORK_PROMPT_ORGANIZER.md
- version.json, package.json, releases.json, CHANGELOG, KNOWLEDGE -> 1.6.2
- Tests: apps/edge/test/console-only-1-6-2.test.ts (28), apps/web/test/console-only-1-6-2.test.ts (7), console-paid.test.ts updated (410 / 302)

## Tests (partner laptop 192.168.50.2, one file at a time)
| Run | Pass | Fail |
|---|---|---|
| Head edge | 28 | 0 |
| Head web | 7 | 0 |
| Base edge | 3 | 25 |
| Base web | 0 | 7 |

## Falsification (plant, run, restore; dirty 0 after each)
- P1 reopen guard disabled in cancel.ts: 24/4 fail
- P2 own-order guard in pay.ts never matches: 27/1 fail
- P3 legacyPayGate API 410 turned into 302: 27/1 fail
- Refund sentence / credit line reverted: 26/2 fail

## Open items
- Existing suites (go-live, cancel, reopen, credit, paylink, ai-*, terms, releases, web version/wording suites) not re-run file by file on head this round; brochure-pdf hash red already on base (A-NEW-1009).
- K3 consent text, partner text, billing INVOICE_TERMS and legacy credit mails still describe game-held credit.
- With flag on, /api/start and /api/auth/* go home (existing go-live design).
- TB.pay hop path kept but unreachable.
- No VERSION-MAP in repo; ops-register websites.csv and version-history rows need the 1.6.2 update after deploy.

## Fix round 1 (M1 from luckydraw-162-A.md)
- New head: cb2101d73b4f7cfd8edc2a432517f55919837e44 (branch luckydraw-1.6.2-console-only, PR #18). Test-only change; no product code touched.
- apps/web/test/id-invite-pages.test.ts: the openCheckout assertion now expects the 1.6.2 first statement `if (CONSOLE_ONLY || PAYVIA !== false) { location.href = CONSOLE; return; }` (CONSOLE_ONLY is still asserted to be the constant `true`, so the own-checkout lines after it can never run).
- Partner (C:\work\g3\b-ld162\head, at cb2101d): id-invite-pages.test.ts 12 pass / 0 fail.
- Falsify: replaced that console redirect in site.js openCheckout with the old own-checkout start (`if (FREE.on) return openFree();`) -> 11 pass / 1 fail (the openCheckout test). Reverted (git status clean) -> 12 / 0.
- apps/web, 30 test files one at a time: 283 pass / 1 fail. The 1 fail is customer-text-1-6-0.test.ts brochure source hash, already failing on base (A-NEW-1009). All other files green.
