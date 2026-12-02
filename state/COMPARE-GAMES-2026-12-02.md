# COMPARE GAMES vs TAMBOLA STANDARD, 2 Dec 2026
Read-only check, 2 Dec 2026 (live fetched about 10:30-11:30 IST). Standard: ops-register/state/TAMBOLA-STANDARD-2026-12-02.md (99 rules, 8 topics) + owner rulings R1-R3 of 2 Dec. Sites: home, console, housie, bingo, luckydraw at .corporatetambola.com.
Live versions seen: home 2.5.0, console 0.4.3, housie 1.16.0, bingo 1.7.0, luckydraw 1.5.5 (each /version.json 200; commits 41bb29acb9d2, 9d3cd20d2ec3, e198c0d7ca49, 7f47f53a4747, 681d54d0d0f0).
Method (all five places): memory notes; ops-register (STATE-GAMES, TAMBOLA-STANDARD); repos C:\ct\hsfix2 (housie = live), C:\ct\bg16 (bingo = live), C:\ct\s1dec\cc (console), s1dec\ld, s1dec\home (older than live); live: ~55 paths on each of 5 sites (275 URLs, saved to C:\ct\state-read\cg), all game JS (zc.js, z.js, consent.js, common.js, keep.js, signin.js), all 28 console JS files, 24 CSS files, capabilities/health JSON, Moneypenny /health, chat Worker. No browser, no sign-in, no POST: so anything drawn only by JavaScript after sign-in, or on a real game, is UNCHECKED.
How to read the verdict column: H=home C=console Ho=housie B=bingo L=luckydraw; Y=YES N=NO U=UNCHECKED -=rule does not apply. OVERALL = NO if any site is NO, UNCHECKED if none NO but one unchecked, else YES.

## Page status (live, 2 Dec)
| Site | Pages that answer 200 | Dead or wrong |
|---|---|---|
| home | / /games /how-it-works /for-hr /pricing /privacy /contact /changes /robots.txt /sitemap.xml /llms.txt /version.json | /terms 404, /refund-policy 404, /dpa 404, /subprocessors 404, /demo 404 (legal lives on housie) |
| console | / /games/ /changes /robots.txt /sitemap.xml /llms.txt /version.json /manifest.webmanifest /api/me ({signedIn:false}) /gamesbar.js + all 28 JS | /pay 503 not_open (by design); /api/console/capabilities and /api/status/health 404 (not needed) |
| housie | / /pricing /privacy /terms /refund-policy /dpa /subprocessors /legal /legal-position /trust /organizer-guide /about /contact /partner /brochure /zc /demo /pay /manifest /robots.txt /llms.txt /version.json /api/status/health /api/console/capabilities | /guide 404 (menu uses /organizer-guide), /changes 404, /sitemap.xml 404 (noindex by design) |
| bingo | / /how-it-works /pricing /contact /about /guide /partner /brochure /organizer-guide /zc /demo /pay + JSON | /terms /privacy /refund-policy /dpa /subprocessors /legal /legal-position /trust each 301 -> home.corporatetambola.com/terms#... which is 404 |
| luckydraw | / /how-it-works /pricing /privacy /terms /refund-policy /dpa /subprocessors /legal /legal-position /trust /guide /about /contact /partner /brochure /zc /pay + JSON | /changes 404 |

## SUMMARY: YES / NO / UNCHECKED per topic (overall verdict per rule)
| Topic | Rules | YES | NO | UNCHECKED |
|---|---|---|---|---|
| 1. WORDS (16 rules) | 16 | 2 | 14 | 0 |
| 2. FLOW (13 rules) | 13 | 2 | 8 | 3 |
| 3. CONSOLE (11 rules) | 11 | 4 | 4 | 3 |
| 4. UI / UX (14 rules) | 14 | 1 | 7 | 6 |
| 5. TERMS / LEGAL (13 rules) | 13 | 3 | 8 | 2 |
| 6. ENGLISH (10 rules) | 10 | 1 | 7 | 2 |
| 7. MONEYPENNY CHAT (10 rules) | 10 | 0 | 3 | 7 |
| 8. MONEYPENNY CREDITS (12 rules) | 12 | 1 | 6 | 5 |
| TOTAL | 99 | 14 | 57 | 28 |

Per site (count of rule answers; '-' = not applicable):
| Site | YES | NO | UNCHECKED | n/a |
|---|---|---|---|---|
| home | 32 | 23 | 9 | 35 |
| console | 34 | 30 | 9 | 26 |
| housie | 31 | 39 | 24 | 5 |
| bingo | 21 | 40 | 31 | 7 |
| luckydraw | 26 | 34 | 29 | 10 |

