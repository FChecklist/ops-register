# TAMBOLA STANDARD, 2 Dec 2026 (step 1 of 2: what Corporate Housie (Tambola) already decided; other products copy it)
Read-only. Checked 2 Dec 2026 (live pages fetched ~10:00 IST; repo C:\ct\hsfix2 = master e198c0d = live 1.16.0, deploy f6211af7, rollback e871ec9d).
Method (all five places): memory notes; ops-register (BOSS-PROMPT, pending.csv, STATE-GAMES, STATE-PLATFORM); marketing-ledger (origin/main plans/ and boss/, because the local plans/ folder is stale and lacks SUITE-RULES v1.1/1.2/1.3, PRICING-THREE-CUPS, RULES-VERSION-HISTORY); repo (CHANGELOG, releases.json 66 entries, docs/KNOWLEDGE, tests, git log); live housie/home/console/bingo/luckydraw pages (saved to C:\ct\state-read\ts\*.txt, scanned with python).
Rules version in force: marketing-ledger RULES-VERSION-HISTORY says 1.3 (23 Nov). This note = Tambola Standard "TS-1" (adds the three 2 Dec rulings).
Updated in place 23 Dec 2026 (WO-01, owner answers A on the decision pack): new section 0c (fixed sentences, retention table, prices, word list, recorded rules); 0b marked settled; rules W3, W8, W13, W15, F3, F6, F7, F11, L4, L5, L6, MY5, MY6, MY8 reworded to match 0c. Older text stays in git history.
Updated in place 28 Dec 2026 (owner answer "All say credits"): 0c gets row P8; in the chat it replaces the P1 sentence (moneypenny 0.5.12, live 28 Dec 2026). Older text stays in git history.

## 0. The three latest owner rulings (2 Dec 2026, verbatim in ops-register BOSS-PROMPT.md and pending.csv "game card copy")
| # | Ruling | Short rule |
|---|---|---|
| R1 | "Try it first: up to 20 people, no prizes, no payment - we dont have this; we have Free up to 10 people." | The only free offer is "Free up to 10 people". No "up to 20". No "Try it first" line. |
| R2 | Game names: "Corporate Housie (Tambola)". | Every visible game title is "Corporate Housie (Tambola)". Replaces "Corporate Tambola" (BRANDING.md 5 Oct: "never Tambola alone"). |
| R3 | Focus: close group, invite only, corporate teams, employees, family, customers, vendors; no "100,000 people" claim; simple global English. | All pages, cards and ads follow this audience; no size boast. |

## 0b. Conflicts inside the owner's own earlier rules (settled 23 Dec 2026 by owner answer A on D-12; the settled words are in 0c; this table is kept as history)
| # | Conflict | Older rule | Newer rule | Live today |
|---|---|---|---|---|
| X1 | "we" | 29 Oct style guide + 31 Oct: never "we/our/us", say "the system" | 20 Nov v1.1 approved "We keep billing data for audit and tax reasons."; 23 Nov v1.3 "We keep your name... 365 days"; 29 Oct footer "We work closely with HR teams" | Housie front page has 7 "we" (FAQ lines of 6 Oct, never reached by the 1 Nov pass) |
| X2 | "erase" | 1 Nov: customer text never says erase (test no-erase-words) | 23 Nov v1.2/v1.3 and pricing copy use "erased within 24 hours" | Housie says "deleted"; home says "erased" |
| X3 | "invite" | 29 Oct: never "invite" | 20 Nov owner text "Invite people with just an ID"; 1.10.0 | Housie front page still uses "invite" (2 hits) |
| X4 | "Rs" vs rupee sign | 29 Oct, 20 Nov: use the rupee sign | Spec price block draft (27 Nov) and pricing note write "Rs" | Housie pricing: "at Rs 0" |
| X5 | Name | BRANDING 5 Oct: "Corporate Tambola" | 26 Nov: Tambola = Housie, one product; 2 Dec R2 | Live title/capabilities say "Corporate Tambola" |
| X6 | Free wording | Menu "Free demo game"; "Try a free game with 10 people" | R1 "Free up to 10 people" | All three game sites + home |
| X7 | Participants word | 29 Oct: "participants", not "seats/places" | 23 Nov v1.2 uses "seat number" in the 365-day chain line | not checked on screen |

Settled 23 Dec 2026 (owner answer A on D-12, decision pack 23 Dec): X1 third person, no "we / our / us" outside the three approved sentences; X2 never "erase", a timer says "auto-deleted"; X3 "invite" is allowed; X4 the rupee sign, never "Rs"; X5 "Corporate Housie (Tambola)" (R2); X6 only "Free up to 10 people"; X7 "participant" and "game link".

## 0c. Fixed sentences and word list (THE phrasebook; owner answers A, 23 Dec 2026)
Source: decision pack 23 Dec 2026 (D-01 to D-30 all answered A) and the owner's answers on the conflicts of the same day. Every site, console, chat, e-mail, invoice and work order copies these lines from here, word for word. A line that is not here has no fixed wording yet: do not invent it (mark it NEEDS-OWNER-WORDS and propose a DRAFT for the owner).

### Fixed sentences (copy exactly)
| # | Decision | Fixed text | Where |
|---|---|---|---|
| P1 | D-06 A | "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." | every game page, console, chat answer and invoice that speaks about refunds |
| P2 | D-06 A (owner, non-game products) | The same sentence with "with the game" replaced by "with your account": "A cancelled or unused amount stays with your account as credit for 365 days; a wrong or double charge is refunded in full." | only on pages of products that are not games (for example IT Services services) |
| P3 | D-06 vs D-10, owner A | Rule, not display text: an accidental double charge is refunded in full; the spare pack applies only to a second payment the payer chose to keep for another game. | checkout rules MY8 and step 82 |
| P4 | D-05 A | "Free up to 10 people" | the only free offer, everywhere; rehearsals only after payment; no "Demo" label, no "Try it first", no "up to 20", no "Rs 0 - no payment needed" step |
| P5 | D-18 A | "GST is not applicable" | every invoice |
| P6 | D-19 A | "New Delhi, India" as the court seat | the legal document only; the one allowed exception to the "India only as a place" rule (W13, L4, CL-RULES-WORDS-08); the betting clause is kept |
| P7 | D-07 A | "See all sizes" (never "See more sizes"); the 250 cup is marked "Most chosen" | pricing, cards and checkout |
| P8 | Owner, 28 Dec 2026, "All say credits" | "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." | chat answers about refunds and cancelling, every game; replaces P1 there (other places that carry P1 were not checked or changed by this record) |

