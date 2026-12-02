# STATE: shared platform (Moneypenny Credits, Moneypenny Chat, Partner Circle, API Hub, IT Services + central ledger), 2 Dec 2026

Read-only check. Status words: Built / Audited / Live / Proven. Live means answering on the internet; Proven means a real user journey was walked with evidence. **Nothing in this note is Proven.** Every claim carries its evidence; "unchecked" says why.
Owner rule (26 Nov, memory moneypenny-common-chat-and-wallet): one chat engine (Moneypenny Chat) and one wallet (Moneypenny Credits) for all products, by API only; money chain: product/console then Moneypenny then IT Services by Rajat Agarwal then Razorpay.

## 0 One-glance table
| Piece | Built | Audited | Live | Integrated in a product | Proven | Main blocker |
|---|---|---|---|---|---|---|
| Moneypenny Credits | yes, master 0.2.0 | yes (PR7 2x PASS, 27 Nov; 19 rounds before) | yes but old build 0.1.0 (19-20 Nov), health NOT ok | console code built, flag OFF | no | payment rail not set, no FX rate, 0.2.0 + game-pay branch + payee branch not deployed |
| Moneypenny Chat v1 (Q&A bot) | yes | yes (2 PASS, 20 Nov) | worker alive, DARK | embedded nowhere | no | no embed on any page, owner go |
| Moneypenny Chat v2 (help/idea/stuck, tickets) | yes, branch 0.4.6 | no PASS on 0.4.6 recorded | no | no | no | PR1 open, never on main, no deploy |
| Partner Circle | yes, 1.0.7 on a feature branch | cloud audits not clean (see 3) | **no** | none | no | not deployed, no address |
| API Hub | yes (static site) | 4 audit rounds | yes, **9 products**, status Testing | Moneypenny, IT Services, Monopoly manifests NOT live | no | upload newer build, owner decisions |
| IT Services + central ledger | yes | yes (merge 704dc75 PASS) | yes | Games, DPDP, Coach (old host) | real payments: unchecked | allow-list/site codes gaps, invoices none |

## 1 MONEYPENNY CREDITS (the one wallet)
### 1.1 What it is and where
Credit ledger service (100 credits = US$1; hash-chained, buckets bought/bonus/commission, holds, spend, refunds, FX with 5 percent margin, AI-ready signed API). Cloudflare Worker `moneypenny` + SQLite Durable Object. Repo FChecklist/moneypenny (public, default branch master). Live address https://moneypenny.corporatetambola.com (registry code MNP).
| Item | Evidence |
|---|---|
| Live health 2 Dec | GET /health 200 `{"ok":false,"db":true,"rail":{"ok":false},"fx":{"state":"none","as_of":null}}`: database ok, **payment rail not ok, no exchange rate at all** |
| All other live routes | 401 "Signed headers are missing" (version.json too: version is not publicly readable) |
| Live code | Cloudflare account: Worker `moneypenny` last modified 2026-11-20 12:29 UTC (created 19 Nov). So live = the 19-20 Nov build (STATE.md: code 65b86c8, version 0.1.0, rollback ids 8f26e747-dfa9-4251-928f-5fa17f1701e5 and current 5d8ac727-536d-4174-9fa3-52fe6dd96b06) |
| master (GitHub) | version 0.2.0 (PR7 merged 27 Nov: real FX sources er-api + fawaz, 24 h max age, INR refused on stub rate). CHANGELOG says "not deployed" |
| Open PRs | #3 payee registry (open), #6 "Mark 139" (open), #2 go-live prep 0.3.0 (draft), #1 version files (draft) |

### 1.2 COMPLETED
- Built and audited: 19 independent audit rounds, rounds 16 and 17 PASS (STATE.md); first deploy 19 Nov after audit; live smoke incl. rollback-on-throw; one test purchase (1000 test credits) in live ledger; purchase and AI keys revoked after smoke (STATE.md).
- Per-game credit chain: Moneypenny ea2469c PASS (AUDIT-gamepay-A 20 Nov, 323 tests; AUDIT-gamepay-B: Moneypenny PASS, console FAIL then).
- PR7 (0.2.0, head cd3218b) 2 independent audits PASS 27 Nov (AUDIT-moneypenny-pr7-a1/a2), 304/304 tests; merged to master.
- API contract: contract/v1/openapi.json, API.md (signed headers x-mnp-key/timestamp/nonce/signature, Idempotency-Key, five key types read/api/purchase/admin/ai_read).

