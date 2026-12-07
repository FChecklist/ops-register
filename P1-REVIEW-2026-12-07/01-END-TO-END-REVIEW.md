# 01 END-TO-END REVIEW, Priority 1 Commercial Release (7 Dec 2026)

Read-only review. Nothing deployed, changed, mailed or paid. Sources: ops-register (NOW.md, COMMERCIAL-RELEASE-GATE-2026-12-06.md, UAT-CHANGE-CHECKLIST, TEST-HOUSIE-RULES, replica tests, money-oddities-trace, VERSIONS.csv) and read-only source clones. Smoke results: `03-SMOKE-RESULTS.md`. Anything I did not verify is marked **unchecked**.

Live versions (VERSIONS.csv / NOW.md, 7 Dec): Home 2.6.5, Console 0.4.15 (copy only), Housie 1.17.10, Bingo 1.8.4, Lucky Draw 1.6.5, Moneypenny 0.5.2, IT Services 0.3.0. Source heads read: Housie 649ec9b, Console 9e6bc18, Bingo 9d2d241, Lucky Draw a893c64, Home 896ba88, Moneypenny 8aa213b, IT Services 0cdbe05.

## A. Gates G1-G15

Levels: Built / Audited / Live / Proven (Proven = a real journey done end to end). Status is from the docs; I re-proved none of it live.

| Gate | Status | Evidence | Still missing |
|---|---|---|---|
| G1-G3 real payments (owner) | OPEN | gate doc; AI must not pay | Owner's own real payments (INR and US$) |
| G4 replica 48 cases x 2 runs | OPEN | replica CSV | R33/R34/R44-R47 blocked (no player drivers); R42 expected FAIL (U07) |
| G5 | OPEN | gate doc | unchecked detail beyond "open" |
| G6 pilots | OPEN | gate doc | Real pilot games |
| G7 signed-in walk | OPEN | gate doc | Owner's signed-in walk |
| G8 Lucky Draw | OPEN | LD 1.6.5 live; 1.6.6 held by owner | Release 1.6.6 (U07: Razorpay hosts in CSP; partner-terms line 51 refund wording) |
| G9 legal text | OPEN | R41 fixed in Housie 1.17.9 (copy) | Owner legal-text sign-off |
| G10 | OPEN | gate doc | US$ for a foreign visitor; Housie bot-check nonce; CSP check; LD signed-in handoff |
| G11 billing oddities | OPEN | console 0.4.14 display fixes live; trace F2/F3 | F4 backlog (still in code, see C) |
| G12 | PARTLY | Home 2.6.5 deploy 2f1cd871 | Bingo release-time placeholder (shows 20:00 IST, real 07:09) |
| G13 | PARTLY | reconciled 6 Dec | rest unchecked |
| G14 | OPEN | gate doc | unchecked detail |
| G15 | OPEN | gate doc | unchecked detail |

Summary: 0 of 15 Proven. 2 partly (G12, G13). Money gates G1-G3 and G10 cannot close without the owner paying.

## B. Options by journey step

### B1. Home
Entry to products; currency by visitor country (IN: INR; other known country: US$; unknown, XX, T1: INR). Home 2.6.5 opens the console. Page-level options: unchecked (no UI run).

### B2. Create (Console and game)
- Currency: by IP, organizer can switch INR / US$ (`visitor-currency`; tested HS-CURRENCY, MN-CONSOLE-CUR, 0 FAIL).
- Size / pack: 8 pack sizes. INR 2,399 / 3,499 / 4,699 / 5,899 / 7,099 / 11,799 / 17,699 / 29,499; US$ 34 / 51 / 67 / 84 / 101 / 169 / 253 / 421. Only these prices are allowed (tested 0 FAIL). No GST (`GST_ON` false; billing `GST_ENABLED` is a separate switch, tested ST-GST).
- Free: up to 10 people only. Lucky Draw demo cap 10.
- Occasions: 7 exist; step 1 shows 3 (4 hidden by owner order).
- Tickets: 1 or 2 per person; 3 hidden in the pill but still valid on the server.
- Brand moments: per ticket 1 opening, 3 during, 1 closing; extra choices hidden.
- Hosts: Host box collapsed (hidden). Invite and who-can-join hidden. Invites per person: Housie 10, Bingo 4 (informational).
- Prize setup: Auto or Manual planner, budget split into 8 approved splits; amounts must add to the budget on screen. Old flow: Classic (7 prizes, ties `share`) or Choose myself (ties `next`). Default for a new game: `next`.
- Shared wins vs next: `share` or `next` per prize.

