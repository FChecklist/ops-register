# End-to-end test with fake identities, 2 January 2027

Scripted headless browser (Edge), desktop and 390px phone sizes, separate contexts for organiser and players. Names and IDs start with TEST; e-mail addresses used only on local copies and only on reserved `.invalid` or `.example` domains. No password, code or key was typed on a live site; no payment; nothing was created on a live site. An emulated phone is not a real phone.

## 1. Where the journeys break, worst first

1. **Housie: players cannot get in.** A person who opens the game link and types an ID is told to wait for the Organizer. In step 6 the panel with the waiting list, Admit and the people list is inside a block hidden "by owner order", so the banner "3 people are waiting" leads to a screen with only the game link. The Organizer can neither admit nor upload a list. The live script file has the same hidden block. Walked on a local copy (commit c9294b9; live moved to a newer commit during the day and still has the block). The game was finished only by un-hiding the panel from the test script; after that claims, winners and the winners list worked. A Co-host route was not walked. Bingo and Lucky Draw show the panel. **Owner decision needed: un-hide the people panel.**
2. **TownHall Meetings: the meeting cannot be closed after a vote.** Secret ballot by e-mailed link works (3 of 3 voted, "Passed" on the Voting page), but the meeting's motion stays "Waiting for a result". Typed counts and the online vote are refused by the secret-voting rule. Close answers "A motion has no result yet", so minutes and signatures cannot be reached. The only way on is to withdraw the motion. Walked on a local copy with a moved test clock.
3. **TownHall Elections: count and declaration probably cannot complete.** From reading the code, not walked: the count step refuses under the same rule and the link vote writes nothing into the election records. To be confirmed by a walk.
4. **TownHall live: a new customer cannot start.** The site says it is not open; a new Organizer must be added by Townhall Records; meetings and elections are switched off.
5. **DPDP: end to end is unproven.** No break found, but the signed-in journey was not run against a real backend (live needs an e-mail code; a local backend needs Docker). The repository's browser journey passed 4 of 4 in mock mode.

Smaller, not breaking: the voter list set-up still requires a registration number (the 30 December decision says optional); the Bingo publish message for a free game still says to pay in step 8 or the game will not begin (the amount shown is 0).

## 2. What completed

| Product | Where | Result |
|---|---|---|
| Bingo | local | Sign-in code, create, publish, 3 players admitted, play, claims, winners |
| Lucky Draw | local | Create, ID list, publish, 3 join, draw, result on every phone and the Organizer screen |
| Housie | local | Create, publish, then the break above; with the workaround, play to winners |
| TownHall | local | Voter list create, enrol 3, approve, draft, frozen final list, attendance, notice, meeting opened, secret ballot |
| Vastu Draw | live | Sample and uploaded drawing to the report and print; desktop shows "made for phones" by design |
| DPDP | live public, local mock | Public pages load; mock journey 4 of 4 |
| Rajat Sir | live | Pages load; contact route is an e-mail link |

Not walked anywhere: Host and Co-host roles, report e-mails, Lucky Draw and Bingo phone-size organiser screens, payment.

## 3. Only the owner can do

1. Enter the e-mail codes for a signed-in live walk of the console, Housie, Bingo, Lucky Draw, DPDP and (when open) TownHall.
2. Make the real INR and US$ test payments and check Razorpay, credits, invoice and webhook.
3. Walk the flows on real phones (including two phones on one link and in-app browsers) and read the real e-mails.
4. Decide whether to un-hide the Housie people panel.

## 4. Result per live-test point (bucket D, 94 points)

PASS 2, FAIL 4, NOT TESTABLE 88. A local or emulated run never counts as a pass for a point that asks for a live or real-phone proof.

| Result | Points | Reason |
|---|---|---|
| FAIL | 10.2 | finding 1: Housie organiser cannot let players in (local copy of the live code). Bingo and Lucky Draw completed locally |
| FAIL | S0549 | finding 1: the Housie journey cannot be completed on the screens; 3 tickets are hidden; real phones not used |
| FAIL | S1304 | finding 1 for Housie; make, publish and play worked for Bingo and Lucky Draw locally |
| FAIL | 10.3 | findings 2 and 3 (local); live meetings and elections are switched off and the site is not open |
| PASS | 10.4 | live, emulated phone: site and privacy page load; contact is an e-mail link (no mail sent) |
| PASS | 10.5 | live, emulated phone: sample and uploaded drawing both reach the report; desktop shows the phones-only page |
| NOT TESTABLE | P1-G6, P1-G7, P1-RZP-LEGACY, S0181, S0234, S0523, S0563, S1162, S1165, S1171, S1202, S1211, S1227, S1369, S1387, S1670, S1671, S1672, S1673, S1701, S1704, S1715, S1720, S0179, S0180, S0602, S0607, S0617, S1167, S1168, S1177, S1371, S1723 | needs a real payment (owner only) |
| NOT TESTABLE | S0185, S0484, S0487, S0488, S0489, S0521, S1210, S1231, S1232, S1257, S1349, S1391, S1407, S1449, S1691, S1698, S1702, S1712, S1718 | not exercised in this run |
| NOT TESTABLE | P1-G4, S1692, S1693, S1708, RS-15, VD-15, 5.3 | needs a real phone (emulated 390px is not a real phone) |
| NOT TESTABLE | S0581, S0592, S0948, S1733 | live console needs an e-mail code; local results are in section 2 |
| NOT TESTABLE | S1674, S1676, S1678, S1680 | live sign-in needed and mode not identified; one local 1-ticket Housie game finished only with the scripted workaround |
| NOT TESTABLE | S1675, S1677, S1679, S1681 | 3 tickets is hidden on the set-up screen in the current code |
| NOT TESTABLE | S0572, S0988, S1703 | live needs the owner's sign-in. Local, emulated phones: created, published, 3 joined, drawn, result shown |
| NOT TESTABLE | DPDP-057, DPDP-083 | no test environment; the backend needs Supabase and Docker, not available here. Browser journey passed 4 of 4 locally in mock mode only |
| NOT TESTABLE | S1684, S1686 | host calling from a phone in modes 3 and 4 not exercised |
| NOT TESTABLE | S1706, S1707 | needs two real phones; 3 separate emulated phones opened one link and joined |
| NOT TESTABLE | P1-G10, S1169 | needs live payments, owner codes and real browsers |
| NOT TESTABLE | 10.1 | live signed-in screens need an e-mail code; public pages load; local mock journey 4 of 4 |
| NOT TESTABLE | DPDP-095 | live walk needs an e-mail link or code (owner) |
| NOT TESTABLE | S0030 | no test (UAT) console; e-mail code sign-in worked on the local copy |
| NOT TESTABLE | S1308 | not judged; measured locally: Housie about 18 minutes of calling, Bingo about 15, at 12 seconds a number |
| NOT TESTABLE | S1699 | needs a 100-player game and a real e-mail |
| NOT TESTABLE | S1710 | late joiners saw 'you play from your first number'; the 90 second rule was not measured |
