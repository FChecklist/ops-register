# Pay loop fix, console 0.4.11 builder report (6 Dec 2026)

Repo FChecklist/corporate-console, branch `release/0.4.11`, head `037c0d3` (on live 0.4.10 = d19c191). PR https://github.com/FChecklist/corporate-console/pull/23. NOT deployed. Games NOT changed (Housie 1.17.8, Bingo 1.8.4, Lucky Draw 1.6.5).
Built/tested on the partner laptop, folder C:\work\g3\payloop-con (clone of GitHub + git bundle from the main laptop), tests one file at a time.

## Findings
- Seen live (OnePlus 6): Billing > To pay > Pay -> `openGame(ctx,g,"pay")` -> `ctx.api.handoff(game,{eid,target:"pay"})` -> game `/signin.html?t=..&go=console&e=<eid>&to=pay`. Housie (`apps/web/public/signin.js` after()), Bingo and Lucky Draw all ignore `to` and land on `/zc.html?e=<eid>`. The unpaid-game screen there only says "The Organizer pays in the console" + "Open my console" (Housie zc.js consoleBtn / pay.js; Bingo zc.js payHref and pay.js consoleCard link to console/?game=bingo&eid=..; Lucky Draw dayView links to the console root). Console `?game=&eid=` opens My games, where Pay is the same hand-over: a circle. Bingo and Lucky Draw loop the same way (code reading; not clicked live).
- The games have no payment window (pay routes 410, no payment host in CSP) and the console had no organizer pay screen: only the finance page /pay/<token>. The shared pack's step 6 (`/pay/quote|pay|buy|confirm`, in-game) exists only in the console copy of the pack and Lucky Draw's setup flow; Housie/Bingo vendored packs have no payGame.
- Second bug: `api.payLink` ("Copy link for finance") asked the game's `/api/z/<id>/paylink`: 410 on all three live games (curl), so it could never make a link.
- Live probe: console POST /pay/link answers 401 sign_in (route on), GET /pay/<token> page 200.
- Contract addendum 6 ("to=pay: the game opens its payment step") is not implemented by any game; the console no longer relies on it.

## Choice
Console-side, smallest, fixes all three games: Pay = the console's own `POST /pay/link` (item = row `cap`, currency = host's INR/US$ choice else country default India=INR, world=US$) then open console page /pay/<token> in the same tab; the secure window opens on top of it (console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay). No game call, no game-side Razorpay, CSP unchanged. Game-side `to=pay` would need an in-game pay UI + payment frame in game CSP (3 repos): rejected.

## Changes
ui.js payGame (all Pay buttons go through openGame target "pay"); api.js payLink -> /pay/link, accepts only console /pay/<token>; billing.js INR/US$ switch + finance link args; currency.js saveCurrency; errors.js payError; pay-link.js e-mail prefill from session storage (cg-pay-email, never in the address); pay-link.html Back to your console. Version 0.4.11, releases.json stamp 2026-12-06T04:10:00Z (past IST), CHANGELOG, KNOWLEDGE 2o. Older release tests re-indexed; wp08-handover, screens, kept-games-flow, wp09 updated (they pinned the old hand-over / game paylink).

## Tests (partner, one file at a time, bun 1.4.4)
- tests/release-0-4-11.test.ts 9/9 pass (+ tests/support/run-pay-link.mjs).
- Whole tests/ folder run per file at 53a9361: 10 files failed (all test pins of old behaviour/indexes); fixed at 037c0d3 and re-run one by one: release-0-4-11 9, 0-4-2 6, 0-4-5 3, 0-4-6 4, 0-4-7 3, 0-4-8 3, 0-4-9 2, sitemap-content 5, mail-test-mode 5, wp08-handover 5, screens 17: all pass. Other 78 files passed at 53a9361 (not re-run after the test-only amend).
- Falsification (tools/falsify-run.mjs, clean copy of the commit, baseline green then mutation red): c0411-pay-goes-to-game, -paylink-asks-game, -paylink-no-currency, -pay-error-silent, -pay-email-not-filled, -currency-not-saved: 6 of 6 CAUGHT. pay-goes-to-game / paylink-asks-game restore the old behaviour.

## Not verified / risks
- No real payment, no live click-through (rules); the window opening end to end depends on Moneypenny/IT Services health (not checked).
- item = row `cap`; a cap that is not a pack size gets the route's soft "size changed" answer (same as the in-game pay step).
- Currency is fixed when the link is made; the payment page has no switch; Home/My games Pay use the saved choice only.
- Deploy: stamp must be re-set per RELEASE_RECIPE at deploy time and must not be in the future.