### B3. Pay
Console, then Moneypenny Credits, then IT Services (Rajat Agarwal), then Razorpay. Credit lots carry a currency; legacy paid lots count as INR; bonus lots (no currency) may pay either. Credit never crosses currency (tested MN-MNP-SPEND, 0 FAIL, harness proven by 0.5.0 regression). Private price / Rs 1 test is NOT on the console pay path (see C).

### B4. Invite and share
Step 6 shows only guest link and Copy; other share items hidden.

### B5. Game day
- Ticket / card: player gets 1-2 tickets.
- Four ways to play (Housie), start (auto / manual) x calls (game / host): auto-game, auto-host, manual-game, manual-host. Manual only up to 1,000 people. Hidden: the start/call/speed choice screen.
- Claim: first valid claim per prize; winners per prize tested (HS-WINNERS, BG-WINNERS, LD-DRAW: 0 FAIL).
- Claim PAUSE (CLAIM_HOLD): on (`pages/wrangler.toml:28`), up to 2,000 people, hold max 20 rounds (60 s), starts at round + lead (HS-CLAIMHOLD, 0 FAIL on a fake DB; real phones unchecked).
- Lucky Draw: settings and draw logic tested (LD-SETTINGS, LD-DRAW, LD-REG).
- Bingo: config and winners tested (BG-OPTS, BG-WINNERS).

### B6. After the game
- Cancel before start: refund = Moneypenny credit, same currency, valid 365 days (end of day 365 IST). Tested MN-CANCEL, MN-MNP-REFUND, 0 FAIL.
- Credit reuse: same currency only; tested.
- Real refund to card: none by design (owner rule).

### B7. Hidden by owner order (Housie 1.17.9/1.17.10)
4 of 7 occasions (zc.js:141/489); start/call/speed (517); 3 tickets (521, pill `zc-flow-prizes.js:86`); who-can-join and invites (525, 532); Simple and Rich prize cards (574, 1691); Super Bumper (577); extra brand moment choices (654, 659); lucky draws (661); Host box (714); step 6 share items except guest link and Copy (963-969); rehearsal cards and "create like this one" (1101); "Keep calling all numbers" (302). Hidden options keep their defaults (tested HS-OPTS, 4,816 checks, 0 FAIL). Bingo and Lucky Draw hidden lists: **unchecked**.

## C. Known open bugs and gaps

| # | Item | Where | Severity / note |
|---|---|---|---|
| 1 | F4: `statusOf` reads absent `unpaid` flag as paid | `apps/web/public/pack/zc-flow.js:253` | Billing display; backlog |
| 2 | Private price not on console pay path | `console-adapter.ts` has no `adjustFor`; used only `pay.ts:600,661` | Rs 1 test cannot work through console |
| 3 | Quick-setup lists all 7 occasions | `zc.js:1694` | Contradicts owner order |
| 4 | "USD" in user text | Housie `ai-go.ts:71`, `ai-link.ts:140`; Bingo `ai-link.ts:123`; LD `ai-link.ts:127`; Moneypenny `gamepay.js:344`, `gate.js:116`, `spend.js:76`; invoice `render.js:31`; IT Services `_report.js:5` | Owner rule is "US$"; invoice exemption is an owner question |
| 5 | FREE_LAUNCH path frees games up to 100 people | `pay.ts:91` Housie, `pay.ts:89` Bingo, `pay.ts:89` LD | Latent; env not in any wrangler.toml; live value unchecked |
| 6 | Server stores prize plans not adding to budget | `packages/beacon/src/config.ts` cleanPlan ~24-42 | Low; screen enforces |
| 7 | R39 doc says start refused above 2,000; code allows | `modes.ts:25-26`, `control.ts:427-430`, `worker.ts:1532,2437` | Doc stale |
| 8 | price-list.json LD free=5 vs game 10 | `corporate-console/tools/prices/price-list.json:6` | Fixture only |
| 9 | Bingo release time placeholder (20:00 IST vs real 07:09) | Bingo version.json | G12 |
| 10 | LD U07: Razorpay in CSP; partner-terms line 51 refund wording | LD 1.6.6 held | G8 |
| 11 | Live US$ unproven after R25 fix | Moneypenny 0.5.2 | Needs owner's real payment |
| 12 | Doc R10 "DEMO GAME on every screen" vs `zc.js:132` | doc vs code | **unchecked**, needs UI |
| 13 | Replica R33/R34/R44-R47 blocked, R42 expected FAIL | replica CSV | no player drivers |

## D. Not verified
Live behaviour of any product; real UI; phones; Razorpay; live env vars; CSP; bot-check nonce; Home page options; IT Services handlers; invoice rate text; Bingo and Lucky Draw hidden lists; gates G5, G14, G15 detail.
