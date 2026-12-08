# Independent audit of the live games suite, 8 December 2026

Scope: Home, Console, Bingo, Housie, Lucky Draw, Moneypenny, IT Services by Rajat Agarwal. No real payment, no live game, no account, no e-mail, no live write. Nothing was fixed or deployed.

## Short result

- 164,948 logic and wiring cases against an oracle written from the owner's rules: 164,946 pass, 2 fail (both one Low defect in Moneypenny).
- 1,530 read-only checks of live pages: 1,499 pass, 31 flagged. Two are real defects (IT Services), the rest are crawler artefacts.
- 4 defects: 0 Critical, 0 High, 2 Medium, 2 Low. No defect was found in prices, currency choice, tickets, cards, winners, claim timing, payment idempotency, signature checks or credit expiry.
- The end-to-end money chain through console and a game was NOT run (see "End to end"). 29 pages were opened on the OnePlus from local copies of the live code: no script errors, no sideways scroll; the only flags are D1, D2 and D3.

This does not say the suite is ready to sell. It says what is listed under "Cases" behaved as the rules say, in a test setting.

## Live versions audited

| Product | Version | Commit |
|---|---|---|
| Home | 2.6.5 | 896ba8853ceec3236c37a28699a91f12a22f3560 |
| Console | 0.4.15 | 9e6bc18b6566 |
| Housie | 1.17.11 | efa4eb1535ad |
| Bingo | 1.8.5 | c110135e8993 |
| Lucky Draw | 1.6.6 | 7a37b0395374 |
| IT Services | 0.3.0 | 6aae551900441e6d06237a051174dd02bf9af584 (from records; the live file shows no commit) |
| Moneypenny | 0.5.4 | ab16b62ef7e691bdd8c4d2e19ce2f04055e8f8e3 (from records; live /health shows no version) |

Versions were read again near the end of the audit and had not changed. Other release reviews dated today (console 0.4.16, Lucky Draw 1.6.7, a Housie pull request) sit in the same folder, so a newer release may follow; this audit does not cover it. Cloudflare deployment lists were not queried.

## Cases per product

Logic and wiring (own harness; run on the partner laptop before the owner order to stop using it):

| Product | Cases | Pass | Fail |
|---|---|---|---|
| Housie | 133,067 | 133,067 | 0 |
| Bingo | 25,484 | 25,484 | 0 |
| Lucky Draw | 5,255 | 5,255 | 0 |
| Console (price, currency) | 697 | 697 | 0 |
| Moneypenny | 334 | 332 | 2 |
| Moneypenny with IT Services (real code of both, mock Razorpay) | 87 | 87 | 0 |
| IT Services (price table) | 16 | 16 | 0 |
| Home (price page) | 8 | 8 | 0 |

The rows for console-to-game signatures (36 cases, all pass) are counted under the three games.

Live read-only page checks:

| Product | Checks | Pass | Flagged |
|---|---|---|---|
| Home | 140 | 136 | 4 |
| Console | 219 | 215 | 4 |
| Housie | 344 | 338 | 6 |
| Bingo | 339 | 333 | 6 |
| Lucky Draw | 352 | 346 | 6 |
| IT Services | 135 | 130 | 5 |
| Moneypenny | 1 | 1 | 0 |

Exhaustive: every two-letter country code and invalid values, in all four currency functions; all 8 pack sizes in INR and US$ through quote, pay, cancel, credit and reuse; Lucky Draw winners x cap x mode x rehearsal, and the registration-closed states; claim index x lateness x Bogeys x order.
Sampled (not exhaustive): Housie and Bingo tickets, cards and winners (random and seeded: 100,000 random tickets, 10,000 seats per tickets-per-person setting, 600 settled games each); breaks and settings at their boundaries. No formal pairwise generator was used.

## Defects

### D1. Medium. IT Services says there is no refund and does not mention Moneypenny Credits
- Where: `itservices-site/build.py` lines 119, 121, 127, 181. Live: `/refund/` and `/terms/` on itservices-rajat-agarwal.pages.dev.
- Rule: cancel before start of a fully paid game gives Moneypenny Credits (rules 7.4, 5 Dec). Checklist CL-RULES-MONEY-PROCESS-04: no "no refund" line.
- Seen: "After payment: no refund ... a paid order cannot be cancelled for money back", offering only a new date. The console tells the same customer the payment comes back as Moneypenny Credits.
- Reproduce: open `/refund/`, section 2.3, then compare with the console Billing page sentence (`console/public/screens/billing.js`, `NO_REFUND`).

### D2. Medium. IT Services /paytest/ has an agree tick box
- Where: `itservices-site/build.py` line 194; `static/paytest.js` line 8 keeps the Pay button off until it is ticked.
- Rule: no agree tick boxes or Accept buttons anywhere (23 Nov; rules lines 123 and 730).
- Reproduce: open https://itservices-rajat-agarwal.pages.dev/paytest/ ("I agree to the Terms and Conditions and the Refund Policy"). The page is noindex.