Nothing here is Proven: no real game, sign-in or payment was walked live (needs the owner's e-mail code).

## TOPIC 1. WORDS (16 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| W1 No blunt 'We do not / We never' lines | H:N C:N Ho:N B:N L:Y | NO | home / and /privacy: "We never e-mail players. We never sell data."; console billing.js:7 "No refunds. A cancelled paid game becomes credit for 365 days."; housie / FAQ "We provide the software only and never collect or handle reward money"; bingo /about "We provide software only and never hold or pay prize money" | Rewrite kindly in third person: "Your data is never sold. Players are never e-mailed by the system." / "A cancelled paid game stays with the game as credit for 365 days." / "The software never collects or handles prize money." |
| W2 No we / our / us (3 owner-approved sentences excepted) | H:N C:Y Ho:N B:N L:Y | NO | word count of we/our (live, case-insensitive): home 45, housie 46, bingo 11, luckydraw 2 (only the approved billing line "We keep billing data for audit and tax reasons."), console 0. Housie / has 8, e.g. "the 6-digit code we send to your e-mail", "We delete all personal data ... from all our systems within 24 hours"; /trust 15; home / "We make the game run smoothly", "We will help you choose a game" | Third person or "the system". Owner call X1 still open (older rule never we; newer approved lines use we). Until the owner rules, fix every sentence except the three approved ones |
| W3 No erase / erased / erasing (timer: auto-deleted; a person: deleted) | H:N C:N Ho:Y B:Y L:Y | NO | home 16 hits: / "Everything about your players ... is erased within 24 hours", /how-it-works 4, /privacy 9; console core/consent.js "Anything else was erased from this device."; housie/bingo/luckydraw 0 (they say deleted / auto-deleted) | home + console: "erased" -> "auto-deleted within 24 hours" (owner call X2 pending: 23 Nov text used "erased") |
| W4 Player screens say 'game', never 'engagement' or 'private' | H:N C:Y Ho:N B:N L:N | NO | 'engagement' live: housie / 15 ("Create Engagement", "How do I set up an engagement?", "Price per engagement"), bingo / 2, luckydraw / 2, home / 2 ("Designed for the engagement of company employees", "engage your various teams"); 'private' 0 everywhere. Player JOIN screens are JS and unchecked | Replace 'engagement/engage' with 'game' on every public page and in index.html FAQ headings (R3: close group, corporate teams) |
| W5 No violation/penalty/banned/blocked/forbidden/illegal/you must/not allowed/error words | H:Y C:Y Ho:N B:N L:N | NO | housie /organizer-guide and bingo /guide: "Some countries and states restrict games with prizes. You must check yours."; housie and luckydraw /terms 2.3 and 8: "not allowed" | "Please check the rules of your country or state first."; terms: "not permitted" -> "outside these terms" |
| W6 Money with rupee sign (India) or US$ (US), never 'Rs' | H:Y C:N Ho:N B:Y L:Y | NO | housie /pricing: "a real game for 10 people at Rs 0"; console core/prices.js:2 builds "Rs " + number, shows "From Rs 2,399. Free up to 10 people." | console public/core/prices.js:2 use the rupee sign; housie pricing.html:51 line is replaced by the R1 line (see W8) |
| W7 Every visible title reads 'Corporate Housie (Tambola)' (R2) | H:N C:N Ho:N B:N L:N | NO | 0 pages use the new name. housie <title> "Corporate Tambola \| Online Housie game for companies in India"; /api/console/capabilities gameName "Corporate Tambola"; home / "Corporate Tambola, also called Housie"; console /games/ "Corporate Tambola" (config/games.json line 8); bingo and luckydraw bars say "Tambola"; luckydraw /terms 1.1 "Corporate Tambola and its sister games" | Search-and-replace every visible 'Corporate Tambola' with 'Corporate Housie (Tambola)': titles, og/twitter tags, JSON-LD, manifest name, capabilities gameName, gamesbar, llms.txt, legal text, console games.json |
| W8 Free offer only as 'Free up to 10 people' (R1): no 'up to 20', no 'Try it first', no 'Rs 0' | H:N C:N Ho:N B:N L:N | NO | exact phrase 'Free up to 10 people' on 0 pages (only inside console core/prices.js, never shown). Live variants: home "Try a free game with 10 people" and "A free Tambola or Bingo demo for 10 people"; console /games/ "Try it first with up to 20 people, no prizes, no payment." (Tambola and Bingo) and "up to 10" (Lucky Draw); housie/bingo/luckydraw menu "Free demo game" + buttons "Try a free game with 10 people" / "Try a free draw with 10 people"; housie /pricing "a real game for 10 people at Rs 0" | One phrase everywhere: "Free up to 10 people". Delete the 'Try it first' line and all 'up to 20' text |
| W9 No '100,000 people' or other size boast (R3) | H:Y C:N Ho:N B:Y L:N | NO | console /games/ "Up to 100,000 people, or 1,000 when a Host calls the numbers." (Tambola, Bingo) and "Up to 100,000 people." (Lucky Draw); housie /terms 9.x and luckydraw /terms "Tambola, Bingo and Lucky Draw take up to 100,000 participants"; luckydraw /trust "A draw can have up to 100,000 people.". Low: every price list tops at 10,000 | Delete these sentences (console config/games.json caps.auto 100000 at lines 25, 68, 230; terms.frag.html; luckydraw trust) |
| W10 ID always 'Employee, Associate, Vendor or Member ID' (never ID alone) | H:N C:N Ho:N B:N L:N | NO | 0 public pages carry the phrase. housie / "type their mobile number", "Paste or upload mobile numbers"; organizer screens (zc.js) say "Employee, Associate, Vendor or Customer ID" (Customer, not Member); bingo / "type their name and get a Bingo card"; luckydraw / "type their Employee ID"; console /games/ "an employee ID or an e-mail"; home "invited IDs" | Use the one phrase; Housie and Bingo join copy must say ID not mobile number/name (owner to confirm which join is live) |
| W11 Fairness line exact: 'No one knows the next number ... digitally signed' | H:N C:- Ho:Y B:N L:- | NO | housie /trust and /brochure have it with "digitally signed"; home / has "No one knows the next number: not the organizer, not the host, not even the software." with no 'digitally signed'; bingo / same, says "a win counts only when enough phones agree"; luckydraw uses a beacon (draw, not numbers) | home / and bingo /: add "Each number comes from a public random value that is digitally signed and made for that game and moment only." |
| W12 No '100% secure', 'most secure', 'major companies', 'certified'; 'Over 200 games' only while true | H:Y C:Y Ho:Y B:Y L:Y | YES | none found. 'certified' appears only inside a denial (housie and luckydraw /trust: "We say designed to follow, never certified"). 'Over 200 games' appears nowhere | none |
| W13 Payee text only 'IT Services by Rajat Agarwal (via Razorpay)'; no address/city/state; no 'review pending' | H:N C:Y Ho:Y B:Y L:Y | NO | home every page footer: "B-1105, Shipra Krishna Vista, Indirapuram, Ghaziabad, Uttar Pradesh, 201014, India"; home /contact "Where we are: Indirapuram, Ghaziabad, India"; others say only 'India'; no 'pending' wording anywhere | home footer: "IT Services by Rajat Agarwal is the trade name of Rajat Agarwal, a sole proprietorship in India. Payments are collected by IT Services by Rajat Agarwal, through Razorpay."; contact: "India" |
| W14 Prizes line 'You (the company) give the prizes directly to the winners' | H:Y C:- Ho:N B:N L:N | NO | exact line on home (/, /pricing, /how-it-works, /for-hr); housie "You do, the organizer. We provide the software only..."; bingo "You give the prizes. We provide the software"; luckydraw "You provide the prizes." | Use the approved line on all three game sites |
| W15 Data line 'Players' details are deleted within 24 hours'; never 'no data is taken' | H:Y C:Y Ho:Y B:Y L:Y | YES | 24-hour line present on all five (home /, console /, /games/, housie /, bingo /, luckydraw /); 'no data is taken' appears nowhere | none (wording variants differ: auto-deleted / deleted / erased, see W3) |
| W16 Sentences short; buttons short verbs | H:Y C:Y Ho:N B:N L:N | NO | sentences over 25 words on public pages: home 0, console 0, housie 8, bingo 6, luckydraw 6 (mostly /partner: "50% of the software price of a company's first paid pack ..." 40 words). Average 10-11 words everywhere. CTA button "Try a free game with 10 people" is 7 words | Split the long partner and contact sentences; CTA becomes "Free up to 10 people" |

## TOPIC 2. FLOW (13 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| F1 Console is the only sign-in (e-mail + 6-digit code); games have no sign-in/checkout of their own | H:Y C:Y Ho:N B:N L:N | NO | console screens/signin.js: e-mail + 6-digit code, no password (YES). But housie zc.js still calls /api/host/setup/email and /api/auth/google (own sign-in); common.js on all three games loads checkout.razorpay.com; /pay on housie, bingo, luckydraw answers 200 "Publish and pay" | After the console payment screen (P7) works: remove own sign-in and Razorpay checkout code from the three games (keep behind flag until then) |
| F2 Every Create / Free try / Log in goes to the console | H:Y C:- Ho:N B:N L:N | NO | home: all game buttons -> console.corporatetambola.com/?from=home&visit=first&demo=<game> (YES); housie "Free demo game" and "Try a free game with 10 people" -> /zc?demo=1; bingo and luckydraw -> /zc.html?demo=1 (own page). "Log in" -> console on all three | Point every free-try button and the menu entry to https://console.corporatetambola.com/?demo=<game> |
| F3 One game link; listed ID enters at once; unlisted asks organizer; no 'anyone with the link' | H:- C:- Ho:N B:U L:U | NO | housie zc.js still has audience "open for all" (4 hits: "If the game is open for all, everybody gets a ticket"); bingo/luckydraw not visible without a game | Remove the 'open for all' audience choice in zc.js; walk a real game to prove (owner e-mail code) |
| F4 ID is ONE field, cleaned (A-1101 = A 1101 = A/1101) | H:- C:- Ho:N B:N L:U | NO | housie / "They open your link and type their mobile number"; bingo / "type their name and get a Bingo card"; luckydraw / "type their Employee ID" (cleaning rule unchecked: server side) | Join copy and join screen: ID only (owner confirm) |
| F5 Family invite default 4 (1 to 10); guests of guests refused | H:- C:- Ho:Y B:U L:U | UNCHECKED | housie zc.js default invites {on:true, per:4, cats:[family, colleagues]}; capabilities roles:true on housie, false on bingo/luckydraw; 'guests of guests refused' needs a live game | Prove with one walked game |
| F6 Free game up to 10 people, max 3 per organizer per 24 h, same flow as paid | H:Y C:N Ho:Y B:Y L:Y | NO | capabilities freeDemoCap 10 on all three (YES); home "try it free with up to 10 players" (YES); console /games/ says "up to 20" for Tambola and Bingo (NO); '3 per 24 h' is server-side, unchecked | console /games/ text -> "Free up to 10 people" (config/games.json rehearsalMax 20 at lines 39 and 82 -> 10) |
| F7 Paid game starts only after payment; 3 free rehearsals; cancelled money = credit 365 days | H:Y C:Y Ho:Y B:Y L:Y | YES | home /pricing "The game only starts when you pay"; housie /terms 2.3 "stays with the game as credit for 365 days"; bingo / and luckydraw / "valid for 365 days"; console billing.js "credit for 365 days"; housie zc.js has the rehearsal feature (85 hits); '3 free rehearsals' not stated on any public page | Add one plain line about the 3 free rehearsals on each game page (optional) |
| F8 1, 2 or 3 tickets; never a strip of 6 | H:- C:- Ho:Y B:- L:- | YES | housie / "Choose 1, 2 or 3 tickets each."; zc-flow-game.js tickets:[1,2,3] | none |
| F9 Claim time default 1 number (1 to 10); claim wording true | H:- C:- Ho:Y B:U L:- | UNCHECKED | housie zc.js claimWindow default 1 and text "A guest may press Claim up to 10 numbers after the winning number."; bingo zc.js has no claimWindow (different claim model, unchecked) | none for housie |
| F10 Only Housie, Bingo, Lucky Draw offered; the other three hidden; no 'coming soon' | H:Y C:N Ho:N B:N L:N | NO | home shows only the three (YES). console gamesbar.js Lucky Draw note "Coming soon, ask for it" (url home /contact); housie / chooser lists Tic Tac Toe, Snakes and Ladders, Luck by Chance + "Corporate Lucky Draw: tell us you want it" and footer "More from us"; bingo footer "Lucky Draw: ask for it" + 3 hidden games; luckydraw bar lists the 3 hidden games | Remove the 3 hidden games from every chooser/footer/bar; make the Lucky Draw entry a real link to the console |
| F11 Retention exactly: participants 24h; winners 365d; chain 365d; invoices as law; report <=96h | H:Y C:Y Ho:Y B:N L:Y | NO | housie and luckydraw /terms 4.1 table: participants 24h, winners 365d, audit log 365d, report held to 72h, billing 'kept for audit and tax' (a row named 'who played chain' is absent; the audit-log row is the nearest). bingo legal pages are unreachable (301 to a 404) | bingo: restore own legal pages. All: rename the audit-log row to also say 'who-played chain' if that is the same data (owner) |
| F12 Pay is the LAST step and the organizer never leaves the console (overlay) | H:- C:N Ho:N B:N L:N | NO | console /pay answers 503 {"error":"not_open","message":"Paying for games is not open yet."}; payment screen P7 not built; housie, bingo, luckydraw each still serve their own /pay page | Build console payment overlay (P7/A8); then retire the games' /pay pages |
| F13 A console tab reads only its own key | H:- C:U Ho:U B:U L:U | UNCHECKED | needs a browser with two tabs; not checkable by curl | Owner/auditor walk with two tabs |

## TOPIC 3. CONSOLE (11 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| C1 Console speaks TO the organizer as 'you'; no I / my / me | H:- C:Y Ho:N B:U L:U | NO | console screens: only code comments contain 'my' (YES). housie organizer screens (live zc.js): 44 strings with 'my/My' ("Only my employees", "My people") and "I will decide later", "I understand: the numbers stop for every player until I press Resume." | housie zc.js: rewrite to 'your' / 'You' (89 first-person strings per docs/CONSOLE_VOICE.md) |
| C2 No jargon (payload, token, endpoint, hash, bridge) in any screen | H:- C:Y Ho:U B:U L:U | UNCHECKED | console screens/*.js and core/*.js: none in visible strings; game screens not scanned (300 KB of JS) | scan game screens in the builder pass |
| C3 Questions third person ('Who calls the numbers?'); answers start 'You' or 'The game' | H:- C:- Ho:Y B:- L:- | YES | housie zc.js: "Who calls the numbers?" with "You call the numbers" / "Numbers come by themselves" | none |
| C4 Console never shows a game itself; opens the game's organizer screens by signed hand-off | H:- C:Y Ho:- B:- L:- | YES | console games page: "Create a game" -> #/create/<game>; game side signin.js redeems /api/console/handoff/redeem | none |
| C5 Game accepts only a key made by the console (c:person / r:role) | H:- C:- Ho:U B:U L:U | UNCHECKED | needs signed POSTs; /api/status/health shows console_keys:true on all three. Open items from STATE-GAMES F8 (not re-tested by me): role-invite mail uncapped; luckydraw one-game key works account-wide | builder A4/A5 then re-vendor |
| C6 Approved start/number sentences word for word | H:- C:- Ho:Y B:U L:- | UNCHECKED | housie zc.js: "The game starts by itself" / "You start the game" and "A new random number appears every 12 seconds." present; bingo only the start sentence found | bingo: check number-call sentence |
| C7 Anything the engine cannot do is HIDDEN (no 'coming soon', no stub) | H:Y C:N Ho:N B:N L:N | NO | console gamesbar.js "Coming soon, ask for it"; bingo "Lucky Draw: ask for it" on 10 pages; housie "tell us you want it"; housie Pause / 'from an earlier number' answer 404 (CHANGELOG 1.16.0, not re-tested) | see F10 |
| C8 Each game answers /api/console/capabilities and /api/status/health | H:- C:- Ho:Y B:Y L:Y | YES | all 200 JSON: capabilities bridge 1 schema 2 freeDemoCap 10; health go_live {pay_via_console:false, console_keys:true, free_only:true, ready:false}, errors_last_hour 0 | none |
| C9 Console has no tick box or 'agree' on sign-in | H:- C:N Ho:- B:- L:- | NO | live console screens/signin.js: checkbox si-consent, text "Tick this box to agree to the Terms of Use and the Privacy Policy." and error "Please tick the box to agree, then press Get your code." | console public/screens/signin.js lines 22-29 and the check in send(): delete the checkbox; show the tiny line "By continuing, you agree to the Terms and Conditions, Privacy and Data, and Game rules." with the link |
| C10 Console never touches card data or Razorpay; calls only Moneypenny | H:- C:Y Ho:- B:- L:- | YES | no checkout.razorpay.com or key in any console JS; billing.js only names Razorpay in text; it does not yet call Moneypenny (payment closed) | wire Moneypenny in P7 |
| C11 Console shows only the three live games, with 'Free up to 10 people' | H:- C:N Ho:- B:- L:- | NO | gamesbar.js: Lucky Draw 'Coming soon'; Tambola/Bingo bar links go to the game sites; /games/ "up to 20", "100,000", "Try it first" | console 0.4.4 (see FIX LIST A) |

## TOPIC 4. UI / UX (14 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| U1 Brand tokens: blue #0B3D91, gold #E0B872, one theme-color; Fraunces + Inter | H:N C:N Ho:Y B:Y L:Y | NO | theme-color: housie, bingo, luckydraw #0B3D91 (YES); console #0A2A66; home #7A1022 (maroon, 'Look: Retro') and 0 uses of #0B3D91 in home site.css. Fonts Fraunces/Inter present on all but console loads them via var(--serif) | owner call: is the maroon home theme and console #0A2A66 intended? If not, switch to #0B3D91 |
| U2 Every text pair passes WCAG AA (4.5:1) light and dark | H:U C:U Ho:U B:U L:U | UNCHECKED | needs rendered colours; CI has contrast tests per the repo notes, not re-run | run the contrast tests in CI |
| U3 Tap targets at least 44 px | H:Y C:Y Ho:N B:N L:N | NO | app.css .btn min-height:40px on housie (also .btn.ghost), bingo and luckydraw; home 44-48 px; console --tap:44px (but .chip/.role 28 px, not buttons) | app.css .btn and .btn.ghost -> min-height:44px in all three game repos |
| U4 Viewport meta, fits 320-430 px, installs as PWA (manifest, icons, offline page) | H:Y C:Y Ho:Y B:Y L:Y | YES | viewport meta present on all; manifest 200 on all five (home site.webmanifest, console manifest.webmanifest); /offline.html 308->200 on home, housie, bingo, luckydraw; console has core/offline.js. 'No sideways scroll at 320 px' unchecked (needs a browser) | none (browser pass later) |
| U5 Colourful, plain, animation respects prefers-reduced-motion | H:Y C:Y Ho:U B:U L:U | UNCHECKED | game app.css has 3 @keyframes and 0 prefers-reduced-motion rules (guards exist only in other css files: landing/tokens); home has an animation:none guard; console has no animation | add @media (prefers-reduced-motion: reduce) block to app.css in the 3 game repos |
| U6 Top menu reads exactly: How it works, Free demo game (R1 wording), Guide, Brochure, Refer & earn, Log in | H:- C:- Ho:N B:N L:N | NO | menu present on all three as "How it works / Free demo game / Guide / Brochure / Refer & earn / Log in"; entry 2 is not R1 wording | rename entry 2 to "Free up to 10 people" and link it to the console |
| U7 Footer 'Version X.Y.Z, released <date IST>' linking to /changes | H:N C:Y Ho:N B:N L:N | NO | housie "Version 1.16.0, released 02 Dec 2026, 03:11 IST" but no /changes link and /changes = 404; bingo footer "Version 1.4.0, released 30 Oct 2026" (live is 1.7.0, no IST); luckydraw "Version 1.5.5, released 2 Dec 2026" (no time, no link); home "v2.5.0 / What's new" with no release date; console builds the exact line at runtime (core/version.js) | stamp footer from version.json in all three games; add /changes page; home add date |
| U8 Every screen says in one plain sentence what is happening and what to do | H:- C:Y Ho:U B:U L:U | UNCHECKED | console core/status.js and steps.js hold a plain sentence per state (YES by code); game screens need a walked game | walk one game per site |
| U9 Every error has polite title, steps and a take-me-there button; no raw error | H:- C:Y Ho:U B:U L:U | UNCHECKED | console sign-in errors tell what to do ("Please type your work e-mail address ... then press Get your code."); games unchecked | walk |
| U10 Buttons safe to double-click; Pay/Start/Publish confirm first | H:- C:Y Ho:U B:U L:U | UNCHECKED | console sign-in locks the button while it works; changes 0.3.1 "Pressing a button twice ... no longer does the job twice"; games unchecked | walk (idiot-proof IP-01 never run in a browser) |
| U11 Game sites noindex (only home indexable); hidden games shown nowhere | H:Y C:U Ho:N B:N L:N | NO | housie, bingo, luckydraw: robots meta "noindex, nofollow" and robots.txt Disallow (YES); but the three hidden games are shown on all three (see F10). console robots meta index,follow with Allow /, /games/, /changes (decided earlier; owner confirm) | remove hidden games (F10) |
| U12 Rules row small, bottom, only inside the game | H:- C:- Ho:U B:U L:U | UNCHECKED | inside the game, needs a walked game | walk |
| U13 Language dropdown top right and '139' mark top centre on every page | H:N C:N Ho:N B:N L:N | NO | '139' occurs 0 times on any of the five sites; no language dropdown in the HTML of any page (home picker built but switched off; housie loads /lang/ui.js and hi.js, drawn by JS, unchecked in a browser) | owner sequence: 139 mark PRs and language switch-on |
| U14 Same look on every game, home and console (brand kit vendored) | H:N C:N Ho:Y B:Y L:Y | NO | games share one blue look; home is maroon with a 'Look: Retro' switch; console is #0A2A66; game bars differ (housie gamesbar.js 1.5 KB vs 26-30 KB elsewhere) | owner call on home/console colours; replace housie gamesbar.js with the shared bar |

## TOPIC 5. TERMS / LEGAL (13 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| L1 One common legal document, linked from every product | H:Y C:Y Ho:N B:N L:N | NO | home and console link to housie /terms (200). But the consent line "By continuing, you agree to the Terms and Conditions, Privacy and Data, and Game rules" in consent.js on housie, bingo AND luckydraw links to https://home.corporatetambola.com/terms#terms which is 404 (home has no /terms). bingo /terms /privacy /refund-policy /dpa /subprocessors /legal /legal-position /trust all 301 to the same dead address | bingo and luckydraw: own legal pages (as housie) OR create home /terms; consent.js DOC constant must point to a page that exists |
| L2 No checkbox, 'I agree', Accept, tick pop-up anywhere | H:Y C:N Ho:Y B:Y L:Y | NO | console sign-in has a tick box (C9). games: consent.js shows only a tiny line, no box (YES). Stale words remain: housie z.js join step 1 "Tick the boxes" and zc.js "tick the two boxes and press Join" | console: remove box; housie z.js line 220 and zc.js help: delete the 'tick the boxes' step |
| L3 Terms/Privacy shown only as a plain link (tiny line under buttons) | H:Y C:N Ho:Y B:Y L:Y | NO | console shows a box plus the link "Read the Terms and the Privacy Policy"; games show the tiny line (the link target is dead for bingo/luckydraw/housie consent line, see L1) | see C9 |
| L4 No address/city/state, no age/18+/gambling lines, no 'review pending' | H:N C:Y Ho:N B:N L:N | NO | home every page: street, city, state and PIN (see W13); home /privacy "Players must be 18 or older."; housie /organizer-guide, bingo /guide, luckydraw /guide "Players are 18 or older."; no 'pending' wording | delete the address and the three '18 or older' sentences |
| L5 All places state the same retention (24h participants; 365d winners and chain; invoices as law; 96h report) | H:Y C:Y Ho:Y B:Y L:Y | YES | numbers agree on every page checked (24 hours; 365 days); wording varies (erased/deleted/auto-deleted) | wording only (W3) |
| L6 Refund text 'stays with the game as credit for 365 days'; no money-back promise | H:- C:N Ho:Y B:N L:Y | NO | housie and luckydraw /terms 2.3 exact text (YES). console billing.js "No refunds."; bingo refund page unreachable (F1) although its front page says credit 365 days | console billing.js:7; bingo legal restore |
| L7 Seller IT Services by Rajat Agarwal; payee via Razorpay; invoice 'GST is not applicable' | H:Y C:Y Ho:U B:U L:U | UNCHECKED | seller and payee text correct on all pages; pages say "GST is not charged" / "The seller is not registered for GST, so no GST is added"; no invoice is reachable so the invoice wording and 139 mark are unchecked | check a sample invoice after P7 |
| L8 Grievance Officer Rajat Agarwal; mailbox grievance@; subject 'Grievance' | H:N C:- Ho:N B:N L:N | NO | all five use hello@corporatetambola.com (decoded from Cloudflare e-mail protection) with subject Grievance; grievance@ appears on 0 pages | owner call: create grievance@ and use it, or declare hello@ the grievance mailbox |
| L9 Sub-processors and Data processing pages list Cloudflare, Resend, Razorpay, random beacon | H:Y C:Y Ho:Y B:N L:Y | NO | housie/luckydraw /terms 6.1 lists Cloudflare, Resend, Razorpay, Google or Microsoft, "A public source of random values", YouTube; /subprocessors and /dpa are stubs that jump to the terms section; bingo pages dead | bingo: restore |
| L10 First-party storage only; nothing before choice; GPC/DNT honoured | H:Y C:Y Ho:Y B:U L:Y | UNCHECKED | housie/luckydraw /terms 5.1 and 5.2 (GPC respected); home /privacy (Global Privacy Control); console core/consent.js ("Until you answer, nothing is stored"); bingo text unreachable | bingo: restore |
| L11 Privacy claim exactly 'designed to follow US privacy laws, EU/UK GDPR and India's DPDP', never 'certified' | H:Y C:- Ho:Y B:Y L:Y | YES | home "Designed to follow US privacy laws, EU GDPR and India's DPDP."; housie "designed to follow India's DPDP Act, the EU and UK GDPR and US privacy laws"; bingo llms.txt says CCPA (not US privacy laws) | bingo llms.txt: wording |
| L12 Legal papers and invoices English only | H:Y C:Y Ho:Y B:Y L:Y | YES | all legal text English; /lang/hi.js on housie covers UI strings only | none |
| L13 Footer: '(c) 2026 Rajat Agarwal' and cross-links to other products | H:Y C:N Ho:Y B:Y L:Y | NO | "(c) 2026 Rajat Agarwal. All rights reserved." + "Explore more: VERIDIAN DPDP, VERIDIAN and Townhall Records" on home, housie, bingo, luckydraw; console footer (core/version.js) has version, cookie choices and help only | console core/version.js footerLinks: add the ownership line |

## TOPIC 6. ENGLISH (10 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| E1 English default; only language of legal papers, invoices, Terms | H:Y C:Y Ho:Y B:Y L:Y | YES | html lang=en on all; legal text English only | none |
| E2 Simple, short, grammatical global English; no slang or local idiom (R3) | H:Y C:Y Ho:N B:N L:N | NO | housie / "annual day event ... a festival get-together such as Diwali", "Ex-employees"; 6-8 sentences over 25 words per game site (partner, contact) | replace 'annual day'/'Diwali' with 'company events'; split long sentences; keep one sentence-length rule (BOSS proposed 20 words) |
| E3 Ordinals correct (21st, 22nd, 23rd) | H:- C:- Ho:Y B:U L:U | UNCHECKED | housie / "1st to Nth Full House"; prize-name ordinals fixed in 1.10.2 per CHANGELOG; game screens unchecked | walk a 21+ prize game |
| E4 Dropdown top right; saved choice > country > English | H:N C:N Ho:U B:N L:N | NO | no language control in the HTML of any page; home picker built but off; housie ships JS-drawn picker (unchecked) | owner switch-on plan |
| E5 Crawlers get English at plain URL; each language its own link with hreflang | H:N C:N Ho:N B:N L:N | NO | hreflang appears on 0 pages | add with the language system (Phase 1) |
| E6 Machine translation treated as draft until a native reader checks | H:U C:U Ho:U B:U L:U | UNCHECKED | no machine translation visible; housie ships /lang/hi.js (UI strings), review status unknown | owner/BOSS |
| E7 Player always 'participant'; link 'game link' (never seat/place/invite link) | H:N C:Y Ho:N B:N L:N | NO | public copy says 'players' (home 12, bingo 9, luckydraw 11, housie 4 vs 14 'participant'); housie /terms 9.1 "Each participant has one seat or entry in a game. An ID that already has a seat ..."; owner conflict X7 | owner ruling X7 first; then one word per site |
| E8 Money in the market's currency (India rupee sign first; US US$ first, rupee last column) | H:Y C:N Ho:Y B:N L:Y | NO | housie pricing rupee first (YES); bingo pricing US$ first with rupee last column (YES) but bingo /partner shows rupees only ("₹4,999"); luckydraw pricing US$ then rupees; console "From Rs 2,399" | bingo partner page in US$; console ₹ |
| E9 Times in the market's own time zone (US pages not IST) | H:U C:N Ho:Y B:U L:U | NO | console /changes "01 Dec 2026, 23:15 IST"; bingo release stamp has no zone; game schedule screens unchecked (STATE-GAMES F10 notes IST on bingo) | show local time; U.S. pages not IST |
| E10 One spelling per market | H:U C:Y Ho:N B:Y L:N | NO | housie mixes US 'organizer' with UK 'programmes'; luckydraw 'Colour theme' vs bingo 'Color theme' | owner picks: India UK or US spelling; US sites US spelling |

## TOPIC 7. MONEYPENNY CHAT (10 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| MC1 Product calls Moneypenny Chat by API only, no chat code of its own | H:N C:N Ho:N B:N L:N | NO | no page loads any chat: /mpc/widget.js = 404 on all five; 0 'moneypenny' words in any page or script (only an HTML comment on home). Worker https://moneypenny-chat.raajat-agarwal.workers.dev answers 405 to GET (alive, dark) | add the one script tag (flag off) to organizer/host screens (console screens, game zc pages) after owner picks v1 or v2 chat build |
| MC2 Exactly three options: Help, Current Issue, Suggest Improvement | H:- C:- Ho:U B:U L:U | UNCHECKED | widget not live anywhere; only the repo (v2, branch cloud/chat-fixes) has it | verify after embed |
| MC3 Help from stored answers; AI off unless owner switches on | H:- C:- Ho:U B:U L:U | UNCHECKED | worker dark; GET gives only 405 | verify after embed |
| MC4 Widget only on organizer/host/co-host/help-desk screens, never player screens; one script tag, flag off | H:- C:- Ho:N B:N L:N | NO | not mounted on any screen | embed |
| MC5 Nothing recorded before OK; DNT/GPC stop recording; no typed text; random id; 90 days | H:- C:- Ho:U B:U L:U | UNCHECKED | not testable (not live) | verify after embed |
| MC6 Answers kind, third person, ₹, payee named right, prices from one list | H:- C:- Ho:U B:U L:U | UNCHECKED | not testable | verify |
| MC7 Never promises refund/price/credit; person decides suggestions | H:- C:- Ho:U B:U L:U | UNCHECKED | not testable | verify |
| MC8 Product tag + ticket number; e-mail confirmation before reply; screenshots limited | H:- C:- Ho:U B:U L:U | UNCHECKED | not testable | verify |
| MC9 LUCIFER's address never used on Corporate pages chat | H:- C:- Ho:U B:U L:U | UNCHECKED | no chat on the pages; kb not checked | verify |
| MC10 Chat comes after the credit price screen (27 Nov order) | H:- C:N Ho:- B:- L:- | NO | price screen (P7) not built, so chat cannot come after it | build P7 first |

## TOPIC 8. MONEYPENNY CREDITS (12 rules)
| Rule | Sites H/C/Ho/B/L | Overall | Evidence (URL / quoted text / status) | Fix needed |
|---|---|---|---|---|
| MY1 Every payment passes through Moneypenny Credits; no Razorpay key or wallet code in a game or console | H:- C:Y Ho:N B:N L:N | NO | console: no Razorpay code (YES). housie, bingo, luckydraw common.js still load checkout.razorpay.com and handle razorpay_payment_id; own /pay pages (200) | after P7: remove checkout code from the games |
| MY2 Chain product > console > Moneypenny Credits > IT Services > Razorpay | H:N C:N Ho:N B:N L:N | NO | console billing.js "Payment is taken by IT Services by Rajat Agarwal through Razorpay" (no Moneypenny); /pay 503; https://moneypenny.corporatetambola.com/health = {"ok":false,"db":true,"rail":{"ok":false},"fx":{"state":"none"}} | deploy Moneypenny 0.2.0, rail ok; build P7 |
| MY3 Game sees only credits and yes/no, never rupees | H:- C:- Ho:N B:N L:N | NO | each game's /api/console/capabilities lists inrMinor and usdMinor prices (rupees) per pack | return credit counts only once Moneypenny is wired |
| MY4 100 Moneypenny Credits = US$1; quote from /v1/quote; 00:00 GMT rate, +5%, held 2 h | H:N C:N Ho:N B:N L:N | NO | home /pricing "100 credits ... ₹2,399 / $34" (so 100 credits = US$34, not US$1); /v1/quote answers 401 {"code":"unsigned"}; fx state none | owner picks cups; align home wording to the 100 credits = US$1 rule |
| MY5 Exact price block (Moneypenny Credits needed = N ... Pay Now ... Price held for 2 hours.) | H:N C:N Ho:N B:N L:N | NO | the phrase 'Moneypenny Credits needed' appears on 0 pages; payment screen not built | build in P7 |
| MY6 Owner's three cups (Small/Medium 'Most chosen'/Large); 'See more sizes'; no GST shown; no money-back line | H:N C:N Ho:N B:N L:N | NO | all five show or serve the OLD 8-pack list (₹2,399 / 3,499 / 4,699 / 5,899 / 7,099 / 11,799 / 17,699 / 29,499; US$34 to 421); 'Most chosen' on 0 pages; bingo and luckydraw also show "Festive offer: 50% off on every pack" with no price behind it | owner picks the list (23 Nov cups 2,872/4,872/7,882 vs 2,999/4,999/7,499 in PR39); update 5 sites + 3 capabilities together; drop or price the Festive banner |
| MY7 Invoice by IT Services with 'GST is not applicable' and the 139 mark on page 1 | H:U C:U Ho:U B:U L:U | UNCHECKED | no invoice reachable (payment closed); '139' on 0 pages | check sample invoice after P7 |
| MY8 One pay link per game; second payment kept as spare pack | H:U C:U Ho:U B:U L:U | UNCHECKED | console billing.js has 'Copy link for finance' ("works for 7 days"); /pay closed so not testable | test after P7 |
| MY9 Idempotency-Key, one transaction id, daily three-way tally | H:U C:U Ho:U B:U L:U | UNCHECKED | Moneypenny API needs signed headers (401 unsigned); cannot test unsigned | BOSS test with signed call |
| MY10 India charged in rupees, others in US$ (USD refused unless RAZORPAY_INTERNATIONAL=1) | H:U C:U Ho:U B:U L:U | UNCHECKED | pages show both currencies (capabilities currencies [INR, USD]); the flag is server-side | test with Rs 1 and US$ test |
| MY11 Money switch stays off until owner has run a test and said yes | H:Y C:Y Ho:Y B:Y L:Y | YES | all three /api/status/health: pay_via_console:false, free_only:true, ready:false; console /pay 503 not_open; home /pricing "Paying for bigger games in the console is not open yet." | none (keep off) |
| MY12 A payee can pay through a console link into the organizer's account for that one game | H:U C:U Ho:U B:U L:U | UNCHECKED | console billing.js builds a payment link for the finance team; /pay is closed | test after P7 |


## FIX LIST (a builder can execute; grouped by repo/site; owner rulings of 2 Dec applied)
Rulings used: R2 game name "Corporate Housie (Tambola)"; R1 only "Free up to 10 people" (no "up to 20", no "Try it first", no "Rs 0 demo", no "Try a free game with 10 people"); R3 no "100,000 people", no size boast, close group, invite only, corporate teams, employees / family / customers / vendors, simple global English; no agree boxes (23 Nov). Version bump + CHANGELOG + KNOWLEDGE note + 2 audits + ops-register rows go with every item (BOSS rules).
Repo paths: housie = C:\ct\hsfix2 (master e198c0d = live). bingo = C:\ct\bg16 (master 7f47f53 = live). console = C:\ct\s1dec\cc (main 134fc5e = 0.4.3). luckydraw = C:\ct\s1dec\ld (681d54d = live). home = C:\ct\s1dec\home is OLDER than live 2.5.0 (live 41bb29acb9d2, PR16): pull main first.

### A. corporate-console  (live 0.4.3 -> ship 0.4.4)
| # | File | Exact wrong text | Exact right text |
|---|---|---|---|
| A1 | public/screens/signin.js lines 22-29 and the `if (!consent.checked)` line in send() | checkbox `si-consent`; "Tick this box to agree to the Terms of Use and the Privacy Policy."; "Please tick the box to agree, then press Get your code." | no box. Under the button: "By continuing, you agree to the Terms and Conditions, Privacy and Data, and Game rules." (link to housie /terms) |
| A2 | config/games.json line 8 (name), chooser.mjs:16-17, public/core/features.js:32 (factLines) | "Corporate Tambola"; "Up to 100,000 people, or 1,000 when a Host calls the numbers."; "Try it first with up to 20 people, no prizes, no payment." | name "Corporate Housie (Tambola)"; delete the 100,000 line (caps.auto 100000 at lines 25, 68, 230); one line "Free up to 10 people." (rehearsalMax 20 at lines 39, 82 -> 10) |
| A3 | public/gamesbar.js:14-19 | Lucky Draw `note: "Coming soon, ask for it"`, url home /contact; Tambola and Bingo urls go to the game sites | all three entries link to console routes (#/create/tambola, #/create/bingo, #/create/luckydraw); no note |
| A4 | public/core/prices.js:2 | `"Rs " + ...` -> "From Rs 2,399. Free up to 10 people." | "From ₹2,399. Free up to 10 people." |
| A5 | public/screens/billing.js:7 NO_REFUND | "No refunds. A cancelled paid game becomes credit for 365 days." | "A cancelled paid game stays with the game as credit for 365 days." |
| A6 | public/core/consent.js | "Anything else was erased from this device." | "Anything else was deleted from this device." (owner call X2) |
| A7 | public/core/version.js footerLinks() | no ownership line | add "(c) 2026 Rajat Agarwal" line |
| A8 | build output meta theme-color | #0A2A66 | #0B3D91 (owner call, rule U1) |
| A9 | public/screens (payment P7/A8) | /pay answers 503 not_open | payment overlay with the exact price block (MY5) after Moneypenny rail is ok:true; keep flag off |
| A10 | /changes | "01 Dec 2026, 23:15 IST" | local time of the reader (rule E9) |

### B. corporate-tambola = housie.corporatetambola.com  (live 1.16.0 -> ship 1.16.1)
| # | File | Exact wrong text | Exact right text |
|---|---|---|---|
| B1 | apps/web/public/index.html lines 3, 8-10 (title, og, twitter, JSON-LD); apps/web/public/pricing.html:3-7 and every page title that ends with the old name; apps/edge/src/brand.ts:9; console-adapter.ts:56 (gameName); admin.ts:24; analytics-core.ts:66; packages/billing/src/index.ts:21 (+ test billing.test.ts:10); manifest.webmanifest name; gamesbar.js; llms.txt; tools/legal/*.frag.html then regenerate terms/privacy | "Corporate Tambola" | "Corporate Housie (Tambola)" (update wording-guard/branding tests that pin the old name) |
| B2 | index.html:60 and :104 (buttons), menu "Free demo game" on every page (the ct-nav block inside each apps/web/public/*.html), footer "Free demo game", "A free Tambola or Bingo demo for 10 people.", "Price per engagement" | "Try a free game with 10 people"; "Free demo game"; hrefs /zc?demo=1 and /zc.html?demo=1 | "Free up to 10 people"; href https://console.corporatetambola.com/?demo=tambola |
| B3 | apps/web/public/pricing.html:51 | "Not sure yet? Try a demo game: a real game for 10 people at Rs 0. Nothing to pay." | "Free up to 10 people." |
| B4 | tools/legal/terms.frag.html (regenerate apps/web/public/terms.html via tools/make-legal-pages.mjs) | "Tambola, Bingo and Lucky Draw take up to 100,000 participants. Tic Tac Toe, ..." | delete the sentence; also "a game that is stopped because it is not allowed" -> "not permitted" |
| B5 | apps/web/public/index.html lines 10, 132-142 (FAQ, 6 Oct) | "We provide the software only and never collect or handle reward money."; "the 6-digit code we send to your e-mail"; "We delete all personal data ... from all our systems within 24 hours. We keep only the details of the organizer, host and winners"; "We tidy the formats and remove repeats."; "invite" x2 | "The software never collects or handles reward money."; "the 6-digit code sent to your e-mail"; "All participant details are deleted from the system within 24 hours. Only the organizer, host and winner details are kept, for 365 days."; "The software tidies the formats and removes repeats."; "Only the people you let in can join." |
| B6 | index.html headings ("Create Engagement", "How do I set up an engagement?", "Price per engagement", "Close group online engagement", "Engage...") 15 hits | engagement | "game" (R3: close group, corporate teams) |
| B7 | index.html FAQ "They open your link and type their mobile number", "Mobile number only", "Paste or upload mobile numbers" | mobile number join | "Employee, Associate, Vendor or Member ID" (owner confirm which join is live first) |
| B8 | apps/web/public/index.html "Made for companies in India: for an office party or an annual day event, or a festival get-together such as Diwali." | local idiom | "Made for companies in India: office parties and company events." |
| B9 | apps/web/public/consent.js (const DOC) | https://home.corporatetambola.com/terms (404) | https://housie.corporatetambola.com/terms |
| B10 | apps/web/public/z.js:220 and zc.js help "tick the two boxes" | "Tick the boxes" (step 1 of How to join) | delete the step (there are no boxes) |
| B11 | apps/web/public/gamesbar.js (1.5 KB) and index.html lines 62, 78 chooser + footer "More from us" | lists Tic Tac Toe, Snakes and Ladders, Luck by Chance; "Corporate Lucky Draw: tell us you want it" | use the shared 26-30 KB bar; only Housie, Bingo, Lucky Draw, each linking to the console |
| B12 | app.css .btn and .btn.ghost | min-height:40px | min-height:44px; add `@media (prefers-reduced-motion: reduce)` block for the 3 @keyframes |
| B13 | footer on every page | "Version 1.16.0, released 02 Dec 2026, 03:11 IST" with no link | link to /changes and build the page from releases.json |
| B14 | organizer-guide.html, index.html | "You must check yours."; "Players are 18 or older." | "Please check the rules of your country or state first."; delete the 18 sentence |
| B15 | zc.js (89 first-person strings per CONSOLE_VOICE.md) | "Only my employees", "My people", "I will decide later", "I understand: ... until I press Resume." | "Only your employees", "Your people", "Decide later", "You understand: ... until you press Resume." |
| B16 | after P7 | common.js checkout.razorpay.com, /pay page, zc.js /api/host/setup/email, /api/auth/google | remove (rule F1/MY1) |

### C. corporate-bingo = bingo.corporatetambola.com  (live 1.7.0 -> ship 1.7.1)
| # | File | Exact wrong text | Exact right text |
|---|---|---|---|
| C1 | pages/build.mjs:45 (MOVED map) and apps/web/public/consent.js:20 (DOC) | /terms /privacy /refund-policy /dpa /subprocessors /legal /legal-position /trust all 301 to https://home.corporatetambola.com/terms#... (404); consent line link same | restore Bingo's own legal pages (copy Housie/Lucky Draw tools/legal output) OR first create home /terms (see E1); DOC = own /terms |
| C2 | footer in every page (apps/edge/src/site-shell.gen.ts, apps/web/public/*.html) | "Version 1.4.0, released 30 Oct 2026" | "Version 1.7.0, released 02 Dec 2026, 12:00 IST" read from version.json; add /changes link and page |
| C3 | apps/web/public/index.html: "Festive offer: 50% off on every pack" | claim with no price behind it | delete until the owner's price list says so |
| C4 | index.html + menu + buttons: "Try a free game with 10 people", "Free demo game", "A free Bingo demo for 10 people." | R1 | "Free up to 10 people" -> https://console.corporatetambola.com/?demo=bingo |
| C5 | bar/footer "Tic Tac Toe, Snakes and Ladders, Luck by Chance, Lucky Draw: ask for it" | hidden games and "ask for it" | Tambola (as "Corporate Housie (Tambola)"), Bingo, Lucky Draw -> console links only |
| C6 | about, brochure, contact, partner, how-it-works: "We provide software only...", "we will reply by e-mail", "We handle the demo...", "We e-mail you a 6-digit code" (11 hits) | we/our | third person: "The software only ... a reply is sent by e-mail" |
| C7 | index.html FAQ "type their name and get a Bingo card" | name join | "type their Employee, Associate, Vendor or Member ID" (owner confirm) |
| C8 | /partner (rupee-only example "₹4,999") | rupee only | US$ first, rupee last column |
| C9 | guide.html | "You must check yours."; "Players are 18 or older." | as B14 |
| C10 | app.css .btn | min-height:40px | 44px + reduced-motion block; llms.txt "CCPA" -> "US privacy laws" |
| C11 | index.html + home | "No one knows the next number: not the organizer, not the host, not even the software." | add "Each number comes from a public random value that is digitally signed and made for that game and moment only." |

### D. corporate-luckydraw = luckydraw.corporatetambola.com  (live 1.5.5 -> ship 1.5.6)
| # | File | Exact wrong text | Exact right text |
|---|---|---|---|
| D1 | apps/web/public/consent.js (DOC) | https://home.corporatetambola.com/terms (404) | https://luckydraw.corporatetambola.com/terms |
| D2 | apps/web/public/terms.html:51 / trust.html | "Tambola, Bingo and Lucky Draw take up to 100,000 participants"; "A draw can have up to 100,000 people."; "Corporate Tambola and its sister games" | delete both size sentences; "Corporate Housie (Tambola) and its sister games" |
| D3 | index.html + menu: "Try a free draw with 10 people", "Try a free game with 10 people", "Free demo game", "Free Lucky Draw demo for 10 people" | R1 | "Free up to 10 people" -> https://console.corporatetambola.com/?demo=luckydraw |
| D4 | index.html "Festive offer: 50% off on every pack" | no price behind it | delete |
| D5 | root "type their Employee ID" | ID alone | "Employee, Associate, Vendor or Member ID" |
| D6 | bar (gamesbar.js) lists Tic Tac Toe, Snakes, Luck by Chance | hidden games | remove; Tambola entry named "Corporate Housie (Tambola)" |
| D7 | all pages: "engagement" (index 2, about, partner), guide "You must check yours." / "Players are 18 or older." | R3 words | "game"; as B14 |
| D8 | footer | "Version 1.5.5, released 2 Dec 2026" | add time + IST + /changes link and page |
| D9 | apps/web/public/partner.html, app.css, theme labels | 40-word sentences; .btn min-height 40px; "Colour theme" | split sentences; 44px + reduced-motion block; "Color theme" (US spelling) |
| D10 | A5 scopedKeyMayCall port (STATE-GAMES F8) | one-game key works account-wide | port the check from Housie |

### E. corporate-home = home.corporatetambola.com  (live 2.5.0 -> ship 2.5.1)
| # | File | Exact wrong text | Exact right text |
|---|---|---|---|
| E1 | add page /terms (same text as housie /terms, sections #terms #privacy #payments #processors #game-rules #acceptable-use) | /terms 404 (every game's consent line and all of Bingo's legal links point here) | page exists; sitemap.xml gains /terms; or all games switch DOC to their own terms (C1, D1, B9) |
| E2 | footer on every page + /contact | "B-1105, Shipra Krishna Vista, Indirapuram, Ghaziabad, Uttar Pradesh, 201014, India." and "Where we are: Indirapuram, Ghaziabad, India" | "IT Services by Rajat Agarwal is the trade name of Rajat Agarwal, a sole proprietorship in India." and "India" |
| E3 | /privacy | "Players must be 18 or older." | delete |
| E4 | /, /how-it-works, /privacy | "erased" (16) | "auto-deleted within 24 hours" (owner call X2) |
| E5 | /, /contact, /privacy, /for-hr, /how-it-works, footers: 45 'we/our' ("We make the game run smoothly", "We will help you choose a game", "We never e-mail players. We never sell data.", "We answer within 7 days", "We work closely with HR teams") | we | "The system runs the game smoothly", "Write or call and the team will help you choose a game", "Players are never e-mailed. Data is never sold.", "Requests are answered within 7 days" |
| E6 | /, /games, llms.txt, how-it-works: "Corporate Tambola, also called Housie" and "Try a free game with 10 people", "A free Tambola or Bingo demo for 10 people.", "up to 10 players" | R1, R2 | "Corporate Housie (Tambola)"; "Free up to 10 people" |
| E7 | / "Designed for the engagement of company employees and their extended families", "engage your various teams" | engagement | "Designed for corporate teams: employees, their families, customers and vendors." |
| E8 | /pricing "100 credits ... ₹2,399 / $34" and the 8-pack table | contradicts 100 credits = US$1 and the 23 Nov three cups | owner picks cups; then "Small / Medium (Most chosen) / Large" with Moneypenny wording |
| E9 | /, fairness list "No one knows the next number: not the organizer, not the host, not even the software." | missing signature | as C11 |
| E10 | footer "Version v2.5.0" | no date | "Version 2.5.0, released 02 Dec 2026, 06:46 IST" (read from version.json) |
| E11 | home CHANGELOG/KNOWLEDGE.md "2.5.0 NOT deployed", version.json notes `"pr":"pending"`, sitemap lastmod 22 Nov | stale records | update (STATE-GAMES F11) |
| E12 | default theme-color #7A1022 / "Look: Retro" | maroon | owner call: keep maroon or move to blue #0B3D91 (rule U1/U14) |

### F. Moneypenny and Moneypenny Chat (repos FChecklist/moneypenny, FChecklist/moneypenny-chat)
| # | Item | Today | Needed |
|---|---|---|---|
| F1 | https://moneypenny.corporatetambola.com/health | {"ok":false,"db":true,"rail":{"ok":false},"fx":{"state":"none"}}; /v1/quote 401 unsigned | deploy Moneypenny 0.2.0 (real FX), rail ok:true, then BOSS signed-call test (idempotency, three-way tally); owner test Rs 1 and US$ then yes (G2) |
| F2 | chat Worker https://moneypenny-chat.raajat-agarwal.workers.dev | GET 405 (alive, dark); /mpc/widget.js 404 on all five sites | owner/BOSS picks v1 (deployed) or v2 (PR1, branch cloud/chat-fixes); then one script tag (flag off) on organizer/host screens only, never player screens |
| F3 | all 3 games' /api/console/capabilities | prices in rupees and dollars | return credit counts only once Moneypenny is wired (rule MY3) |

### G. Owner calls the builders cannot guess (one answer each)
| # | Question | Evidence |
|---|---|---|
| G1 | X1 "we": keep the 3 approved sentences only, or allow "we" in general? | 45 hits home, 46 housie, 11 bingo |
| G2 | X2 "erased" vs "deleted" | home 16 uses "erased"; rule W3 says never |
| G3 | Price list: 23 Nov three cups (2,872 / 4,872 / 7,882), BOSS redo (2,999 / 4,999 / 7,499), or the live 8 packs; and the "Festive offer: 50% off" banner on Bingo and Lucky Draw | MY6 |
| G4 | Housie join by mobile number (live copy) vs ID only (1 Nov rule); Bingo join by name | F4/W10 |
| G5 | Grievance mailbox: hello@ (live) or grievance@ (rule L8) | L8 |
| G6 | Home maroon theme and console #0A2A66: keep or switch to the game blue | U1/U14 |
| G7 | Word for the person who plays: "participant" or "player" (rule E7 vs 6 of 8 pages) and "seat" in terms 9.1 | X7 |
| G8 | Spelling per market (India UK or US; US sites US) | E10 |
| G9 | Console indexable by search (live) or noindex like the games | U11 |

## TOP 10 FIXES (by effect on the owner's rules)
1. Dead legal links: home /terms is 404, but the consent line of ALL THREE games (consent.js DOC) and all six Bingo legal pages point to it (E1, C1, D1, B9).
2. Game name R2: "Corporate Housie (Tambola)" appears on 0 pages; live still "Corporate Tambola" in titles, capabilities gameName, console games.json, home, bars, llms.txt (B1, A2, E6, D2).
3. Free wording R1: replace 5 variants (Try a free game with 10 people / Free demo game / Try it first up to 20 / Rs 0 demo / A free ... demo for 10 people) with "Free up to 10 people" on all 5 sites and point the buttons to the console (A2, B2, B3, C4, D3, E6).
4. Remove "100,000": console /games/ (config/games.json caps.auto lines 25, 68, 230), housie and luckydraw terms, luckydraw trust (A2, B4, D2).
5. Console sign-in agree box (signin.js lines 22-29) plus "No refunds." (billing.js:7) (A1, A5).
6. Console 0.4.4: Lucky Draw "Coming soon", bar links to game sites, then game bars and choosers: remove Tic Tac Toe, Snakes, Luck by Chance and "ask for it" from housie, bingo, luckydraw (A3, B11, C5, D6).
7. Home address, city, state and PIN in every footer plus "Players must be 18 or older." (E2, E3; B14, C9, D7 for the guides).
8. Third-person rewrite: "we/our/us" 45 home, 46 housie, 11 bingo; "erased" 16 home; "engagement" 15 housie (B5, B6, C6, E4, E5, E7), after owner answers G1 and G2.
9. Bingo footer says Version 1.4.0 (live 1.7.0), no game site links /changes, tap targets 40 px, no reduced-motion guard (C2, B13, D8, B12, C10).
10. Prices and money: old 8-pack list on all sites and capabilities, "Rs" in console and housie, Moneypenny rail ok:false, chat on no page, games still carry Razorpay checkout (owner G3, F1, F2, B16, A9).
