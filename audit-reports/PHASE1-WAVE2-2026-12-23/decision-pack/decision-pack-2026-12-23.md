# Phase 1 owner decision pack (23 Dec 2026)

## Summary

1. Rows reviewed: 617 OPEN tracker rows that the earlier pass kept for the owner (the other 68 kept rows are now AUDITED or EXCLUDED and are not in this pack).
2. DECISION: 290 rows in 30 questions. Each question is answered once.
3. OWNER-ACTION: 47 rows in 8 actions only you can do (real payments, sign-in codes, approvals).
4. AUTOMATABLE-NOW: 278 rows need no owner at all and can go back to the builders and testers.
5. UNCLEAR: 2 rows.
6. Check: 290 + 47 + 278 + 2 = 617.
7. Biggest five questions by rows unlocked: D-01 Retire the old Housie 1.9.0 test list (73); D-02 Fix audit findings in money and legal code (48); D-03 Moneypenny chat: which build goes on the sites (12); D-04 Switch payments on for paid games (11); D-05 Free game and rehearsal limits wording (11).
8. Questions where your standing answer A may be applied without asking: D-01, D-17, D-22, D-23, D-26, D-30. All others need your explicit answer (money, legal, wording, secrets, live data, deploys or e-mail).
9. The fastest unlock: answer D-01 (retire the old test list) and D-02 (audit fixes behind the off switch), do OA-01 (the ₹1 payment), then answer D-07 (price list) and D-04 (switch payments on).
10. Three products only: nothing in this pack builds anything for Tic Tac Toe, Snakes and Ladders or Luck by Chance.

## Decisions (biggest first)

### `D-01 Retire the old Housie 1.9.0 test list`

73 rows are a test list written for Housie 1.9.0 in early November, to be run on live with your own sign-in. Housie is now on 1.17 and the organizer screens moved into the console. Should this old list be replaced by the current test run (the 48-case replica run and the four-ways-to-play tests)? Its three payment rows are covered by the ₹1 payment action OA-01.

`A (recommended): Retire it and rely on the current-version tests; most screens on the old list no longer exist in that form, and running it would need your sign-in code many times.`

`B: Keep it and walk every old row on live with your sign-in.`

Unlocks: 73 rows; closes the old list; the testers move to the current replica and four-mode runs.

Standing-default allowed: YES

Risk if left unanswered: Rows stay open for ever because the screens they describe have changed.

point_ids: REG-S1410; REG-S1414; REG-S1422; REG-S1424; REG-S1510; REG-S1514; REG-S1516; REG-S1522; REG-S1523; REG-S1524; REG-S1525; REG-S1526; REG-S1527; REG-S1528; REG-S1529; REG-S1530; REG-S1531; REG-S1532; REG-S1533; REG-S1534; REG-S1535; REG-S1536; REG-S1537; REG-S1538; REG-S1539; REG-S1540; REG-S1541; REG-S1542; REG-S1543; REG-S1544; REG-S1545; REG-S1546; REG-S1547; REG-S1548; REG-S1549; REG-S1550; REG-S1551; REG-S1552; REG-S1553; REG-S1554; REG-S1555; REG-S1556; REG-S1557; REG-S1558; REG-S1559; REG-S1560; REG-S1561; REG-S1562; REG-S1563; REG-S1564; REG-S1565; REG-S1566; REG-S1567; REG-S1568; REG-S1569; REG-S1570; REG-S1571; REG-S1572; REG-S1573; REG-S1574; REG-S1575; REG-S1576; REG-S1601; REG-S1602; REG-S1608; REG-S1609; REG-S1610; REG-S1611; REG-S1612; REG-S1613; REG-S1614; REG-S1615; REG-S1616

### `D-02 Fix audit findings in money and legal code`

The 21 December independent audit found faults in payment, invoice, consent, terms, data-deletion and contact code across the games and the other sites. May builders fix these in pull requests now, with every payment switch kept off and nothing deployed without the usual audit and your go?

`A (recommended): Yes, fix them now behind the off switch; the fixes only make the code match rules you already set, and nothing goes live without your batch approval.`

`B: Wait, and fix each finding only after you have read it yourself.`

Unlocks: 48 rows; fixes, tests and audits for the listed findings in console, Moneypenny, IT Services, Housie, Bingo, Lucky Draw, Townhall, voter list, DPDP, PROJEXA, compliance tracker, Rajat Sir, startup coach and Sumeet Vastu.

