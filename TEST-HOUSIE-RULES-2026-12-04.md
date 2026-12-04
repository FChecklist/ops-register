# Corporate Housie (Tambola): every agreed rule as a testable step (4 Dec 2026)

Read-only research, nothing changed in any repo. Sources: FChecklist/corporate-tambola master at `C:\ct\houdoc` (head 90b927b, 4 Dec 17:09 IST; live `/version.json` = 1.17.0, commit 626dc61), the owner memory notes in `C:\Users\Dell\.claude\projects\C--ct-ct\memory\` (cited as `mem:<file>:line`), and ops-register (`dossier/housie.md`, `checklists/CL-*.csv`, `TEST-HOUSIE-4MODES-2026-12-04.csv`).
Live reads done for this file (read-only): `GET /version.json`, `GET /api/status/health` (`free_only:true, pay_via_console:false`), and two SELECTs on D1 `corporate-tambola` for game Emggrz9 (results in section M).

Paths are short: `cfg` = `packages/beacon/src/config.ts`, `game` = `packages/beacon/src/game.ts`, `ctl` = `packages/beacon/src/control.ts`, `edge/` = `apps/edge/src/`, `web/` = `apps/web/public/`, tests `et/` = `apps/edge/test/`, `wt/` = `apps/web/test/`, `bt/` = `packages/beacon/test/`.
Columns: **Rule** (source) | **How to test** (method: API/D1, Browser, Code) | **Automated test** (file, or NONE). "By name" = test file chosen from its describe/test titles, not read in full.

---

## A. Entry: home / housie site, then the console

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R1 | Every game is reached ONLY through console.corporatetambola.com; home and the housie site send organizers there; no own sign-in or checkout (mem:games-console-only-gate-2026-12-01.md:11-15; CL-RULES-MONEY-PROCESS-14) | Browser: open home and housie on desktop and phone; every "start / free" button lands on the console. API: `curl` the pages and grep links | `wt/console-free-path.test.ts`, `wt/games-standard-1-17-0.test.ts` (free line opens console). Smoke steps 1-16 of TEST-HOUSIE-4MODES PASS 4 Dec |
| R2 | Only free offer text is "Free up to 10 people", and it opens the console (docs/KNOWLEDGE/17-RELEASE-1.17.0.md:3) | Browser + grep of live pages for "up to 20", "Try it first", "Rs 0" (must be absent) | `wt/games-standard-1-17-0.test.ts` |
| R3 | Name "Corporate Housie (Tambola)" on every page, title, mail, llms.txt (17-RELEASE:3; CL-RULES-WORDS-05) | API: grep live HTML, llms.txt, a real mail | `wt/games-standard-1-17-0.test.ts` |
| R4 | Housie is for India (rupee prices), Bingo for the USA (dossier/housie.md:142; mem:market-focus-per-product-2026-12-01.md) | Browser: pricing shows the rupee sign; `/pricing` shows cups 100/250/500 at table prices | `wt/housie-india.test.ts` |
| R5 | Price table unchanged (100=2,399 ... 10,000=29,499; USD column 34...421); cups 100/250/500, 250 "Most chosen", "See all sizes"; sizes to 10,000 (mem:owner-rulings-3dec-delhi-seat-10k-three-cups.md:12-14) | Browser pricing page; Code: price list file vs table | `et/payfirst-price.test.ts`, `wt/games-standard-1-17-0.test.ts` (cups) - by name |
| R6 | Site is private: noindex, robots Disallow, no sitemap (dossier/housie.md:10,107) | API: `curl /robots.txt`, `/sitemap.xml` (404), `X-Robots-Tag` | `wt/private-site.test.ts`, `wt/seo.test.ts` |

## B. Login, hand-off, create

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R7 | Organizer signs in at the console (e-mail + 6-digit code), then a one-time hand-off opens Housie's own screens (dossier/housie.md:109; CHANGELOG 1.16.0) | Browser: sign in at console (UAT codes only, never live codes), press Housie, land in `zc.html` for that game | `wt/console-handoff.test.ts`, `et/console-bridge.test.ts` |
| R8 | Hand-off link works once and for about one minute; a second open gives nothing (wt/console-handoff.test.ts:40) | Browser: open the same link twice | `wt/console-handoff.test.ts` |
| R9 | Console text speaks to the organizer as "you", never "I / my" (mem:console-voice-rule-2026-11-20.md:7-9) | Code grep + Browser read of every step | `wt/console-voice.test.ts` (old `zc.js` count may only go down: 89 first-person strings still listed in dossier:152) |
| R10 | A free game (DEMO GAME) is for at most 10 people; every screen says DEMO GAME (cfg:170-171) | API: create demo, join an 11th player, expect refusal | `et/demo.test.ts`, `et/free-launch.test.ts` (by name) |
| R11 | At most 3 demo games a day per organizer (et/demo-limit.test.ts:14; dossier:153 owner question 2) | API: create 4 demos in a day | `et/demo-limit.test.ts` |
| R12 | New games run at one speed, 12 s per number (wrangler.toml:21 `ONLY_12S=1`) | API: create with another speed, expect refusal; D1 `call_seconds=12` (Emggrz9: 12) | `et/only12.test.ts` |

## C. IDs, invites, joining

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R13 | ONE game link for everybody (mem:suite-rules-v1-2-invite-retention-2026-11-23.md:12) | Browser: publish, one link shown, players use it | `et/join-by-id-chain.test.ts` (by name) |
| R14 | Invite by ONE alphanumeric ID field; employee/vendor/customer ID are wording, not options (mem:id-invite-and-architecture-rules-2026-11-20.md:9) | Browser: create step shows one ID field | `wt/id-invite-pages.test.ts`, `wt/zc-flow-id-default.test.ts` |
| R15 | IDs are normalised: strip non-alphanumerics, uppercase; A-1101 = A 1101 = A/1101 (same:9; edge/empid.ts:14; web/idlist.js:13) | API: upload A-1101, join typing "a 1101" | `et/id-invite.test.ts:37-45`, `et/empid.test.ts` |
| R16 | Listed ID = in, no approval (mem:id-invite...:13) | API: join with listed ID, 200 + seat | `et/id-invite.test.ts`, `et/v2-join-id.test.ts` |
| R17 | Not listed / no ID: player gives name (mandatory), mobile and e-mail optional; request goes to organizer/host who allows or declines (mem:suite-rules-v1-2:12; mem:id-invite:13) | API + Browser: join with unknown ID, see waiting screen, approve in console | `et/id-invite.test.ts:53`, `wt/id-waiting-words.test.ts` |
| R18 | Pasting a long ID list works (releases 1.10.1) | Browser: paste 1,000 IDs | `et/join-csv.test.ts`, `wt/idlist.test.ts` (by name) |
| R19 | Family/guest invites: default 4 per person, organizer may set 1 to 10; organizer, hosts, co-hosts any number (cfg:85,140-141) | API: settings `invites.per=11` refused | `et/people.test.ts` (by name) |
| R20 | One phone, one ticket entry: a second join from the same device is refused (edge/worker.ts:1995) | API: join twice with same device id, 409 `device-used` | `et/join-matrix.test.ts` (by name) |
| R21 | A late joiner counts numbers only from 90 s after joining; joining inside the 2-minute set-up is not late (cfg:183-186) | Code/API sim | `bt/late-joiner.test.ts:45-83` |

## D. Tickets and publish

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R22 | 1, 2 or 3 tickets per player; never 4, never a strip of 6 or more (cfg:174; mem:housie-max-two-tickets-2026-12-01.md:11-14) | API: create with 4 tickets, expect plain refusal | `et/tickets-three.test.ts:25`, `bt/tickets-three.test.ts` |
| R23 | Ticket count can change freely before anyone joins; after a join, a change to or from 3 is refused (409 tickets-locked) (et/tickets-three.test.ts:34-44) | API | `et/tickets-three.test.ts` |
| R24 | A saved 3-ticket game is never reset to 1 by a late page load (releases 1.15.0; CL-RULES-MONEY-PROCESS-05) | Browser: slow network reload, save step 3 | `wt/tickets-load-safe.test.ts`. OPEN edge case listed in REG-PENDING (Step 3/4 save can still reset when count fails to load) |
| R25 | Per-ticket prizes and the Super Bumper House exist only for 2-ticket games (cfg:174 tickets comment) | API: 3-ticket game with `full2` reward refused or dropped | `et/tickets-three.test.ts:34` |
| R26 | Publish shows one link; a draft has no link (releases 1.1.7) | Browser | `wt/wp04-publish-blank.test.ts` (by name) |
| R27 | Bigger than 10 people needs payment; today paid path is OFF (health `free_only:true`, wrangler.toml:26 `PAY_VIA_CONSOLE="0"`) | API: `/api/status/health` | `et/pay-via-console.test.ts` |

## E. Payment chain

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R28 | Chain: home, console, Moneypenny credits, IT Services by Rajat Agarwal, Razorpay; games call only Moneypenny (mem:suite-rules-version-1-1-2026-11-20.md:12; mem:money-three-layers-permanent-2026-11-27.md:7,10) | Browser walk on UAT with paid switch on (owner's yes needed); Code: Housie holds no wallet (edge/console-adapter.ts:162,186) | `et/pay-via-console.test.ts:45-62` (payable/paid once, no money in Housie's books) |
| R29 | Organizer, host and payer never leave console.corporatetambola.com; the payframe is an overlay (mem:suite-rules-version-1-1:12) | Browser on console (not this repo) | NONE in Housie repo; console/IT Services repos |
| R30 | Payee shown is only "IT Services by Rajat Agarwal", via Razorpay; no other payee or gateway (mem:payments-only-itservices-razorpay-2026-10-29.md:11-13; KNOWLEDGE/01:6) | Browser: pay screen, receipt, invoice PDF | `et/v2-receipts.test.ts`, `et/ledgerc.test.ts` (by name) |
| R31 | The payer sees only "Pay" and IT Services (brief; no single source line found - closest is mem:suite-rules-version-1-1:12) | Browser on console pay screen | NONE |
| R32 | With `PAY_VIA_CONSOLE="1"` Housie's own pay, credit and proforma routes answer 410 (edge/console-adapter.ts:243-247) | API on UAT: `POST /api/checkout` gives 410 | `et/pay-via-console.test.ts` |
| R33 | With the switch not "1" the console takes no payment for Housie: nothing payable, no paid notice accepted (edge/console-adapter.ts:207-208) | API: payable route on live returns not payable | `et/pay-via-console.test.ts` |
| R34 | Money switches stay OFF until the owner tests and says yes (mem:games-console-only-gate:15; CL-RULES-MONEY-PROCESS-03) | API: health `pay_via_console:false` (TRUE today) | NONE (manual check) |
| R35 | No money-back; unused amount stays as credit 365 days (dossier:145; CL-RULES-MONEY-PROCESS-04) | Browser: terms/refund page wording | `et/terms.test.ts`, `et/credit.test.ts` (by name) |
| R36 | Invoice: "GST is not applicable"; invoices kept as law requires, never auto-deleted (mem:money-three-layers:7; mem:suite-rules-v1-2:13) | Code/PDF read of `edge/pay.ts:859` invoice | `et/wp06-for-it.test.ts` (by name) |

## F. The four modes and the speed rules

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R37 | 4 modes = start (by itself at the time / I press Start) x calls (the game does / I do) (FOUR_MODES_REPORT.md:10-13; cfg:143-145) | Browser: run G1-G4 of TEST-HOUSIE-4MODES (all PENDING) | `bt/modes.test.ts`, `et/modes.test.ts`, `wt/modes-pages.test.ts`, `bt/modes-phone.test.ts` |
| R38 | Manual play ("I do") only up to 1,000 people; above, refused with a plain line (FOUR_MODES_REPORT.md:43; edge/modes.ts:25) | API: cap 1,001 + callMode host | `et/modes.test.ts` (1000/1001 boundary) |
| R39 | Press Start only up to 2,000 people (FOUR_MODES_REPORT.md:43; ctl:407) | API: cap 2,001 + startMode manual | `et/modes.test.ts` |
| R40 | Start is possible only from the scheduled time; number 1 comes in the Start round (FOUR_MODES_REPORT.md:10,31) | API: Start before time, refused | `bt/modes.test.ts` |
| R41 | A manual-start game nobody starts is never started by the system; it ends 24 h after its time (FOUR_MODES_REPORT.md:41) | API/time-travel sim | `et/unplayed.test.ts` (by name) |
| R42 | Pause / Resume / End only up to 2,000 people; above, only Start (ctl:60,209,407) | API: pause in a 2,001 game, BIG_GAME_REFUSAL | `bt/control.test.ts`, `wt/stop-control.test.ts` (by name) |
| R43 | After a Resume the next number comes a full 12 s later (ctl:62,313-316) | Code/API sim | `bt/resume-full-gap.test.ts` |
| R44 | An open pause ends by itself (no room frozen for ever); a timed pause at most 24 h (ctl:48,75) | Code | `bt/control.test.ts` |
| R45 | Host cannot pick the number: order always from the public beacon (releases 1.11.0; cfg:142) | API: host "next" has no number field | `et/hostcalls.test.ts`, `et/manual-play.test.ts` |
| R46 | Settings stay editable until Start for a manual-start game; Host/AI/Organizer may edit, Co-host/player may not (FOUR_MODES_REPORT.md:11) | API with each key kind | `et/modes.test.ts` |

## G. Brand breaks and branding

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R47 | Brand moments per ticket held: 1 opening, 3 during, 1 closing per ticket (5 / 10 / 15); lucky draws count as during-game moments (cfg:194-199,293) | API: 4 breaks in a 1-ticket game refused | `bt/config.test.ts`, `et/branding.test.ts` (by name) |
| R48 | Openings fit inside the 2-minute wait; auto breaks evenly spread after number round(90k/(n+1)) (cfg:200-203) | Code | `bt/config.test.ts` (by name) |
| R49 | Breaks shift the numbers for everyone the same way (cfg:228; lifecycle.ts:122) | Browser on 2 phones during a break | `bt/phone-runtime.test.ts` (by name) |
| R50 | Brand = name 1-40 chars, ONE of 8 fixed colours, optional logo (PNG/JPEG/WebP, stored at most 30 KB, 48-192 px, ratio at most 4) (cfg:91-106,325-337) | API: each colour of the UI list must save | `et/brand-ticket.test.ts:34-49` (server only; NO test that UI colours equal server colours - see conflict C1) |
| R51 | YouTube breaks only from youtube.com / youtu.be (cfg:231,312) | API | `et/branding.test.ts` (by name) |

## H. Claim flow

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R52 | Real housie: the ticket never marks itself; player taps numbers and presses Claim (cfg:146-149; owner rule 22 Oct) | Browser on a phone | `bt/real-housie.test.ts`, `et/real-housie.test.ts`, `wt/realhousie-pages.test.ts` |
| R53 | A prize is won only by a claim that matches the public numbers at the exact completing call (game:92-96,114-119,198) | API: claim with wrong idx, not counted | `bt/game.test.ts`, `bt/prize-engine.test.ts` |
| R54 | A player who never claims never wins (game:94) | Sim: complete but no claim | `bt/real-housie.test.ts` |
| R55 | Claim time: before the next number (default), or 1-10 numbers if the organizer chose more (cfg:151-155,250-252) | API: claimWindow 11 refused; claim at window edge | `bt/claim-deadline.test.ts`, `bt/claim-window-option.test.ts`, `et/claim-window.test.ts`, `et/claim-window-option.test.ts` |
| R56 | Late claim: kind message "Ohooo! Sorry, you pressed Claim after the next number..." and no prize (cfg:406-408) | Browser: claim one call late | `bt/claim-text.test.ts`, `wt/claim-window-wording.test.ts`, `bt/late-claim-cursor.test.ts` |
| R57 | A claim while number 90 is still the latest number wins (owner ruling Q3, 29 Oct) (bt/last-number-claim.test.ts:1-2) | Sim/live: claim after 90th number | `bt/last-number-claim.test.ts` |
| R58 | False claim = Bogey: does not count, player fixes marks and may claim again; 2 Bogeys on the same prize put that ticket out of it (game:95,99; edge/ai-go.ts:42) | Browser: wrong claim twice | `bt/bogey-retry.test.ts`, `et/bogey-once.test.ts` |
| R59 | Other players are told: calm pop-ups "Ticket 214 has claimed Top Line. Checking now", then correct / not correct, and that the prize is gone; ticket numbers only, never names (releases.json 1.4.3 line 473; DESIGN_CLAIM_PAUSE_1_4_4.md:30) | Browser on 2+ phones | `et/claim-signal.test.ts`, `wt/claim-ui-pages.test.ts` |
| R60 | The game PAUSES for everyone while a claim is checked, then goes on for everyone; hold at most 60 s, never stuck (owner order 1 Nov; edge/claimhold.ts:1-5,30) | D1: `SELECT count(*) FROM kv WHERE k LIKE 'chold/%'`; live game control file shows `holds` | `et/claim-hold.test.ts` (only with flag on). **Flag `CLAIM_HOLD` is not in wrangler.toml; D1 has 0 hold records ever (4 Dec) -> rule NOT active live. Also never in host-call mode (ctl:293) and not in games over 2,000 (claimhold.ts:28)** |
| R61 | Claim review (optional, off by default): Host approves or rejects with a short reason players can read (KNOWLEDGE/01:14; OWNER-NOTE:15,45) | API with review on | `et/v2-claims.test.ts` |
| R62 | Winners are accepted only when enough different phones agree (quorum: half in tiny games, 5% capped 3-25) (cfg:175-179) | D1: settled rows after a game | `bt/game.test.ts` (by name) |

## I. Prizes, ordinals, ties, end of game

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R63 | 20 houses incl. Early 5/7/10, lines, Two Lines, Corners, Star, Plus, Frame, ..., Full House, Super Bumper (2 tickets, all 30 numbers), Unlucky (cfg:47-68) | Code + Browser prize list | `bt/houses.test.ts`, `bt/houses-runtime.test.ts`, `wt/houses-pages.test.ts` |
| R64 | Default prizes for a new game: Early 5, Top, Middle, Bottom, Corners, Star, Full House, one winner each (cfg:193,211) | API: create without rewards | `bt/config.test.ts` |
| R65 | Up to 100 winners per house; Unlucky exactly 1; at most 300 positions per game (cfg:44,67,205) | API: 101st reward refused | `bt/multiwin.test.ts`, `bt/config.test.ts` |
| R66 | 2nd, 3rd... needs the one before it (cfg:285) | API: send ordinal 2 without 1 | `bt/config.test.ts` (by name) |
| R67 | Ordinal names right everywhere: 1st, 2nd, 3rd, 11th-13th, 21st... (releases.json:167) | Browser/certificate/log | `et/ordinal-names.test.ts`, `et/ordinal-certs.test.ts` |
| R68 | Ties, organizer picks per game: `share` = all finishing on the same number share that position (next position goes to the next distinct call); `next` = they take the next positions in a public fixed tie-break order (cfg:45-46,259-262; game:66-81) | API: both settings; D1 settled rows | `bt/multiwin.test.ts:22-38` |
| R69 | New games default to `next`; games stored before the setting keep `share` (cfg:212,262) | API: create, read back | `bt/config.test.ts` (by name). Emggrz9 was saved with `share` (see M2) |
| R70 | Super Bumper: one entry per player (both tickets together), positions in call order (bt/super-bumper.test.ts:18-25) | Sim | `bt/super-bumper.test.ts` |
| R71 | Unlucky: fewest marked numbers when the first Full House is done (or all other prizes, or game over); tie by public hash; Organizer/Host/Co-host seats excluded (cfg:67; game:177-195) | Sim | `bt/game.test.ts` (by name) |
| R72 | When every prize is won: end the game (default) or keep calling to 90 (organizer choice `afterPrizes`) (cfg:246-248; lifecycle.ts:98-121) | API: both; check end time = window close after last prize | `bt/phone-runtime.test.ts`, `et/gamerecord.test.ts` (by name) |
| R73 | Otherwise the game ends after number 90 plus one call gap; a prize line nobody won stays unawarded (lifecycle.ts:116-120) | D1 on a finished game | `bt/last-number-claim.test.ts` |
| R74 | Organizer has the final say after the game: "Change winner" can give a prize to another claimant or to nobody; every change kept (releases.json:612); Host key keeps `override` too (OWNER-NOTE:56) | API: `override` with organizer and host keys | `et/v2-host.test.ts`, `et/rights.test.ts` (by name) |
| R75 | Winners confirm the name/mobile the prize goes to on their own phone; organizer ticks "Prize given" (lifecycle.ts:333; edge/ai-link.ts:51) | Browser: winner phone + console | `et/rights.test.ts` (by name) |
| R76 | Certificates: name or ID, game id, ticket, prize; public check page has no personal data (KNOWLEDGE/01:7) | API: `GET /api/v2/verify/{certId}` | `et/v2-certs.test.ts`, `et/verify.test.ts` |

## J. Host and Co-host

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R77 | Roles: Organizer, Host (at most 5 per account; game-only Host keys do not use them up; at most 5 per game), Co-host (OWNER-NOTE:48; mem:tambola-roles-console-release-2026-10-07) | API: add a 6th Host | `et/roles.test.ts`, `et/v2-host.test.ts` |
| R78 | Co-hosts: limit per game default 100, 10 to 1,000 (edge/people.ts:35) | API | `et/people.test.ts` (by name) |
| R79 | Host can: watch, announce (160 chars, one per 5 s), hand over prizes, override, call numbers in host mode, press Start/Pause (OWNER-NOTE:21,44; edge/ai-functions.ts:46) | API with `cth_` key | `et/hostcalls.test.ts`, `et/v2-host.test.ts` |
| R80 | Co-host cannot read the team list, cannot edit settings (et/roles.test.ts:54; FOUR_MODES_REPORT:11) | API with `ctc_` key | `et/roles.test.ts` |
| R81 | Host can step down; organizer can hand over the seat; during a live game hand-over needs the organizer's yes (KNOWLEDGE/01:15) | API | `et/v2-host.test.ts` |
| R82 | Host key without personal data: limited rights, ends with the game, keeps `override` (OWNER-NOTE:21,44,56) | API | `et/v2-host.test.ts`, `et/v2-route-walk.test.ts` |
| R83 | An AI key never sees names or mobiles, cannot publish, pay, approve claims, erase (OWNER-NOTE:38) | API with `cta_` key | `et/v2-ai-key.test.ts`, `et/ai-privacy.test.ts` |
| R84 | Organizer, Host, Co-host seats are flagged and cannot win Unlucky (game:177) | Sim | `bt/game.test.ts` (by name) |

## K. Organizer e-mail with the report PDF

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R85 | After the game the organizer gets one branded e-mail with a link to the full report; the PDF is built on the organizer's own device from that link (edge/lifecycle.ts:310,317,331) | Live: finish a game with a real organizer address; open link, save PDF | `et/report-email.test.ts:40-69`, `et/report-logo.test.ts`, `wt/pdf-assets.test.ts`. **No PDF is attached to the mail (`sendReportMail(..., [], ...)` lifecycle.ts:317) - see conflict C4** |
| R86 | Report link works for a limited time; a reminder mail goes if it was not opened (lifecycle.ts:333,442) | Live/time sim | `et/report-email.test.ts` (by name) |
| R87 | Report PDF content: winners, prizes, every claim, rule line from the real tie setting (cfg:156-167; et/report-email.test.ts:40) | Browser: open PDF | `et/report-email.test.ts`, `et/gamelog.test.ts` |
| R88 | Invoice/payment mails tried again, with a Cloudflare Email fallback (releases 1.9.1, 1.9.2) | API | `et/mail-retry.test.ts`, `et/mail-fallback.test.ts` |
| R89 | Every e-mail carries the brand header/footer and the 139 mark (edge/brand.ts:2; mem:owner-rulings-139-devanagari:17) | Read a real mail | `et/mark139.test.ts` (by name), `et/report-email.test.ts` |

## L. Data kept and deleted

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R90 | Participant details deleted within 24 h of game end everywhere (job at about 20 h) (mem:suite-rules-v1-2:13; docs/RETENTION.md:7,17; edge/ai-facts.ts:12) | D1: for Emggrz9 (ended 4 Dec ~17:20 IST) `SELECT count(*) FROM participant WHERE eid='Emggrz9'` must be 0 by 5 Dec ~17:20 IST (250 today) | `et/param-life.test.ts`, `et/erase-real-end.test.ts`, `et/shred.test.ts` |
| R91 | Winners kept 365 days (name, mobile, e-mail if any, game id, ticket) (OWNER-NOTE:37 K4; RETENTION.md:19-20) | D1: `winner`/`prize` rows still there after 24 h | `et/retention.test.ts`, `et/gamerecord-life.test.ts` (by name) |
| R92 | Organizer, Host, Co-host details and AI log kept 365 days (lifecycle.ts:336) | D1 after 24 h | `et/unplayed.test.ts:90` |
| R93 | Who-played chain kept 365 days, limited to ID, seat, time, how admitted, approver (mem:suite-rules-v1-2:13) | D1 after 24 h | NONE found by name |
| R94 | Payer, invoices, billing kept as law requires, never auto-deleted (mem:suite-rules-v1-2:13) | D1 orders/invoices after 365 d logic | `et/unplayed.test.ts:90` |
| R95 | Everything else about the game deleted at 00:00 IST at the end of day 365 (lifecycle.ts:337; RETENTION.md:21) | Code/time sim | `et/gamerecord-life.test.ts` (by name) |
| R96 | Console report hold at most 96 hours (mem:suite-rules-v1-2:13) | Console repo | NONE in Housie repo |
| R97 | A game that never started: guest data deleted at scheduled end + 20 h (et/unplayed.test.ts:79-80) | Sim | `et/unplayed.test.ts` |
| R98 | Organizer can delete sooner (console Delete, AI request, reply mail) (lifecycle.ts:340) | API | `et/cancel.test.ts`, `et/delete-margin.test.ts` (by name) |

## N. Wording rules

| # | Rule (source) | How to test | Automated test |
|---|---|---|---|
| R99 | No tick boxes or agree buttons anywhere; only a Terms link (mem:gentle-words-no-agree-rule-2026-11-23.md:10-11) | Browser + grep of every page for `type="checkbox"` used as consent | `wt/consent-pages.test.ts:36,54` (join and publish). **Old console still has acknowledgement tick boxes (web/console.js:632-633) and a tick in board.js:198 - see C6** |
| R100 | Gentle, polite, nothing frightening; "auto-deleted" not "erased" (same:11; CL-RULES-WORDS) | Grep customer text | `et/no-erase-words.test.ts`, `wt/wording-guard.test.ts`, `wt/wp01-wording.test.ts` |
| R101 | No we/our/us except 3 approved sentences (CL-RULES-WORDS-01) | Grep | `wt/games-standard-1-17-0.test.ts` (by name) |
| R102 | Rupee sign, never "Rs" (CL-RULES-WORDS-04; mem:fairness-wording:10) | Grep pages and mails | `wt/games-standard-1-17-0.test.ts` |
| R103 | Devanagari १३९ mark, top centre, every page, mail and PDF first page; never Latin, never translated (mem:owner-rulings-139-devanagari:15-17; mem:money-three-layers:16-18; 17-RELEASE:4) | Browser at widths 360-430; grep mails | `et/mark139.test.ts` |
| R104 | India only as place: no street, city, state, pin in any page, legal text, footer, llms.txt, mail, invoice (mem:feedback-no-address-india-only-legal.md:9-13; 17-RELEASE:5) | Grep for Ghaziabad, Indirapuram, 201014, Uttar Pradesh... | `et/no-address.test.ts`, `wt/games-standard-1-17-0.test.ts` (X8 block) |
| R105 | Only exception: Terms dispute seat "New Delhi, India" (mem:owner-rulings-3dec:15) | Read /terms | `et/terms.test.ts` (by name) |
| R106 | Fairness line: "No one knows the next number. Not the organizer, Host, Co-host, AI assistant..."; "digitally signed", true in code (mem:fairness-wording-all-products-2026-10-29.md:7) | Read fair/trust/brochure/guide pages (web/fair.html:21, trust.html:21, brochure.html:59, organizer-guide.html:82) | `et/ai-enablement.test.ts` (trust page equals facts); code truth: `bt/beacon.test.ts` |
| R107 | Prizes line: "You (the company) give the prizes directly to the winners"; never "100% secure", "played by major companies" (mem:suite-rules-version-1-1:15) | Grep | NONE found by name |
| R108 | Never write "no data is taken" (mem:pricing-three-cups:14) | Grep | NONE found by name |

---

## Conflicts and gaps found (mark these to the owner)

- **C1 Brand colours differ between UI and server.** Server accepts 8 (`cfg:93`: #0B3D91 #1B7F5C #B3261E #6A1B9A #C26A00 #00798C #37474F #AD1457). The older console `web/zc.js:506` matches. The new organizer screens `web/pack/zc-flow.js:144` (opened first since 1.8.2, vendored from the console) offer 6: #0B3D91 #1A7A46 #B3261E #7A3EB1 #C75B00 #0F6E7A. Four of them (#1A7A46, #7A3EB1, #C75B00, #0F6E7A) fail `validateCfg` (`cfg:334`, "Pick one of the brand colours from the list."). Test: pick Green/Purple/Orange/Teal in the new screens and save. No test compares the two lists.
- **C2 Claim pause.** The owner ordered a pause on every claim (1 Nov). Built behind `CLAIM_HOLD` (claimhold.ts:5), but the flag is not set in wrangler.toml and live D1 has **0** hold records ever, so it is not running. It is also never applied in host-call mode (ctl:293) or above 2,000 people. The 1.4.3 design note (DESIGN_CLAIM_PAUSE_1_4_4.md:15,37) says that stopping at the very moment of a claim cannot be done for every phone.
- **C3 Super Bumper 2nd prize (Emggrz9).** See M2. It follows the code rule but the organizer cannot get it, and nothing warns them.
- **C4 "Organizer e-mail with PDF".** The mail has no PDF attached. It carries a link and the PDF is built on the organizer's own device (lifecycle.ts:310,331). TEST-HOUSIE-4MODES steps 66/100/134/168 expect "e-mail with PDF received". The owner should confirm which is wanted.
- **C5 "You cannot choose or change a winner".** The report mail says this (lifecycle.ts:339). The organizer "Change winner" final say (releases.json:612) and the Host `override` (OWNER-NOTE:56) both contradict it.
- **C6 No tick boxes.** The rule is in mem:gentle-words. The old console `web/console.js:632-633` has acknowledgement tick boxes ("I understand that after the first 60 seconds..."). `web/board.js:198` and the "Tick the boxes" help line (dossier:152, z.js:220) are also still listed. The "Prize given" tick is a record, not consent.
- **C7 Join by ID vs mobile.** Owner rule: ID only, mobile optional (mem:id-invite). The engine default is still `verify: "mobile"` (cfg:172-174), and the report mail promises to delete "name, mobile number" (lifecycle.ts:329,335). The pending owner decision "join method (mobile vs ID)" is in dossier:157. Check the console's default for new games.
- **C8 Co-host limit.** Memory says Co-hosts are unlimited (mem:tambola-roles-console-release-2026-10-07). The code limits them to 10-1,000, default 100 (people.ts:35).
- **C9 Payment.** Rule: no own checkout. Housie still ships its own Razorpay checkout code and `/pay` page (pay.ts; dossier:27,152). They are blocked only when `PAY_VIA_CONSOLE="1"`, but live is "0", which means free only. So the paid chain (R28-R31) cannot be proven live today.
- **C10 Retention wording.** Some V2 lines say a winner's name is deleted within 24 h, against K4's 365 days (OWNER-NOTE:37). This is still open in 05-OPEN-ITEMS.
- **C11 Winner "own yes".** v1.2 said winners are kept "with own yes" (mem:suite-rules-v1-2:13). v1.3 removed any agreement (mem:gentle-words:9). Check that no winner consent step remains.
- **C12 Pricing memory.** pricing-three-cups (2,872/4,872/7,882) is superseded by the 3 Dec ruling (table prices, cups 100/250/500). Use the 3 Dec ruling only.

## M. Live data checked against the rules (D1 read, 4 Dec ~18:30 IST)

- **M1 Emggrz9 settings:** tickets 2, cap 250, 12 s, `ties = "share"`, `keepCalling` absent (end when prizes are won), claimWindow default 1, auto start + auto calls. Data: 13 settled lines plus 14 winner rows (Full House ticket 1, 1st was shared by 2 seats), 792 claims, 0 bogeys, 250 participants still present (inside 24 h).
- **M2 Super Bumper 2nd (`0:full2:2`) not awarded.** The first Super Bumper completion was at idx 89, the 90th and last number (`full2#1@89`). Only 1 `full2` claim was stored. Under `share` (R68, game:72-73) the 2nd position goes to the next *distinct* later call. No call comes after number 90, so the 2nd Super Bumper can never be won once the 1st lands on number 90, whoever claims. **This is the coded rule, not a crash.** The rule gap: the console lets an organizer plan a prize that may be impossible, with no warning. Under `next`, a second person finishing on number 90 would have taken it, but only one claim arrived. Fake players also claimed only once, so the kit's claim behaviour should be checked too. Owner decision needed: warn in the console, use `next` for Super Bumper, or allow "share the last call".
- **M3 Emggrz9 was saved with `share`** although new games default to `next` (cfg:212). Check how the console/kit sends `ties`. The console may be sending "share" on purpose.
- **M4 Claim hold:** `chold/` records over all games = 0. The claim pause has never run live (C2).
- **M5 24-hour deletion check due:** re-run `SELECT count(*) FROM participant WHERE eid='Emggrz9'` after 5 Dec ~17:20 IST. It must be 0 (R90), and `winner` must still be 14 (R91).
- Also open from the run (dossier:3): about 730 HTTP 500s on `GET /cv` and 4.5% 503s. These are not rule issues but are needed for "Proven".

## Summary

- Rules listed: **108** (R1-R108).
- With a named automated test: **101**. The rows marked "by name" mean the test file was chosen from its title and not read in full. Four of the 101 are covered only in part: R50 (no test that the UI colours equal the server colours), R60 (tested only with the flag on), R85 (no test for a mailed PDF) and R99 (the old console tick boxes are not tested).
- No automated test (manual/live check only): **7**, namely R29, R31, R34, R93, R96, R107 and R108. R29, R31 and R96 belong to the console, Moneypenny and IT Services repos.
- Rules that cannot be proven live today because a switch is off: R28-R33 (paid path, `PAY_VIA_CONSOLE="0"`) and R60 (claim pause, `CLAIM_HOLD` unset).
- Conflicts: **12** (C1-C12). Live-data findings: **5** (M1-M5). The two noted by the owner are confirmed: C1 (4 of 6 UI colours are refused by the server) and M2 (2nd Super Bumper is impossible under `share` when the 1st completes on number 90).