### Retention table (D-15 A; the word is "auto-deleted", never "erased")
| Data | Kept for |
|---|---|
| Participants | 24 hours, then auto-deleted |
| Winners and the who-played record | 365 days |
| Payer and invoices | as the law requires (never auto-deleted) |

Under D-25 A a winner record holds the ID only (no name, mobile or e-mail). The customer sentence for this table is NOT fixed yet (NEEDS-OWNER-WORDS, draft in the WO-01 pull request).

### Prices (D-07 A: the 3 December 2026 table; pending.csv OWNER-RULING-3DEC)
| People | ₹ | US$ |
|---|---|---|
| 100 | 2,399 | 34 |
| 250 | 3,499 | 51 |
| 500 | 4,699 | 67 |
| 750 | 5,899 | 84 |
| 1,000 | 7,099 | 101 |
| 2,500 | 11,799 | 169 |
| 5,000 | 17,699 | 253 |
| 10,000 | 29,499 | 421 |

Pricing shows three cups 100 / 250 / 500 (250 "Most chosen") and "See all sizes" up to 10,000. The 23 Nov cups (2,872 / 4,872 / 7,882) are superseded and appear nowhere. No price is changed by this record; the code table (corporate-tambola common.js TB.PACKS, mirror of packages/shared/src/pricing.ts) already holds these numbers.

### Word list (D-12 A)
1. Third person; no "we / our / us" outside the three approved sentences (footer ownership line, billing line, winners line).
2. "invite" is allowed.
3. No blunt words (W5 list) and no blunt "We do not..." lines; kind words that favour the user.
4. Short sentences, one idea each; short verb buttons.
5. Tambola 1.9.0 English is the tone reference.
6. No "I / my" in console text (say "you"); the rupee sign, never "Rs"; US$ for US prices; no tick boxes or Accept buttons; India only as a place (one exception: P6); "participant" and "game link"; the Devanagari mark १३९ on every page and e-mail template with its own test.
7. Kept as they are for now (owner answer A): consent sentences recorded by the server but not shown on screen, and the Help Desk "By tapping Allow you agree" line. Tick boxes that CHOOSE something stay; confirmation tick boxes are already replaced (Housie PR 85 merged; Bingo PR 40; Lucky Draw PR 35).

### Rules recorded (owner answers A, 23 Dec 2026; the code work orders still do the builds)
| Decision | Recorded rule | Rows |
|---|---|---|
| D-09 A | The organizer gets the report LINK the code sends (no PDF attached, no personal data in the mail). The four-mode test steps and the bounce rule check the link. The promise text that says "PDF" is to be changed by the product work orders (exact text NEEDS-OWNER-WORDS). | S0066, S0100, S0134, S0168, S1350 |
| D-10 A | Checkout rules kept as written: pay is the last step inside the console (F12); 100 credits = US$1 with the daily rate +5% and an order held 2 hours (MY4); the price block (MY5, with the rupee sign); one pay link per game (MY8, with P3); a payee may pay for one game (MY12); one payment = one game (step 83); the unpaid and paid banners and the 7-day pay link (step 138). | S0467, S0530, S0531, S0534, S0538, S1367, S1368, S1423 |
| D-17 A | Off for Phase 1: the home language picker (S0934, S0954); the unused tambola. web address (S0959, S1153); e-mail tickets, society/RWA games and the paid pool (S1448); first-party visitor analytics (S1504). | S0934, S0954, S0959, S1153, S1448, S1504 |
| D-20 A | Lucky Draw stays console-only (20 Nov rule); no own login or payment. The console hand-off switch is the owner's (needs the signing key). | S1174 |
| D-21 A | Foreign payments through Razorpay international only; no PayPal. The RAZORPAY_INTERNATIONAL switch is the owner's. | S0997 |
| D-22 A | Ties: "next" is the default, "share" is an organizer option. Bingo's one winner per prize line with the live settle (row 165) is kept for Phase 1; A applies to Housie code until the owner says otherwise. | S1450 |
| D-25 A | Join by ID only; name, mobile and e-mail are never asked. Superseded: mem:id-invite (13: name, mobile and e-mail), mem:suite-rules-v1-2 (12: name, mobile and e-mail optional), corporate-bingo docs/BINGO_GAME (42); the "IDs recommended but optional" panel line (row 36) needs new words (NEEDS-OWNER-WORDS). | S0424, S1322 |
| D-16 A | One contact address per product; the owner mobile only on contact pages; no personal contact value in this public registry (PROJECTS.json keeps no addresses). | AUD-XPD-01 |

No live switch is changed by this record: PAY_VIA_CONSOLE, CLAIM_HOLD, TEST_MODE, DEMO_GAME, SEND_ENABLED and RAZORPAY_INTERNATIONAL stay as they are.