Standing-default allowed: NO

Risk if left unanswered: Known faults in payment and legal code stay in place and block the payment switch-on.

point_ids: AUD-CON-01; AUD-CON-02; AUD-CON-03; AUD-CON-04; AUD-CON-05; AUD-CON-06; AUD-CON-07; AUD-CON-08; AUD-MNP-01; AUD-ITS-02; AUD-XCH-01; AUD-HSE-01; AUD-HSE-02; AUD-HSE-05; AUD-HSE-06; AUD-BNG-03; AUD-LKD-02; AUD-LKD-03; AUD-LKD-04; AUD-LKD-05; AUD-LKD-07; AUD-TWN-02; AUD-TWN-03; AUD-TWN-04; AUD-TWN-05; AUD-TWN-06; AUD-TWN-08; AUD-TWN-09; AUD-TWN-11; AUD-VTR-01; AUD-VTR-02; AUD-VTR-03; AUD-DPD-01; AUD-DPD-02; AUD-DPD-03; AUD-DPD-05; AUD-PRJ-03; AUD-PRJ-04; AUD-CTK-02; AUD-RJS-01; AUD-RJS-03; AUD-RJS-04; AUD-RJS-06; AUD-RJS-08; AUD-RJS-23; AUD-SCS-01; AUD-SCS-05; AUD-SUM-01

### `D-03 Moneypenny chat: which build goes on the sites`

There are two chat builds: version 1, deployed but hidden, and version 2 (0.4.6), on an unmerged pull request. The chat script also answers 401 to the sites. Which build should be fixed and placed once on each site?

`A (recommended): Version 1, the build already deployed; fix the 401 and put it on each site once, with the chat never promising a refund, price or credit.`

`B: Version 2 (0.4.6): merge it, audit it, then embed it.`

Unlocks: 12 rows; chat on home, console and the three game sites, the chat answer rules, and the Rajat Sir chat.

Standing-default allowed: NO

Risk if left unanswered: No chat on any site; the chat rows stay open.

point_ids: REG-S0517; REG-S0522; REG-S0523; REG-S0526; REG-S0599; REG-S0600; REG-S1003; REG-S1004; REG-S1006; REG-S1021; REG-S1025; P1-MNP-CHAT

### `D-04 Switch payments on for paid games`

Today every game is free only (up to 10 people) because the payment switch is off. After the ₹1 real payment test passes, should the switch be turned on for Housie, Bingo and Lucky Draw, together with the console payment screen and the home page wording that says paying is open?

`A (recommended): Yes, switch on only after the ₹1 INR and US$ tests pass and you say go for each game; this is the rule you already set.`

`B: Keep all games free only for the whole of Phase 1.`

Unlocks: 11 rows; console payment screen, Housie pay-on build merged onto the live line, the credits connection fixed, and the paying-open wording.

Standing-default allowed: NO

Risk if left unanswered: Games larger than 10 people cannot be sold.

point_ids: REG-S0227; REG-S0233; REG-S0234; REG-S0357; REG-S0584; REG-S0951; REG-S0999; REG-S1129; REG-S1162; REG-S1167; REG-S1227

### `D-05 Free game and rehearsal limits wording`

You ruled on 2 December that only "Free up to 10 people" exists, but some pages and rules still mention a free try with up to 20 people, a "Demo" label, three demo games a day and a "₹0 - no payment needed" step. Should every page say only "Free up to 10 people", with practice rounds unlocked only in a paid game?

`A (recommended): Yes: only "Free up to 10 people" everywhere, rehearsals only after payment; it is your 2 December ruling.`

`B: Keep the separate free demo of up to 20 people with its own label.`

Unlocks: 11 rows; the game card copy, console create flow, home wording and the rehearsal rules.

Standing-default allowed: NO

Risk if left unanswered: Customers see two different free offers.

point_ids: REG-S0372; REG-S0590; REG-S0964; REG-S1000; REG-S1007; REG-S1145; REG-S1296; REG-S1372; REG-S1373; REG-S1374; REG-S1481

### `D-06 One refund sentence everywhere`

The refund text differs between sites: Housie says credit "within 365 days of payment", others say "credit for 365 days", and the IT Services refund page says "no refund is given". Which single sentence should every site, the chat and the invoices use?

`A (recommended): Use: "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." It matches your rule and avoids a blunt "no refund" line.`