### D3. Low. Housie public pages still offer 3 tickets, which the owner hid
- Where: `corporate-tambola/apps/web/public/index.html` line 139 ("Choose 1, 2 or 3 tickets each"); `ai-prompt.html` line 80 ("1, 2 or 3 tickets"). Both seen live.
- Rule: the 3-tickets choice is hidden (`zc.js` line 521). The organizer cannot pick it on screen.
- The same AI prompt line also asks about other choices that are hidden on screen, such as who calls the numbers.

### D4. Low. Moneypenny accepts a wrong currency on game_pay/start
- Where: `moneypenny/src/gamepay.js`, `gameStart` (line 208 on) passes `currency` to `trySettle`, which turns the `bad_currency` error into `toReview`.
- Seen: `currency: "EUR"` returns 200, parks the game in `review` and emits `game_pay.needs_review`. `game_pay/quote` refuses the same value with 400. No money or credit moves.
- Reach: not through the console, which refuses it first. Only a caller holding the product key.
- Reproduce: `POST /v1/game_pay/start` with `currency: "EUR"` on the test app (`test/helpers.js` `setup`).

## Already known, seen again, not counted

- Moneypenny `/health` is `ok:false`: FX rate stale since 2026-12-04T10:46Z. Pack orders still work with a stale rate in test.

## Questions for the owner (rules silent or in conflict; not defects)

1. Message breaks: the server and rules line 255 allow 3 per ticket (3, 6, 9); rules line 192 and `pack/zc-flow.js` line 145 say 3, 5, 7. Which is meant?
2. Rules say a cancelled paid game can be moved to a new date within 365 days; a console-paid cancelled game cannot be reopened and returns credit instead. Is the older line to be retired?
3. A paid manual-start game that is past its set time but never started cannot be cancelled for credit. Is that intended?
4. Payment link life: Moneypenny uses 72 hours; an older note says 7 days.
5. Credit top-up buys the smallest listed pack that covers the gap, not the exact gap. Still open?
6. Hidden choices (3 tickets, keep calling, longer claim time, manual modes) are hidden on screen only; the server still accepts them. Is that enough?

## Proof the tests can fail

Bugs were planted in a copy and then discarded.

| Planted bug | Caught by |
|---|---|
| Housie: claim exactly at the next number accepted | claim timing case |
| Bingo: one Postage Stamp block wrong | 620 pattern and settle cases |
| Lucky Draw: one winner more than the cap allowed | 12 settings cases |
| Moneypenny: bought credit spent before commission | spend-order case |
| IT Services: price check removed | 2 refusal cases |
| Console: country XX priced in US$ | currency cases |

A first console plant (removing the T1 test) changed nothing, because "T1" is already refused by the two-letter check; it was replaced by the XX plant.

Harness errors found and corrected during the run (not product faults): break titles shorter than 2 letters; wrong text matching of the home price list and of the IT Services price list.

Live flags set aside as artefacts: games' `sitemap.xml` 404 (games are noindex); `/ai/` 404; console `/auth/`, `/pay/`, `/report/`, `/stats/` refusing a plain GET; `cdn-cgi/l/email-protection` 404; a mis-parsed `/,` link; IT Services `/llms.txt` 404 (no source of that link traced).

## End to end

**Not verified: sign in, create, publish, pay, cancel, credit and reuse through the console and a game.**

- A UAT replica run was started on the partner laptop. Its pages answered too slowly (118 MB free RAM) and the connection dropped before any result. No result from it is counted.
- The owner then ordered that the partner laptop not be used. This laptop (about 1 GB free) cannot run console, game, Moneypenny and IT Services together.
- Replica fit, for the record: its health check showed Bingo c110135 and Lucky Draw 7a37b03 (live); Moneypenny there is 0.5.3, not the live 0.5.4.

What was run instead:
- The money chain between the real Moneypenny and IT Services code, in one process with a mock Razorpay (all 8 packs x INR and US$, webhook before and after the browser, Moneypenny down, forged and wrong payments).
- Console-to-game signature checks in each of the three games.
- A phone smoke: the live-commit pages of all six websites served by a small local file server, opened in Chrome on the OnePlus through adb reverse. 29 pages. Static pages only: no server functions, no sign-in.

**Left on the partner laptop:** the single command to stop the replica services timed out, so they may still be running (ports 9100 to 9109, `C:\work\g3
eplica\scripts\svc.ps1 stop all`). My test copies are in `C:\workudit-0812`. The partial replica run may have left fake games (ids starting `aud-`) in the replica.

## Not verified without real testing

- The console, game, Moneypenny and IT Services chain running together, and server functions behind the pages.
- Home to console to game links in a signed-in journey.
- A real Razorpay payment, real webhook, international card, receipt and invoice.
- Live Moneypenny secrets, keys, database contents, live settings (price packs, refund flag) and the live scheduled jobs.
- Real e-mail and SMS delivery.
- Real phones: ticket marking, claim press timing, claim pause, network loss, big screen.
- The real public beacon during a game, and many players at once.
- Retention deletion actually running at 20 hours (only the constants were read: 20 hours in the three games and console).
- Visual layout and accessibility.
- The minified browser bundle `zgame.js` was not rebuilt and compared with its source.

## Files

- Cases: `audit-reports/2026-12-08/CASES.csv`
