# Local replica builder report, 6 Dec 2026

Where: partner laptop `C:\work\g3\replica` (README there and in `dossier/local-replica.md`). Scripts also kept on the main laptop in `C:\ct\replica-scripts`.
No customer data, no live secret, no real payment, mail, SMS, Vercel or live deploy was touched. Secrets are random test values in a git-ignored `secrets\replica.env`. No TEST_MODE flag was committed to any product repo (the replica console runs `TEST_MODE=1` from its own git-ignored `.dev.vars`).

## (b) Parts table

| Part | Repo | Live version | Commit | Port | DB / storage | What is faked |
|---|---|---|---|---|---|---|
| home | corporate-home | 2.6.4 | ce27a94d1419db72887c079ac64fd09ee0c922a4 | 9100 | none | country switch; absolute `_redirects` ignored |
| console | corporate-console | 0.4.10 | ee88e7d8f835e4ae462c754c7ec4a10f0ec42c08 | 9101 | D1 (miniflare), migrations 0001-0005 | TEST_MODE demo sign-in (code 123456), mail sink, own signing key, country switch |
| housie | corporate-tambola | 1.17.8 | 69b5a29897d35f6fd2568e0ffba086c8c123b5e8 | 9102 | D1 + empty ANALYTICS, migrations 0001-0034 | Razorpay mock, mail sink, country switch, no Turnstile, no R2 mirror |
| bingo | corporate-bingo | 1.8.4 | 9d2d2414a21b3e6e9b3a3498521dbcc0de16fba7 | 9103 | same | same |
| luckydraw | corporate-luckydraw | 1.6.5 | a893c6469047d809b64def474afd9d4f3b2cfab5 | 9104 | same | same |
| moneypenny | moneypenny | 0.5.0 | be7931623f66b05b7bcea4b4dc565930b4567340 | 9105 | node:sqlite file, migrations 0001-0007 | Node instead of Durable Object runtime; hand FX rate 92 |
| itservices (payee, backend) | itservices-site | 0.3.0 | 6aae551900441e6d06237a051174dd02bf9af584 | 9106 | D1, migrations 0001-0015 | Razorpay base URL and checkout.js to the mock |
| razorpay mock | replica only | n/a | n/a | 9107 | state.json | all of Razorpay |
| mail sink | replica only | n/a | n/a | 9108 | json files | all mail |

Every repo was taken at the live commit (branch `live` in each clone), moved to the partner by git bundle through the main laptop. To re-sync to console 0.4.12 / home 2.6.5 see "Re-sync" in the README (fetch new bundle, re-run that part's prepare script, update manifest, health check).

## (a) Start / stop / health

`scripts\start-all.cmd` (one part at a time, free-RAM check of 450 MB before each), `scripts\stop-all.cmd` (only PIDs this replica recorded), `scripts\status.cmd`, `scripts\health.cmd`. Single part: `svc.ps1 start|stop|status <part>`.

## Health-check result (6 Dec 2026, 07:26 UTC)

```
OK   home :9100        version 2.6.4 (live 2.6.4) commit ce27a94d1419
OK   console :9101     version 0.4.10 commit ee88e7d8f835
OK   housie :9102      version 1.17.8 commit 69b5a29897d3
OK   bingo :9103       version 1.8.4 commit 9d2d2414a21b
OK   luckydraw :9104   version 1.6.5 commit a893c6469047
OK   moneypenny :9105  db=true rail.ok=true fx=fresh
OK   itservices :9106  version 0.3.0 ping=true
OK   razorpay :9107    mock up
OK   mailsink :9108    up
OK   housie / bingo / luckydraw console bridge   (capabilities answer, session handoff works)
OK   chain: moneypenny -> IT Services rail
ALL OK  (13 checks)
```

## (c) Fake seed data

`scripts\seed-games.mjs`, idempotent. Fake organizers demo1/demo2/demo3 `@demo-test.invalid`. A fake US$400 Moneypenny credit for demo1 (fake payment id). For each of Housie, Bingo and Lucky Draw: draft-100, draft-250, unpaid-100 (published, payment due), paid-100, paid-250 (bought with Credits through the real console -> Moneypenny -> game chain), cancel-100, done-100 (paid, start in the past). Verified statuses from each game's own summary: "draft", "published, payment due before the start", "published and paid", "cancelled by the organizer". INR and US$ examples: size 100 is INR 2,399 / US$34, size 250 INR 3,499 / US$51.

## (d) Proof it runs

Files in `audit-reports/2026-12-06/replica-builder-shots/`:
- `proof.txt`: text of a headless-Edge run through the real console UI. The fake organizer signs in with e-mail and code on the local console, then My games (lists the draft, unpaid "Published, payment pending", "Pay now") and Billing ("To pay" three unpaid games, "Paid" list, "Your Moneypenny Credits").
- `console-billing-IN.png`, `console-billing-US.png`, `console-mygames-US.png`: screenshots.
- `housie-game-page.png`: the Housie participant page of `rep-housie-paid-100` ("JOIN THE GAME ... Corporate Housie (Tambola)").
- `proof-housie-currency.txt`, `housie-pricing-IN.png`, `housie-pricing-US.png`: the Housie /pricing page for an Indian visitor shows `tb-cur=INR` and INR 2,399 / 3,499 / 4,699 / 5,899 / 7,099 / 11,799 / 17,699 / 29,499; for a US visitor `tb-cur=USD` and US$ 34 / 51 / 67 / 84 / 101 / 169 / 253 / 421. The switch is the replica country cookie, standing in for Cloudflare.

Observations worth a human look (not fixed, replica only evidence): (1) Billing shows the Credits balance as INR 4,154 for credit of US$145 (14500 credits) and shows INR 0 against games paid by Credits, in both countries; the credit line did not change with visitor country. (2) The organizer page `zc.html` of an unpaid published game opened without an organizer key says "Published and paid". Neither was investigated further; they may be by design.

## (e) What could not be replicated, and why

1. Cloudflare IP geolocation (`cf.country`, `CF-IPCountry`): replaced by a cookie switch.
2. Turnstile / bot-check nonce: needs Cloudflare; absent.
3. Real mail and inbound mail: sink only.
4. Real Razorpay: mock plus a stand-in `checkout.js`; real TEST keys cannot be invented. Plug-in places are in the README.
5. Moneypenny's Durable Object runtime: the same source runs under Node with `node:sqlite`.
6. FX rate source, Hub `status.json` off-switch, R2 control mirror, cron Worker, ANALYTICS data.
7. Absolute-URL `_redirects` (Pages dev ignores them).
8. Hidden games (tic-tac-toe, snakes, luck-by-chance).
9. A real "game running now" run with live players was not done (big test scenarios are out of scope for this step); no fake players are loaded yet.

Notes: workerd needed the VC++ runtime DLLs copied app-local from the main laptop. RAM: about 0.5 GB free with all nine parts up, so run only the parts a test needs.