`B: Keep each site's present sentence.`

Unlocks: 10 rows; the refund pull requests in 8 repos and the refund checks on every site.

Standing-default allowed: NO

Risk if left unanswered: Customers read conflicting refund promises; legal exposure.

point_ids: REG-S0361; REG-S0462; REG-S0499; REG-S0611; REG-S0621; REG-S1357; REG-S1369; REG-S1740; P1-REFUND-8; P1-REFUND-ONE

### `D-07 Which price list the games use`

Two price lists are on record: the 3 December ruling (table prices, 100 people = ₹2,399 up to 10,000 = ₹29,499, three cups of 100/250/500 people) and the older 23 November three cups (₹2,872 / ₹4,872 / ₹7,882). Several pages and checklists still carry the older list. Which list is final for Housie, Bingo and Lucky Draw?

`A (recommended): The 3 December table prices with cups 100/250/500 and "See all sizes"; it is your latest ruling and Home 2.6.2 and Housie 1.17.0 already use it.`

`B: The 23 November three cups (₹2,872 / ₹4,872 / ₹7,882).`

Unlocks: 9 rows; one price list on home, console and the three game sites, and the checklists corrected.

Standing-default allowed: NO

Risk if left unanswered: Customers may see different prices on different pages.

point_ids: REG-S0205; REG-S0320; REG-S0532; REG-S0589; REG-S0618; REG-S0650; REG-S0941; REG-S1142; REG-S1176

### `D-08 Old own checkout code in the games`

Housie, Bingo and Lucky Draw still carry their own old Razorpay checkout code, blocked only by the switch. Your rule is no own checkout. Should that code and the old Housie payment webhook be removed?

`A (recommended): Remove the old checkout code now and switch off the old webhook after the paid test; only the console path then exists.`

`B: Leave the code in place but blocked.`

Unlocks: 9 rows; removal pull requests in three games and the old webhook switched off.

Standing-default allowed: NO

Risk if left unanswered: A second payment path can be switched on by mistake.

point_ids: REG-S0317; REG-S0356; REG-S0428; REG-S0544; REG-S0560; REG-S0575; REG-S0594; REG-S1005; P1-RZP-LEGACY

### `D-09 Report PDF: attach it or send a link`

Your rule says the organizer and hosts get the result PDF by e-mail within 3 hours, retried at 24/36/72 hours. The code sends a link to the organizer only, and the PDF is built on the organizer's device. Should the rule change to the link, or should the attachment be built?

`A (recommended): Keep the link (it holds no personal data in the mail) and change the rule and the promise text to match.`

`B: Build the PDF attachment for organizer and hosts with the retry schedule.`

Unlocks: 8 rows; the four organizer-mail test steps, the bounce rule and the report timing text.

Standing-default allowed: NO

Risk if left unanswered: The four-mode tests fail on this step for ever.

point_ids: REG-S0066; REG-S0100; REG-S0134; REG-S0168; REG-S0312; REG-S0426; REG-S1256; REG-S1350

### `D-10 Paid game checkout rules`

The checkout rules include: 100 credits = US$1, the daily rate plus 5%, an order held 2 hours, one pay link per game, a second payment kept as a spare pack, a payee paying for one game, and banners such as "pay it themselves and claim it back". Are these still the rules for the paid launch?

`A (recommended): Yes, keep them as written; builders then check each one on the paid path.`

`B: Change one or more of them (please say which).`

Unlocks: 8 rows; the checkout screen checks and the credit and pay-link checks.

Standing-default allowed: NO

Risk if left unanswered: The paid checkout cannot be certified.

point_ids: REG-S0467; REG-S0530; REG-S0531; REG-S0534; REG-S0538; REG-S1367; REG-S1368; REG-S1423

### `D-11 Rajat Sir payments and Bangladesh`

Rajat Sir has no payment path for the ₹1,972 first discussion, still has a direct Razorpay fallback, takes Indian phone numbers only, and its booking mail is off. Should payments go through the IT Services pay link with Bangladesh numbers accepted, and the legal text served from the master copy?

`A (recommended): Yes: IT Services pay link only, remove the direct fallback, accept Bangladesh numbers, master legal text with the payee sentence.`

`B: Keep Rajat Sir enquiry-only with no payment for now.`

Unlocks: 8 rows; Rajat Sir payment path, form fixes, legal page and booking mail.

Standing-default allowed: NO