### 1.3 API contract (summary, API.md)
Signed HMAC-SHA256 on every call. `GET /v1/balance?email=`, `GET /v1/quote?credits=&currency=`, `GET /v1/catalogue?product=`, `POST /v1/spend/reserve_item`, `/spend/reserve|capture|release`, `POST /v1/buy_credits`, `POST /v1/rail/confirm`, `POST /v1/credit_purchase` (IT Services only, purchase key), `POST /v1/credit` (bonus), `POST /v1/event` (commission/earn), `POST /v1/refund`, `GET /v1/history`, `POST /v1/convert_request` (records only, OFF, no payout ever), admin routes, signed owner `/v1/setup`. Open: `GET /health`.
Game-pay routes (`/v1/game_pay/quote|start|confirm|status|link`) exist only on branch `claude/game-pay-chain-085185` (commit ea2469c; compare to master: diverged, 6 ahead, 2 behind; adds src/gamepay.js, src/itservices-rail.js, migration 0005). **Not merged, not deployed.** Payee gateway (IT Services as payee, flags dark) is on PR3/PR5 branches, also not in master. Master also carries `packages/console-wallet` and `packages/widget` (balance widget).

### 1.4 PENDING / BROKEN (faults first)
| # | Severity | Fault | Evidence |
|---|---|---|---|
| M1 | **High** | Live health `ok:false`: rail not ok and no FX rate. **INR purchases are refused; no real money can enter** | live /health 2 Dec |
| M2 | **High** | The game-pay chain (what the console calls) is on an unmerged branch; live Moneypenny has none of it. Needs merge, re-audit (money code needs 2 independent audits), deploy, `MNP_STATUS_OPTIONAL` and Hub status URL set | gh compare master...claude/game-pay-chain; STATE.md |
| M3 | High | Nothing in the Worker refreshes FX rates (no cron); `scripts/fx.js refresh` must be run or a scheduled handler added | KNOWLEDGE.md |
| M4 | Medium | PR7 follow-ups open: audit 1 two Medium + three Low, audit 2 four Medium + three Low | pending.csv |
| M5 | Medium | Known limits: rail call inside buy_credits transaction, no webhook sender, name-based webhook address check | STATE.md |
| M6 | Medium | Trademark risk on the name "Moneypenny" (Callitech/Bond marks) flagged; owner chose to proceed; agent opinion needed before public launch | memory moneypenny-and-monopoly-products |
| M7 | Low | Local clone C:\ct\moneypenny is stale (HEAD 9c1dc5f, 20 Nov, no 0.2.0) | git log vs GitHub |

### 1.5 RELEASE to-do
1 Merge game-pay + payee branches into master (builder), 2 independent audits PASS (auditors), 3 fix PR7 follow-ups, 4 add FX scheduler, 5 deploy dark with rollback id recorded (BOSS, owner yes because it is money), 6 live health must show rail ok and fx fresh, 7 Rs 1 and US$ 1 test purchases (owner, G2).

### 1.6 COMMERCIAL to-do
Set a real rail to IT Services (purchase key), real FX source live, packs (`inr_packs`) and prices approved (G3), terms page (`terms_url`; MONEYPENNY-TERMS-2026-11-17), invoice/CA questions (G4), refund and chargeback handling proven, PayPal for international undecided. Flags off today: console `PAY_VIA_MONEYPENNY`, games `PAY_VIA_CONSOLE`, Moneypenny `conversion` (OFF), Partner Circle `MNP_COMMISSION_ENABLED`, payee gateway flags (two, dark).

