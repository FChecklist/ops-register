# Corporate Games: Rules and Options, End to End

Date: 7 December 2026 (refreshed the evening of 7 December 2026, version 2: versions and open items updated, section 0 added). For: the owner, to review. Written in plain words.

**How to read this document.** Every rule or number has a short tag in square brackets. The tag is the file where it can be checked. If I could not check something, it says "unchecked". Nothing here is invented.

**Status words.** Built = written. Audited = two independent checks passed. Live = on the real website. Proven = a real person did the whole journey end to end. Today nothing is Proven: 0 of 15 gate lines are closed [01-END-TO-END-REVIEW.md; COMMERCIAL-RELEASE-GATE-2026-12-06.md log 7 Dec evening].

**Terms explained once.**
- Console = the one place where an organizer signs in, makes a game, pays and finds past games.
- Participant = a person who plays. The ticket-holder.
- Public random number (drand) = a number published for everyone to see at the same moment. Nobody can pick or guess it. It decides the order of numbers and the lucky draw winners.
- Claim = pressing the Claim button to say "I have won this prize".
- Credits = Moneypenny Credits, the money balance used to pay for games.
- Hand-off = the safe, one-time jump from the console into a game's own organizer screens.

**Versions this document describes (7 Dec 2026, evening).** Home 2.6.5, Console 0.4.15, Housie 1.17.11, Bingo 1.8.5, Lucky Draw 1.6.6, Moneypenny 0.5.3, IT Services 0.3.0 [NOW.md state block 7 Dec; version-reconcile-2.md]. The first five are checked against each product's own live version file read on 7 Dec 2026 at 13:06 UTC. **Moneypenny 0.5.3 could NOT be checked from outside** (its live /health shows no version) and IT Services shows 0.3.0 but no commit; both come from the deploy records. The text below still describes the code as read before these releases unless a sentence says otherwise; section 0 lists what changed. Anything I did not check says "unchecked".

---

## 0. What changed since this document was first written (7 Dec 2026, version 2)

The first version described Housie 1.17.10, Bingo 1.8.4, Lucky Draw 1.6.5 and Moneypenny 0.5.2. These releases went live after that. Every item has the file where it can be checked. Built, Audited and Live are true for all of them; **none is Proven**.

| What | Version, id | What it means for the rules in this document |
|---|---|---|
| Housie: the 3-ticket pill is hidden in the new 5-step flow | 1.17.10, deploy 68a39cdd (6 Dec, rollback 6554c7ee) | The new flow offers 1 or 2 tickets only. 3 is still valid on the server and in the old flow. The new flow keeps the Auto and Manual choices (owner decision h: closed). Sections 3.5 and 3.8 now read this way [housie-11710-deploy.md]. |
| Housie bug-fix batch | 1.17.11, deploy 5958a622 (rollback 68a39cdd) | F4 fixed: the console reads a game as paid only when the server says paid:true (also for a Co-host). /ai-prompt now sends a Content-Security-Policy header. AI replies say US$, not USD. A country code like "A1" gives INR, the same as the console. "More about how it works" is 24 px tall. The owner-visits input fits a 360 px phone. Quick setup shows 3 occasions (4 hidden). Gap list items 2 and 5 are closed [bugfix-batch-deploy.md]. |
| Moneypenny US$ path fixed (R25) | 0.5.2, Worker 8d40df9c (rollback d72fc8e2) | US$ orders now go through the IT Services rail. Before this, every US$ payment failed with "Payment is not available just now", on live 0.5.0 and 0.5.1 as well. In the replica a fake US$ payment now works. **Live US$ is still unproven** until the owner's real payment [UAT-CHANGE-CHECKLIST-2026-12-06.md log 7 Dec]. |
| Moneypenny wording | 0.5.3, Worker 643d82f3 (rollback 8d40df9c) | Four payer messages say "pay in US$" instead of "USD". Codes and API fields unchanged [mnp-053-deploy.md]. |
| Console wording | 0.4.15, deploy f3bf93c3 (rollback c74efaba) | Sign-in says "email" (not "work e-mail"); the box shows "email"; the home page lead says "Sign in with your email." (section 3.1 already read this way). |
| Bingo bug-fix batch | 1.8.5, deploy 71da1007 (rollback 1ef0bca5) | /fair now sends a Content-Security-Policy header; AI list says US$; the retention table fits a 360 px phone. **The Bingo claim pause is NOT on** (CLAIM_HOLD unset): the big screen and the organizer console read the call times without the stored holds (big.js:24, zc.js:1297), so after one hold they would show other times than the phones. It needs its own release plus a guard test. Section 5.5 stands [bugfix-batch-deploy.md]. |
| Lucky Draw bug-fix batch | 1.6.6, deploy 5200e4d7 (rollback fb244556) | cur.js and cups.js now ship (they answered 404, so the INR/US$ switch never ran on the home and pricing pages). AI list says US$; country "A1" gives INR; the retention table fits a phone. **Important: this 1.6.6 is the bug-fix release built on 1.6.5. It is NOT the owner-held 1.6.6 plan** (Razorpay hosts out of the safety list; partner-terms refund line). That held plan is still unbuilt; gate G8 stays OPEN. Section 6.8 is updated. |

**New findings since the first version (all checked at the file named):**
- **Stale FX rate.** Live Moneypenny /health says ok:false because the exchange rate has not been refreshed since 2026-12-04T10:46Z (checked 7 Dec 13:06 UTC). New INR orders at a non-fixed price are refused ("rate_stale"). The 8 fixed pack prices and US$ are not affected [mnp-053-deploy.md; live /health]. Owner decision (b).
- **Refund flag.** Moneypenny's `refund_money_enabled` default is 1 while the owner rule is no money back to the card. Report says: switch it off and change the default to 0. Whether any screen can use it is still unchecked [NOW.md 7 Dec; RULES.md]. Owner decision (a).
- **Bingo report and winner override** (owner decision i): the Bingo report is built in the organizer's own browser and holds every participant's name and mobile number (encrypted, deleted within 24 hours of the game; report-layout.ts lines 61-66, 144, 203-206). The winner override route POST /api/z/:id/override is allowed only for the host or master (not a Co-host, not an AI key), costs 4 spend units, needs no reason, does not tell the players, and writes an audit row [bugfix-batch-deploy.md]. Whether this fits the "no personal data" promise and the "nobody can change a winner" rule is the owner's call.
- **Payee wording** (decision d): Housie partner.html:83 says "secure payment by Razorpay" without naming the payee. The approved sentence "Paid online through Razorpay to IT Services by Rajat Agarwal." is used on the other pages; the Bingo and Lucky Draw partner pages have the same gap [bugfix-batch-deploy.md].
- **Invoice wording** (decision e): the invoice currency line reads "USD ($)" (Moneypenny render.js:31), the billing note says "US dollars (USD)", the owner price-adjust form says "Dollars (USD)". Not changed, because the owner has not decided if invoices are exempt from the US$ rule.
- **Repo test suites are red** in the UAT run: Housie (17 failures seen at 1.17.10 before a 900 second timeout), Bingo (3), Lucky Draw (5). They are stale tests or drift; each name is in UAT-1M-2026-12-07/results/code-verify2.log [UAT-1M-2026-12-07/SUMMARY.md section 5]. Not re-run at the new versions: unchecked.
- **Records.** Housie 1.17.1 was never released (numbering goes 1.17.0 to 1.17.2). Moneypenny and IT Services live files carry no commit hash [version-reconcile-2.md].
- **UAT results are in git and the replica only.** Putting them on the live ops site needs the owner's approval (decision g) [UAT-1M-2026-12-07/SUMMARY.md section 8].
- **Still unchecked and honest:** live US$ for a foreign visitor; any real payment; signed-in screens; real phones; the claim pause on real phones; Moneypenny 0.5.3 live version; deploy and rollback ids were taken from the deploy reports, not re-read from Cloudflare today.

---

## 1. The big picture

### 1.1 Who is who

| Person | What they do | Source |
|---|---|---|
| Organizer | Makes the game, sets prizes, publishes, pays, can end or cancel it. Has the final say on winners after the game. | [TEST-HOUSIE-RULES-2026-12-04.md] |
| Host | Helps run the game on the day: watches, announces, hands over prizes, can press Start or Pause. At most 5 per account and 5 per game. | [TEST-HOUSIE-RULES-2026-12-04.md] |
| Co-host | A helper with fewer rights. Cannot read the team list or change settings. Housie limit 100 per game by default (10 to 1,000). | [TEST-HOUSIE-RULES-2026-12-04.md] |
| Help Desk | Another helper role in Bingo and Lucky Draw. | [TEST-BINGO-RULES-2026-12-04.md], [KNOWLEDGE.md] |
| Participant (player) | Opens the one game link, types an ID, gets a ticket, plays. Never pays. | [BINGO_GAME.md] |
| Payer | The person who pays. Usually the organizer. A payment link can be sent to someone else, for example finance. | [CHANGELOG.md] |
| Owner | Rajat Agarwal. Decides all rules and approves every money switch. | [NO-FORGETTING-RULES.md] |

### 1.2 The one journey

1. Home site (shop window). No sign-in, takes no payment. Every start button goes to the console [KNOWLEDGE.md].
2. Console. Sign in with an email code. Choose a game, set it up, publish.
3. Game site (Housie, Bingo or Lucky Draw). The console opens the game's own organizer screens by a safe one-time hand-off.
4. Pay. The organizer presses Pay in the console. The console asks Moneypenny. Moneypenny asks IT Services By Rajat Agarwal. IT Services takes the money through Razorpay.
5. The game runs. Participants join with one link.
6. After the game: report, prize hand-over, automatic deletion of personal details.