Risk if left unanswered: Rajat Sir cannot take a paid booking.

point_ids: REG-S0619; REG-S0998; REG-S1001; REG-S1002; REG-S1012; REG-S1017; P1-P09-LEGAL; P1-RJS-P9

### `D-12 Settle the house-style word rules`

Seven owner word rules contradict each other in places (we/our, invite, "engagement", short sentences, blunt words) and Lucky Draw's tools and legal pages still use we/us. Should one word list be fixed and applied everywhere?

`A (recommended): Yes: third person (no we/our outside three sentences), "invite" allowed, no blunt words, short sentences, Tambola 1.9.0 English as the tone reference.`

`B: Answer each of the seven points one by one.`

Unlocks: 7 rows; a wording pass over every user-visible sentence and the word tests.

Standing-default allowed: NO

Risk if left unanswered: Word tests keep failing and each builder guesses.

point_ids: REG-S0444; REG-S0455; REG-S0943; REG-S1354; REG-S1355; REG-S1456; P1-LD-WORDS

### `D-13 Claim pause: switch it on`

You ordered a pause on every claim (1 November) and gave a go on 4 December to deploy it after two passes. It is built for Housie but not switched on, and Bingo needs its own release. May it be switched on for Housie now and for Bingo after its fix passes?

`A (recommended): Yes, switch on Housie now and Bingo after its separate release passes; your 4 December go already covers it.`

`B: Keep it off until you watch a live test yourself.`

Unlocks: 7 rows; claim pause on live for Housie and Bingo and the false-claim tests.

Standing-default allowed: NO

Risk if left unanswered: False claims are not held for checking in live games.

point_ids: REG-S0310; REG-S0324; REG-S1203; REG-S1233; REG-S1640; REG-S1697; P1-BINGO-CLAIM

### `D-14 Legal document: one page for all sites`

Your rule is one single legal document (terms, payments, privacy, retention, cookies, helpers, grievance) that every product links to, with old pages redirected. Home's /terms page answers 404 and Bingo's six legal links point at it. Should the one document be published at home /terms and every site linked to it?

`A (recommended): Yes, publish the one document at home /terms and redirect the old pages; it is your 1 November rule.`

`B: Give each site its own legal pages again.`

Unlocks: 7 rows; home /terms, Bingo legal links, the helpers page and the redirects.

Standing-default allowed: NO

Risk if left unanswered: Broken legal links on Bingo; no valid terms page.

point_ids: REG-S0494; REG-S0502; REG-S0907; REG-S0912; REG-S1323; REG-S1324; REG-S1339

### `D-15 How long personal data is kept`

Some texts say a winner's name is deleted within 24 hours, while your rule K4 keeps winners for 365 days; some texts say "erased" where your word rule says "auto-deleted". Should every page follow: participants 24 hours, winners and who-played record 365 days, payer and invoices as the law requires, using the word "auto-deleted"?

`A (recommended): Yes, that exact table and the word "auto-deleted"; it is your 23 November rule v1.2.`

`B: Delete winners after 24 hours as well.`

Unlocks: 6 rows; one retention text on every site, the deletion code checks and the mail promise.

Standing-default allowed: NO

Risk if left unanswered: The privacy text and the code disagree, a legal risk.

point_ids: REG-S0291; REG-S0294; REG-S0318; REG-S0434; REG-S0442; REG-S0466

### `D-16 Contact details and sender addresses`

Public pages show contact details in different ways, the Bingo sender address differs from the one on record, a second mail route is built but off, and DPDP has an open address choice. Should each product get one contact address, the owner mobile only on contact pages, and the second mail route switched on?

`A (recommended): Yes: one address per product, mobile only on contact pages, second mail route on; it limits exposure of personal details.`

`B: Keep today's contact details and the single mail route.`

Unlocks: 6 rows; contact pages, footers, sender settings and the DPDP address step.

Standing-default allowed: NO

Risk if left unanswered: Personal details stay in public code and pages.

point_ids: REG-S0431; REG-S0614; REG-S1360; AUD-XPD-01; P1-CONTACT; P1-DPDP-P7

### `D-17 Keep optional extras off in Phase 1`

Some extras are built or proposed but not needed for Phase 1: the home language picker, e-mail tickets and society games, first-party visitor analytics, and the unused tambola. web address. Should they all stay off until after Phase 1?

`A (recommended): Yes, keep them all off; Phase 1 stays small and nothing new collects data.`

