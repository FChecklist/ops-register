# R2 design: Games single console login and payment chain (draft, 11 Dec 2026). Payments stay OFF.

## Today (from code, checked 11 Dec)
- Games: Home, Bingo, Housie, Lucky Draw, console are separate repos and separate Pages projects (corporate-home, corporate-bingo, corporate-tambola, corporate-luckydraw, corporate-console).
- Each game has its own console key (per game). The console is the organizer screen; home links into it. No single account across modules.
- Payments: switched OFF on every game (PAY_VIA_CONSOLE and payment switches). Old pay routes answer 410 (Bingo checked).
- Money chain target: console -> Moneypenny Credits -> IT Services by Rajat Agarwal -> Razorpay. Moneypenny exists as its own product (last live 0.5.4).

## Target (owner's objective)
- One console sign-in for all games: an account per organizer, with a list of the games it owns.
- Each game reads the account from the console; no game keeps a separate login store.
- The console shows the Moneypenny Credits balance. Buying credits starts there. Moneypenny sends the order to IT Services, the only payee that opens Razorpay.
- Spending credits deducts once; failed or replayed payments add nothing; server decides the price.

## Steps (R2, Games first)
1. Map every game's sign-in path and key (evidence list, no code). Owner: confirm the single-account model.
2. Design the account link: organizer account -> game ids (server-side table or existing console key table). Owner: approve any new table.
3. Console balance display (read only, from Moneypenny; no purchase yet).
4. Purchase path: console -> Moneypenny -> IT Services -> Razorpay, test mode only, with replay and signature tests. Owner: approve test keys and test payments.
5. One real low-value payment by the owner (the only switch to ON). Owner decision.
6. Switch payments on per game only after step 5 passes.

## Owner decisions needed
- The single-account model (step 1-2).
- Any new database table (step 2) and any live write.
- Test keys and the one real payment (steps 4-5).
- Payment switches stay OFF until then (owner rule).

## Not done in this draft
No code, no table, no key, no payment, no deploy.