**The only way to pay (owner rule, 5 Dec 2026):** any website or product goes only through the console. The console goes through Moneypenny. Moneypenny goes through IT Services By Rajat Agarwal. IT Services goes through Razorpay [payment-sop-refund-credit-2026-12-05.md]. The game sites never call payment themselves [KNOWLEDGE.md].

**What the payer sees:** only the console and the Razorpay payment window. The window shows the seller as "IT Services by Rajat Agarwal" [TEST-HOUSIE-RULES-2026-12-04.md R30, R31].

### 1.3 The parts and their addresses

| Part | Address | What it is |
|---|---|---|
| Home | home.corporatetambola.com | Shop window. The only games site search engines may list. |
| Console | console.corporatetambola.com | The one door: sign-in, create, My games, Billing. |
| Housie (Tambola) | housie.corporatetambola.com | Number game with 90 numbers and tickets. India. |
| Bingo | bingo.corporatetambola.com | 75-number Bingo with cards. USA first. |
| Lucky Draw | luckydraw.corporatetambola.com | Winners picked by the public random number. |
| Moneypenny Credits | moneypenny.corporatetambola.com | The credits balance and ledger. No end-user page. |
| IT Services By Rajat Agarwal | itservices-rajat-agarwal.pages.dev | The payee and the payment window. |

[home.md, console.md, luckydraw.md, moneypenny-credits.md, it-services.md]

The three games are private from search engines [TEST-HOUSIE-RULES-2026-12-04.md R6; TEST-BINGO-RULES-2026-12-04.md B94].

**Hidden games.** Tic Tac Toe, Snakes and Ladders and Luck by Chance exist but are not offered. They are hidden in the console and on Home [console.md, COMMERCIAL-RELEASE-GATE-2026-12-06.md section H].

---

## 2. Home site (version 2.6.5)

### 2.1 Pages

Home, Games, How it works, For HR, Pricing, Privacy (Data and privacy), Terms, Contact, What's new, plus a short summary page for AI assistants (llms.txt) [KNOWLEDGE.md of Home].

### 2.2 Sign-in and buttons

- Home has no sign-in and no payment [KNOWLEDGE.md of Home].
- Every "start", "try", "sign in" button goes to the console. The only free offer wording is "Free up to 10 people" [KNOWLEDGE.md of Home].
- When you are already signed in to the console, Home shows "Signed in" and an "Open Console" button. Home asks the console one question: are you signed in? Nothing about you is saved [version.json of Home 2.2.0, 2.6.5].
- Links to the console look like console.corporatetambola.com/?from=home&visit=first. Nothing else goes in the address [KNOWLEDGE.md of Home].

### 2.3 Prices on Home

- Prices appear only on the Pricing page and in the AI summary page [KNOWLEDGE.md of Home].
- Three sizes on show: 100, 250 (marked "Most chosen") and 500 participants. A "See all sizes" list shows 750, 1,000, 2,500, 5,000 and 10,000. Above 10,000 the page invites you to get in touch [KNOWLEDGE.md of Home].
- **Currency on Home:** Home shows the rupee price and the US$ price side by side. Home has no country detector [KNOWLEDGE.md of Home]. The "price by country, with a switch" rule is in the console and the games (section 7.2). Your brief says "currency by IP and switch" for Home too. The code says no. Listed as an open item (section 12).
- No GST. Payee is only IT Services By Rajat Agarwal through Razorpay [KNOWLEDGE.md of Home].

### 2.4 The one pay line (word for word)

"A game of up to 10 people needs no payment: Free up to 10 people. Bigger games are paid in the console with Moneypenny Credits. Payment is received by IT Services by Rajat Agarwal through Razorpay (UPI, card, net banking)." [KNOWLEDGE.md of Home]

The refund sentence on the Terms page: "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." [KNOWLEDGE.md of Home]

### 2.5 Wording rules on Home (checked by tests)

- No agree boxes. The cookie box stores nothing before you answer. A privacy signal from the browser counts as No [KNOWLEDGE.md of Home].
- India only as a place. No street, city, state or postal code anywhere. The one exception is "New Delhi, India" in the Terms dispute clause [owner-rulings-3dec-delhi-seat-10k-three-cups.md].
- The small Devanagari mark १३९ sits at the top centre of every page [KNOWLEDGE.md of Home].
- Never write "not open yet", "coming soon", "not live" about paying [KNOWLEDGE.md of Home].
- "US$", never "USD". Rupee sign, never "Rs" [COMMERCIAL-RELEASE-GATE-2026-12-06.md G9].
- The fairness line sits only with Tambola and Bingo, where it is true [version.json of Home 2.1.0-04].
- An optional language picker is built but switched off [KNOWLEDGE.md of Home].

---

## 3. Console (version 0.4.15)

### 3.1 Sign-in

1. Type your email. The console mails a 6-digit code. No password [console.md].
2. The code and its link work for 30 minutes [auth-core.ts].
3. On success you stay signed in on that browser with a safe cookie. Home and the games can ask "who is signed in" and get only yes or no [console.md].
4. The sign-in page says "email" (not "work e-mail") since 0.4.15 [CHANGELOG.md of Console].
5. Console voice: it speaks to you as "you", never "I" or "my" (only the menu label "My games") [console-voice-rule-2026-11-20.md].

### 3.2 Screens

| Screen | What it does |
|---|---|
| Home | The three doors. A "To do" list shows at most 3 items [CHANGELOG.md of Console 0.4.12]. |
| My games | Your next game, other coming-up games, Drafts, Completed (a completed game is one line). Pay button on unpaid games [CHANGELOG.md of Console]. |
| Create | Step 1 is "Choose your game" (section 3.3). |
| Billing | Lists games with paid or unpaid state. INR / US$ switch. Pay. Copy Payment Link. CSV download. Shows your returned credit [CHANGELOG.md of Console 0.4.11, 0.4.14]. |
| Account | Sign out. Close my account (refused while a draw is being made) [console.md, KNOWLEDGE.md of Lucky Draw]. |
| Player's view | Shows what a participant would see [console.md]. |
| Control | Opens the game's control room [console.md]. |

### 3.3 Create: choose the game first

- Three picture cards with a radio button: Corporate Housie (Tambola), Corporate Bingo, Corporate Lucky Draw. **Nothing is chosen for you.** Continue and "Free up to 10 people" stay disabled until you choose [CHANGELOG.md of Console 0.4.12].
- The console banner says "Seven steps": step 1 is Choose your game, the game's own six steps are 2 to 7. The game screens still count their own way [CHANGELOG.md of Console 0.4.12].
- "Start from an earlier game" makes a copy as a new draft and asks for a new date. It drops the currency from the link (a known small item) [COMMERCIAL-RELEASE-GATE-2026-12-06.md section H].

### 3.4 The old flow: 10 steps (Housie screens)

| Step | Name | What it holds |
|---|---|---|
| 1 | Date and time | Occasion, day, start time (India time). Guests can join before. First number comes 2 minutes after start. |
| 2 | Number of participants | Size and tickets per person. (Start, call and speed choices are hidden.) |
| 3 | Set Prizes | Classic or Choose myself, budget planner. |
| 4 | Set Brand Moments | Your company name, logo and messages. |
| 5 | Make hosts and co-hosts | The Host box (hidden by owner order). |
| 6 | Invite and share links | Only the guest link and Copy are shown. |
| 7 | Check and publish | Read back everything. Needs your email and mobile. |
| 8 | Pay | Pay in the console. "Free up to 10" needs none. |
| 9 | Game day | Control room and big screen. |
| 10 | After the game | Report, winners, prize given, delete. |

[zc.js]. The three occasions shown after the 1.17.9 owner order: "Office party", "Employee and family party", "Others (you can name it)". Seven exist in code; four are hidden (section 3.8) [zc.js].

### 3.5 The new flow: 5 steps and a Game dashboard

It opens with "?flow=new" in the address. Which flow the owner sees by default: unchecked [zc-flow.js].

| Step | Name | Choices |
|---|---|---|
| 1 | Date and time | Date, time, time zone. |
| 2 | Who is this game for | Three cards: Your people. Your people and their families (you choose up to 10 each, default 4). Extended family (family and friends). Plus the size of the game from the price table. |
| 3 | Tickets and prizes | Tickets 1 or 2 (the 3-ticket pill is hidden in this flow since 1.17.10; 3 stays valid on the server and in the old flow). Prizes ticked from the game's own list. A gift for each, from a list of 10 plus "Other". **No cash prizes, ever.** An optional "worth up to" amount in INR, US$, EUR, GBP, AED or SGD. |
| 4 | Brand & Breaks (optional) | Company name (up to 40 letters, "&" becomes "and"), a logo, a colour, message breaks. |
| 5 | Check and publish | Read-back. Needs your email and a 10-digit mobile. A warning if the game starts in under 30 minutes. Three rehearsal cards stay shut until published and paid. |

The Game dashboard stays locked until you publish [zc-flow.js].

Message breaks allowed: 3 for a 1-ticket game, 5 for 2 tickets, 7 for 3 tickets. A lucky draw inside the game uses one place. Each break needs a public link. A YouTube link is best [zc-flow.js].

### 3.6 Billing, Pay and Copy Payment Link

