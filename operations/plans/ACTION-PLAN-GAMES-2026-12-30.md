# Games: one action plan, P0 / P1 / P2 (30 Dec 2026)

Product: Corporate Housie, Bingo, Lucky Draw, organiser console and home (https://corporatetambola.com). Buyer: an HR team. Users: employees.
Owner approved this planning stage on 30 Dec 2026. This is a plan only: no product code was changed, nothing was deployed.

**Built from:** usability audit (PR 585), tracking, legal and SEO audit (PR 588, games rows), AI operator playbook (PR 591, `operations/playbooks/AI-OPERATOR-GAMES.md`), the owner's Audit 4 additions (closed-ended screens), private notes, current product code, and public page reads on 30 Dec.

**Security and privacy items are not listed here.** They are in a private file kept outside this repository, and are part of the same plan (IDs `S-..`). Do them in the same priority order.

**Levels:** P0 = stops a real customer, loses data, exposes data, or takes money wrongly. P1 = confuses users, breaks phones, or costs sign-ups. P2 = after release.
**Repos:** H = corporate-tambola (Housie), B = corporate-bingo, L = corporate-luckydraw, C = corporate-console, M = corporate-home.

## Already in hand, not planned again
Open product pull requests for "deleting participant data": H 121, B 77, L 59. Their checks were passing on 30 Dec. They still need their independent audit, merge and release. Items below assume they are released first.

## P0

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| G-01 | HR cannot download proof that participant data was deleted (Audit 1, Audit 4). | After every deletion (automatic, button, e-mail request) make a "Deletion certificate": game name and number, date and time in UTC and IST, number of records, route, what is kept and until when, reference number. Show and download it in the console and link it in the e-mail. No names or numbers in it. Try to build it from records already stored, without a database change. | Test data only: delete a test game by each route, check one certificate each with the right count; a second delete makes no second certificate. | Yes. Which certificate? **A (recommended):** the fields listed here, headed "Deletion certificate". **B:** only a dated confirmation e-mail with the count and a reference number. If it needs a database change, ask again first. | H, B, L `apps/edge/src/` (deletion, cancel, worker, lifecycle); organiser screens `apps/web/public/` |
| G-02 | A saved Housie draft, reopened or refreshed on the new screens, shows default or blank answers; saving again can overwrite what was saved. Answers not yet saved are lost on refresh (Audit 4). Confirmed in code. | Fill every step from the saved game on load. Keep unsaved answers in the tab so refresh and tab switching do not lose them. | On a test draft: save steps 1 to 4, refresh, reopen from My games, go back and forth: every answer is unchanged; save without editing changes nothing. | No | H `apps/web/public/pack/zc-flow.js` (copy the change to C `packages/game-pack`); check the previous screens `zc.js` in H, B, L |

## P1

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| G-03 | Organiser screens differ by game, by free or paid, and by time of day; the buyer is offered "previous screens". | One set of set-up and game-day screens for all three games; remove the choice once the new set covers every case. Do it in steps, Housie first. | Walk free, paid, host-called and game-time cases on test games on phone and desktop. | No | H, B, L `apps/web/public/` (zc-mode.js, zc.js, pack/) |
| G-04 | Housie public pages and guide say "mobile number", "paste or upload", and a step number that the product no longer shows. Seen live on 30 Dec. | Make the words match today's screens (IDs, paste a list, five steps). | Read every public page against the screens; search for the old words. | No | H `apps/web/public/` (index.html, guide pages, AI facts) |
| G-05 | Bingo page says players "type their name" (a new game asks for an ID) and "Made for HR and People teams in the USA". Seen live on 30 Dec. | Say ID; drop the country (products are global). | Same as G-04. | No | B `apps/web/public/index.html` |
| G-06 | New organiser screens have no Back and Next buttons; only step names at the top (Audit 4). | Back and Next in the same place on every step and sub-screen; Next disabled until a choice is made; one-click Edit from the check-and-publish summary. | Go back and forward many times on a test draft, phone and desktop: nothing lost, no dead end. | No | H `apps/web/public/pack/`, then B, L; C `packages/game-pack` |
| G-07 | Several choices show 4 or more competing options (occasion has 7; size and invite-count lists are long) (Audit 4). Occasion and ID list also need typing. | Show 2 or 3 common choices plus "More"; pre-pick a safe default; typing only for ID list and names. | Count visible choices on each sub-step; complete set-up with the fewest taps. | No | H `zc-flow-game.js`, `pack/zc-flow.js`; B, L `zc.js` |
| G-08 | A game cannot be published from three answers (tickets, budget, players). Budget is not asked at all (Audit 1, Audit 4). | "Quick game": players, tickets, budget, then date and time, pre-filled from the rest; everything else optional and editable later. Sign-in, terms tick and payment stay. | Publish a test game with only these answers. | Yes. What does "budget" mean? **A (recommended):** the organiser's prize budget, used to suggest prizes. **B:** the price of the game pack, used to suggest the size. | H, B, L organiser screens; C |
| G-09 | The join screen puts the ID box far down under text about all three games. | Show only this game's rule, ID box near the top. | 390 px wide: ID box and button visible with little or no scrolling. | No | H, B, L join pages |
| G-10 | On a phone the cookie box covers the "Get your code" button (seen by the usability audit; not re-checked here). | Keep the button clear of the box. | 390 px and 360 px, first visit. | No | C `public/` sign-in page |
| G-11 | The report link stops 19 hours after the game and HR learns this late. | Say the exact end date and time on the publish screen and dashboard, with "save the PDF". | Test game: the time shown equals the server time. | No | H, B, L organiser screens |
| G-12 | Payment screen leads with "Moneypenny Credits", which is one more idea to learn. | Lead with "Pay ₹X (or US$) by UPI, card or net banking"; credits in small print. No price or terms change. | Read the pay screen for each currency; no real payment. | No | C `public/` pay screens |

## P2 (after release)

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| G-13 | AI operator playbook: the operator runtime and approval log do not exist yet (14 of 47 sub-steps have a missing part). | Build per playbook PR 591. | Playbook walk-through on a test game. | Yes. **A (recommended):** build after release, no database change until asked. **B:** not build. | C `packages/operator/`; H, B, L |
| G-14 | Lucky Draw and Bingo lack several organiser controls Housie has (AI link, retire Host, reuse list, message, handed-over, cancel, move date, delete draft, activity view). | Bring them to parity with G-03. | Test games, one per control. | No | L, B `apps/web/public/zc.js`, `apps/edge/src/worker.ts` |
| G-15 | Organiser cannot download an activity record (who, what, when in UTC and IST). | Export from the existing log. Any new IP or device recording waits for approved privacy wording. | Export a test game; times correct. | Yes. **A (recommended):** export without IP or device. **B:** wait until the wording is approved and include a shortened address. | H, B, L |
| G-16 | ID list cannot be loaded from an Excel or CSV file on the new screens. | File picker plus a sample file. | Test IDs only. | No | H `pack/zc-flow.js` |
| G-17 | No "tell another HR team" prompt after a good game. | Prompt in console and report e-mail with WhatsApp and e-mail. | Test game; no message sent to real people. | No | C; H, B, L |
| G-18 | No company name or tax number for the invoice; no purchase-order route. | Add the two optional boxes. | Test invoice view. | Yes. **A (recommended):** add optional boxes, no tax change. **B:** leave as is. | C |
| G-19 | Small demo and page faults from the usability audit (not re-checked): "VIDEO" label, cut-off header, stray colon, prize listed twice, different set-up time claims, a price example not in the price list. | Correct each. | 390 px read-through. | No | H, B, L, M public pages |
| G-20 | Search and AI-answer basics are thin (FAQ and product data, breadcrumbs, llms.txt). Drafts are in PR 588. AI crawler pages answered 200 on 30 Dec, so no unblock item. | Add drafts after checking words against the live product. | Schema validator; page reads. | No (any new claim goes to the owner) | M, H, B, L |
| G-21 | Home and console have no visit measurement; the home privacy page says the home site does no visit counting. | Only with new wording first. | Read live page and network calls. | Yes. **A (recommended):** leave home without measurement. **B:** add it: old "This home site does no visit counting of its own", new "This home site counts visits without advertising trackers, as described in our privacy notice." | M, C |
| G-22 | Bingo's server-side funnel counter is switched off in code (audit, not re-checked). | Switch on if wanted. | Test visit appears once. | Yes. **A (recommended):** switch on after release. **B:** leave off. | B |

## Not tested
No signed-in screen, payment, e-mail, PDF, live game, finger or screen-reader test. Audit 4 findings come from code, not from walking the screens; previous organiser screens, console and Bingo/Lucky Draw set-up were only spot-checked against Audit 4. No data was written.

## Order of work
1. Release the open deletion fixes. 2. P0 (G-02 first, it needs no answer). 3. P1. 4. P2 after release. Every change: independent audit, green checks, owner approval for production, and test data only for deletion tests.