`B: Switch on one or more of them now.`

Unlocks: 6 rows; closes these rows for Phase 1.

Standing-default allowed: YES

Risk if left unanswered: Builders spend time on extras.

point_ids: REG-S0934; REG-S0954; REG-S0959; REG-S1153; REG-S1448; REG-S1504

### `D-18 Invoice tax line (GST)`

Invoices need a fixed tax line. Should every invoice say "GST is not applicable", or carry no GST line at all?

`A (recommended): Print "GST is not applicable" on every invoice; it is your earlier rule and it answers the customer's question.`

`B: Print no GST line at all.`

Unlocks: 5 rows; the invoice engine text and the invoice checks.

Standing-default allowed: NO

Risk if left unanswered: Invoices go out with an unsettled tax line.

point_ids: REG-S0236; REG-S0500; REG-S0533; REG-S1215; REG-S1725

### `D-19 Legal clauses: betting clause and court seat`

Two clauses are open: the acceptable-use line that no game may be linked to betting or side bets (keep or drop), and the court seat ("in India" with no city, while Housie 1.17.0 says New Delhi). The protective clauses and the reuse of court judgments also need your confirmation.

`A (recommended): Keep the betting clause and use "New Delhi, India" as the seat; this protects the business and matches the live Housie text.`

`B: Drop the betting clause and keep "in India" with no city.`

Unlocks: 5 rows; the legal clause text and the independent legal read-through.

Standing-default allowed: NO

Risk if left unanswered: The legal text cannot be signed off.

point_ids: REG-S1329; REG-S1330; REG-S1331; REG-S1335; REG-S1336

### `D-20 How Lucky Draw opens to new visitors`

Lucky Draw cannot be used by a new visitor: there is no sign-in path and the console hand-off is off. One older plan step asks whether Lucky Draw should get its own login and payment back. Should Lucky Draw stay console-only, with the console hand-off switched on?

`A (recommended): Stay console-only and switch on the console hand-off (needs the signing key set by you); this keeps your 20 November rule.`

`B: Give Lucky Draw its own login and payment again.`

Unlocks: 5 rows; the Lucky Draw hand-off, the console header (no more "coming soon") and the console game list.

Standing-default allowed: NO

Risk if left unanswered: Lucky Draw stays unusable for customers.

point_ids: REG-S0479; REG-S0968; REG-S0987; REG-S1143; REG-S1174

### `D-21 Payments from outside India`

Foreign payments need Razorpay international (US$ orders are refused unless it is on); PayPal is not set up. Bingo for the USA still shows rupees, Diwali examples and India times. Should US$ go through Razorpay international only, and Bingo be cleaned for the US market?

`A (recommended): Razorpay international only (one gateway, your rule), and clean Bingo's US pages.`

`B: Add PayPal as a second gateway for foreign payments.`

Unlocks: 4 rows; the US$ path, the Bingo US clean-up and the currency checks.

Standing-default allowed: NO

Risk if left unanswered: US customers cannot pay; Bingo looks Indian to US buyers.

point_ids: REG-S0536; REG-S0910; REG-S0997; REG-S1150

### `D-22 How tied winners are settled`

A tie can either go to the next number (new default) or be shared. In one live game the second Super Bumper prize was not awarded, three honest claims were lost to one false claim on the same slot, and Bingo keeps one winner per line. Which rule is final?

`A (recommended): "Next" as the default, "share" as an organizer option, and fix the second Super Bumper and the lost-claims limit.`

`B: "Share" as the only rule.`

Unlocks: 4 rows; the tie settings, the Super Bumper fix and the claim tests.

Standing-default allowed: YES

Risk if left unanswered: Prize results can look unfair to players.

point_ids: REG-S0322; REG-S1205; REG-S1450; REG-S1713

### `D-23 Role invitation mail limits`

Role invitation mails have no limit, and audits found ways around the checks. Should the shared code get a mail limit and the fixes, or should role invitations be switched off?

`A (recommended): Add the limit and the fixes in the shared code and copy them into the three games; invitations then stay useful.`

`B: Switch role invitations off.`

Unlocks: 4 rows; the shared bridge fixes in console and three games.

Standing-default allowed: YES

Risk if left unanswered: Invitation mail can be misused.

point_ids: REG-S0920; REG-S0967; REG-S1019; REG-S1158

### `D-24 Consent: tick box or no tick box`