- **Pay** (from Billing, Home "Waiting for payment" or My games) opens the console's own payment page in the same tab. The game is never asked. Your sign-in email fills the email box [CHANGELOG.md of Console 0.4.11].
- **Copy Payment Link** makes a link to the console's payment page so someone else (finance) can pay. The link keeps the currency you chose [CHANGELOG.md of Console 0.4.11; CHANGELOG.md of Moneypenny 0.5.0].
- How long a payment link stays valid: the Moneypenny setting is 72 hours [RULES.md]. An older console note says 7 days [console.md]. Which one governs: unchecked.
- A payment link with nothing due says so. It does not say "already paid" unless the game is paid [CHANGELOG.md of Console 0.4.14].
- A game paid fully with credits shows "Paid with Moneypenny Credits", not 0 [CHANGELOG.md of Console 0.4.14].
- A published game that is unpaid seats nobody and does not begin. Phones show "Payment pending". The game starts 2 minutes after payment (Bingo) [TEST-BINGO-RULES-2026-12-04.md B10].
- Cancelling needs three confirmations. A cancelled paid game's money comes back as credits (section 7.4). A paid cancelled game can also be moved to a new date within 365 days [TEST-BINGO-RULES-2026-12-04.md B68]. An unpaid game can be moved up to 30 days ahead [zc.js].
- The report after the game is held in the console for at most 96 hours [suite-rules-v1-2-invite-retention-2026-11-23.md].

### 3.7 Free game

"Free up to 10 people" is a real game for at most 10 participants. No payment. Housie allows at most 3 such games a day per organizer [TEST-HOUSIE-RULES-2026-12-04.md R10, R11].

### 3.8 Hidden by owner order: must stay hidden until the owner approves

Housie 1.17.9 and 1.17.10. Hidden choices keep their default value [01-END-TO-END-REVIEW.md B7].

| Hidden item | What it is |
|---|---|
| 4 of 7 occasions in step 1 | Only 3 are shown. |
| Start / call / speed choice screen | The four ways to play (section 4.5) are not offered to the organizer. |
| The 3-ticket option in the pill | Hidden in the new flow since 1.17.10. Still valid on the server. |
| Who-can-join and invites | Default stays list-only, 4 invites per person. |
| "Simple" and "Rich" prize cards | Only Classic and Choose myself are shown. |
| Super Bumper House | A prize for both tickets of a 2-ticket player. |
| Extra brand moment choices | Opening 1, during 3, closing 1 stay. |
| Lucky draws inside a game | Hidden. |
| Host box | Collapsed. |
| Share items in step 6 except guest link and Copy | Hidden. |
| Rehearsal cards and "create like this one" | Hidden. |
| "Keep calling all numbers" | Hidden. |
| Hidden games | Tic Tac Toe, Snakes and Ladders, Luck by Chance. |

Bingo and Lucky Draw hidden lists: **unchecked**. I did not list them from the code [03-SMOKE-RESULTS.md].

---

## 4. Housie (Tambola), version 1.17.11 (this section was written at 1.17.10; see section 0 for the 1.17.11 changes)

Housie is for India, priced in rupees first. It has 90 numbers. Each player has 1 to 3 tickets of 15 numbers [TEST-HOUSIE-RULES-2026-12-04.md R4, R22].

### 4.1 Creating a game: every option

| Option | Choices | Default | What it does |
|---|---|---|---|
| Occasion | Office party; Employee and family party; Others (you name it). Four more hidden. | Nothing picked | Names the game. [zc.js] |
| Day | Today onward, or pick a date | none | Unpaid game: up to 30 days ahead. Paid: as far as credit lasts (365 days). [zc.js] |
| Start time | 10 am, 12 pm, 4 pm, 6 pm, 7 pm, 8 pm, or any time | none | India time. First number 2 minutes after start. [zc.js] |
| Size (people) | 10 (free), 100, 250, 500, 750, 1,000, 2,500, 5,000, 10,000, or your own number 1 to 10,000 | 250 | Sets the price and the most people. [zc.js] |
| Tickets each | 1, 2 (3 hidden but valid) | unchecked | More tickets, more chances. A change to or from 3 is refused after anyone joins. [TEST-HOUSIE-RULES-2026-12-04.md R23] |
| Gap between numbers | 12 seconds only, for new games | 12 s | Older games keep their own speed. [wrangler.toml] |
| Start and call mode | Hidden (section 4.5) | Start by itself, game calls | The four ways to play. [zc.js] |
| Rounds (full games in one event) | 1 to 5 exist in code. Which are shown: unchecked | 1 | Round 2 gets new tickets and numbers. Brand moments and lucky draws run in round 1 only. [zc.js, config.ts] |
| Who can join | List only, by ID (hidden panel) | List | The server refuses "anyone with the link". [KNOWLEDGE.md] |
| Family and friends invites | On or off; 1 to 10 per person (hidden) | 4 per person | Organizer, hosts and co-hosts can invite any number. [TEST-HOUSIE-RULES-2026-12-04.md R19] |
| Prize plan | Classic, Choose myself, budget planner | Classic | See 4.7. [zc.js] |
| Ties | share or next | next for new games | See 4.7. [config.ts] |
| After all prizes are won | End the game, or keep calling to number 90 | End the game | [TEST-HOUSIE-RULES-2026-12-04.md R72] |
| Claim window | Before the next number, or 1 to 10 numbers | Before the next number | How long a claim stays valid. [config.ts] |
| Brand moments | Opening 1, during 3, closing 1 per ticket | | See 4.9. [TEST-HOUSIE-RULES-2026-12-04.md R47] |
| Company brand | Name 1 to 40 letters, one fixed colour, optional logo | none | Shown on tickets and screens. [TEST-HOUSIE-RULES-2026-12-04.md R50] |
| Hosts and co-hosts | By email invite (Host box hidden) | none | See 4.10. [zc.js] |
| Contact email and mobile | Required to publish | | Invoice and report go there. [zc-flow.js] |

### 4.2 Tickets

- A ticket has 15 numbers. A player has 1, 2 or 3 tickets. Never 4. Never a strip of 6 or more (owner, 1 Dec) [housie-max-two-tickets-2026-12-01.md].
- One phone, one entry. A second join from the same phone is refused [TEST-HOUSIE-RULES-2026-12-04.md R20].
- A late joiner counts numbers only from 90 seconds after joining. Joining inside the 2-minute set-up is not late [TEST-HOUSIE-RULES-2026-12-04.md R21].
- The ticket never marks itself. The player taps numbers and presses Claim. This is the real housie way (owner, 22 Oct) [TEST-HOUSIE-RULES-2026-12-04.md R52].
- How tickets are made so they differ: unchecked.

### 4.3 How numbers are called

- 90 numbers, each once. The order comes from the public random number. Nobody, not even the host, can choose or guess it [TEST-HOUSIE-RULES-2026-12-04.md R45].
- A new number every 12 seconds. The first number comes 2 minutes after the start time [TEST-HOUSIE-RULES-2026-12-04.md R12].
- Breaks (brand moments) shift the numbers for everyone the same way [TEST-HOUSIE-RULES-2026-12-04.md R49].
- After a Resume, the next number comes a full 12 seconds later [TEST-HOUSIE-RULES-2026-12-04.md R43].
- An open pause ends by itself. A timed pause lasts at most 24 hours [TEST-HOUSIE-RULES-2026-12-04.md R44].

### 4.4 Claims and the claim pause

1. A prize is won only by a claim that matches the public numbers at the exact call that completed it. Someone who never presses Claim never wins [TEST-HOUSIE-RULES-2026-12-04.md R53, R54].
2. Claim time: before the next number (default), or 1 to 10 numbers if the organizer chose more [TEST-HOUSIE-RULES-2026-12-04.md R55].
3. A late press gets a kind message: "Ohooo! Sorry, you pressed Claim after the next number was announced" and no prize [config.ts].
4. A claim while number 90 is still the newest number wins (owner ruling, 29 Oct) [TEST-HOUSIE-RULES-2026-12-04.md R57].
5. A false claim is a "Bogey". It does not count. The player fixes marks and may claim again. Two Bogeys on the same prize put that ticket out of that prize [TEST-HOUSIE-RULES-2026-12-04.md R58].
6. **Claim pause.** While a claim is being checked, the game pauses for everyone, then goes on for everyone. The pause is at most 60 seconds (20 rounds), never stuck. Others see calm messages like "Ticket 214 has claimed Top Line. Checking now". Ticket numbers only, never names [TEST-HOUSIE-RULES-2026-12-04.md R59, R60].
   - In the source code the switch is ON for Housie (CLAIM_HOLD="1") [wrangler.toml; 01-END-TO-END-REVIEW.md B5].
   - It works for games up to 2,000 people [01-END-TO-END-REVIEW.md B5].
   - Tested only on a pretend database. Real phones: **unchecked**. Live value: **unchecked**.
7. Winners are accepted only when enough different phones agree: half the phones in a tiny game, otherwise 5% (not fewer than 3, not more than 25) [TEST-HOUSIE-RULES-2026-12-04.md R62].
8. Optional claim review (off by default): a Host approves or rejects with a short reason players can read [TEST-HOUSIE-RULES-2026-12-04.md R61].

### 4.5 The four ways to play

Two questions: how does the game start, and who calls the numbers? [FOUR_MODES_REPORT.md; TEST-HOUSIE-4MODES-2026-12-04.csv; 01-END-TO-END-REVIEW.md B5]

| Way | Start | Numbers called by | Limits |
|---|---|---|---|
| 1. Auto start, game calls | By itself at the set time | The game | Default. Any size. |
| 2. Auto start, host calls | By itself | A Host presses a button for each number | Manual calling up to 1,000 people. |
| 3. Manual start, game calls | You press Start (only from the set time) | The game | Pause, Resume, End up to 2,000 people. |
| 4. Manual start, host calls | You press Start | A Host presses each number | Manual calling up to 1,000 people. |

