# Corporate Games LOCAL REPLICA (partner laptop, `C:\work\g3\replica`)

A faithful local copy of the whole suite at the exact LIVE released commits, for dev and test. Built 6 Dec 2026.
Nothing here is real: no customer data, no live secrets, no real payment, no real e-mail, no Vercel, no live deploy. Nothing leaves the machine.

## Parts (fixed ports)

| Part | Repo | Live version | Commit (full sha at the live release) | Local port | Database / storage | What is faked |
|---|---|---|---|---|---|---|
| home | FChecklist/corporate-home | 2.6.4 | ce27a94d1419db72887c079ac64fd09ee0c922a4 | 9100 | none (static + Pages Functions) | visitor country (cookie switch); absolute-URL `_redirects` ignored by Pages dev |
| console | FChecklist/corporate-console | 0.4.10 | ee88e7d8f835e4ae462c754c7ec4a10f0ec42c08 | 9101 | D1 `DB` (miniflare), migrations 0001-0005 | `TEST_MODE=1` demo sign-in (code 123456, no mail), mail to sink, own Ed25519 signing key, country switch |
| housie (Tambola) | FChecklist/corporate-tambola | 1.17.8 | 69b5a29897d35f6fd2568e0ffba086c8c123b5e8 | 9102 | D1 `DB` + empty `ANALYTICS` (miniflare), migrations 0001-0034 | Razorpay mock, mail sink, country switch, console public key, no Turnstile/bot nonce, no R2 control mirror |
| bingo | FChecklist/corporate-bingo | 1.8.4 | 9d2d2414a21b3e6e9b3a3498521dbcc0de16fba7 | 9103 | same as housie | same as housie |
| luckydraw | FChecklist/corporate-luckydraw | 1.6.5 | a893c6469047d809b64def474afd9d4f3b2cfab5 | 9104 | same as housie | same as housie |
| moneypenny | FChecklist/moneypenny | 0.5.0 | be7931623f66b05b7bcea4b4dc565930b4567340 | 9105 | SQLite file via `node:sqlite` (live: Durable Object SQLite), same migrations 0001-0007 | run by Node, not workerd (no Durable Object runtime); FX rate set by hand (US$1 = INR 92); Hub off-switch always on |
| itservices (payee step, backend only) | FChecklist/itservices-site | 0.3.0 | 6aae551900441e6d06237a051174dd02bf9af584 | 9106 | D1 `DB`, migrations 0001-0015 | Razorpay base URL -> mock; Razorpay `checkout.js` -> local stand-in; test site key / purchase key |
| razorpay mock | replica only | n/a | n/a | 9107 | `data/razorpay/state.json` | all of Razorpay (orders, payments, capture, refund, HMAC webhook) |
| mail sink | replica only | n/a | n/a | 9108 | `data/mail/*.json` | all outgoing mail (Resend API shape); `GET /outbox` shows what would have been sent |

Hidden games (tic-tac-toe, snakes, luck-by-chance) are NOT replicated; their console entries point to dummy ports 9111-9113.