Your rule says no agree tick boxes on sign-in, but you also approved a pre-ticked consent box. The server can instead store which text version was shown, with a time stamp. Which one?

`A (recommended): No tick box; store the version and time of the text shown; it follows your rule and gives proof without boxes.`

`B: Keep the pre-ticked consent box.`

Unlocks: 3 rows; the legal-words test R41 and the console sign-in check.

Standing-default allowed: NO

Risk if left unanswered: The legal gate P1-G9 cannot pass.

point_ids: REG-S0477; REG-S1327; P1-G9

### `D-25 Joining by ID: what details are asked`

Your rule is join by one ID only, with no personal data. The code still asks for a mobile number by default, and three notes disagree on whether an unlisted person gives name, mobile or e-mail. What may be asked?

`A (recommended): ID only; name, mobile and e-mail never asked; it is your 20 November rule and keeps personal data at zero.`

`B: ID plus name, with mobile and e-mail optional.`

Unlocks: 3 rows; the join screen default, the report mail promise and the who-can-play panel.

Standing-default allowed: NO

Risk if left unanswered: The code collects data the privacy text says it does not.

point_ids: REG-S0315; REG-S0424; REG-S1322

### `D-26 Bingo guest rules`

Bingo has a 30-minute wait limit and a family cutoff 15 minutes before start, coded but switched off on live; and the manual says a guest may invite 4 people while live accepts 5. Should the wait rules be switched on and the cap set to 4?

`A (recommended): Switch the wait rules on and set the invite cap to 4, matching the manual.`

`B: Keep the rules off and allow 5.`

Unlocks: 3 rows; the Bingo approval rules and the guest invite cap.

Standing-default allowed: YES

Risk if left unanswered: The manual and the live game disagree.

point_ids: REG-S0351; REG-S0430; REG-S1455

### `D-27 Clean up stale pull requests and Cloudflare projects`

There are many stale open pull requests from October and November and some stray Cloudflare Pages projects. Should the stale pull requests be closed (they can be reopened) and the stray projects listed for your yes before any deletion?

`A (recommended): Close the stale pull requests with a note and list the stray projects for your yes; closing is reversible.`

`B: Leave everything open as it is.`

Unlocks: 2 rows; a clean pull request list and a deletion list for your yes.

Standing-default allowed: NO

Risk if left unanswered: Old builds may be merged by mistake.

point_ids: REG-S1154; P1-CF-STRAY

### `D-28 Townhall and voter list opening`

The voter-list app is invite-only; opening it to the public needs sign-up, US card payment and a signed-in walk, and Townhall needs an organizer e-mail and a hosting choice. Should these wait until after the three games launch?

`A (recommended): Wait until after the games launch; your scope order puts the three games first.`

`B: Open them in Phase 1 alongside the games.`

Unlocks: 2 rows; Townhall sign-in walk, hosting and voter-list opening plan.

Standing-default allowed: NO

Risk if left unanswered: Townhall rows stay open.

point_ids: REG-S1015; P1-TOWN-T0

### `D-29 API Hub and Partner Circle`

API Hub 0.2.0 waits for your yes to deploy, and the products are not yet registered in it; Partner Circle payouts wait for a go or park. Should API Hub be deployed and Partner Circle parked?

`A (recommended): Deploy API Hub after audit and park Partner Circle; payouts are money and not needed for the games.`

`B: Park both.`

Unlocks: 2 rows; API Hub deploy and product registration.

Standing-default allowed: NO

Risk if left unanswered: Products stay unregistered.

point_ids: REG-S1022; P1-MNP-APIHUB

### `D-30 Credits service address`

IT Services cannot reach the credits service at its main address because of a Cloudflare rule, so it uses the backup workers.dev address. Keep the backup address for good, or fix the rule?

`A (recommended): Keep the backup address for good; it works today and needs no change in your Cloudflare account.`

`B: Fix the Cloudflare rule (needs your sign-in) and move back.`

Unlocks: 2 rows; closes the address finding.

Standing-default allowed: YES

Risk if left unanswered: The setting may be changed back by mistake.

point_ids: REG-S1224; P1-CF-403

## Owner actions

### OA-01 ₹1 real payment in rupees and the paid game run (22 rows)

Approve the ₹1 test pack, pay ₹1 yourself through console, Moneypenny credits, IT Services and Razorpay, then let the testers play the paid game, check deletion after 24 hours and restore prices. About 30 to 45 minutes plus a check next day.