- Manual play ("I do") is allowed only up to 1,000 people. Above that, a plain line refuses it [TEST-HOUSIE-RULES-2026-12-04.md R38].
- Pause, Resume and End work only up to 2,000 people. Above that, only Start [TEST-HOUSIE-RULES-2026-12-04.md R42].
- A manual-start game nobody starts is never started by the system. It ends 24 hours after its time [TEST-HOUSIE-RULES-2026-12-04.md R41].
- Even when the host presses the button, the order of numbers still comes from the public random number [TEST-HOUSIE-RULES-2026-12-04.md R45].
- All four are hidden from the organizer today (section 3.8). The defaults are used.
- Doc and code disagree on one limit. The rules note says "Start refused above 2,000". The code lets Start through. The doc is stale [03-SMOKE-RESULTS.md FAIL 1 and 2].

### 4.6 Prizes (houses)

20 prize types exist in code [config.ts]:
Early Five, Early Seven, Early Ten, Top Line, Middle Line, Bottom Line, Two Lines, Four Corners, Star, Plus, Frame, Top and Bottom, Middle and Corners, Odd Five, Even Five, Low Five, High Five, Full House, Super Bumper House (both tickets, all 30 numbers) and Unlucky.

- Unlucky goes to the ticket with the fewest numbers marked when the first Full House is done. Exactly 1 winner. Organizer, Host and Co-host seats cannot win it [TEST-HOUSIE-RULES-2026-12-04.md R71, R84].
- Up to 100 winners per prize type. At most 300 winner places in one game [TEST-HOUSIE-RULES-2026-12-04.md R65].
- 2nd, 3rd and so on need the one before [TEST-HOUSIE-RULES-2026-12-04.md R66].
- Default prizes if you change nothing: Early 5, Top, Middle, Bottom, Corners, Star, Full House, one winner each [TEST-HOUSIE-RULES-2026-12-04.md R64].
- Gifts only. No cash prizes (new flow list) [zc-flow.js].

### 4.7 How to set the prizes

**A. Classic (shown).** Seven prizes, one winner each: Early Five, Four Corners, Top Line, Middle Line, Last Line, First Full House, Second Full House. Ties use "share" [zc.js; 01-END-TO-END-REVIEW.md B2].

**B. Choose myself (shown).** You tick the prizes and the number of winners. Ties use "next".

**C. Simple and Rich cards.** Hidden by owner order.

**D. Prize planner (Auto from your budget, or Manual).** Type a budget. The planner offers one of eight approved splits. Amounts must add to exactly your budget on screen. Leftover rupees go to the biggest prize [prize-planner.js]. The server stores any plan, even one that does not add to the budget. This is informational only. No money moves [03-SMOKE-RESULTS.md FAIL 3].

Splits for a 1-ticket game (percent of the budget):

| Prizes | Each of 3 lines | Corners | Early 5 | Full House (1st, 2nd...) |
|---|---|---|---|---|
| 4 | 20 | none | none | 40 |
| 6 (default) | 15 | 10 | none | 30, 15 |
| 8 | 12 | 8 | 8 | 24, 14, 10 |
| 10 | 9 | 7 | 7, 5 | 24, 14, 9, 7 |

Splits for a 2-ticket game. Lines, corners and Full House repeat for each ticket. Early 5 is for ticket 1 only [prize-planner.js]:

| Prizes | Each line | Corners | Early 5 | Full House | Super Bumper |
|---|---|---|---|---|---|
| 12 | 5 | 4 | none | 8 | 30, 16 |
| 14 (default) | 4.5 | 3.5 | none | 8, 4 | 26, 16 |
| 16 | 4 | 3 | 5 | 7, 4 | 22, 12, 9 |
| 20 | 3.5 | 3 | 4, 3 | 6, 4, 2.5 | 20, 11, 6, 4 |

3 tickets use the 1-ticket splits. Manual: up to 30 prizes, each with an amount [prize-planner.js]. The software shows and records prizes only. It never pays anybody [prize-planner.js].

**E. Shared wins or next (ties).** When two or more people finish the same prize on the same number:
- **share:** all of them share that position. The next position goes to the next different number called.
- **next:** they take the next open positions one after another, in a public fixed order everyone can check.

New games default to next. Games saved before the setting keep share [TEST-HOUSIE-RULES-2026-12-04.md R68, R69]. One known case: with share, the 2nd Super Bumper place is impossible if the 1st is completed on number 90, because no later number exists [TEST-HOUSIE-RULES-2026-12-04.md M2].

### 4.8 Winners

- The organizer has the final say after the game. "Change winner" can give a prize to another claimant or to nobody. Every change is kept [TEST-HOUSIE-RULES-2026-12-04.md R74].
- Winners confirm the name and mobile for the prize on their own phone. The organizer ticks "Prize given" [TEST-HOUSIE-RULES-2026-12-04.md R75].
- Certificates show name or ID, game id, ticket and prize. The public check page has no personal data [TEST-HOUSIE-RULES-2026-12-04.md R76].
- After the game the organizer gets one email with a link to the full report. The PDF is built on the organizer's own device. A reminder goes if the link is not opened [TEST-HOUSIE-RULES-2026-12-04.md R85, R86].

### 4.9 Brand moments

- Per ticket: 1 opening, up to 3 during the game, 1 closing. So a 2-ticket game can have 2 openings, 6 during, 2 closings [TEST-HOUSIE-RULES-2026-12-04.md R47].
- Openings fit inside the 2-minute wait. Automatic breaks are spread evenly [TEST-HOUSIE-RULES-2026-12-04.md R48].
- Brand: name 1 to 40 letters, ONE of 8 fixed colours (the new flow shows 6), optional logo (PNG, JPEG or WebP, stored up to 30 KB, 48 to 192 pixels, ratio 4 or less) [TEST-HOUSIE-RULES-2026-12-04.md R50].
- YouTube breaks only from youtube.com or youtu.be [TEST-HOUSIE-RULES-2026-12-04.md R51].
- Length of each break in Housie: unchecked.
- Note from 4 Dec: 4 of the 6 colours on the screen were refused by the server. Whether that is fixed: unchecked [TEST-HOUSIE-RULES-2026-12-04.md C1].

### 4.10 Hosts and co-hosts

- Host can: watch, announce (160 letters, one per 5 seconds), hand over prizes, override, call numbers in host mode, press Start and Pause [TEST-HOUSIE-RULES-2026-12-04.md R79].
- Co-host cannot read the team list or change settings [TEST-HOUSIE-RULES-2026-12-04.md R80].
- A Host can step down. The organizer can hand over the seat. During a live game a hand-over needs the organizer's yes [TEST-HOUSIE-RULES-2026-12-04.md R81].
- A Host key (no personal data) has limited rights and ends with the game [TEST-HOUSIE-RULES-2026-12-04.md R82].
- An AI helper key never sees names or mobiles. It cannot publish, pay, approve claims or erase [TEST-HOUSIE-RULES-2026-12-04.md R83].

### 4.11 Big screen, invite and share

- The host board and big screen show the numbers called, with the brand strip. Screen layout: unchecked (no screen run) [01-END-TO-END-REVIEW.md D].
- **One game link for everybody.** Invite by ONE alphanumeric ID box. "Employee ID", "vendor ID", "customer ID" are only words. IDs are cleaned: A-1101, A 1101 and A/1101 are the same [TEST-HOUSIE-RULES-2026-12-04.md R13 to R15].
- A listed ID gets in with no approval. Not listed: the person types a name (required). Mobile and email are optional. The organizer or host says yes or no [TEST-HOUSIE-RULES-2026-12-04.md R16, R17].
- A pasted long ID list works [TEST-HOUSIE-RULES-2026-12-04.md R18].
- A typed ID is "matched to your list, not proven". Never write "verified" about an ID [TEST-BINGO-RULES-2026-12-04.md B93].
- Step 6 shows only the guest link and Copy [01-END-TO-END-REVIEW.md B4].

### 4.12 Player experience

Open the link, type the ID, get the ticket, wait for the start, tap numbers as they are called, press Claim, see calm messages about other claims, see results. A late or wrong claim gets a kind message, never a harsh one [TEST-HOUSIE-RULES-2026-12-04.md R56].

### 4.13 Limits

| Limit | Value | Source |
|---|---|---|
| People per game | 10,000. Above that, get in touch. | [owner-rulings-3dec-delhi-seat-10k-three-cups.md] |
| Free game | At most 10 people. At most 3 a day per organizer. | [TEST-HOUSIE-RULES-2026-12-04.md R10, R11] |
| Manual calling | Up to 1,000 people | [R38] |
| Pause, Resume, End | Up to 2,000 people | [R42] |
| Claim pause | Up to 2,000 people, at most 60 seconds | [01-END-TO-END-REVIEW.md B5] |
| Winners per prize type | 100 | [R65] |
| Winner places per game | 300 | [R65] |
| Planned prizes (manual) | 30 | [prize-planner.js] |
| Co-hosts per game | 100 default (10 to 1,000) | [R78] |
| Invites per guest | 1 to 10, default 4 | [R19] |

### 4.14 What is deleted when, and what is kept

| What | How long | Rule |
|---|---|---|
| Participant details (list, IDs, seats, claims, waiting room) | Deleted within 24 hours of the game end. The job runs at about 20 hours. | R90 |
| Winners (name, mobile, email if any, game id, ticket) | 365 days | R91 |
| Organizer, Host, Co-host details and AI log | 365 days | R92 |
| Who-played chain (ID, seat, time, how admitted, who approved) | 365 days | R93 |
| Payer, invoices, billing | As the law requires. Never deleted by the system. | R94 |
| Everything else about the game | Deleted at 00:00 India time at the end of day 365 | R95 |
| Console report | Held at most 96 hours | R96 |
| A game that never started | Guest data deleted at the planned end plus 20 hours | R97 |
| Organizer can delete sooner | Console Delete, AI request or reply email | R98 |