---
## 1. WORDS
### A) History
| Date | Change | Version / commit | Where | Why / owner words |
|---|---|---|---|---|
| 5 Oct | Brevity: short sentences, one idea; legal text lives on legal pages; e-mails cut 436 to 194 words | docs/BRANDING.md | repo | owner brevity rule |
| 6 Oct | Tone firm: sales and play first, never scary; "deleted from our systems within 24 hours" exact | memory tambola-dpdp-product-principles | all pages | "owner is the seller; fear kills sales" |
| 22 Oct | Header "Online housie game for closed-group corporate engagement" | memory guided-errors-all-games | site header | owner chose "online" |
| 28 Oct | Player sees "game", never "engagement", never "private"; headline plain English | 1.6.5; wording-guard.test.ts (WP-01/TA27) | player screens | owner rules 28 Oct |
| 29 Oct | 14-rule language guide; fairness text; footer ownership line; rupee sign; "Game names, plain wording" | 1.6.7; handover 191, 160, 161 | organizer screens, pages | "HR person afraid to give details" |
| 31 Oct | Third person, no we/our/us; never "erase"; payments only via IT Services/Razorpay | memory game-rules-owner-decisions | all text | owner typed rules |
| 1 Nov | Flowery, favour-the-user tone; "We do not give refunds" rewritten as credit 365 days | ca23198, f7d3092 (pass 2), 63590c3 (no erase), 47e4fda (no address) | pages, mails, flows | "frightens users and hurts sales" |
| 3 Nov | Join wording: "Employee, Associate, Vendor or Member ID", never "ID" alone | cef232f | home + games | owner 3 Nov 09:30 |
| 20 Nov | Claims not to make ("100% secure", "most secure", "major companies"); prizes line; billing line | suite rules v1.1 | marketing, pages | owner |
| 23 Nov | Gentle-words list; no agree buttons; pricing copy ("Over 200 games played", never "no data is taken") | rules v1.3; pricing three cups | all products | "we are not making an atom bomb" |
| 1 Dec | Housie for companies in India (wording, rupee) | 1.15.0 (6356b60) | index, pricing, llms.txt | owner market focus |
| 2 Dec | R1, R2, R3 above | pending.csv "game card copy" (OPEN) | all cards, home, bars | owner |
| 23 Dec | Word list and fixed sentences settled (D-12, D-05, D-06, D-15, D-18 answered A) | ops-register WO-01 | section 0c | owner answers A |
### B) Rules in force (answer YES/NO; every answer must be YES)
1. W1 Does every page, mail, PDF and error use kind words that favour the user, with no blunt "We do not..." / "We never..." line?
2. W2 Is customer text free of "we / our / us" (third person or "the system"), except the three owner-approved sentences (footer ownership line, billing line, winners line)?
3. W3 Is customer text free of erase / erased / erasing / erasure (timer says "auto-deleted", a person's action says "deleted")? (X2 settled 23 Dec 2026, D-12 A and D-15 A; see 0c)
4. W4 Do player screens avoid "engagement" and "private" (say "game", "close group")?
5. W5 Are these words absent: violation, penalty, banned, blocked, forbidden, illegal, "you must", terminated, suspended, fraud, abuse, warning, denied, rejected, invalid, raw "error", "you are not allowed", ALL CAPS shouting?
6. W6 Is money written with the rupee sign (India) or US$ (US), never "Rs"; are prizes called gifts, never cash?
7. W7 Does every visible title read "Corporate Housie (Tambola)" (R2)?
8. W8 Is the free offer written only as "Free up to 10 people" (R1), with no "up to 20", no "Try it first", no "Rs 0 demo" line, no "Demo" label, and rehearsals only after payment (D-05 A, 0c P4)?
9. W9 Is the page free of "100,000 people" and any other size boast (R3)?
10. W10 Is the identifier always "Employee, Associate, Vendor or Member ID" (never "ID" alone, except "Game ID")?
11. W11 Is the fairness line exact and true: "No one knows the next number... digitally signed" (never "encrypted"; code = drand)?
12. W12 Are "100% secure", "most secure gateway", "played by major companies", "certified" absent; is "Over 200 games played" kept only while true?
13. W13 Does the only payee text read "IT Services by Rajat Agarwal (via Razorpay)", with no address, city, state, no "review pending" wording, only "India" (the one exception is the court seat "New Delhi, India" in the legal document only, 0c P6)?
14. W14 Does the prizes line read "You (the company) give the prizes directly to the winners"?
15. W15 Does the data line follow the 0c retention table with the word "auto-deleted" (participants 24 hours) and never say "no data is taken"? (The exact customer sentence is NEEDS-OWNER-WORDS, 23 Dec 2026; until the owner approves one, the present line "Players' details are deleted within 24 hours" stays.)
16. W16 Are sentences short (one idea) and buttons short verbs ("Pay now", "Let in", "Copy link")?
### C) Where implemented
Guards (tests): apps/web/test/wording-guard.test.ts (+wording-scan.ts), wp01-wording.test.ts, apps/edge/test/no-erase-words.test.ts, apps/web/test/console-voice.test.ts, v2-audit-copy.test.ts. Words: apps/web/public/index.html, pricing.html, trust page (apps/edge/src/trust-page.ts, llms.txt), guide.js (plain-words list for every server message), packages/beacon/src/story.ts/messages.ts/claim-text.ts. Rules: marketing-ledger plans/RULES-VERSION-HISTORY.md; handover 191.
### D) Known gaps on Tambola itself (faults first)
| Sev | Fault | Evidence |
|---|---|---|
| HIGH | Name is still "Corporate Tambola" (title, capabilities gameName, titles `| Corporate Tambola`, llms.txt "tambola (housie)"); R2 not applied. | live h_root title; /api/console/capabilities |
| HIGH | Free wording not R1: front page "Try a free game with 10 people", menu "Free demo game", pricing "a real game for 10 people at Rs 0"; console /games/ says "Try it first with up to 20 people" for Tambola and Bingo. | live pages; STATE-GAMES F5 |
| HIGH | "100,000" claim: Housie Terms ("take up to 100,000 participants"), console /games/, Lucky Draw Terms. | live h_terms, console_games2 |
| MED | Front page has 7 "we", 1 "our" (FAQ, "We delete all personal data...", "We provide the software only..."); index.html lines 10 and 132-142 from 6 Oct (c4354ef) missed the 1 Nov pass. No test guards "we". | git -S; live scan |
| MED | "Rs 0" and "invite" on live front page; home says "erased" (rule X2). | live scan |
| MED | Footer "More from us" lists Tic Tac Toe, Snakes, Luck by Chance (hidden games); old games bar (STATE-GAMES F4). | live h_root |
| LOW | Pricing page still the old 8-pack list (see Topic 8). (23 Dec 2026: the 3 Dec ruling made this table the only price list; the open part is the cups layout and "See all sizes", 0c prices.) | capabilities sizes |

---
## 2. FLOW
### A) History
| Date | Change | Version / commit | Where | Why / owner words |
|---|---|---|---|---|
| 7 Oct | Roles: Organizer 1, Host up to 5, Co-host unlimited; single-page console | 11ca626 | game | owner approved mock |
| 9 Oct | Credit instead of refund; payer records kept | release 3 | pay | owner rules 9 Oct |
| 26-27 Oct | Idiot-proof steps (79 problems); four game modes; "one plain story" per state | 1.2.0, 1.4.0, 1.4.3 | all screens | owner |
| 28 Oct | Three free rehearsals per paid game | 1.6.0 | console | owner |
| 30 Oct | New 5-step organizer console + dashboard | 1.7.0 | game | "HR organizer must never be confused" |
| 1 Nov | Join by ID only; one button "Create your closed-group game" + "(Try a free game with 10 people)"; demo = same flow, 3 a day | 8ae17f8 | home, game | owner standards 1 Nov |
| 2 Nov | Every "Log in" goes to the one console sign-in | b0d4051 | game | one login |
| 20-21 Nov | One login, one console, ID-only invite, 24h list deletion | rules v1.0/1.1; 1.10.0 | all games | owner |
| 23 Nov | One game link; listed ID = in; others ask organizer; retention table | rules v1.2 | all games | owner D1-D4 |
| 27 Nov | Pay only through console (flag) | 1.12.0, PR43 | game | MONEY-LOGIC |
| 1 Dec | Max 3 tickets; ALL games only through console, no own sign-in/checkout | 1.14.0; memory games-console-only-gate | all | "any issue ask me" |
| 2 Dec | Housie opens from console (free path) | 1.16.0 (e198c0d) | game | P4 |
### B) Rules in force
1. F1 Is console.corporatetambola.com the only sign-in (e-mail + 6-digit code, no password); does Housie have no sign-in or checkout of its own?
2. F2 Does every "Create / Free try / Log in" button lead to the console (home -> console -> game)?
3. F3 Is there ONE game link for everybody; listed ID enters at once; unlisted asks the organizer; no "anyone with the link" audience; is the ID the only detail asked (no name, mobile or e-mail, D-25 A)?
4. F4 Is the ID ONE field, cleaned by dropping every non-letter/number and capitalising (A-1101 = A 1101 = A/1101)?
5. F5 Is family invite default 4 (1 to 10) and guests of guests refused?
6. F6 Is the free game "Free up to 10 people" (0c P4), max 3 free games per organizer per 24 hours, same flow as a paid game, no "Demo" label, no rehearsal?
7. F7 Does a paid game start only after payment; are the 3 rehearsals offered only after payment (none in the free game); does the refund text use the 0c P1 sentence exactly?
8. F8 Is a person limited to 1, 2 or 3 tickets (3 is the maximum, never a strip of 6)?
9. F9 Is the claim time default 1 number (choice 1 to 10) and is the claim wording true to the setting?
10. F10 Are only Housie, Bingo, Lucky Draw offered (three others hidden, no "coming soon")?
11. F11 Is retention exactly: participants 24h after game; winners 365 days; who-played chain 365 days; payer/invoices as law requires; report hold at most 96h; does the text say "auto-deleted" (0c retention table)?
12. F12 Is pay the LAST step and does the organizer never leave the console for payment (overlay)?
13. F13 Does a console tab read only its own key (no old key from the device)?
### C) Where implemented
apps/web/public/signin.js, keep.js, zc-flow*.js, pack/zc-flow.js; apps/edge/src/console-adapter.ts, console-bridge/, empid.ts (ID rule), lifecycle.ts, retention (docs/RETENTION.md, PRIVACY_AND_LIFECYCLE.md); docs/KNOWLEDGE/07-ID-INVITE.md, 14-, 16-RELEASE; docs/flow/*.md; /api/status/health (go_live, overdue_purge:0 live).
### D) Gaps
| Sev | Fault | Evidence |
|---|---|---|
| HIGH | Housie's "Free demo game" / "Try a free game" still go to its own /zc?demo=1, not console; whether they hand off is unchecked (needs browser). Nothing Proven: no one walked sign-in > create > publish > join live. | STATE-GAMES section 1b |
| MED | Free-game-of-10 not marked free is shown free to console but held until paid (owner question). | CHANGELOG 1.16.0 Known limits |
| MED | Console Pause/"from an earlier number" buttons answer 404 in Housie (no capabilities flag). "Pay now" opens a new tab without the console key. | CHANGELOG 1.16.0 |
| MED | Role-invite mail uncapped, ended-game hand-off items (bridge security A4); capabilities show roles:true. | STATE-GAMES F8 |
| LOW | Test-account end date passed 1 Dec; owner-test-free test fails (owner to decide). | CHANGELOG 1.15.0 |

---
## 3. CONSOLE
### A) History
| Date | Change | Version | Where | Why |
|---|---|---|---|---|
| 29-30 Oct | Master console built on corporate-console.pages.dev; Tambola console first | brand kit; 1.7.0 | console | owner order: games, then master console |
| 20 Nov | Console voice rule: "you"; v1.1 payment chain; console 0.1.0-0.2.x | docs/CONSOLE_VOICE.md | game + console | owner corrected "I start it" |
| 22 Nov | 0.3.2 deployed 6c51d98b; 0.4.0 GET /api/me | corporate-console | console | home reads session |
| 27 Nov | 0.4.1: three games shown, three hidden by one switch hiddenGames | deploy 9398f062 | console | owner |
| 30 Nov | 0.4.2 failure notice to grievance@ mailbox | deploy cf852866 | console | no personal address in code |
| 1 Dec | 0.4.3 ?demo=<game> link, GET /auth/pubkey; owner: all three games only through console | deploy 6888f90a, rb cf852866 | console | owner night order |
| 2 Dec | Housie 1.16.0, Lucky Draw 1.5.5, Bingo 1.7.0 accept console hand-off | f6211af7 etc. | games | P3-P5 |
### B) Rules in force
1. C1 Does console text speak TO the organizer as "you/your", with no "I / my / me" (test console-voice.test.ts; old screens only improve, 89 left)?
2. C2 Is there no jargon (payload, token, endpoint, hash, bridge) in any screen?
3. C3 Does every question say "Who calls the numbers?" style (third person) and every answer start with "You" or "The game"?
4. C4 Does the console never show a game itself, only open the game's own organizer screens by signed hand-off?
5. C5 Does a game accept only a key made by the console (creator c:person or r:role), never a Host, Co-host, Help Desk or organizer key?
6. C6 Are the approved start/number sentences used word for word ("The game starts by itself" / "You start the game"; "A new random number appears every 12 seconds")?
7. C7 Is anything the engine cannot do HIDDEN (no "coming soon", no stub)?
8. C8 Does each game answer GET /api/console/capabilities and /api/status/health (go_live, free_only, console_keys)?
9. C9 Is the console free of any tick box or "agree" on sign-in? (rule L2)
10. C10 Does the console never touch card data or Razorpay and call only Moneypenny?
11. C11 Does the console show only the three live games in header, lists and bars, with "Free up to 10 people" (R1)?
### C) Where implemented
corporate-console (C:\ct\s1dec\cc): functions/api/me.ts, auth/, pay/ (pay-core.ts), report/; public/screens/*.js, public/core/, config/games.json (hiddenGames), docs/KNOWLEDGE.md, SUITE_RULES.md, GAME_PAY_CONTRACT.md. Housie: apps/edge/src/console-adapter.ts, console-bridge/; docs/CONSOLE_VOICE.md; pages/wrangler.toml (CONSOLE_PUBKEYS, PAY_VIA_CONSOLE).
### D) Gaps (STATE-GAMES, checked live)
| Sev | Fault | Evidence |
|---|---|---|
| HIGH | Console header/bars: Lucky Draw "Coming soon", Tambola/Bingo link to own sites; /games/ says "up to 20" and "100,000 people" (rule C11 fails). 0.4.4 not built. | console /games/; pending "console 0.4.4" |
| HIGH | Sign-in has "tick the box to agree" (public/screens/signin.js lines 22, 61); breaks owner rule 23 Nov. | repo; pending 2 Dec |
| MED | Payment screen (P7) not built; /pay answers 503 not_open. | live |
| MED | Housie 1.16.0 CHANGELOG still says "needs audit"; 89 first-person strings remain on old zc.js screens. | CHANGELOG; CONSOLE_VOICE.md |
| LOW | Console version 0.4.3 repo CHANGELOG says "not deployed" (live yes). | CHANGELOG |

---
## 4. UI / UX
### A) History
| Date | Change | Version / commit | Where | Why |
|---|---|---|---|---|
| 5 Oct | Brand: blue #0B3D91, gold #E0B872, ticket icon, titles "<Page> | Corporate Tambola", theme colour, branded 404 | BRANDING.md | all pages | one look |
| 14 Oct | Colourful; say what to do and earn; rolling dice with pips; PWA; fit all phones | memory feedback-games-ui | all games | owner judged on a phone |
| 26 Oct | 79 stuck-or-confused fixes: refusal beside the button, "Saving" and works once | 1.2.0 | console + player | idiot-proof |
| 29 Oct | Brand kit: tokens, 4 themes, AA contrast tests (85 pairs), 20 falsify tests | corporate-brand-kit | all sites | uniform look |
| 30 Oct | Six-item top menu; badge logo; footer version | 1.7.0 | game | owner |
| 31 Oct - 2 Nov | 44 px tap areas; readable dark labels; language button above content | 3e7fe03, 8ac8c11 | game | browser pass |
| 19 Nov | Idiot-proofing audit (119 tests); cookie banner + SEO decision (built, not deployed) | plans/IDIOT-PROOFING, COOKIES-SEO | home, console | owner points 13-15 |
| 27-28 Nov | Mark "139" top centre; language dropdown plan | MONEY-LOGIC; PLAN-global-language | all | owner |
### B) Rules in force
1. U1 Are colours the brand tokens (blue #0B3D91 primary, gold #E0B872, one theme-color) and fonts the kit's (Fraunces headings, Inter body)?
2. U2 Does every text pair pass WCAG AA contrast (4.5:1) in light and dark?
3. U3 Are all tap targets at least 44 px (40 px found in app.css, see D)?
4. U4 Does each page have viewport meta, fit 320-430 px with no sideways scroll, and install as a PWA (manifest, icons, offline page, "no app to install")?
5. U5 Does each screen say plainly what to do and what you earn, colourful, with animation that respects prefers-reduced-motion?
6. U6 Does the top menu read exactly: How it works, Free demo game (becomes R1 wording), Guide, Brochure, Refer & earn, Log in?
7. U7 Does the footer show "Version X.Y.Z, released <date IST>" and link /changes?
8. U8 Does every screen say in one plain sentence what is happening now and what to do (before publish, waiting, countdown, running, paused, finished, cancelled)?
9. U9 Does every error give a polite title, steps and a take-me-there-and-back button; no raw error?
10. U10 Is every button safe to double-click and does Pay / Start / Publish confirm first?
11. U11 Are game sites noindex (only home indexable) and are hidden games not shown anywhere?
12. U12 Is the rules row small, bottom, only inside the game?
13. U13 Does every page show the language dropdown top right and the "139" mark top centre (owner 27 Nov)?
14. U14 Is the same look used on every game, home and console (brand kit vendored, checksum tests)?
### C) Where implemented
apps/web/public/app.css, landing.css, nav.css, nav.js, gamesbar.js/.css, manifest.webmanifest, offline.html, guide.js, common.js; tests: idiotproof-*.test.ts (6 files), checkin-ids-contrast.test.ts, branding.test.ts; corporate-brand-kit repo; plans/IDIOT-PROOFING-2026-11-19.md (gaps IP-01 to IP-06).
### D) Gaps
| Sev | Fault | Evidence |
|---|---|---|
| HIGH | "139" mark on none of the 5 live sites (grep of live front pages: 0). | live scan |
| MED | app.css has min-height:40px controls (rule U3 says 44); app.css has 0 prefers-reduced-motion rules (landing.css 1). | grep |
| MED | Menu still says "Free demo game"; hidden games listed in footer; old games bar on Housie. | live; STATE-GAMES F4 |
| MED | Real-browser checks IP-01/04/05 (double click, back button, phone offline) never run; console screens never exercised in a browser. | IDIOT-PROOFING |
| LOW | Language dropdown on Housie is JS-drawn; not seen in raw HTML (unchecked in browser); only English wired (hi.js exists). | releases 1.6.2 |

---
## 5. TERMS AND CONDITIONS / LEGAL
### A) History
| Date | Change | Version / commit | Where | Why / owner words |
|---|---|---|---|---|
| 6 Oct | 24h promise; "designed to follow", never "certified" | memory | privacy | owner |
| 9 Oct | Release 3: credit not refunds; payment/invoice/payer kept; others deleted day 365 | release 3 | terms | owner rules 9 Oct |
| 1 Nov | ONE legal document for all games, home, console; no checkboxes, one tiny line under buttons; no address/city/state; no age/gambling lines; never "awaiting review" | feat/common-legal; 47e4fda | /terms | owner standards 1 Nov |
| 2 Nov | One-line notice instead of tick-boxes | 3693c2d | game | owner |
| 3 Nov | Owner's 8 legal rules (own document per site; footer cross-links except lucifer); one legal doc, pointer pages | cef232f | all sites | owner read legal docs |
| 14 Nov | K4: winners' name, mobile, e-mail, game id, ticket kept 365 days | 2f83d49 | terms | owner ruling |
| 19 Nov | Cookie decision: nothing before choice; GPC/DNT silence; equal Accept / No thanks; 13-month proposal | COOKIES-SEO | home/console | owner points 14-15 |
| 20 Nov | v1.1: claims not to make; billing line | rules 1.1 | all | owner |
| 23 Nov | v1.2 retention table; v1.3 no checkbox, no Accept for anyone (winners too) | rules 1.2, 1.3 | all | "simple system" |
### B) Rules in force
1. L1 Does every product link to one common legal document (Terms+Payments+Privacy+Retention+Cookies+Helpers+Grievance+Disclaimer+Game rules)?
2. L2 Is there NO checkbox, "I agree", Accept button or tick-pop-up anywhere (players, winners, organizers, hosts)?
3. L3 Is Terms/Privacy shown only as a plain link (tiny line under buttons)?
4. L4 Is the page free of address/city/state ("India" only; the one exception is the court seat "New Delhi, India" in the legal document, 0c P6), age/18+/gambling lines, and "review pending" wording?
5. L5 Do all places say the same retention: 24h participants (auto-deleted), 365d winners and who-played record, payer and invoices as the law requires, 96h report (0c retention table)?
6. L6 Does the refund text read exactly "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." (0c P1; non-game products use 0c P2)?
7. L7 Is the seller "IT Services by Rajat Agarwal", payee via Razorpay, invoice "GST is not applicable"?
8. L8 Is the Grievance Officer Rajat Agarwal, with brand mailbox (grievance@) and subject "Grievance"?
9. L9 Do Sub-processors and Data processing pages exist and list Cloudflare, Resend, Razorpay and the random beacon?
10. L10 Is storage first-party only, no ad cookies, nothing stored before choice, GPC/DNT honoured?
11. L11 Is the privacy claim exactly "designed to follow US privacy laws, EU/UK GDPR and India's DPDP", never "certified"?
12. L12 Are legal papers and invoices English only (not translated)?
13. L13 Does the footer carry the approved ownership line "(c) 2026 Rajat Agarwal" and, on non-lucifer sites, cross-links to other products?
### C) Where implemented
apps/web/public/terms.html (data-version 2026-11-01, 37 KB), privacy/refund-policy/dpa/subprocessors (pointer pages to anchors), legal.html, legal-position.html, trust page; tools/legal/terms.frag.html; docs/RETENTION.md, PRIVACY_AND_LIFECYCLE.md; tests terms.test.ts, legal.test.ts, privacy.test.ts, retention.test.ts, no-erase-words.test.ts.
### D) Gaps
| Sev | Fault | Evidence |
|---|---|---|
| HIGH | Bingo's six legal pages 301 to home /terms, which is 404 (home has no terms page). Same risk for any product pointing at home. | STATE-GAMES F1; live home/terms 404 |
| HIGH | Console sign-in tick box (see Topic 3). Terms 1.4 "continuing to use means agreeing" is passive, no box (ok). | repo |
| MED | Terms/home still say "100,000" and "up to 10 people"; no "Free up to 10" line. | live |
| MED | Cookie banner/consent built (home-consent) but not deployed; Terms 5.1 says only first-party storage (true), retention period for analytics (13 months) not confirmed by owner. | COOKIES-SEO |
| MED | Invoice period set by accountant: not recorded; "price shown = price paid, no GST" invoice wording unconfirmed. | pricing rule |
| LOW | Trust page says auto-deleted 20 hours then "We promise within 24 hours" (uses "we"). | live h_trust |

---
## 6. ENGLISH
### A) History
| Date | Change | Version / commit | Where | Why |
|---|---|---|---|---|
| 5 Oct | Short sentences, one idea | BRANDING.md | all | owner |
| 28 Oct | Language dropdown (English only) top right | 1.6.2 | game | owner |
| 29 Oct | Style guide: "participants", "game link", "close group", ₹, plain verbs, correct grammar | handover 191 | organizer screens | HR audience |
| 1 Nov | Only English letters/digits for IDs ("Please use English letters and numbers only.") | 446956b | join | one ID format |
| 13 Nov | Per-person language files English + Hindi (V2, not live) | tambola-v2 | game | owner order |
| 21 Nov | Ordinals fixed (21st/22nd/23rd) | 1.10.2 | prize names | F25 bug |
| 27 Nov | English default; dropdown; legal/invoice English only; Cloudflare m2m100 | MONEY-LOGIC | all | owner |
| 28 Nov | Global language plan: IP country, office language list (200), saved choice wins, crawlers get English | PLAN-global-language | six surfaces | owner approved |
| 1-2 Dec | Market per product; "simple global English" (R3) | memory market-focus | all | owner |
### B) Rules in force
1. E1 Is English the default and the only language of legal papers, invoices and Terms?
2. E2 Is every sentence simple, short (one idea, plain words) and grammatical, with no slang or local idiom (R3 "simple global English")?
3. E3 Are ordinals correct (21st, 22nd, 23rd) everywhere?
4. E4 Does the dropdown sit top right of every page and keep the visitor's choice above country default above English?
5. E5 Do crawlers get English at the plain URL and each language its own link with hreflang?
6. E6 Is machine translation treated as a draft until a native reader checks it?
7. E7 Is the player always "participant" and the link "game link" (not "seat/place/invite link")?
8. E8 Is money shown in the market's currency (India = rupee sign first; US = US$ first, rupee last column)?
9. E9 Are times shown in the market's own time zone (US pages not IST)?
10. E10 Is one spelling used per market (decision open, see D)?
### C) Where implemented
apps/web/public/lang/ (hi.js, ui.js), nav.js, guide.js; packages/beacon/src/messages.ts (message codes); marketing-ledger plans/PLAN-global-language-2026-11-28.md, COUNTRY-OFFICE-LANGUAGE.csv, boss/DISCOVERY-language-2026-11-28.md, boss/MONEY-LOGIC.md (language section).
### D) Gaps
| Sev | Fault | Evidence |
|---|---|---|
| MED | No reading-level target and no US/UK spelling rule exists in any note; live Housie (India) uses the US-style "organizer" (-ize) spelling; no rule says which is wanted. Owner to set: one spelling per market, sentence limit (BOSS proposal: 20 words). | searched memory, ledger, repo: none |
| MED | Global language system: Phase 0 only; no i18n module on any site; dropdown English only. | DISCOVERY-language |
| LOW | US leftovers on Bingo: rupees, IST, Diwali in console/AI helper. | STATE-GAMES F10 |

---
## 7. MONEYPENNY CHAT
### A) History
| Date | Change | Version / commit | Where | Why / owner words |
|---|---|---|---|---|
| 17 Nov | Moneypenny products defined | memory moneypenny-and-monopoly | platform | owner |
| 19 Nov | Design + Layer 1 (stored answers, 65 entries), journey recording, embed loader (flag off), Layer 2 AI off; 9 audit rounds | marketing-ledger/moneypenny-chat | widget + Worker | owner points 28-30 |
| 20 Nov | v1 Worker deployed DARK (audited 0cec061, 2 PASS); suite rule: moneypennychat. | worker moneypenny-chat | Cloudflare | rules v1.1 |
| 25 Nov | v2 (Need help / Suggest / Stuck, tickets) on branch cloud/chat-fixes, 0.4.6, 426 tests | repo moneypenny-chat PR1 | not on main | spec |
| 26 Nov | Owner: the ONE chat engine for all products, API only | memory | all | "he said this is important" |
| 27 Nov | Exactly 3 options; e-mail confirmation; owner reviews AI 2 weeks | MONEY-LOGIC | spec 2 | PM suggestions accepted |
| 2 Dec | Checked: chat on no live page; /mpc/widget.js 404 on Housie | STATE-PLATFORM 2.3 | live | |
### B) Rules in force
1. MC1 Does the product call Moneypenny Chat by API only, with no chat code of its own?
2. MC2 Does chat offer exactly three options: Help, Current Issue, Suggest Improvement?
3. MC3 Is Help answered from stored answers (no AI cost), and Layer 2 AI off unless the owner switches it on (daily USD cap, 5 answers per visitor per day)?
4. MC4 Is the widget mounted only on organizer, host, co-host and help-desk screens, never on player screens, by one script tag with flag off by default?
5. MC5 Is nothing recorded before the visitor taps OK; do DNT and GPC stop all recording; is typed text never stored; is the id random with no name/e-mail/phone; retention 90 days?
6. MC6 Are answers kind, third person, ₹, payments named only as IT Services by Rajat Agarwal / Razorpay, prices filled from the one price list ({{PRICES}})?
7. MC7 Does the chat never promise a refund, price or credit; does a person decide on suggestions?
8. MC8 Does every message carry a product tag and ticket number; is an e-mail confirmation link sent before any reply; are screenshots size-limited and deleted after a set time?
9. MC9 Is LUCIFER's address never used on a Corporate pages chat?
10. MC10 Does the chat come after the credit price screen (27 Nov order)?
### C) Where implemented
marketing-ledger/moneypenny-chat/{kb/kb.src.json, widget/, worker/, embed/mpc-embed.js, embed/apply-integration.mjs}; repo FChecklist/moneypenny-chat (branch cloud/chat-fixes-7-2026-11-25, PR1); Worker https://moneypenny-chat.raajat-agarwal.workers.dev (GET answers 405 = alive, dark). Embed on Tambola: none (grep of hsfix2 finds no mpc reference).
### D) Gaps
| Sev | Fault | Evidence |
|---|---|---|
| HIGH | Chat is on NO Housie page: no embed, /mpc/widget.js 404 (live). Two builds (v1 deployed, v2 unmerged, no PASS on 0.4.6): owner/BOSS must pick one. | STATE-PLATFORM 2.2-2.4 |
| MED | Rule MC4 not yet testable on Tambola (no role probe wired); consent wording and retention (I3) still "owner to confirm". | chat design 9 |
| LOW | products.csv still says "chat planned; no build evidence" (wrong). | STATE-PLATFORM |

---
## 8. MONEYPENNY CREDITS
### A) History
| Date | Change | Version / commit | Where | Why / owner words |
|---|---|---|---|---|
| 29 Oct | Payments only via IT Services by Rajat Agarwal / Razorpay | memory payments-only | all | owner rule |
| 1 Nov | Central ledger (D1 itservices-payments); one link per game; second payment = spare pack, no refunds | itservices-site | game pay | owner order |
| 17-19 Nov | Moneypenny wallet built; organizer-credits design (8 packs, 100 credits = US$1) | moneypenny repo; ORGANIZER-CREDITS-DESIGN | platform | owner |
| 20 Nov | Chain home > console > Moneypenny > IT Services > Razorpay; seamless, never leave console | rules v1.1 | all | owner |
| 23 Nov | Three cups: Small 100 ₹2,872 / Medium 500 ₹4,872 "Most chosen" / Large 1,000 ₹7,882; no money-back; no GST shown | PRICING-THREE-CUPS | all prices | owner (BOSS redo 2,999/4,999/7,499 awaits pick) |
| 3 Dec | SUPERSEDES 23 Nov: the price table 100 to 10,000 is the only price source; cups 100/250/500 (250 "Most chosen") at table prices + "See all sizes" | pending.csv OWNER-RULING-3DEC | all prices | owner ruling 3 Dec |
| 23 Dec | D-07 A confirms the 3 Dec table; D-06 A refund sentence (0c P1, P3); D-10 A checkout rules kept; D-18 A "GST is not applicable" on invoices; D-21 A Razorpay international only | ops-register WO-01 | section 0c | owner answers A |
| 26-27 Nov | One wallet for all products; payee and gateway swappable; FX 00:00 GMT, 24h, 5% margin, hold 2h; price block wording; 139 mark on invoice page 1 | MONEY-LOGIC; Moneypenny PR7 (2 PASS) | all | owner |
| 27 Nov | Tambola pays only through console (flag PAY_VIA_CONSOLE) | 1.12.0 | game | rollback = unset |
| 2 Dec | Moneypenny /health ok:false, rail.ok:false, fx none; all games free_only | live | | payment closed |
### B) Rules in force
1. MY1 Does every payment pass through Moneypenny Credits (no side door), with no Razorpay key or wallet code in a game or the console?
2. MY2 Is the chain product > console > Moneypenny Credits > payee (IT Services by Rajat Agarwal) > gateway (Razorpay), each swappable behind an adapter?
3. MY3 Does a game see only credits and yes/no, never rupees; only Moneypenny holds balances?
4. MY4 Is 100 Moneypenny Credits = US$1; quote from GET /v1/quote; rate 00:00 GMT valid 24 h, +5%, order held 2 h; rate failure shows "try again shortly"?
5. MY5 Does every checkout show the exact price block: "Moneypenny Credits needed = N", "You need to pay = US$ a", "You need to pay = ₹ b" (rupee sign, X4 settled), "Payment Link (copy and share)", "Pay Now", rate date, "Rates by Exchange Rate API", "Price held for 2 hours."?
6. MY6 Are packs the 3 Dec table prices with cups 100/250/500 (0c prices), the 250 cup marked "Most chosen", all sizes behind "See all sizes", no GST shown on pricing, and the only refund line the 0c P1 sentence?
7. MY7 Does each payment get an invoice by IT Services with "GST is not applicable" and the 139 mark on page 1?
8. MY8 Is there one pay link per game (expires after payment); is an accidental double charge refunded in full, and a second payment the payer chose to keep for another game kept as a spare pack, never refused (0c P3)?
9. MY9 Does every money call carry an Idempotency-Key, one transaction id through the three books, and a daily three-way tally?
10. MY10 Is India charged in rupees and others in US$ (USD orders refused unless RAZORPAY_INTERNATIONAL=1)?
11. MY11 Does the money switch stay off until the owner has run a test and said yes (flags PAY_VIA_CONSOLE in each game, PAY_VIA_MONEYPENNY in console)?
12. MY12 Can a payee pay through a console link into the organizer's account for that one game?
### C) Where implemented
C:\ct\moneypenny (credits ledger, API.md, STATE.md); corporate-console functions/_lib/pay-core.ts, docs/GAME_PAY_CONTRACT.md, PAY_STEP.md; Housie apps/edge/src/console-adapter.ts (payInfo, markPaid), pay.ts, payfirst.ts (currencyForCountry), packages/shared/src/pricing.ts (₹2,399 base), pages/wrangler.toml; marketing-ledger boss/MONEY-LOGIC.md, SPECS-draft-price-chat-language (Spec 1), plans/ORGANIZER-CREDITS-DESIGN, PRICING-THREE-CUPS; itservices-site (D1 ledger, payframe).
### D) Gaps
| Sev | Fault | Evidence |
|---|---|---|
| HIGH | Live prices are the OLD 8-pack list (₹2,399 ... ₹29,499; US$34 ... US$421) in Housie capabilities and pricing; owner three cups not applied; Housie PR39 carries a third set. (23 Dec 2026: superseded by the 3 Dec ruling, D-07 A; this table IS the price list; see 0c prices.) | live /api/console/capabilities; STATE-GAMES F2 |
| HIGH | Nobody can pay: Housie PAY_VIA_CONSOLE "0", health free_only:true ready:false; console /pay 503; Moneypenny rail.ok:false, no FX rate; payment screen (P7) not built. Game charges not Proven. | live health; NOW.md |
| MED | Housie pages still say "Payment is online by Razorpay ... to IT Services" (true payee) but name no Moneypenny credits; no balance/price block anywhere. | live pricing |
| MED | Spec price block uses "Rs" (rule X4). Old Tambola credit/ledger code still in repo behind the flag (rollback path). | spec; CHANGELOG 1.12.0 |
| MED | Moneypenny live build is 0.1.0 (19-20 Nov); 0.2.0 (real FX), game_pay and payee branches not deployed. | STATE-PLATFORM |
| LOW | "Festive offer 50% off" banner on Bingo and Lucky Draw has no price behind it. | STATE-GAMES |

---
## 9. Rule counts and the top 10 gaps (see reply)
Topic rule counts: Words 16, Flow 13, Console 11, UI/UX 14, Legal 13, English 10, Moneypenny Chat 10, Moneypenny Credits 12 = 99 YES/NO checks.
Status words: all rules above are Built in the repo or ledger; Live compliance is partial (see each D); nothing is Proven (no live user journey walked).
Records to add (BOSS): this file in ops-register; pending.csv rows for X1-X7 owner calls; VERSIONS/knowledge: Housie has docs/KNOWLEDGE/ folder but no single KNOWLEDGE.md; Housie CHANGELOG 1.16.0 still reads "needs audit".
