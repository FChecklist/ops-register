# Corporate Bingo: every agreed rule as a testable step (4 Dec 2026)

This was read-only research. Nothing was changed in any repo, in D1 or on the live site.

**Sources**
- FChecklist/corporate-bingo `master` = merge `1e7fb7e` (PR #19, 3 Dec), whose second parent is `fde13e1`. It was read from `C:\ct\dep\corporate-bingo`, which is checked out at `fde13e1`, so its code equals master.
- `C:\ct\docs1\corporate-bingo` is older (1.7.1) and was NOT used.
- Live site: footer shows "Version 1.8.0" and the १३९ mark is present.
- The owner memory notes in `C:\Users\Dell\.claude\projects\C--ct-ct\memory\`, cited as `mem:<file>:line`.
- ops-register: `dossier/bingo.md`, `checklists/CL-*.csv`, `GATES.md`, `BOSS-PROMPT.md`, `NOW.md`.

**Live reads for this file (all read-only)**
- `GET /api/status/health` returned `ok:true, free_only:true, pay_via_console:false, console_keys:true`.
- `GET /api/mode` returned `LIVE`.
- Four SELECTs on D1 `corporate-bingo`; results are in section M.

**Short paths**
- `cfg` = `packages/beacon/src/config.ts`
- `game` = `packages/beacon/src/game.ts`
- `ctl` = `packages/beacon/src/control.ts`
- `rt` = `packages/beacon/src/phone-runtime.ts`
- `edge/` = `apps/edge/src/`; `W` = `apps/edge/src/worker.ts`
- `web/` = `apps/web/public/`
- `pw` = `pages/wrangler.toml` (the LIVE config: Pages + Functions)
- `docs/X` = `docs/X.md`
- Test folders: `et/` = `apps/edge/test/`, `wt/` = `apps/web/test/`, `bt/` = `packages/beacon/test/`

**Columns:** Rule (source) | How to test (API/D1, Browser or Code) | Automated test.
- "By name" means the test file was matched by its file or test name and was not read in full.
- NONE means no test was found.

---

## A. Entry, console login, create, publish

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B1 | All game work is through the console only: no own login or checkout for any game, ever again (mem:games-console-only-gate-2026-12-01.md:11-15; CL-RULES-MONEY-PROCESS row 14) | Browser: on bingo.corporatetambola.com every start/free/log-in button lands on console.corporatetambola.com | `wt/console-bingo.test.ts`, `wt/login-at-home.test.ts` (by name) |
| B2 | One login (home), one console, Moneypenny for pay and chat (mem:id-invite-and-architecture-rules-2026-11-20.md:8; docs/CONSOLE_PAY:3) | Browser: walk home, then console, then Bingo hand-off | `et/console-bingo.test.ts` (adapter vs contract schemas) |
| B3 | The one free button says "Free up to 10 people" and opens `console…/?from=bingo&visit=first&demo=bingo` (CHANGELOG.md:8; BOSS-PROMPT X6; CL-RULES-WORDS row 7) | API: grep every live page for the button text and URL; the old wordings must be absent | `wt/games-standard-1-8-0.test.ts` |
| B4 | A free game holds at most 10 people (`DEMO_CAP`, cfg:120); `payable` gives `item:null` for it (docs/CONSOLE_PAY:36) | API: free game, 11th join refused; D1 `engagement.cap<=10, pack` | `et/demo10.test.ts`, `et/free-launch.test.ts` |
| B5 | Console hand-off opens that one game only, short-lived, tab-only key; after the end, read-only results until the report period ends (CHANGELOG 1.7.0) | Browser: hand-off; try the key on another game (403) | `et/console-bingo.test.ts`, `wt/console-bingo.test.ts` |
| B6 | The console is told `roles:false`: no Host/Co-host e-mail invites through the console; the route is a 404 (CHANGELOG 1.7.0; dossier/bingo.md:23) | API: console role route answers 404 | `et/console-bingo.test.ts` (by name) |
| B7 | `LOGIN_VIA_CONSOLE` stays off until the owner says go (docs/KNOWLEDGE:12) | Code: `pw` has no `LOGIN_VIA_CONSOLE` | NONE |
| B8 | New games run at one speed, 12 s; first number 2 min after the start time (`ONLY_12S` pw:20; docs/BINGO_GAME:14; `GRACE_ROUNDS` cfg:121) | API: create with 9 s, expect refusal; D1 `call_seconds=12` | `et/only12.test.ts` |
| B9 | The game starts by itself and numbers come by themselves. "You start" and "you call" are NOT built (docs/BINGO_GAME:15; docs/KNOWLEDGE:7,26) | Browser: no start/call button in the console | `wt/setup-choices.test.ts` (by name) |
| B10 | A published, unpaid game seats nobody and does not begin. Phones show "Payment pending" and the game starts 2 min after payment (docs/CONSOLE_PAY:14; web/z.js:676) | API: `GET /control` shows `locked:true` | `et/console-paid.test.ts`, `et/payfirst.test.ts` |
| B11 | Publish means the organizer confirms details and shares the one link (W:1972) | Browser: publish; one link shown | `et/publish-mail-owed.test.ts`, `wt/publish-blank.test.ts` |
| B12 | Group sizes go up to 10,000. Above that the page invites a message; no "100,000" anywhere (mem:owner-rulings-3dec-delhi-seat-10k-three-cups.md:14; CHANGELOG:15) | API: grep pages for "100,000"; pricing shows up to 10,000 | `wt/customer-words.test.ts`, `wt/games-standard-1-8-0.test.ts` |

## B. IDs, invites, joining

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B13 | One game link for everybody (mem:suite-rules-v1-2-invite-retention-2026-11-23.md:12; docs/BINGO_GAME:43) | Browser: publish, one link | `et/id-invite.test.ts` |
| B14 | One alphanumeric ID box. "Employee/associate/vendor/customer" are words, not choices (mem:id-invite…:9; docs/BINGO_GAME:42) | Browser: join page shows one box | `wt/id-invite-pages.test.ts` |
| B15 | IDs are normalised: non-letters/digits dropped, then capitals, so A-1101 = A 1101 = A/1101. This holds for every game (`EMP_CLEAN_FROM_MS=0`, edge/people.ts:65-67; edge/empid.ts:30) | API: list "A-1101", join with "a 1101", get the same seat | `et/id-invite.test.ts`, `et/emp-clean.test.ts`, `et/id-only.test.ts` |
| B16 | A listed ID gets in with no approval. An unlisted ID waits for a yes or no from the organizer or Host (docs/BINGO_GAME:43; mem:suite-rules-v1-2:12) | API: join listed (200 + seat); join unlisted (`waiting`), approve, then decline | `et/id-invite.test.ts`, `et/join-matrix.test.ts` |
| B17 | "ID matched, not proven": a right ID is never limited or counted (docs/KNOWLEDGE:19) | API: same listed ID from 2 networks | `et/audit-1-5-3.test.ts` |
| B18 | `/who` answers only `{known}`, never a name (docs/KNOWLEDGE:20) | API: `POST /api/z/<id>/who` | `et/audit-1-5-3.test.ts` ("M2") |
| B19 | Waiting room: at most 100 requests per network per 30 min, 500 in all (edge/people.ts:42,44) | API: 101 unlisted joins from one network | `et/audit-1-5-3.test.ts` ("M3") |
| B20 | The server refuses `whoCanJoin:"anyone"` and `closed:false/0/null/""` (code `list-only`) (docs/KNOWLEDGE:17) | API: create or save an open game, expect 400 | `et/audit-1-5-1.test.ts` |
| B21 | Only the organizer and Hosts see the full list and invite log (`GET /people/log`, IDs only) (docs/BINGO_GAME:44) | API: read the log with a player or Co-host key and with no key: refused | `et/people.test.ts`, `et/id-invite.test.ts` (by name) |
| B22 | Family invite: at most 4 per listed person in code (cfg:103 `MAX_INVITES_PER_PERSON=4`; docs/STATE:23; terms 9.1 at web/terms.html:34). See conflict X3 | API: a 5th family invite is refused | `et/param-people.test.ts` (by name) |
| B23 | One card (or 2) per phone; a second number on the same phone is refused (`device-used`) (docs/WINNERS_AND_AUDIT:13; cfg tickets 1 or 2) | API: two joins with one `device` | `et/worker.test.ts`, `et/abuse.test.ts` (by name) |
| B24 | No two cards in a game are the same (Feistel over all cards) (docs/BINGO_GAME:9) | Code | `bt/unique-ticket.test.ts` |
| B25 | Late joiners count only numbers called 90 s after they join (`LATE_LAG_ROUNDS`, cfg:123) | API: join mid-game, check `jr` | `bt/late-joiner.test.ts` |
| B26 | 30-minute wait limit and a family cutoff 15 min before start (edge/approvals.ts:6-7). **Off live**: `APPROVAL_RULES_FROM_MS = 2099` (approvals.ts:25) | API: an unlisted request older than 30 min should lapse (it will NOT today) | NONE found (no lapsed/family-closed test) |

## C. The payment chain

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B27 | Chain: home, console, Moneypenny credits, IT Services by Rajat Agarwal, Razorpay. The organizer never leaves the console; games never call payments themselves (mem:suite-rules-version-1-1-2026-11-20.md:12; mem:moneypenny-common-chat-and-wallet-2026-11-26.md:14; docs/CONSOLE_PAY:3) | Browser (when switched on): pay for a 100 pack inside the console overlay; D1 `engagement.pack` set | `et/pay-via-console.test.ts`, `et/console-paid.test.ts` |
| B28 | Payee is only IT Services by Rajat Agarwal via Razorpay. Payee and gateway can be swapped and are never hard-coded; credits are permanent (mem:payments-only-itservices-razorpay-2026-10-29.md:11-13; mem:money-three-layers-permanent-2026-11-27.md:7-10) | Code: grep for payee/gateway literals in Bingo (`pw:23` PAY_HOP_URL hard-codes the IT Services payframe) | NONE |
| B29 | Bingo marks a game paid only on the console's signed notice (`POST /api/console/paid`), once per order id. A forged, replayed, wrong-game or wrong-size notice is refused (docs/CONSOLE_PAY:12-13; docs/KNOWLEDGE:9) | API with a signed test notice (needs the console key): replay it, expect "replayed" | `et/console-paid.test.ts`, `et/console-paid-recovery.test.ts`, `et/fulfil-once.test.ts` |
| B30 | A stuck "marking" order is released after 30 s (docs/KNOWLEDGE:9) | Code | `et/console-paid-recovery.test.ts` |
| B31 | With `PAY_VIA_CONSOLE=1` the old pay routes answer 410; Razorpay's webhook is never shut (docs/CONSOLE_PAY:18) | API: `POST /api/checkout` gives 410 when the flag is on. **Live flag is "0"** (pw:26) | `et/pay-via-console.test.ts`, `et/console-pay-off.test.ts` |
| B32 | Payment is allowed only when `PAY_VIA_CONSOLE` is exactly `1`. Live is free-only (CHANGELOG 1.7.0; health `free_only:true`) | API: `GET /api/status/health` shows `go_live.free_only` | `et/console-pay-off.test.ts` |
| B33 | One price table: 100 = ₹2,399/US$34 … 10,000 = ₹29,499/US$421. Cups show 100/250/500 with 250 "Most chosen" and a "See all sizes" link (mem:owner-rulings-3dec…:12-13; docs/BINGO_GAME:54; CHANGELOG:11) | Browser: /pricing; Code: `packages/shared/src/pricing.ts` vs the table | `wt/price-table.test.ts`, `et/payfirst-price.test.ts` |
| B34 | Bingo is sold to the USA: US$ first, rupees for buyers in India; a buyer outside India is billed in US$, shown before paying (mem:market-focus-per-product-2026-12-01.md:16; CHANGELOG:11) | Browser with a non-India country | `wt/usa-selling.test.ts`, `wt/pay-country.test.ts` |
| B35 | Invoice says "GST is not applicable/charged". Billing data is kept (mem:money-three-layers:7-10; docs/RETENTION:25-26) | Browser: footer and terms say "GST is not charged" | `et/terms.test.ts`, `et/legal.test.ts` (by name) |
| B36 | No refund line; the credit is valid 365 days. A second payment becomes a spare pack (mem:wording-tone-rule-flowery-2026-11-01.md:11,14; mem:central-payment-ledger-rules-2026-11-01.md:13) | Browser: refund-policy page | `et/credit.test.ts` (by name) |
| B37 | The game never holds or pays prize money (docs/BINGO_GAME:54; CHANGELOG:16) | Grep terms | `et/terms.test.ts` |

## D. Modes, pause, brand breaks

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B38 | 75 numbers, each once. The order comes from the game id and the public drand beacon; nobody can predict or choose it (docs/BINGO_GAME:12) | Code; API: compare two phones' logs | `bt/fairness.test.ts`, `bt/beacon.test.ts` |
| B39 | A call is shown and spoken as letter + number ("G 52") (docs/BINGO_GAME:13) | Browser: sound on, phone | NONE found |
| B40 | Pause and resume by the Organizer or a Host only, signed by their own key. Phones show "Paused by the Host/Organizer… Your card is safe." (W:1342-1420; web/z.js:679; mem:boss-state-2026-10-30-night.md:39) | Browser: organizer pause, then Host pause (Host key registered by the organizer, W:1399). API: `GET /control` | `bt/control.test.ts`, `wt/stop-control.test.ts`, `et/host-setup.test.ts` (by name) |
| B41 | Pause works for games up to 2,000. Above that the game cannot be paused once started, but can still be ended (ctl:262; W:1381; CHANGELOG:15) | API: `PUT /control/key` on a cap-2001 game gives 409 | `bt/control.test.ts` (by name) |
| B42 | The AI can only ASK for pause/resume/stop/delete; the organizer approves in the console (W:1411) | API: `POST /control/request` gives "must approve" | `et/ai-link.test.ts` (by name) |
| B43 | Organizer can end (stop) the game; phones say "The organizer has ended this game." (web/z.js:677) | Browser | `wt/stop-control.test.ts` |
| B44 | Brand moments per card: 1 opening, up to 3 during the game, 1 closing. Each break is 15-600 s in steps of 3; kinds are file, YouTube, slides, speech or lucky draw (1/3/5/10 winners). Automatic breaks are spread evenly (cfg:132-140, validateCfg breaks) | API: settings with 4 mid breaks on 1 card gives 400 | `et/branding.test.ts`, `et/brand-ticket.test.ts`, `bt/config.test.ts` (by name) |
| B45 | Organizer logo may sit in the FREE centre square (docs/BINGO_GAME:7) | Browser | `et/report-logo.test.ts`, `et/branding.test.ts` (by name) |
| B46 | 1-5 rounds, with 90 s between rounds (cfg:115,125) | API: settings with rounds=6 gives 400 | `bt/config.test.ts` (by name) |
| B47 | Rehearsals: 3 free after payment, cap 20, the real game untouched (docs/TEST_HANDOFF:69-70) | API: `GET /rehearsals` | NONE found |
| B48 | Announce: a message to every phone and the big screen (W:1925) | Browser | NONE found by name |

## E. Claims

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B49 | Bingo needs no claim. Every phone works out winners from the public numbers, and "a missed tap never loses a prize" (web/terms.html:34 §9.3; docs/BINGO_GAME:36,39) | API: phones that never press anything still get prizes in `/results` | `bt/houses-runtime.test.ts`, `bt/phone-runtime.test.ts` |
| B50 | Golden Claim button exists only with `?claim=1`, as a mirror. A won prize is held back on the card for at most 10 s or until Claim is pressed (web/z.js:91-95,688-690; mem:game-rules-owner-decisions-2026-10-31.md:23) | Browser: open `z?e=..&claim=1` | NONE found by name |
| B51 | Phone posts claims to `POST /api/z/<id>/claims {pid, claims:[{pattern, idx, round?}]}`, at most 7 per call; a duplicate is stored once; a removed or not-checked-in player is refused (W:1894-1915; rt:344) | API | `et/worker.test.ts` (by name) |
| B52 | **Claim pause:** while a claim is checked the game waits for everyone, at most 60 s, then restarts about 2.4-3 s later. Phones show "A claim is being checked… Your card is safe." (edge/claimhold.ts:1-10; ctl:184; web/z.js:678; mem:boss-state-2026-11-01.md:34). **Off live**: `CLAIM_HOLD` is not in `pw`, and D1 has 0 `chold/` rows | API with the flag on: claim, then `GET /control` shows `holds` | `et/claim-hold.test.ts` (flag on only) |
| B53 | Others are told only by the banner and the paused clock: no name and no seat (web/z.js:678) | Browser: 2 phones | `et/claim-hold.test.ts` (by name) |
| B54 | A false claim leaves no record and needs no Bogey: a claim with no prize following counts as checked when its 15 s window ends (claimhold.ts:5,9) | API: post a claim for a pattern not complete, then `/results` is unchanged | `et/claim-hold.test.ts` (by name) |
| B55 | A true win is accepted only when `quorumFor(n)` different phones agree (half of a tiny game, else 5% with 3-25). `/settle` and `/won` are refused or ignored (cfg:112; W:2071-2073,2089; docs/WINNERS_AND_AUDIT:8-10) | API: `POST /settle` gives refusal; votes from fewer than quorum are not accepted | `bt/houses.test.ts`, `et/worker.test.ts` (by name) |

## F. Patterns, prizes, ties, end of game

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B56 | 10 patterns with max winners: line 3, twolines 2, corners 3, plus 2, x 2, frame 2, stamp 3, letterL 2, letterT 2, blackout 2. FREE counts (cfg:15-26; docs/BINGO_GAME:21-31) | Code; API: settings with corners#4 gives 400 | `bt/houses.test.ts`, `bt/config.test.ts` |
| B57 | Default prize set: Line, Four Corners, X, Blackout (docs/BINGO_GAME:33) | API: new game, `GET /info` | `bt/config.test.ts` (by name) |
| B58 | Optional `winnerCap` 4-100 per prize, off by default (cfg:41-42) | API: winnerCap 3 gives 400 | `bt/winner-cap.test.ts` |
| B59 | One winner per prize line; no shared prize (owner rule 12 Oct) (docs/BINGO_GAME:57) | API: `/results` count per line is 1 | `bt/houses.test.ts` (BG-18/19) |
| B60 | Tie rule: cards that finish on the same number are ordered by `sha256("CB1-TIE|game|seat|tie|house|ordinal")`, and an earlier number always wins. Screens say "same number as another card", never "fate" or "lottery" (game:46-54; docs/BINGO_GAME:58-59) | Code; Browser: a tie note on the Winners list | `bt/houses.test.ts`, `wt/houses-pages.test.ts` |
| B61 | Ranking 1st, 2nd… plus a top-10 list, by prize value, then call number, then the tie order (game:281; docs/BINGO_GAME:60) | Browser: winners screen, big screen, report | `bt/houses.test.ts` |
| B62 | The game ends when every prize line is awarded or 75 numbers are called (docs/BINGO_GAME:33; docs/TEST_HANDOFF:121) | API: `/life` `endedAtMs`; game_log says "All prizes were awarded after N numbers" | `bt/game.test.ts`, `et/gamelog.test.ts` (by name) |
| B63 | Nobody (Organizer, Host, Co-host, AI or the company) can add, change or remove a winner (docs/WINNERS_AND_AUDIT:3; terms §9.1; report mail lifecycle.ts:258). See conflict X5: the `override` route exists | API: `POST /settle` is refused; try `POST /override` (it works for organizer/Host) | NONE for override |

## G. Host powers

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B64 | Roles: Organizer, Host, Co-host, Help Desk and participant (dossier/bingo.md:57; mem:boss-state-2026-10-30-night.md:42) | Browser: each role's console | `et/roles.test.ts`, `et/helpdesk.test.ts` |
| B65 | The Host can pause and resume with their own key, after the organizer approves it (W:1385-1408). Co-hosts help but do not start or pause (terms §9.1) | API: Co-host key on `/control/hostoffer` is refused | `et/host-setup.test.ts`, `et/hostlink.test.ts` (by name) |
| B66 | Host and organizer approve or decline unlisted IDs (B16) and see the invite log (B21) | API | `et/id-invite.test.ts` |
| B67 | Organizer or Host ticks "Prize given" per winner, with the date kept. The winner confirms their own details on the card's own phone (docs/WINNERS_AND_AUDIT:16-18) | Browser | `et/rights.test.ts`, `et/gamerecord.test.ts` (by name) |
| B68 | Cancel needs three confirmations; a paid cancelled game can be moved to a new date within 365 days (W:1648,1656) | API | `et/cancel.test.ts`, `et/reopen.test.ts` |

## H. Organizer e-mail and report

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B69 | Owner rule: send the COMPLETE PDF to the organizer and hosts (not co-hosts) within 3 h of the end, before deletion, retrying at 24/36/72 h (mem:boss-state-2026-10-30-night.md:68-72) | Live: finish a game and check the organizer inbox | NONE (see X6) |
| B70 | As built: one e-mail with a LINK, 3 min after the end, to the game's contact e-mail. The organizer's browser builds the PDF (1,500 people per part). The link stops at 19 h (lifecycle.ts:31-33,243,249) | Live: the inbox mail has a link; open it and save the PDF | `et/owner-mail.test.ts`, `et/reminders.test.ts`, `et/report-logo.test.ts` (by name) |
| B71 | Report holds statistics, the time-stamped game log, prizes, the invite tree and winners. The owner rule says no per-participant rows; the code includes every participant's name and mobile number (lifecycle.ts:254 vs mem:boss-state-2026-10-30-night.md:76-77) | Open a report | NONE |
| B72 | The १३९ mark is on the first page of every PDF (mem:money-three-layers:18) | Open a report PDF and the brochure | `wt/brochure-pdf.test.ts` (brochure only); report: NONE |
| B73 | Bingo sender is `emma@corporatetambola.com` (mem:one-email-id-per-brand-2026-12-04.md:13). Code still uses `hello@` (`pw:28`, edge wrangler MAIL_FROM) | Live mail headers | NONE |

## I. 24-hour deletion and what is kept

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B74 | Participants' details (list, IDs, seats, claims, requests, waiting room, Co-host rows) are deleted 20 h after the end, against a 24 h promise (lifecycle.ts:31; docs/BINGO_GAME:46; docs/RETENTION:7; mem:suite-rules-v1-2:13) | D1 after the end + 21 h: `SELECT count(*) FROM participant/seat/person/claim WHERE eid=?` must be 0; `life.purged_ms` set | `et/retention.test.ts`, `et/privacy.test.ts`, `et/shred.test.ts` |
| B75 | Winners record and prize hand-over kept 365 days (docs/RETENTION:9-10; mem:suite-rules-v1-2:13) | D1: `winner`/`prize` rows after the 24 h purge | `et/retention.test.ts`, `et/gamerecord-life.test.ts`. **See M2: 0 winner rows live** |
| B76 | Organizer and Host details kept; game settings kept (`game_record` for ever); game log for 365 days (lifecycle.ts:257; RETENTION) | D1: `game_record`, `game_log` | `et/gamerecord-life.test.ts`, `et/gamelog.test.ts` |
| B77 | Payments, invoices, `legal_party` are never auto-deleted (docs/RETENTION:25-26; mem:suite-rules-v1-2:13) | D1 after 365-day purge | `et/retention.test.ts` (by name) |
| B78 | Everything else is deleted at 00:00 IST at the end of day 365; an unpublished draft at 30 days (docs/RETENTION:11; cron `17 3 * * *`) | Code | `et/retention.test.ts` |
| B79 | No winner "own yes"; no agreement step (mem:gentle-words-no-agree-rule-2026-11-23.md:9) | Browser: winner screen has only "Confirm your prize details" | NONE |
| B80 | The audit log keeps no person's details in 365-day rows (docs/KNOWLEDGE:18) | Code | `et/audit-1-5-2.test.ts` |
| B81 | Organizer can delete participant data sooner, but not while the game is running (409) (W erase route) | API | `et/rights.test.ts`, `et/privacy.test.ts` (by name) |

## J. Wording rules

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| B82 | Console and organizer screens say "you", never "I/my" (mem:console-voice-rule-2026-11-20.md:7; docs/KNOWLEDGE:6) | Browser read | `wt/console-voice.test.ts` |
| B83 | No tick boxes and no "Accept" button anywhere; only a Terms link; nothing threatening (mem:gentle-words…:10-11; docs/STATE:15) | Browser: join, publish, Co-host | `wt/consent-pages.test.ts`, `wt/wording-1-5-2.test.ts` (by name). **K4 consent still "boxes", see X9** |
| B84 | Flowery, user-favouring tone; no "We do not…"; no we/our/us except the 3 approved sentences; "participants", not players; "invite" allowed (mem:wording-tone-rule-flowery:11; BOSS-PROMPT X1-X7) | Grep | `wt/customer-words.test.ts`, `wt/wording-guard.test.ts` |
| B85 | No "erased", "engagement", "Rs"; a timer says auto-deleted (CHANGELOG:13; BOSS-PROMPT X2) | Grep live pages and mails | `wt/customer-words.test.ts` |
| B86 | Fairness line: "No one knows the next number…", true in code (mem:fairness-wording-all-products-2026-10-29.md:7; docs/BINGO_GAME:16) | Read fair, trust and how-it-works pages | `bt/fairness.test.ts`, `wt/fair.test.ts`, `wt/owner-text.test.ts` |
| B87 | Never "100% secure" or "played by major companies"; the prizes line is "You (the company) give the prizes…" (mem:suite-rules-version-1-1:15) | Grep | `wt/owner-text.test.ts`, `et/owner-fixes-1-4-0.test.ts` |
| B88 | No 18+, gambling or consent lines (mem:central-payment-ledger:21) | Grep "18 or older" | NONE (dossier/bingo.md:95 says it is still present) |
| B89 | Only "India" as the place: no street, town, state or pin. The one exception is "New Delhi, India" in the Terms dispute clause (mem:feedback-no-address-india-only-legal.md:9; mem:owner-rulings-3dec…:15; CHANGELOG:21) | Grep built pages, mails, llms.txt | `wt/no-address.test.ts`, `et/terms.test.ts` |
| B90 | Devanagari १३९ mark: first element of every page body, top centre, 6 px bold, and also in every e-mail (html and text) (mem:owner-rulings-139-devanagari-it-india-2026-12-02.md:11-17; CHANGELOG:19) | API: grep live pages (home checked: present); a real e-mail | `wt/mark139.test.ts` |
| B91 | Rupee sign, never "Rs" (mem:fairness-wording…:10; BOSS-PROMPT X4) | Grep | `wt/customer-words.test.ts` |
| B92 | One privacy line: "designed to follow US privacy laws, the EU GDPR and India's DPDP" (docs/STATE:29) | Grep | `wt/owner-text.test.ts` (by name) |
| B93 | Do not write "verified", "proven" or "secure" about an ID (docs/KNOWLEDGE:19) | Grep | NONE found |
| B94 | Site kept private: noindex, out of search (CL-BINGO row 11) | `curl /robots.txt`, `X-Robots-Tag` | `wt/private-site.test.ts`, `wt/seo.test.ts` |
| B95 | Every change bumps the version in 5 files plus CHANGELOG; the footer shows it (mem:version-numbering-mandatory-2026-11-21.md:11-19; docs/KNOWLEDGE:23) | Live footer = `version.json` (1.8.0 checked) | `et/version.test.ts`, `wt/version-stamp.test.ts` |

---

## X. Conflicts and gaps (to mark to the owner)

- **X1 Claim pause is not running.**
  - The owner ordered "ALL Tambola features incl. claim hold/pause" (mem:boss-state-2026-11-01.md:34).
  - It is built (claimhold.ts) but `CLAIM_HOLD` is not set in `pw`, and D1 holds 0 `chold/` rows ever.
  - Also, the golden Claim button is hidden unless `?claim=1`.
  - "MUST press to claim" (mem:boss-state-2026-10-30-night.md:49) conflicts with Terms §9.3 "no claim is needed" and with auto-settle (docs/BINGO_GAME:39).
- **X2 Ties: two texts in one file.** docs/BINGO_GAME:33 says "Ties share the prize"; lines 57-58 of the same file say "There is no shared prize". The code follows 57-59. Fix line 33.
- **X3 Family invite limit.**
  - Code: 4 (cfg:103), as do docs/STATE:23 and Terms §9.1.
  - docs/BINGO_GAME:43 says "1 to 10 (default 4)".
  - Memory says up to 10 by default 4 (mem:id-invite…).
- **X4 Unlisted person's details.**
  - mem:id-invite…:13 says name, mobile and e-mail.
  - mem:suite-rules-v1-2:12 says name only, with mobile and e-mail optional.
  - docs/BINGO_GAME:42 says no name, no mobile, no e-mail.
  - `ID_ONLY` mode (edge/idonly.ts:1-3) would ask name + location, but it is off live.
  - dossier/bingo.md:95 lists this as open.
- **X5 "Nobody can change a winner" vs `override`.**
  - `POST /api/z/<id>/override` lets the Organizer or a Host give a prize to another card that claimed it, or to nobody. The code comment says "final say" (W:2093; edge/winners.ts:166-181).
  - This contradicts Terms §9.1, docs/WINNERS_AND_AUDIT:3 and the report mail.
  - mem:boss-state-2026-10-30-night.md:51 ("organizer keeps final say") supports it.
  - Owner must pick one. No test covers override.
- **X6 PDF by e-mail.**
  - The owner rule is a PDF to organizer + hosts within 3 h with 24/36/72 h retries.
  - The code mails a link to the organizer's contact address only, 3 min after the end, and the link dies at 19 h (lifecycle.ts:31-33,249). docs/STATE:28 says "No page promises a PDF by e-mail".
  - The report also contains every participant's name and mobile number, against "no per-participant rows".
- **X7 Start/call modes.** Terms §9.1 says a game starts "when the Organizer or a Host presses Start, as the Organizer chose". Bingo has only auto start + auto call (docs/BINGO_GAME:15). It was waived only for 1.5.0 and is still not built.
- **X8 Payment code.**
  - The rule is no own checkout. Bingo still ships its own Razorpay checkout.
  - It is closed only when `PAY_VIA_CONSOLE="1"`; live is "0", meaning free only.
  - docs/BINGO_GAME:54 still says "otherwise directly to Razorpay".
  - The paid chain (B27-B32) cannot be proven live today, and there is no owner paid-path order for Bingo (NOW.md:10 covers Housie and IT Services only).
  - No invoice comes from Bingo for console payments; this is pending owner confirmation (docs/CONSOLE_PAY:28).
- **X9 Consent K4/K6** still say "player" and "name and mobile" and are version-stamped "boxes" (CHANGELOG 1.8.0 "Not done"). This clashes with B83 and B84 and needs an owner order.
- **X10 Approval rules dormant.** The 30-min lapse and family cutoff are coded but gated by `APPROVAL_RULES_FROM_MS = 2099` (approvals.ts:25), so they are off live.
- **X11 Sender address.** Memory says emma@ (4 Dec); code uses hello@.
- **X12 Voice language.** The numbers voice is Indian English (en-IN), but Bingo's market is the USA.
- **X13 Fairness wording.**
  - Bingo: "not the organizer, not the host, not even the software".
  - Owner: "not us".
  - Fine if the owner accepts it.
- **X14 Retention promise text.** mem:pricing-three-cups:14 says "erased within 24 hours", which breaks X2 "never erase/erased". Use "auto-deleted".
- **X15 Owner free test accounts expired.**
  - `OWNER_TEST_FREE` `until` = 1 Dec 2026 (W:299-301), and its comment says "ends 8 Nov": the code and comment disagree.
  - The free path also needs `RUNNER_KEY` (W:344-345).
  - `DEMO_PASSES` is empty.
  - So today no code path makes a free game over 10 people. See section T.

## M. Live D1 read (`corporate-bingo`, f2d1ed1b-77cd-401a-af4c-4c02724688ef, 4 Dec)

- **M1** 750 games in total, newest created about 17 Nov 2026.
  - 622 have a pack; 612 `owner-test` entitlements, all test runs.
  - Max cap ever: 275.
  - All 750 `life` rows are purged; 0 participants, 0 claims. The 24 h purge works.
- **M2** `winner` = 0 rows and `prize` = 0 rows, although winners should be kept 365 days.
  - `game_log` has 45,969 rows over 593 games.
  - Only ONE line in game_log is "All prizes were awarded" (6 Nov).
  - Either almost no game reached a quorum result, or winners are not being written or kept. **Investigate before any "Proven".**
- **M3** 0 `chold/` rows: the claim pause never ran (X1). 0 `override/` rows: never used.

## T. Live 100-fake-player test: harness and plan

**What exists**
- No live fake-player harness for Bingo.
- `C:\ct\test-sites\tools\nodephone.mjs` is Housie-only: it loads `tambola/apps/web/public/zgame.js` + `control.js`, and its endpoints (`/cv`, `/presence`, consent K4) are Housie's.
- `tools/sim2/crowd.ts` in the Bingo repo runs N real `PhoneRuntime`s over HTTP. It is LOCAL ONLY: it needs the sim server (`/__sim/clock`, fake beacon, `x-sim-ip`).
- The only Bingo-named tool in test-sites is `deploy_bingo_live.ps1`.

**What a Bingo nodephone needs**
1. Load Bingo's own `apps/web/public/zgame.js` (`ZG.PhoneRuntime`) and `control.js`, with the same localStorage/IndexedDB shims and the shared real-drand cache as nodephone (beacon domain `CB1`).
2. **Join:** `POST /api/z/<eid>/join` with body `{ empId, name?, device, invite? }` (rt:172; W:1701-1720).
   - Live `ID_ONLY` is off, so `phone` is optional for list-by-ID games. Send no phone.
   - Upload IDs first as the organizer: paste or CSV of `TSTB0001…TSTB0100` through the console. A seat comes back with `pid`.
   - Each fake needs its own `device`. Real per-phone IPs are needed above `JOIN_PER_IP_MINUTE=600` (fine for 100).
3. **Play loop** (no `/cv` or `/presence` in Bingo):
   - `GET /api/z/<eid>/control` about every 3 s (pause/hold/stop file).
   - `GET /seats?after=N`.
   - `POST /claims {pid, claims:[{pattern, idx}]}` when a pattern completes.
   - `POST /vote {pid, device, results}` (rt:469); this is what decides winners.
   - `GET /results`; `POST /over` at the end.
   - Optional `/checkin` if the game asks for it.
4. **Modes to plant**:
   - always-claim
   - never-tap (must still win, B49)
   - false-claim (B54)
   - late join (B25)
   - 5% offline (quorum, B55)
   - two cards (`tickets:2`)
5. **Free or waiver path** (owner choice; no money):
   - (a) Owner adds a test e-mail to `OWNER_TEST_FREE` with a future `until` and redeploys. This needs a code change, a version bump and audits, plus `RUNNER_KEY`.
   - (b) An owner-approved D1 write like Housie's G1-G4: `INSERT INTO entitlement(id,org,pack,payment_id,eid,created_ms) VALUES('ot_…',<org>,100,'owner-test',<eid>,<now>)` and `UPDATE engagement SET pack=100 WHERE id=<eid>`.
     - Check the `consoleMarkPaid` side effects first: the publish mark and the start 2 min after.
     - This is a write to live D1: owner yes needed.
   - (c) A demo pass: add a hash to `DEMO_PASSES` (needs a deploy).
   - (b) is the quickest.
6. **D1 checks after the run:**
   - `settled`/`winner`/`prize` rows and `game_log`, within 20 h.
   - After 20-24 h: participant/seat/claim = 0 and winners still present (B74/B75, M2).

**Plan: 100 fake players on 3 machines**
1. **Owner:** give the waiver yes for (b), or a deploy for (a). Optionally say yes to `CLAIM_HOLD="1"` if the claim pause is to be tested (that is a deploy too).
2. **Laptop:** create the game in the console.
   - Cap 100, 12 s, all 10 patterns with winnerCap off, 1 card.
   - 1 brand break (speech, 60 s, auto), 1 lucky draw break.
   - Upload IDs TSTB0001-0100 plus 5 unlisted IDs. Publish, then apply the waiver.
3. **Split the runner `bingophone.mjs`** (a copy of nodephone with the Bingo endpoints above):
   - Laptop: players 1-40, with the organizer console open in a browser for pause/resume, Host pause, and approving/declining the 5 unlisted IDs.
   - Partner (`ssh raaja@100.75.23.44`, RAM-heavy share): players 41-90.
   - OnePlus through `adb reverse tcp:8888` + proxy: players 91-100, plus 1 real phone in Chrome for the visual checks (claim banner, tie note, १३९ mark, "Your card is safe").
4. **During the game:**
   - At about number 20: organizer pause 30 s, then resume.
   - At about number 35: Host pause and resume.
   - Run 5 fakes in false-claim mode and 10 in never-tap mode.
   - Watch the 503/500 counts as in the Housie run.
5. **After the game:**
   - Ranking and tie note on the real phone and the big screen.
   - Organizer report mail (link, X6) and the PDF opened.
   - D1 checks as in item 6 above, plus a D1 re-check at end + 21 h for the 24 h rule.
6. **Pass criteria:**
   - 100/100 joined; all prize lines awarded or 75 called; one winner per line.
   - Never-tap players still win.
   - False claims leave no winner.
   - Pause shows on every phone within about 1 s.
   - No 5xx above 1%.
   - Purge at 20-24 h with winners kept.

## Summary

- **Rules listed:** 95 (B1-B95).
- **With an automated test:** 78. Many are "by name", meaning the test file was matched by its name and not read in full. B52 is covered only with the flag on; B72 covers only the brochure.
- **No automated test:** 17
  - B7, B26, B28, B39, B47, B48, B50, B63 (override), B69, B71, B73, B79, B88, B93
  - and partly B52, B72, B75
- **Cannot be proven live today because a switch is off:**
  - B27-B32 (pay, `PAY_VIA_CONSOLE="0"`)
  - B52-B54 (claim pause, `CLAIM_HOLD` unset)
  - B26 (approvals gated to 2099)
- **Open conflicts:** 15 (X1-X15).
- **Live data:** M2 (0 winner rows over 750 games) is the most serious finding.
- **CL-BINGO:** 6 Live, 1 in audit, 1 built but off, 1 built, 4 open. Nothing Proven.