Rule numbers are in [TEST-HOUSIE-RULES-2026-12-04.md]. The owner's wording of the 24-hour and 365-day rule: [suite-rules-v1-2-invite-retention-2026-11-23.md].

### 4.15 Fairness wording that is true in code

"No one knows the next number. Not the organizer, Host, Co-host, AI assistant, not us. Each number comes from a public random value, unique to that game, for that moment only; everyone sees it at the same time." The word "encrypted" was changed to "digitally signed" because that is what the code does [fairness-wording-all-products-2026-10-29.md].
Never "100% secure" and never "played by major companies". The prizes line is "You (the company) give the prizes directly to the winners" [TEST-HOUSIE-RULES-2026-12-04.md R106, R107]. The game never holds or pays prize money [TEST-BINGO-RULES-2026-12-04.md B37].

---

## 5. Bingo, version 1.8.5 (written at 1.8.4; see section 0)

Bingo is 75-number Bingo. It is sold to the USA first: US$ first, rupees for buyers in India [TEST-BINGO-RULES-2026-12-04.md B34].

### 5.1 Creating a game: every option

| Option | Choices | Default | What it does |
|---|---|---|---|
| Date and time | As Housie | none | First number 2 minutes after start. [BINGO_GAME.md] |
| Size | Free up to 10; 100 to 10,000 from the price table | unchecked | Sets price and most people. [TEST-BINGO-RULES-2026-12-04.md B12, B33] |
| Cards each | 1 or 2 | unchecked | [TEST-BINGO-RULES-2026-12-04.md B23] |
| Rounds | 1 to 5, 90 seconds between rounds | unchecked | [TEST-BINGO-RULES-2026-12-04.md B46] |
| Speed | 12 seconds only, for new games | 12 s | [wrangler.toml] |
| Start and calls | Start by itself and numbers by themselves. "You start" and "you call" are NOT built. | | [BINGO_GAME.md] |
| Marking | auto (called squares light up) or tap | auto | Tap is only a feeling. A missed tap never loses a prize. [BINGO_GAME.md] |
| Prizes | Pick from 10 patterns | Line, Four Corners, X, Blackout | See 5.4. [BINGO_GAME.md] |
| Winner cap per prize | 4 to 100, optional | off | [config.ts] |
| Who can join | List only, by ID | List | The server refuses "anyone". [TEST-BINGO-RULES-2026-12-04.md B20] |
| Family invites | Up to 4 per listed person in code | 4 | The doc says 1 to 10. Code says 4. [config.ts; BINGO_GAME.md] |
| Brand moments | Per card: 1 opening, up to 3 during, 1 closing. Each break 15 to 600 seconds, steps of 3. Kinds: file, YouTube, slides, speech, lucky draw (1, 3, 5 or 10 winners). | | [TEST-BINGO-RULES-2026-12-04.md B44] |
| Company logo | Can sit in the FREE centre square | none | [BINGO_GAME.md] |
| Rehearsals | 3 free after payment, cap 20 | | The real game stays untouched. [TEST-BINGO-RULES-2026-12-04.md B47] |
| Hosts | Host, Co-host. Email invites through the console are NOT offered. | | [TEST-BINGO-RULES-2026-12-04.md B6] |

Which Bingo options are hidden by owner order: **unchecked**.

### 5.2 Cards

- 5 by 5. Columns B I N G O hold 1 to 15, 16 to 30, 31 to 45, 46 to 60, 61 to 75. The centre is FREE and counts as marked [BINGO_GAME.md].
- No two cards in one game are the same [TEST-BINGO-RULES-2026-12-04.md B24].
- One card (or 2) per phone. A second join on the same phone is refused [TEST-BINGO-RULES-2026-12-04.md B23].
- Late joiners count only numbers called 90 seconds after they join [TEST-BINGO-RULES-2026-12-04.md B25].

### 5.3 How numbers are called

75 numbers, each once, in an order from the public random number. A call is shown and spoken as letter and number, "G 52" [BINGO_GAME.md]. The voice is the phone's own, Indian English.

Pause and resume: by the Organizer or a Host only. Phones show "Paused by the Host... Your card is safe." Pause works for games up to 2,000. Above that the game cannot be paused but can be ended. The AI can only ASK to pause, resume, stop or delete. The organizer approves in the console [TEST-BINGO-RULES-2026-12-04.md B40 to B43].

### 5.4 Prizes and winners

| Pattern | Wins when | Most winners |
|---|---|---|
| Line | Any one row, column or diagonal | 3 |
| Two Lines | Any two different lines | 2 |
| Four Corners | The four corners | 3 |
| Plus | Middle row and middle column | 2 |
| X | Both diagonals | 2 |
| Frame | The whole outer border | 2 |
| Postage Stamp | A 2 by 2 block in any corner | 3 |
| Letter L | Whole B column and the bottom row | 2 |
| Letter T | Whole top row and whole N column | 2 |
| Blackout | Every square | 2 |

[BINGO_GAME.md, config.ts]

- **One winner per prize line. No shared prize** (owner rule, 12 Oct). If several cards finish the same pattern on the same number, a fixed public order puts them in line and they take the next prize lines one by one. An earlier number always beats a later one [BINGO_GAME.md].
- The game ends when every prize line is awarded or 75 numbers are called [TEST-BINGO-RULES-2026-12-04.md B62].
- Ranking: 1st, 2nd, 3rd and so on, plus a top-10 list [TEST-BINGO-RULES-2026-12-04.md B61].
- The rule says nobody can add, change or remove a winner by hand. But the code has an override route. Listed as a gap (section 12) [TEST-BINGO-RULES-2026-12-04.md B63, X5].
- Organizer or Host ticks "Prize given". The winner confirms their own details on their own phone [TEST-BINGO-RULES-2026-12-04.md B67].

### 5.5 Claims and the claim pause in Bingo

- Bingo needs no claim. Every phone works out winners from the public numbers. A missed tap never loses a prize [TEST-BINGO-RULES-2026-12-04.md B49].
- A "Golden Claim" button exists only with ?claim=1. A won prize is held back on the card at most 10 seconds or until Claim is pressed [TEST-BINGO-RULES-2026-12-04.md B50].
- Winners are accepted only when enough different phones agree, same rule as Housie [TEST-BINGO-RULES-2026-12-04.md B55].
- Claim pause code exists (at most 60 seconds; phones show "A claim is being checked... Your card is safe."). In the Bingo settings file I read, the switch CLAIM_HOLD is **not set**, so it is off at the source head. Live value: **unchecked** [claimhold.ts; wrangler.toml].
- The four ways to play: Bingo has one only (auto start, game calls) [BINGO_GAME.md].

### 5.6 Hosts, invite, big screen, player

- Roles: Organizer, Host, Co-host, Help Desk, participant [TEST-BINGO-RULES-2026-12-04.md B64].
- A Host pauses and resumes with their own key after the organizer approves [TEST-BINGO-RULES-2026-12-04.md B65].
- One game link. One ID box. Same ID cleaning as Housie. A listed ID gets in. An unlisted ID waits for a yes or no [TEST-BINGO-RULES-2026-12-04.md B13 to B16].
- Only the organizer and Hosts see the full list and invite log (IDs only) [TEST-BINGO-RULES-2026-12-04.md B21].
- Wrong-ID tries are limited: at most 100 requests per network per 30 minutes, 500 in all. A right ID is never limited [TEST-BINGO-RULES-2026-12-04.md B19].
- Announce: a message to every phone and the big screen [TEST-BINGO-RULES-2026-12-04.md B48].
- Big screen and player screen layout: unchecked (no screen run).

### 5.7 Limits

Size up to 10,000. Free up to 10 people. Pause up to 2,000. Rounds 5. Winner cap 100. Seven claims per request [TEST-BINGO-RULES-2026-12-04.md B4, B12, B41, B46, B51].

### 5.8 What is deleted when, and what is kept

| What | How long | Rule |
|---|---|---|
| Participant details (list, IDs, seats, claims, requests, waiting room, Co-host rows) | Deleted 20 hours after the end (promise: 24) | B74 |
| Winners record and prize hand-over | 365 days | B75 |
| Organizer and Host details; game log | Kept; game log 365 days | B76 |
| Payments, invoices, billing | Never auto-deleted | B77 |
| Everything else | Deleted at 00:00 India time at the end of day 365. An unpublished draft: 30 days | B78 |
| Organizer delete sooner | Allowed, but not while the game runs | B81 |

Rule numbers are in [TEST-BINGO-RULES-2026-12-04.md]. One gap: the owner rule says the report has no per-participant rows, but the code puts every participant's name and mobile in the report (B71). See section 12.

### 5.9 Fairness wording

"No one knows the next number: not the organizer, not the host, not even the software." It is true because each call uses a public random round that does not exist yet when the game is made [BINGO_GAME.md].

---

## 6. Lucky Draw, version 1.6.6 (written at 1.6.5; see section 0)

A lucky draw for company events. The organizer lists people by ID and shares one link. People enter their ID. At the draw time the software picks the winners. Players never pay [KNOWLEDGE.md of Lucky Draw].

### 6.1 Creating a game: every option

