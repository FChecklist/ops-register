# Live deploy: Moneypenny 0.5.1 then console 0.4.13 + 0.4.14 (6 Dec 2026), owner-approved

## Moneypenny 0.5.1
- PR moneypenny#10 head 3571c64366c2313b5459cba4b7374a06d08efb08 (unchanged; fresh clone C:\ct\dep-mnp051, autocrlf false, HEAD verified). Audits mnp-051-A PASS, mnp-051-B2 PASS.
- Live before: Worker version 2ef05323-becb-4206-a1d5-5da6d9df5039 (0.5.0, 100%); rollback d4cfe90a-4041-4d91-884c-1c58b0793c71. After: Worker version d72fc8e2-bf20-4525-94e3-0111ea2ed452 (message "0.5.1 3571c64"), deployed 12:36 UTC = 18:06 IST. New rollback id = 2ef05323-becb-4206-a1d5-5da6d9df5039.
- Tests before deploy: 30 files, each with node --test, 0 fail.
- Live checks: /health before and after identical (ok false only for stale FX since 4 Dec; db true; rail ok true), on workers.dev and on moneypenny.corporatetambola.com; unsigned POST /v1/game_pay/start = 401 unsigned; GET quote unsigned 401.
- US$ / INR start on live, before AND after: NOT TESTED. /v1/game_pay/start needs a request signed with the console's key, and the console's pay-link start needs a link made by a signed-in organizer (needs the owner's e-mail sign-in code). No AI may use those, so no start (US$ or INR) was possible. Closest no-money proof: console -> Moneypenny signed call with a made-up pay link answered 404 bad_link (a mapped Moneypenny answer, not 503) before the console deploy and after.
- Not rolled back: no check regressed.

## Console 0.4.13 + 0.4.14 (clubbed)
- PR 25 head d8cf75be21fe15d88aed1785c4e1b03a8ce57e3c (ancestor of PR 26 head, verified). PR 26 head 4d7644162cb991ec59b021d312f903d977c477f4 unchanged. Fresh clone C:\ct\dep-console-0414, autocrlf false.
- Live before: 0.4.12, Pages deploy 8a5b4cf6-ecea-4ac3-84b7-c54b2ef8c4e2 (e8bd4dd); rollback of that = 0b7e2328.
- Stamp commit ae6e803a4227 (releases.json one line) pushed to release/0.4.14; build --env live; check-dist --deploy ok; tests 97 files each alone, 0 fail.
- New deploy: c74efaba-ab1d-4f3a-9b0b-1bfd8235e269 (Production, main), 12:40 UTC = 18:10 IST. Rollback id: 8a5b4cf6-ecea-4ac3-84b7-c54b2ef8c4e2.
- Live checks PASS: /version.json 0.4.14 env live commit ae6e803a4227; / /changes /auth/me 200; pay-link.html 308 (redirect, as served); pay-link.js carries the paid===true gate (3 hits); billing.js carries "only in the currency it was paid in"; CSP, x-frame-options DENY, nosniff present, razorpay in headers 0; POST /pay/link signed out 401 sign_in; POST /pay/link/start bad token 404 bad_link; sw.js console-shell-v6 (was v4: cache bumped); Moneypenny /health unchanged after the console deploy.
- Not verified: any signed-in screen, any real start/payment (none made).

## Known open item R25 (US$ start 503 in the replica)
Pre-existing, not changed by these deploys. Likely cause from code (not proven live): the console shows "Payment is not available just now" (503 busy) when Moneypenny returns ANY error code it does not map, or an order with no payframe key/order_id (functions/_lib/pay-core.ts softError default + frameOf). In the replica, the Razorpay stand-in or the IT Services rail declining a USD order is the probable source; on live, a real Razorpay account without international (USD) payments enabled would give the same symptom. Needs the actual Moneypenny error for /v1/game_pay/start currency USD: ask the owner for one signed-in US$ start attempt on live (no payment) and read Moneypenny logs with wrangler tail at that moment.