point_ids: REG-S0173; REG-S0176; REG-S0177; REG-S0178; REG-S0179; REG-S0180; REG-S0181; REG-S0182; REG-S0183; REG-S0184; REG-S0607; REG-S0617; REG-S1177; REG-S1371; REG-S1670; REG-S1671; REG-S1672; REG-S1673; REG-S1720; REG-S1723; P1-G1; P1-RZP-WH

### OA-02 ₹1-equivalent real payment in US$ (3 rows)

Pay a small US$ amount yourself through the same chain with an international card; check there is no GST line. About 15 minutes.

point_ids: REG-S0563; REG-S1701; P1-G2

### OA-03 Signed-in walks that need your sign-in code (12 rows)

Type your own sign-in code and walk the console journeys (sign in, create, publish, play, result, billing, hand-off) while a tester records. About 60 to 90 minutes in one sitting.

point_ids: REG-S0030; REG-S0032; REG-S0549; REG-S0581; REG-S0988; REG-S1165; REG-S1171; REG-S1231; REG-S1703; REG-S1733; P1-G7; P1-G10

### OA-04 Approve audited pull requests (3 rows)

Read the audit result and say go for merge and deploy. About 5 minutes per batch.

point_ids: P1-PAYFIX1; P1-PRJ-526; P1-RJS-24

### OA-05 Confirm the disk deletion list (1 rows)

Read the exact list of approved paths and say yes before deletion. About 10 minutes.

point_ids: P1-DELETE-8GB

### OA-06 Cloudflare dashboard setting (1 rows)

Sign in to Cloudflare and switch off e-mail address obfuscation for the home zone. About 5 minutes.

point_ids: REG-S1508

### OA-07 Reply to customers and prospects (3 rows)

Send the replies yourself (or approve the exact text): the 27 November customer question and the two sign-in tips for the prospect. About 15 minutes.

point_ids: REG-S0947; REG-S1275; REG-S1276

### OA-08 Pilot and soft launch with real companies (2 rows)

Pick a few known companies, run the pilot with about 10 phones per game, then a 7-day soft launch with a daily check. Several days.

point_ids: P1-G6; P1-G15

## Automatable now (no owner needed)

### AN-REC (109 rows)

Past record (release, deploy, merge, version, tick or state note); only a read-only check against the registry and live version.

point_ids: REG-S0675; REG-S0676; REG-S0679; REG-S0684; REG-S0685; REG-S0690; REG-S0691; REG-S0696; REG-S0702; REG-S0705; REG-S0710; REG-S0711; REG-S0716; REG-S0732; REG-S0733; REG-S0740; REG-S0750; REG-S0751; REG-S0800; REG-S0801; REG-S0802; REG-S0803; REG-S0814; REG-S0843; REG-S0844; REG-S0845; REG-S0847; REG-S0849; REG-S0850; REG-S0851; REG-S0852; REG-S0855; REG-S0856; REG-S0857; REG-S0858; REG-S0859; REG-S0861; REG-S0862; REG-S0863; REG-S0864; REG-S0867; REG-S0869; REG-S0882; REG-S0884; REG-S0886; REG-S0889; REG-S0890; REG-S0894; REG-S0898; REG-S0899; REG-S0900; REG-S0905; REG-S0906; REG-S0922; REG-S0935; REG-S0955; REG-S0970; REG-S0971; REG-S0972; REG-S1043; REG-S1046; REG-S1053; REG-S1065; REG-S1079; REG-S1107; REG-S1112; REG-S1116; REG-S1120; REG-S1121; REG-S1122; REG-S1127; REG-S1128; REG-S1133; REG-S1134; REG-S1208; REG-S1226; REG-S1302; REG-S1383; REG-S1388; REG-S1400; REG-S1401; REG-S1402; REG-S1403; REG-S1406; REG-S1408; REG-S1453; REG-S1468; REG-S1498; REG-S1618; REG-S1619; REG-S1620; REG-S1621; REG-S1624; REG-S1628; REG-S1632; REG-S1633; REG-S1635; REG-S1636; REG-S1637; REG-S1638; REG-S1644; REG-S1645; REG-S1646; REG-S1647; REG-S1649; REG-S1652; REG-S1654; REG-S1655; REG-S1667

### AN-RULE (56 rows)