| Option | Choices | Default | What it does |
|---|---|---|---|
| Date and time | Draw time | none | The draw time is the game start. [draw.ts] |
| Size (people allowed) | Free up to 10; sizes from the price table up to 10,000 | unchecked | [KNOWLEDGE.md of Lucky Draw] |
| Number of winners | Whole number 1 to 1,000. Not more than the people allowed. | 1 | [draw.ts] |
| Prize for each winner | Text up to 80 letters. At most one per winner. More prizes than winners is refused. | none | None are kept in a rehearsal. [draw.ts] |
| Start | **auto** (draw by itself at the set time) or **manual** (organizer or Host presses Start) | auto | [draw.ts] |
| Who can join | List only, by ID. "Anyone with the link" is refused. | List | [KNOWLEDGE.md of Lucky Draw] |
| Rehearsal | Yes (no prizes kept) | | [draw.ts] |

Brand moments, logo and other extras in Lucky Draw: **unchecked**. Hidden by owner order: **unchecked**.

### 6.2 The two ways to run the draw

| Way | How |
|---|---|
| Automatic | The list closes at the draw time. The draw uses the public random number of that moment. The job that triggers it runs every 5 minutes, so the draw can start up to about 5 minutes after the published time (up to about 20 if two helpers both miss). Pages say "about" the time [luckydraw.md]. |
| Manual | The organizer or a Host presses Start. The list closes at the press. The winners come from a public random number published AFTER the press (at least two rounds later), so nobody could have seen it when pressing. Winners arrive within seconds [draw.ts]. |

### 6.3 Fairness

- The list of entries is frozen at the draw time or at the press of Start. After that nobody can add, remove or change an entry [draw.ts].
- Same entries plus same public random number give the same winners. Anyone can re-check [draw.ts].
- Winners are ranked by a fixed public code made from the game id and each person's ID. The lowest ranks win [KNOWLEDGE.md of Lucky Draw].
- While the list is closed and winners are not yet made, these are refused: delete a person, delete everybody, un-bind a card, cancel, close the organizer account, an emailed deletion request. They work again once winners exist [KNOWLEDGE.md of Lucky Draw].
- Fairness line: "No one knows the result before the draw. The list of entries closes at the draw time and cannot change after that. The winners come from a public beacon value (drand) that nobody can choose or predict." [draw.ts]

### 6.4 Winners and results

- Results show a masked name, for example "Asha K. (Employee ID ends 42)", or the ID with dots hiding the middle [draw.ts].
- A winner sees "You won" with the place and prize [draw.ts].
- Prizes are text only. Lucky Draw does not hold or pay prize money.

### 6.5 Hosts, invite, player

- Roles: Organizer, Host, Co-host, Help Desk, participant. Host and Co-host keys through the console are not wired yet [KNOWLEDGE.md of Lucky Draw].
- Entry: a listed ID gets a seat at once. An unlisted ID waits for the organizer [KNOWLEDGE.md of Lucky Draw].
- Wrong-ID limit: 30 wrong IDs per network per game per 10 minutes, 500 per game from anywhere. A right ID is never counted. A typed mobile number is never a way in [KNOWLEDGE.md of Lucky Draw].
- Known gap: organizer, host and co-host seats are not excluded from the draw [KNOWLEDGE.md of Lucky Draw].
- Big screen and player pages: unchecked (no screen run).

### 6.6 Limits

Winners 1,000. Prize text 80 letters. Free up to 10. Sizes up to 10,000 [draw.ts, KNOWLEDGE.md of Lucky Draw]. A sample price file says free = 5 for Lucky Draw. The game gives 10. The file is only a test sample [03-SMOKE-RESULTS.md FAIL 7].

### 6.7 What is deleted when, and what is kept

- Participant details: removed 20 hours after the draw (promise: within 24 hours).
- Winners' prize records and the team's details: 365 days.
- Invoices as the law requires [draw.ts; KNOWLEDGE.md of Lucky Draw].

The exact line shown to everyone: "Participant details are deleted within 24 hours of the draw. The organizer's, hosts' and winners' details are kept for 365 days, and invoices as the law requires." [draw.ts]

### 6.8 Release status

Live 1.6.6 (7 Dec 2026, deploy 5200e4d7, rollback fb244556): a bug-fix release built on 1.6.5. It ships cur.js and cups.js, says US$ in AI replies, gives INR for a country code like A1, and fits the retention table on a phone. **It is not the owner-held 1.6.6 plan.** That held plan removes Razorpay hosts from the page's safety list and fixes the partner-terms refund line; it is not built and not live [COMMERCIAL-RELEASE-GATE-2026-12-06.md G8; CHANGELOG.md of Lucky Draw 1.6.6].

---

## 7. Prices and money

### 7.1 The one price table

Only these prices are allowed. A price outside the table is refused (tested, 0 failures) [01-END-TO-END-REVIEW.md B2]. No GST [KNOWLEDGE.md of Home].

| Up to people | India (INR) | World (US$) | Credits |
|---|---|---|---|
| 100 | 2,399 | 34 | 3,400 |
| 250 (Most chosen) | 3,499 | 51 | 5,100 |
| 500 | 4,699 | 67 | 6,700 |
| 750 | 5,899 | 84 | 8,400 |
| 1,000 | 7,099 | 101 | 10,100 |
| 2,500 | 11,799 | 169 | 16,900 |
| 5,000 | 17,699 | 253 | 25,300 |
| 10,000 | 29,499 | 421 | 42,100 |

Free: up to 10 people. Above 10,000: get in touch. Source of the table: Housie common.js TB.PACKS [games-dual-currency-order-2026-12-05.md; owner-rulings-3dec-delhi-seat-10k-three-cups.md]. The Credits column is 100 credits per US$1 [CHANGELOG.md of Moneypenny 0.5.0].

The three cups on show are 100, 250 and 500. The older prices 2,872, 4,872 and 7,882 are retired and banned [owner-rulings-3dec-delhi-seat-10k-three-cups.md].

### 7.2 Currency by country, with a switch

- India: rupees. Any other known country: US$. Unknown, "XX" or Tor: rupees [visitor-currency.ts].
- The organizer sees the price in their country's currency and can switch (INR or US$). The choice is kept in the browser [visitor-currency.ts; CHANGELOG.md of Console 0.4.11].
- Only INR and US$ can be paid. Nothing else [RULES.md].
- Write "US$", never "USD" in anything people read [COMMERCIAL-RELEASE-GATE-2026-12-06.md G9]. Open breaches are in section 12.

### 7.3 Who pays

The organizer, or whoever gets the Copy Payment Link. Participants never pay [KNOWLEDGE.md of Lucky Draw; BINGO_GAME.md].
Pay steps: Pay in the console. Moneypenny holds the price for 15 minutes (plus 5 minutes of grace for a late payment). IT Services and Razorpay take the money. The game is told "paid" with a signed one-use notice [RULES.md; CHANGELOG.md of Console; BINGO_GAME.md].
A game is marked paid only on the console's signed notice, once per order. A forged, repeated, wrong-game or wrong-size notice is refused [TEST-BINGO-RULES-2026-12-04.md B29].

### 7.4 Cancel, credit and refund (owner rulings 5 Dec)

- Cancel before the game starts and the payment was complete: the money comes back as **Moneypenny Credits**, in the **same currency** paid, valid for **365 days**. The credits end at 23:59:59 India time on day 365, counted from the cancellation date [OWNER-DECISIONS.md; RULES.md].
- A returned credit is never made shorter than the one it came from [CHANGELOG.md of Moneypenny 0.4.2].
- No refund if payment was not complete [OWNER-DECISIONS.md].
- **No money goes back to the card.** The credit is the refund (owner rule) [01-END-TO-END-REVIEW.md B6; pricing-three-cups-2026-11-23.md].
- A second payment on an already paid game becomes a spare pack [TEST-BINGO-RULES-2026-12-04.md B36].
- Tested with zero failures: cancel and credit return, same-currency reuse [01-END-TO-END-REVIEW.md B6].

### 7.5 Credit use order

When you pay with credits [spend.js; RULES.md]:
1. Bonus credits first (at most 50% of one order; spendable only after you have really paid at least US$1).
2. Then commission credits (held 7 days before use; never expire).
3. Then bought credits.
4. Inside each kind, the credits that end soonest go first.
5. Only credits in the **same currency** as the game. A US$ credit never pays an INR game. An INR credit never pays a US$ game. Old credits with no currency count as INR. Bonus with no currency may pay either [CHANGELOG.md of Moneypenny 0.5.0, 0.5.1].
6. If credits are short, the rest is cash due. The smallest cash due in rupees is ₹1 (gateway minimum) [RULES.md].

### 7.6 Private price

- The owner can set a private adjustment on ONE unpaid game. The organizer only sees one amount payable. The invoice line reads "price as agreed". The smallest allowed is ₹1 or US$1. The largest is 2 times the list price. It cannot be set once the game is paid [price-adjust.ts].
- It exists for owner use only (for example the ₹1 live payment test). **It is NOT on the console pay path.** The console adapter has no hook for it. So a ₹1 test cannot work through the console today [01-END-TO-END-REVIEW.md C2].
- Moneypenny has its own ₹1 test pack setting, off by default [CHANGELOG.md of Moneypenny 0.4.1].

### 7.7 FREE_LAUNCH (unchecked)

A hidden switch, FREE_LAUNCH="1", would let games up to a cap (100, not 10) be published without payment. It is not set in any settings file I read. The live value is **unchecked**. Treat as a latent risk [03-SMOKE-RESULTS.md FAIL 4 to 6; pay.ts].

### 7.8 Tax and invoices