### 1.7 Integration
| Product | Charges credits through Moneypenny? |
|---|---|
| Games (console) | **Built, switched off.** console 0.4.3 live: `/pay/quote` and `/pay/pay` answer 503 "not_open" (checked live). Code `functions/_lib/pay-core.ts`, flag `PAY_VIA_MONEYPENNY` OFF; also needs Moneypenny game_pay deployed (M2) |
| Housie / Bingo / Lucky Draw (games) | pay via console flag `PAY_VIA_CONSOLE` OFF (products.csv; Housie 1.16.0, Bingo 1.7.0, Lucky Draw 1.5.5 live) |
| Townhall | code pays through IT Services central ledger (docs/payments/PAYMENTS-VIA-IT-SERVICES.md), not Moneypenny; site not registered (SQL 0013 not applied) |
| Veridian / DPDP | pays via IT Services (memory dpdp-payment-live-v25: no real payment yet); not Moneypenny (unchecked in code) |
| RajatSir | central order via IT Services, not credits; payment hidden |
| PROJEXA | no payment evidence found (unchecked) |
Proven: none.

## 2 MONEYPENNY CHAT (the one chat engine)
Two builds exist and both must be told apart (the earlier "not evidenced" was wrong).
### 2.1 v1: Q&A help bot with journey recording
- Where: marketing-ledger/moneypenny-chat (README, LOG.md) and Worker live DARK: https://moneypenny-chat.raajat-agarwal.workers.dev (GET answers 405 `{"error":"method"}`: alive). Cloudflare account: Worker `moneypenny-chat` created and last modified 20 Nov 2026.
- Built 19 Nov: 65 KB entries, Layer 1 matcher (top-3 right 92.9 percent on 255 questions, 30 off-topic: 0 answered), Layer 2 AI proxy OFF, consent-gated recording, embed loader `embed/mpc-embed.js` (flag off), nine site ids.
- Audited: 9 FAIL rounds then deployed "audited 0cec061, two PASS" (PRIORITY-CHECKLIST 19 Nov, 28: "deployed DARK 20 Nov; not embedded in any product yet").
- Open: Layer 2 stays off; D1 id and report token exist (not printed here).
### 2.2 v2: Moneypenny Chat "Need help / Suggest / Stuck: tell where"
- Repo FChecklist/moneypenny-chat (public). `main` holds only the initial README. Code lives on branch `cloud/chat-fixes-7-2026-11-25` / PR1 (open, 124 files, version 0.4.6, 426 tests in 37 files). PR2 (0.4.2) merged into PR1's branch 25 Nov.
- KNOWLEDGE.md: 15 real-browser tests passed on 0.4.2/0.4.3; **not rerun on 0.4.4 to 0.4.6**. Not proven: wrangler deploy, Durable Object, D1, R2, Cloudflare Access, mail, Firefox/Safari/phones.
- docs/DECISIONS I1-I13: spec's recommended answers, "owner to confirm". Git history scan is red (fake sample numbers in two old commits).
- No PASS audit pair recorded for 0.4.6. Money flag OFF.
### 2.3 Is chat on the live pages? **No.** Checked 2 Dec: home, console, housie, bingo, luckydraw, tictactoe, snakes, luck, townhall-records.com, dpdp.veridian-aios.com, startup.rajatsir.com, projects.projexa-ai.com: no chat script; `/mpc/widget.js` is 404 on all six corporatetambola hosts. (home mentions "Moneypenny" in a comment only; PROJEXA "wallet" word is unrelated.)
### 2.4 To-do
Release: pick which build is THE chat (owner/BOSS: v2 is the newer spec; v1 is the deployed one), merge to main, 2 audits on the exact head, re-run browser tests, deploy per instance, apply the one-line embed per product (each product's builder), smoke per page. Commercial: Terms link per instance, retention values (I3), screenshots policy on voter lists (I8), team address, who answers tickets, rate limits, no personal data to the model.

## 3 PARTNER CIRCLE
- Repo FChecklist/partner-circle (default main; feature branch `feat/partner-circle-v1`, PR1 **open**, never merged). Version **1.0.7** on that branch (PR2 merged into it 25 Nov); local clone C:\ct\partner-circle is at 1.0.6.
- Built: links, codes, click/lead/sale attribution, hash-chained commission ledger, payout approval, signed site API, front door to Moneypenny and Monopoly, degraded mode. 126/126 local tests at 21 Nov.
- Audited: five local passes and four cloud audits, "none clean yet" (docs/STATE.md); 1.0.7 recheck PR2 merged 25 Nov (audit file: unchecked).
- Live: **no** (STATE.md "nothing deployed"; partner-circle.pages.dev and guessed corporatetambola subdomains do not resolve; registry code PCR has no address).
- Switches: `PAYOUT_MODE` unset = mock (nothing real paid), `MNP_COMMISSION_ENABLED` off, `ALLOW_OWNER_VOUCH` emergency. Direct RazorpayX code exists and breaks the one-gateway rule if switched on (KNOWLEDGE.md).
- Integration: registered in API Hub (15 functions, Testing, "not deployed"); not wired to any live product. Open: PR3 "Mark 139" open; owner decisions v3 (memory partner-circle-payout-policy, voter-list-test-mailbox...).
- Release to-do: merge PR1, two clean audits, version-note repair, deploy to Cloudflare Pages (owner go), site keys for each product. Commercial: payout policy, KYC/TDS, terms/privacy (built), grievance contact (done 1.0.4), address.

## 4 API HUB (and games AI gateway)
- Repo FChecklist/api-hub. Live static site https://veridian-api-hub.pages.dev (200). status.json: hub mode "on"; **9 products, all "Testing"**: bingo, compliance, dpdp, luckbychance, partner, projexa, snakesladders, tambola, tictactoe, plus planned entry voterlist. llms.txt 40 KB, openapi.json 1.6 MB, mcp-tools.json 293 KB all 200.
- **Not live on the Hub**: Moneypenny (13 functions), IT Services (3), Monopoly (15), Lucky Draw, Housie page name, console, RajatSir, Townhall (planned only). `/products/moneypenny` and `/products/itservices` serve the generic Hub page (no product page).
- Newest work is branch `suite-wiring-moneypenny-monopoly` (ca44a48, 19 Nov, pushed, not merged) = Moneypenny/Monopoly/IT Services manifests, Suite wiring page, contract check; README says live copy is the build of 241c894 and later commits are not live until rebuilt and uploaded by hand.
- Audits: rounds 2 to 4 files in marketing-ledger/api-hub (HUB-ROUND2/3/4-AUDIT, STEP1); api-runner audit of 98bca99 fixed in ca44a48. PR1 (version file 0.1.0) draft.
- Owner decisions still pending: portal name, second product, deploy go (memory api-hub-one-portal-plan-2026-11-14; pending.csv).
- games-ai-gateway (FChecklist/games-ai-gateway, local C:\ct\games-ai-gateway, 0.1.0, last commits 14 Nov marked "WIP (not verified)"): AI assistants organize/host a Tambola game by key; "Nothing here is deployed". Hand-over rule: AI never pays, never presses live buttons.
- Faults: A1 High, hub shows no money-chain products (Moneypenny/IT Services) until rebuilt; A2 Medium, no keys/usage/limits portal, only a static catalogue; A3 Medium, no Hub entry for RajatSir, Townhall apps, console, Lucky Draw; A4 Low, no version.json (404 returns generic page).
- Release to-do: merge suite-wiring branch, rebuild, owner uploads `dist/` (or BOSS with owner yes), re-check /status.json shows 12+ products. Commercial: who gets keys, usage limits, pricing of API use, terms.

## 5 IT SERVICES BY RAJAT AGARWAL + CENTRAL PAYMENT LEDGER
- Site https://itservices-rajat-agarwal.pages.dev (Cloudflare Pages, repo FChecklist/itservices-site; D1 `itservices-payments`). Live checks 2 Dec: /, about, contact, shipping, refund, privacy, terms, paytest all 200; /api/pay/ping 200 `{"ok":true,"service":"IT Services payments"}`; /api/pay/order|ledger|report 404 to a plain GET (key required); robots and sitemap 200; **llms.txt and version.json 404** (no version numbering; ops-register says deploy b533b4c2, audit PASS merge 704dc75 on 20 Nov).
- Central ledger A (Razorpay) / B (IT Services D1) / C (each product's own ledger); txn_id = `<SITECODE>-<payment id>`. Site codes live: TAM, BNG, TTT, SNL, LBC, LDR, DPD, COA (old coach host), ITS. **Missing: Townhall (TWN SQL 0013 never applied), console, Housie/Bingo new hosts, RajatSir new origin, PROJEXA.**
- Pay-frame allow-list live (payframe/pay.js): corporatetambola hosts incl. console and luckydraw, www/rajatsir.com, coach pages.dev, veridian-aios.com + dpdp.. + app.. . **Missing: startup.rajatsir.com, townhall-records.com, moneypenny, projexa.** Local repo on branch feat/game-id-ledger (cf8c18a) is ahead of GitHub main (2a3dd8e): live code and GitHub differ.
- Razorpay mode and any real captured payment: unchecked (no keys read, owner-only). Memory rajat-startup-coach-site: keys are LIVE, no one has paid; DPDP: no real payment yet. PayPal for international: not built (G4 owner decision).
- Faults: I1 High, no invoice/refund flow built beyond policy pages ("Invoices and refunds: none by decision", townhall doc); I2 High, allow-list/site-code gaps above block each new product; I3 Medium, GitHub main behind local deployed code; I4 Low, no version/llms.
- Release to-do: push the deployed code to GitHub via PR, add version.json + changelog, add codes and origins per product (each needs owner yes: live money site), audit, deploy. Commercial: invoicing decision, GST statement (sole proprietorship, GST not charged), refund policy matches every product's wording.

## 6 RAZORPAY / PAYPAL
No repo. Razorpay behind IT Services only. PayPal: not evidenced anywhere in code (BOSS-PROMPT names it for international; undecided). Owner-only: live keys, KYC, webhook secret.

## 7 Knowledge and versioning gaps
- products.csv still says moneypenny chat "planned; no build evidence", "live version unverified", partner circle/api hub live unverified: **wrong or stale** (see 2, 3, 4). MASTER-PLAN F1 "chat build not evidenced" is answered by this note. FINAL-2dec.md rows 9 to 14 say "not evidenced / no change recorded": update.
- Moneypenny: no public version, live build id only in STATE.md; local clone stale; STATE.md headline "nothing deployed" contradicts its own deployed section. Chat v1 lives inside marketing-ledger, v2 on an unmerged branch: no KNOWLEDGE.md on main of either chat repo. IT Services: no version file. API Hub live build not stamped. Partner Circle KNOWLEDGE.md current (1.0.6, update to 1.0.7).
- Audit files missing in ledger for: Partner Circle 1.0.7, API Hub suite-wiring, Chat v2, IT Services since 20 Nov.
- Sources: memory (moneypenny-common-chat-and-wallet, moneypenny-and-monopoly-products, partner-circle-payout-policy, api-hub-one-portal-plan, central-payment-ledger-rules), ops-register (products, releases, pending, audits, tests, FINAL-2dec, MASTER-PLAN F/G/H), marketing-ledger (moneypenny-chat README/LOG, PRIORITY-CHECKLIST 19 Nov), repos and GitHub API, Cloudflare Workers list, live curl.

## Summary table (platform as a whole)
| Piece | Release % | Commercial % |
|---|---|---|
| Moneypenny Credits | 55 | 10 |
| Moneypenny Chat | 40 | 5 |
| Partner Circle | 50 | 5 |
| API Hub | 65 | 15 |
| IT Services + ledger | 80 | 40 |

Top 5 next actions
1. Builder: merge Moneypenny game-pay + payee branches to master; two independent audits; BOSS deploys dark with rollback id (owner yes).
2. BOSS/owner: choose the one chat build (v1 deployed vs v2), merge, audit, then embed on one product first (console) and smoke it.
3. Builder: IT Services allow-list and site codes for startup.rajatsir.com, Townhall, console/new hosts; push local deployed code to GitHub; add version.json.
4. BOSS: rebuild and upload API Hub from `suite-wiring-moneypenny-monopoly` so Moneypenny and IT Services show; owner answers portal name and second product.
5. Owner: G2/G4 answers (Rs 1 and US$ test, invoicing, PayPal) so the console payment switch and Partner Circle deploy can be decided.