Settled owner rule; a read-only check of code or live pages, no new choice.

point_ids: REG-S0018; REG-S0024; REG-S0027; REG-S0201; REG-S0204; REG-S0224; REG-S0228; REG-S0230; REG-S0281; REG-S0288; REG-S0289; REG-S0303; REG-S0304; REG-S0326; REG-S0327; REG-S0352; REG-S0353; REG-S0397; REG-S0452; REG-S0489; REG-S0528; REG-S0529; REG-S0540; REG-S0543; REG-S0553; REG-S0554; REG-S0556; REG-S0565; REG-S0576; REG-S0602; REG-S0620; REG-S0622; REG-S0625; REG-S0626; REG-S0627; REG-S0628; REG-S0630; REG-S0631; REG-S0632; REG-S0635; REG-S0640; REG-S0644; REG-S0645; REG-S0648; REG-S0649; REG-S0652; REG-S0655; REG-S1166; REG-S1190; REG-S1191; REG-S1192; REG-S1364; REG-S1365; REG-S1497; REG-S1500; REG-S1731

### AN-FIX (38 rows)

Bug fix or builder task with no money, legal or wording choice; deploy stays behind the normal gates.

point_ids: REG-S0559; REG-S0598; REG-S0605; REG-S0674; REG-S0908; REG-S0949; REG-S0952; REG-S0996; REG-S1010; REG-S1011; REG-S1018; REG-S1020; REG-S1033; REG-S1034; REG-S1035; REG-S1151; REG-S1168; REG-S1201; REG-S1202; REG-S1209; REG-S1210; REG-S1211; REG-S1212; REG-S1216; REG-S1228; REG-S1229; REG-S1230; REG-S1232; REG-S1236; REG-S1269; REG-S1270; REG-S1272; REG-S1407; P1-G4; P1-G5; P1-G12; P1-UNPUSHED; P1-VASTU-P10

### AN-AUDDOC (35 rows)

Audit finding in docs, version files, CI or pull request text only; fix in a PR, no money or legal text.

point_ids: AUD-CON-09; AUD-MNP-03; AUD-MNP-04; AUD-ITS-01; AUD-ITS-18; AUD-HSE-03; AUD-HSE-04; AUD-HSE-07; AUD-BNG-01; AUD-BNG-02; AUD-BNG-04; AUD-BNG-05; AUD-BNG-06; AUD-HOM-01; AUD-HOM-02; AUD-HOM-03; AUD-LKD-06; AUD-LKD-08; AUD-GCR-01; AUD-GCR-02; AUD-GCR-03; AUD-GCR-04; AUD-TWN-07; AUD-TWN-10; AUD-TWN-22; AUD-DPD-04; AUD-DPD-06; AUD-PRJ-01; AUD-PRJ-02; AUD-CTK-01; AUD-RJS-05; AUD-RJS-07; AUD-SCS-03; AUD-VDR-01; AUD-REG-01

### AN-PROC (18 rows)

Standing process rule; met by each session following the gates (owner changed two audits to one PASS on 22 Dec).

point_ids: REG-S0623; REG-S0624; REG-S0629; REG-S1173; REG-S1178; REG-S1180; REG-S1181; REG-S1182; REG-S1183; REG-S1184; REG-S1376; REG-S1378; REG-S1379; REG-S1381; REG-S1382; REG-S1387; REG-S1392; REG-S1397

### AN-DEMO (16 rows)

Free game test (10 people or fewer) runnable with the AI-only demo links; no money, no sign-in code.

point_ids: REG-S1674; REG-S1675; REG-S1676; REG-S1677; REG-S1678; REG-S1679; REG-S1680; REG-S1681; REG-S1691; REG-S1693; REG-S1698; REG-S1700; REG-S1702; REG-S1710; REG-S1712; REG-S1716

### AN-CUR (6 rows)

Applies the settled currency rule (₹ for India, US$ for the US, never USD); no new wording choice.

point_ids: REG-S0445; REG-S0514; REG-S0636; REG-S1363; P1-PAYEE; P1-INV-USD

## Unclear

- REG-S1221: Ledger reconcile runs only a few times a day; the fix (move the timer) touches the payment ledger and needs a cadence choice not in any rule.
- REG-S1132: Same scheduler step as S1221; unclear whether the record or the timer change is wanted.

Note: done_when on most rows still says "two independent audits"; since 22 Dec one PASS on the exact head is the rule.