- **No GST** on any game price. The invoice says GST is not applicable [TEST-HOUSIE-RULES-2026-12-04.md R36].
- A US$ receipt shows "US$34" and no GST line [CHANGELOG.md of IT Services 0.3.0].
- Two invoice types: Indian (INR), and Foreign currency. A foreign invoice shows an INR equivalent at the day's rate, or says none was on record. It never invents a rate [render.js].
- The invoice email goes about 3 minutes after payment [RULES.md].
- Invoices are kept as the law requires and never auto-deleted [suite-rules-v1-2-invite-retention-2026-11-23.md].

---

## 8. Moneypenny Credits

### 8.1 What they are

A balance for paying games. 100 credits equal US$1. One wallet and one ledger for every product. Each ledger line is chained to the one before, so any change shows up as a break [moneypenny-credits.md]. There is no end-user login or page. Products and the console reach it by signed calls only [OWNER-DECISIONS.md].

### 8.2 How they are bought

- You buy credits when you pay for a game. The payment goes through IT Services and Razorpay. IT Services tells Moneypenny the payment is confirmed. Moneypenny then credits you [CHANGELOG.md of Moneypenny 0.4.0].
- The 8 table sizes have fixed prices in both currencies. They are never worked out from an exchange rate [CHANGELOG.md of Moneypenny 0.5.0].
- Other sizes: the INR price comes from the day's USD to INR rate plus a 5% margin, rounded up to a whole rupee. The rate is used for up to 24 hours, then new INR orders for non-table sizes pause. US$ still works. An order keeps its rate for 120 minutes [RULES.md; OWNER-DECISIONS.md].
- Smallest order: 100 credits (US$1). Largest single order: 500,000 credits (US$5,000) [RULES.md].

### 8.3 How they are spent and how they expire

| Kind | Valid for | Notes |
|---|---|---|
| Bought | 365 days from purchase (to the same minute) | The main kind. [RULES.md] |
| Returned (cancel credit) | To 23:59:59 India time on day 365 from the cancellation date | Never shorter than the original. [RULES.md] |
| Bonus | 365 days | Max 50% of one order. Lifetime cap 800 credits (US$8) per person. Spendable only after US$1 of real paid value. [RULES.md] |
| Commission | No end | Held 7 days before use. [RULES.md] |

Order of use: section 7.5. Cash conversion of commission is OFF [RULES.md]. The balance shows credits per currency [CHANGELOG.md of Moneypenny 0.5.0]. The console shows a US$ credit as US$ (for example "US$ 43"), never as converted rupees [CHANGELOG.md of Console 0.4.14].

### 8.4 Same-currency rule

A credit is valid only in the currency it was paid in. This was a bug until 0.5.1, when a US$ credit paid an INR game. It is fixed and the tests prove it. Pointed at the old 0.5.0 code the test gave 20 failures. On 0.5.2 it passes [03-SMOKE-RESULTS.md].

### 8.5 Exchange rate (fx)

Used only for non-table sizes and for the INR equivalent on a foreign invoice. Daily rate, 5% margin, no approval gate on big jumps (owner, 17 Nov). Sanity check: a rupee rate outside 10 to 500 per US$, or more than 50% from the last good rate, is treated as a bad feed and the last good rate is kept [OWNER-DECISIONS.md].

### 8.6 Open money items

- Moneypenny has a setting `refund_money_enabled` = 1, "allow refunds of the money paid for unspent bought credits". The owner rule says no money back to the card. Whether any screen can use it: **unchecked**. Proposal for the owner: switch it off and change the default to 0 (decision a) [RULES.md; NOW.md 7 Dec].
- **Stale exchange rate:** live /health says ok:false, rate last set 2026-12-04T10:46Z. New INR orders at a non-fixed price are refused. Fixed pack prices and US$ are unaffected. Needs a rate refresh (decision b) [live /health 7 Dec; mnp-053-deploy.md].
- Live US$ through Razorpay is **unproven** until the owner's own real payment (G2) [01-END-TO-END-REVIEW.md C11].

---

## 9. IT Services By Rajat Agarwal

- **Role:** the one payee. A sole proprietorship. GST is not charged. It receives all game money [it-services.md].
- **Gateway:** Razorpay. UPI, card, net banking [KNOWLEDGE.md of Home]. Razorpay international payments are on (owner, 6 Dec) [games-dual-currency-order-2026-12-05.md].
- **What it does:** takes an order from Moneypenny, checks the amount and currency against its own price list (INR and US$), sends it to Razorpay, receives the payment confirmation, files it in one ledger, tells Moneypenny [CHANGELOG.md of IT Services 0.2.2, 0.3.0].
- **Packs:** the same 8 sizes, credits to cents or paise (3,400 credits = US$34 up to 42,100 = US$421). Anything off the list is refused and nothing goes to Razorpay [CHANGELOG.md of IT Services 0.3.0].
- **Invoices and receipts:** the invoice is made by Moneypenny and mailed about 3 minutes after payment. The IT Services receipt shows the amount in the payer's currency and no GST line [RULES.md; CHANGELOG.md of IT Services 0.3.0].
- **What the payer sees:** only the console and the Razorpay window with "IT Services by Rajat Agarwal" as seller. Never any other payee or gateway [TEST-HOUSIE-RULES-2026-12-04.md R30].
- **Safety:** the payment window is an overlay shown inside the console. Only listed sites may embed it [CHANGELOG.md of IT Services 0.2.2].
- **Naming rule:** the name "IT Services By Rajat Agarwal" is allowed in this internal document. On public pages the payee line is the sentence in section 2.4.
- Status: Built and Audited. A real customer payment was never walked [it-services.md]. Live version: unchecked.

---

## 10. Privacy and law wording

- The one privacy line on every site: "Designed to follow US privacy laws, the EU GDPR and India's DPDP." It says designed to follow. **It does not claim full compliance** [TEST-BINGO-RULES-2026-12-04.md B92; KNOWLEDGE.md of Home].
- Participants' details auto-delete within 24 hours of the game. Winners and the result record 365 days. Billing as the law requires [suite-rules-v1-2-invite-retention-2026-11-23.md].
- A typed ID is "matched to your list, not proven". Never write "verified", "proven" or "secure" about an ID [TEST-BINGO-RULES-2026-12-04.md B93].
- No agree tick boxes or "Accept" buttons anywhere. Only a Terms link. Gentle, polite words. Nothing threatening. "Auto-deleted", not "erased" [gentle-words-no-agree-rule-2026-11-23.md].
- No we, our or us except 3 approved sentences. Organizer screens say "you" [TEST-HOUSIE-RULES-2026-12-04.md R99 to R101].
- No 18+, gambling or consent lines [TEST-BINGO-RULES-2026-12-04.md B88].
- India only as a place. The one exception is "New Delhi, India" in the Terms dispute clause [owner-rulings-3dec-delhi-seat-10k-three-cups.md].
- Never write "no data is taken" [pricing-three-cups-2026-11-23.md].
- Cookie box: nothing stored before an answer. A privacy signal from the browser means No [KNOWLEDGE.md of Home].
- Prizes line: "You (the company) give the prizes directly to the winners" [TEST-HOUSIE-RULES-2026-12-04.md R107].
- The owner's sign-off on the legal text is still open (G9) [COMMERCIAL-RELEASE-GATE-2026-12-06.md].

---

## 11. Owner rulings (short, dated)

| Date | Ruling | Source |
|---|---|---|
| 12 Oct 2026 | Bingo: one winner per prize line, no shared prize. | [BINGO_GAME.md] |
| 22 Oct 2026 | Real housie: the ticket never marks itself. | [TEST-HOUSIE-RULES-2026-12-04.md R52] |
| 29 Oct 2026 | Fairness line: "No one knows the next number..." True in code. | [fairness-wording-all-products-2026-10-29.md] |
| 29 Oct 2026 | Rupee sign instead of "Rs". | [fairness-wording-all-products-2026-10-29.md] |
| 29 Oct 2026 | Payments only through IT Services and Razorpay. | [payments-only-itservices-razorpay-2026-10-29.md] |
| 29 Oct 2026 | A claim while number 90 is the newest wins. | [TEST-HOUSIE-RULES-2026-12-04.md R57] |
| 1 Nov 2026 | Claim pause: the game pauses for everyone while a claim is checked. | [TEST-HOUSIE-RULES-2026-12-04.md R60] |
| 1 Nov 2026 | Wording tone: flowery, favours the user, no blunt "We do not". | [wording-tone-rule-flowery-2026-11-01.md] |
| 20 Nov 2026 | One ID box. Console says "you". Payment chain via Moneypenny. | [id-invite-and-architecture-rules-2026-11-20.md] |
| 23 Nov 2026 | Participants 24 hours. Winners and chain 365 days. Invoices as law requires. Report hold 96 hours. | [suite-rules-v1-2-invite-retention-2026-11-23.md] |
| 23 Nov 2026 | No tick boxes or agree buttons. | [gentle-words-no-agree-rule-2026-11-23.md] |
| 1 Dec 2026 | Every game is reached only through the console. | [games-console-only-gate-2026-12-01.md] |
| 1 Dec 2026 | Housie: most 3 tickets. "Do not do more than 3 ticket version." | [housie-max-two-tickets-2026-12-01.md] |
| 2 Dec 2026 | Devanagari १३९ mark on every page. IT Services: India only. | [owner-rulings-139-devanagari-it-india-2026-12-02.md] |
| 3 Dec 2026 | Price table unchanged. Cups 100/250/500. Sizes to 10,000. Terms seat "New Delhi, India". | [owner-rulings-3dec-delhi-seat-10k-three-cups.md] |
| 5 Dec 2026 | The only SOP: product, console, Moneypenny, IT Services, Razorpay. Refund is a credit for 365 days, ending at the end of the 365th day. | [payment-sop-refund-credit-2026-12-05.md] |
| 5 Dec 2026 | 365 days count from the cancellation date, only if payment was complete. No refund if payment not done. | [payment-sop-refund-credit-2026-12-05.md] |
| 5 Dec 2026 | Bingo, Housie, Lucky Draw priced in US$ and INR. India INR, world US$. Organizer sees by IP and can change. | [games-dual-currency-order-2026-12-05.md] |
| 6 Dec 2026 | Use the existing 8-size table. Razorpay international is on. No GST on US$. Refund wording "within 365 days" confirmed. | [games-dual-currency-order-2026-12-05.md] |
| 6 Dec 2026 | Gate G1 to G15 accepted for commercial release. | [COMMERCIAL-RELEASE-GATE-2026-12-06.md] |
| 6 Dec 2026 | Hidden options (section 3.8) stay hidden until the owner approves. | [01-END-TO-END-REVIEW.md B7] |

