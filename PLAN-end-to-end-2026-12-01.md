# Plan of action to make every product work end to end (1 Dec 2026)

Based on three separate read-only audits run on 1 Dec: code and history (GitHub), live sites (outside-in), written records and owner orders. Nothing was signed in, booked or paid in any audit.

## Lucky Draw: it was completed
- Completed with its own sign-in and checkout: commit d040396 (5 Nov, release 1.4.0), live 5 to 20 Nov; recorded 99.15% test claim on 9 Nov.
- 20 Nov: commit f6b44dc set CONSOLE_ONLY=true (login to home, checkout to console; old code kept behind the switch). The console chain was never switched on (no console keys, pay via console off, payment closed).
- Result: a new organizer cannot create a draw. Audit 1 read the live database: 764 draw setups, 752 drawn, 4 payment rows, 0 paid, 0 invoices.
- Bingo and Housie still use their own sign-in and checkout.

## Steps
1. Lucky Draw (needs owner yes): turn CONSOLE_ONLY off in the existing 1.5.3 code, turn on the free try, remove "Coming soon" (home PR 15 exists), same change in the shared games bar. No rebuild. About 1 day with audits.
2. Games, all three: fix "Try a free game" on home; one price list on home, console and games (three lists exist); USD wording for the USA; port the Housie ticket fixes to console; walk create, join, play, result, e-mail, invoice with owner codes; one real INR and one real USD payment by the owner.
3. Console chain (later, all games together): console keys, PAY_VIA_CONSOLE, Moneypenny game_pay (built, not deployed), console USD fix (currency is hard-coded INR).
4. Townhall: US wording and USD in voter-list (PRICE_USD declared but unused); switch on meetings and elections in the same app; deploy attendance (built, not deployed; no pricing, payment, terms or erase route yet); DNS for attendance, meetings, elections; self-serve organizer sign-up; payment and invoice. About 5 to 8 working days.
5. DPDP: fix canonical and sitemap addresses; remove the public payment-test link; compare 7 open PRs; owner proves one real payment.
6. Startup consulting: one offer only (Rs 1972 call, or Rs 19,999); online payment (checkout code exists); USD outside India; accept non-Indian numbers.
7. PROJEXA: owner to say what it sells. Today it is construction project software. Public privacy and terms pages are missing; token pages need noindex.

## Rule fault to correct
The recorded rule asks for two audit PASSes on the exact commit before deploy. The releases of 1 Dec had one PASS each. From now on: two.

## Owner decisions
1. Lucky Draw own login and payment back on (reverses the 20 Nov console-only rule).
2. projects.projexa-ai.com: keep construction software, or change to startup consulting.
3. Housie market: USA (new list) or India (earlier order; live pages say India).
4. Which price list for games; whether Townhall USD prices are final.
5. Startup offer: Rs 1972 plus fees, or Rs 19,999.

## Owner actions
E-mail codes for signed-in tests; real INR and USD test payments; rotate the exposed Townhall payment key; Razorpay international and webhook checks.