Each repo is cloned from a git bundle at branch `live` (= the live commit above) into `src\<repo>`, then copied to `run\<repo>` with the replica patches. `src\` stays pristine.

## Daily use (run on the partner laptop)

    scripts\start-all.cmd     starts every part ONE AT A TIME (each start checks free RAM >= 450 MB first), then runs the health check
    scripts\status.cmd        UP / down per port
    scripts\health.cmd        OK / FAIL per part, version+commit vs live, game bridge, payment rail (exit 1 on any FAIL)
    scripts\stop-all.cmd      stops only the process trees this replica started (pids\*.pid); never by image name
    powershell -ExecutionPolicy Bypass -File scripts\svc.ps1 start|stop|status <part>     one part

Processes are started through WMI so they survive an ssh logout. RAM is tight: with all 9 parts up, free RAM on the partner is about 0.5 GB.
Run the parts you need (e.g. mailsink, razorpay, moneypenny, itservices, console, housie) and stop the rest.

## First-time setup order (already done; repeat on a new machine)

1. `node scripts\gen-secrets.mjs` (random TEST secrets into `secrets\replica.env`, git-ignored; existing values are kept)
2. clone from bundles into `src\`; `prepare-console.mjs`, `prepare-moneypenny.mjs`, `prepare-home.mjs`, `prepare-game.mjs housie|bingo|luckydraw`; IT Services is built on the main laptop (needs Python) by `prepare-itservices-main.mjs` and copied as `itservices-run.tar`
3. start `mailsink`, `razorpay`, `moneypenny`; with itservices and console DOWN run `node scripts\seed-chain.mjs` (Moneypenny tenant + keys + rate + price list + `/pay/event` webhook, IT Services schema and site row); then start everything
4. `node scripts\seed-games.mjs` (fake games and credit), `node scripts\health.mjs`

## Fake data (`seed-games.mjs`, idempotent)

- Fake organizers `demo1@demo-test.invalid` (main), `demo2@`, `demo3@` (sign-in code `123456`, console TEST_MODE only).
- Moneypenny: a fake US$400 purchase credited to demo1 (payment id `replica_fake_pay_0001`); balance falls as games are bought.
- For each of Housie, Bingo, Lucky Draw: `rep-<game>-draft-100`, `draft-250`, `unpaid-100` (published, payment due), `paid-100`, `paid-250` (bought with Moneypenny Credits through the real console `/pay/buy` -> Moneypenny -> game chain), `cancel-100` (cancelled by the organizer), `done-100` (paid, start moved 2 days into the past). Sizes 100 and 250 show INR 2,399 / 3,499 and US$34 / 51.
- Fake players: no phone numbers or e-mails of real people exist anywhere; add fake players by the console Participants card or the scenario runner later.
- Local D1 edits (cancel / past start / published marker) are the only places the seeder bypasses the API; each is a plain UPDATE/INSERT on the local file.

## Switches (replica only, never committed to a product repo)

- Visitor country: open `http://localhost:<port>/__replica/country?c=IN|US|GB|AE` (sets cookie `replica_country`); default `IN`. Stands in for Cloudflare's `cf.country` / `CF-IPCountry`.
- Console sign-in: `TEST_MODE=1` in `run\console\.dev.vars` (replica only).
- Sign-in rate limiter: scripts call `lib\reset-limits.mjs`, which empties the console's local `rate` table. The real limiter stays on in the console.
- Where real Razorpay TEST keys would plug in: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` in `run\itservices\.dev.vars` and `RAZORPAY_BASE_URL` in `run\itservices\wrangler.toml` `[vars]` (remove it to use the real Razorpay API); also the `checkout.js` origin in the payframe.

## FAKES (honest list)

1. Visitor country: cookie switch instead of Cloudflare IP geolocation.
2. Bot check / Turnstile / nonce: not present.
3. Mail: local sink; nothing is sent, nothing is received (no inbound webhooks).
4. Razorpay: a mock with the same order/payment/refund/webhook shapes; `checkout.js` is a stand-in that always "pays" with a button.
5. Moneypenny: same source and migrations, but SQLite via `node:sqlite` under Node instead of a Durable Object under workerd.
6. FX rate: set by hand to 92; no live rate source.
7. Hub `status.json` off-switch, R2 control mirror, cron Worker, ANALYTICS data: not replicated (ANALYTICS D1 exists but is empty).
8. `_redirects` rules with absolute URLs: ignored by Pages dev.
9. workerd needs the VC++ runtime DLLs; copied app-local into `tools\node_modules\@cloudflare\workerd-windows-64\bin\` from the main laptop.
10. Hidden games and their ports 9111-9113.
11. **Random beacon stand-in (replica only, port 9109).** The games take their call numbers from the public drand "quicknet" beacon (`api.drand.sh` and mirrors), which is unreachable with no internet. `scripts\beacon-stub.mjs` answers `GET /<chain>/public/<round|latest>` in drand's JSON shape (`round`, `randomness`, `signature`), on the real 3-second round clock, signed with a fixed, public TEST key (`scripts\libbeacon-key.mjs`, seed text inside), so every run draws the same numbers for the same round. `prepare-game.mjs` rewrites the mirror addresses and drand's public key to the stand-in's ONLY inside `run\corporate-*` (the BLS signature check in the page still runs, against the test chain). Product repos are never touched. Start it with `svc.ps1 start beacon` before game-play tests (R32-R34, R44-R47); `health.cmd` lists it as a note. Re-run `prepare-game.mjs housie|bingo|luckydraw` once to apply it.
12. **Signed-in Home bar (replica only).** The console answers Home's "am I signed in?" question (`/api/me`) only for https origins on corporatetambola.com; `prepare-console.mjs` also lets the replica's own `http://localhost:<port>` origins ask, in the run copy only, so the Home top-bar "Open Console" button can be seen here.
13. **Payment frame "ready" origin (replica only).** The IT Services payment frame tells only a fixed list of live origins that it is ready (plus localhost:8787/3000); the replica console is `http://localhost:9101`, so without this patch the console never sends the order and the payment window stays empty. `prepare-itservices-main.mjs` adds the console origin to that list in the replica build only.

## Re-sync to a newer release (console 0.4.12, home 2.6.5, ...)

1. Main laptop: `git -C C:\ct\replica-src\<repo> fetch` the new live commit, `git branch -f live <sha>`, `git bundle create C:\ct\replica-bundles\<repo>.bundle live`.
2. `scp` the bundle to `C:\work\g3\replica\bundles`, then on the partner: `git -C src\<repo> fetch bundles\<repo>.bundle live:live -f`.
3. Stop that part (`svc.ps1 stop <part>`), re-run its `prepare-*.mjs` (rebuilds `run\<repo>`; the data folder `data\<part>` is kept and any new migration is applied by the game prepares only on a fresh data folder: for an existing database apply the new `migrations\*.sql` by `wr.cmd d1 execute DB --local --persist-to data\<part> --file=...`).
4. If the console or IT Services `.dev.vars` were regenerated, re-run `seed-chain.mjs` with those two stopped.
5. Update `scripts\lib\manifest.json` (live version + commit), start the part, run `health.cmd`.

## Proof (6 Dec 2026)

`scripts\proof.mjs` and `scripts\proof2.mjs` drive headless Edge (playwright-core): sign in as the fake organizer through the real console sign-in screen, My games and Billing, a Housie game page, and the Housie pricing page for an Indian visitor (`tb-cur=INR`, INR 2,399 ... 29,499) and a US visitor (`tb-cur=USD`, US$34 ... 421). Output in `shots\`.