Rulings must never be paraphrased away [NO-FORGETTING-RULES.md rule 5]. The exact owner words are in the memory files named above.

---

## 12. Known gaps and open items

From the end-to-end review and the smoke run: 28 test groups, 12,796 checks, 12,777 passed, 19 failed [01-END-TO-END-REVIEW.md; 03-SMOKE-RESULTS.md]. Severity words are mine; the owner confirms.

| # | Item | Where | What it means |
|---|---|---|---|
| 1 | "USD" appears in user text | PARTLY FIXED 7 Dec: AI helper lists in Housie 1.17.11, Bingo 1.8.5, Lucky Draw 1.6.6 and the Moneypenny payer errors (0.5.3) now say US$. STILL OPEN: foreign invoice prints "USD ($)"; billing note "US dollars (USD)"; owner price-adjust form; IT Services owner report | Owner rule is "US$". Whether invoices are exempt is an owner question (e). |
| 2 | F4: Billing may read a missing "unpaid" flag as paid | zc-flow.js:253 | FIXED 7 Dec in Housie 1.17.11 (paid only when the server says paid:true). |
| 3 | Private price is not on the console pay path | console adapter | A ₹1 test cannot work through the console. |
| 4 | FREE_LAUNCH could free games up to 100 people | pay.ts of all three games | Latent. Live value unchecked. |
| 5 | Quick-setup still lists all 7 occasions | zc.js:1694 | FIXED 7 Dec in Housie 1.17.11 (3 shown, 4 hidden). |
| 6 | Server accepts prize plans that do not add to the budget | config.ts | Low. The screen enforces the sum. No money moves. |
| 7 | Rules note says Start is refused above 2,000. Code allows it. | modes.ts | The note is stale. |
| 8 | Lucky Draw free = 5 in a sample price file | price-list.json | Sample only. The game gives 10. |
| 9 | Bingo release-time placeholder shows 20:00 IST (6 Dec), real times differ | Bingo version.json | STILL OPEN at 1.8.5 (live file read 7 Dec 13:06 UTC). Gate G12. |
| 10 | The HELD Lucky Draw 1.6.6 plan: Razorpay in safety list; partner-terms refund wording | | Gate G8, still OPEN. Not the live 1.6.6 (that is a bug-fix release). |
| 11 | Live US$ unproven after the R25 fix (Moneypenny 0.5.2, wording 0.5.3) | | Needs the owner's real payment. |
| 12 | Note R10 "DEMO GAME on every screen" vs code | zc.js:132 | Unchecked. Needs the screen. |
| 13 | Replica cases R33, R34, R44 to R47 blocked (no player drivers). R42 expected to fail. | replica CSV | Gate G4 cannot close. |
| 14 | Home shows both currencies, no country detector. The brief says Home too. | Home | Owner to decide. |
| 15 | Bingo family invites: code says 4, doc says 1 to 10 | config.ts | Doc stale or code limit. |
| 16 | Bingo report holds every participant's name and mobile; owner rule says no per-participant rows | report-layout.ts, lifecycle.ts | Owner to decide (i). Names and mobiles are encrypted and deleted within 24 hours of the game. |
| 17 | Bingo has an override route for winners (POST /api/z/:id/override, host or master, 4 spend units, no reason, no player notice, audit row); the rule says nobody can change a winner | worker.ts:2093, winners.ts:166-181 | Gap. Owner to decide (i). |
| 18 | Bingo mail sender still hello@; owner rule says emma@ | wrangler.toml | A setting. |
| 19 | Lucky Draw: organizer, host and co-host seats can be drawn | entryPids | Known gap. |
| 20 | Moneypenny refund_money_enabled = 1 vs "no money-back" | RULES.md | Owner to confirm: switch off and default to 0 (a). |
| 21 | Payment link life: 72 hours (Moneypenny) vs 7 days (older console note) | | Unchecked. |
| 22 | Source heads show PAY_VIA_CONSOLE="1" in all three games; older notes said "0" (free only) | wrangler.toml | **Live value unchecked.** |
| 23 | Housie 4 Dec notes: colours refused, Super Bumper 2nd place under share | TEST-HOUSIE-RULES-2026-12-04.md C1, M2 | Current state unchecked. |
| 24 | IT Services public pages once showed a postal address and a personal email (owner call VP-8, 2 Dec) | it-services.md | Current state unchecked. Conflicts with the no-address rule. |
| 25 | Moneypenny live exchange rate stale since 2026-12-04T10:46Z (/health ok:false) | live /health | New INR orders at a non-fixed price refused; US$ and fixed packs fine. Owner decision (b). |
| 26 | Bingo claim pause NOT on: big.js:24 and zc.js:1297 ignore the stored holds; no guard test | Bingo | Needs its own release, then CLAIM_HOLD=1. Owner decision (c). |
| 27 | partner.html:83 (Housie, Bingo, Lucky Draw) says Razorpay without the payee | partner.html | Proposed: "Paid online through Razorpay to IT Services by Rajat Agarwal." Owner decision (d). |
| 28 | Repo test suites red in the UAT run: Housie 17 seen, Bingo 3, Lucky Draw 5 | repo tests | Stale tests or drift; not re-run at the new versions (unchecked). |
| 29 | Records: Moneypenny and IT Services live files show no commit; Housie 1.17.1 never released; attendance record hash mismatch | version-reconcile-2.md | Recorded; fix needs an audited release. |

**Gate status (7 Dec evening):** G1 to G10, G14, G15 OPEN. G11, G12 and G13 PARTLY. G8 still held by the owner. 0 of 15 Proven. G1 to G3 (real payments) are the owner's own step. An AI never pays [COMMERCIAL-RELEASE-GATE-2026-12-06.md].

**What is live-unproven (I could not check):** live behaviour of any product; real screens and phones; Razorpay; live settings; browser safety checks; the bot-check; Home page options on a screen; IT Services request handling; invoice rate text; Bingo and Lucky Draw hidden lists; gates G5, G14, G15 detail; claim pause on real phones; any real payment [01-END-TO-END-REVIEW.md D; 03-SMOKE-RESULTS.md].

---

## 13. Quick tables: every option and its default

### 13.1 Housie

| Option | Default | Notes |
|---|---|---|
| Occasion | None picked | 3 shown, 4 hidden |
| Start time | None | India time |
| Size | 250 | Free is 10 |
| Tickets each | Unchecked | 1, 2 shown; 3 hidden |
| Speed | 12 seconds | Only value for new games |
| Start mode | Auto | Hidden |
| Call mode | Game calls | Hidden |
| Rounds | 1 | |
| Who can join | List by ID | Hidden |
| Invites per guest | 4 | 1 to 10 |
| Prize plan | Classic | Seven prizes |
| Ties | next | Classic uses share |
| After all prizes | End game | |
| Claim window | Before next number | 1 to 10 |
| Claim pause | On in source | 60 s max, live unchecked |
| Brand moments per ticket | 1, 3, 1 | |
| Marking | Player taps | Never automatic |

### 13.2 Bingo

| Option | Default | Notes |
|---|---|---|
| Speed | 12 seconds | |
| Start | By itself | Only one way |
| Cards each | Unchecked | 1 or 2 |
| Rounds | Unchecked | 1 to 5, 90 s between |
| Marking | auto | or tap |
| Prizes | Line, Four Corners, X, Blackout | 10 patterns |
| Winner cap | Off | 4 to 100 |
| Invites per person | 4 | |
| Claim pause | Off at source head | Live unchecked |
| Brand breaks | Per card 1, 3, 1 | 15 to 600 s |
| Rehearsals | 3 free after payment | |

### 13.3 Lucky Draw

| Option | Default | Notes |
|---|---|---|
| Winners | 1 | 1 to 1,000 |
| Prizes | None | Up to 80 letters each |
| Start | Auto | or manual |
| Who can join | List by ID | Always |

### 13.4 Money and time

| Item | Value |
|---|---|
| Free game | Up to 10 people |
| Price table | Section 7.1 |
| GST | None |
| Currency | By country, switchable (INR or US$) |
| Credits per US$1 | 100 |
| Bought credit life | 365 days |
| Returned credit life | To the end of day 365 India time |
| Hold while paying | 15 minutes plus 5 grace |
| Participant data | Gone within 24 hours |
| Winners and result record | 365 days |
| Invoices | As the law requires |
| Console report | At most 96 hours |
| Sign-in code | 6 digits, 30 minutes |
| Late joiner | Counts numbers from 90 seconds after joining |
| Wait before first number | 2 minutes |
| Claim pause | At most 60 seconds |
