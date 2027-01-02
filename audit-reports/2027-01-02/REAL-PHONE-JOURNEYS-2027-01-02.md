# Real-phone journey test, 2 January 2027

Device: OnePlus, Android 15, Chrome 137, 360 px page width, driven over USB. Live sites, about 11:00 to 12:10 IST.
Versions shown on screen: Housie 1.17.45, Bingo 1.13.9, Lucky Draw 1.7.25, console 0.5.19.
Organiser steps used the Chrome session that was already signed in; nothing was signed in or out. A second player was a headless browser on the laptop. Names and IDs were fake (TEST prefix); phone numbers typed were from the fictitious US 555-01xx range.
Point by point: [REAL-PHONE-POINTS-2027-01-02.csv](REAL-PHONE-POINTS-2027-01-02.csv): 10 PASS, 9 FAIL, 4 NOT TESTABLE, 30 NOT TESTED (total 53). The owner narrowed the run to whole journeys during testing, which is why many points are NOT TESTED.

## Where each journey breaks

| Journey | Result | Where it stops |
|---|---|---|
| Housie | FAIL | Organiser cannot see the waiting list (finding 2). Completed only by pressing the hidden buttons from the test tool |
| Bingo | FAIL | Player cannot join (finding 1) |
| Lucky Draw | PASS | Create, publish, two players, draw, result |
| Vastu Draw (sample drawing) | PASS | All 10 steps and the report |
| TownHall public pages | PASS (pages load) | No way to buy or register: the site says it is not open |
| DPDP public pages | PASS | Checked up to the e-mail box on the sign-in or start page; nothing typed |
| Rajat Sir | PASS (load only) | |

## Findings

1. **Critical. Bingo: a player cannot join.** Game made from the phone with the default settings, Free up to 10. Join asks only for location and ID and says no mobile number is needed, then answers "Please check the mobile number. A mobile number is needed here" (HTTP 400). There is no mobile box. Same on the phone (ID TEST01) and on the laptop (numeric ID).
2. **Critical. Housie: a waiting player cannot be let in.** The dashboard says "1 person is waiting to come in ... Open the waiting list". The button opens step 6, which shows only the game link. In the live `zc.js` the people list, including the waiting panel, sits inside a block marked hidden by owner order. Needs an owner decision: show the waiting panel again, or stop sending guests to a queue. Lucky Draw shows its own list and is not affected.
3. **Major. Console to Bingo failed on the first try** with "This link has run out" (handoff request HTTP 401). The second and third tries worked.
4. **Major. Console to Lucky Draw went to the Corporate Games home page** on the first try (seen once). Later tries reached a page that needs one more tap, "Open your game", and then worked.
5. **Major. The seven-step Housie wizard reached from the console has no free size.** Its smallest size is 100 people at Rs 2,399, even after tapping "Free up to 10 people" on the public site. The wizard button "Free up to 10 people" leads to the list of games; only "Create a new game" there (ten-step screen) gives a free size.
6. **Major. Organiser screens are slow on the phone:** "Loading..." or a blank draft for about 30 seconds.
7. **Minor. A mobile number is required to publish a free game** (Housie, Bingo, Lucky Draw).
8. **Minor. A laptop player stayed on "Many people are joining right now, Try 1 of 15"** for over 10 minutes in a 2-person Housie game. Seen once, not on the phone.
9. **Minor.** The Housie player page makes many failing requests for the public random value (404 and 425) while a game runs. TownHall pages still show the old prices (already point TH-13).

## Not tested

Sign-in by e-mail code, any payment, claims and prizes being won, own drawing upload (camera, PDF, image), print and download, e-mails received, TownHall and DPDP signed-in screens.

## Test data left behind

On the signed-in organiser account: one published Housie game and one published Bingo game for 2 January, one published Lucky Draw, and unpublished Housie drafts made during the run. Nothing was deleted; guest data is removed automatically within 24 hours.
