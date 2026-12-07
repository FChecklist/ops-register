# Moneypenny, the credits wallet (worker "moneypenny", moneypenny.corporatetambola.com) dossier (written 2 Dec 2026; update in place after every release)

Plain English. Status words: Built, Audited, Live, Proven. "unchecked" means I did not look at it live today. The chat side is in moneypenny-chat.md.

## 1. Identity

- Name: Moneypenny. The one common Credits wallet and ledger for all products and websites (owner, 26 Nov: one chat engine and one wallet for everything, by API). 100 credits = US$1.
- Registry code: MNP.
- Repo: FChecklist/moneypenny (branch master, 46 commits, no tags). Local clones: C:\ct\moneypenny and C:\ct\docs3\moneypenny.
- Hosting: Cloudflare Worker named "moneypenny" with a SQLite Durable Object called MoneypennyDO. Custom domain: moneypenny.corporatetambola.com. Vercel is locked; not used.
- Secret NAME: MNP_MASTER_SECRET (value never written; set in the Worker settings; where else it is kept: unchecked). Plain variable: MNP_STATUS_OPTIONAL=1.
- Cloudflare token for deploys: location: C:\ct\ct\.env.local variable CLOUDFLARE_API_TOKEN.

## 2. Now (2 Dec 2026)

- Live code: version 0.1.0 (Built, Audited, Live). Live /health says ok:false because the payment rail is not set and there is no FX (exchange) rate. So Moneypenny runs but cannot sell credits yet.
- Current live deploy 5d8ac727-536d-4174-9fa3-52fe6dd96b06 (this one added MNP_MASTER_SECRET). Previous deploy, the rollback: 8f26e747-dfa9-4251-928f-5fa17f1701e5.
- 0.2.0 (27 Nov): Built and Audited (PR7 merged, merge 3f09172, code cd3218b), NOT deployed. I did not confirm which version number the live worker reports (unchecked).
- Money switch is OFF by owner decision. Nothing real is paid through Moneypenny yet. Proven live journey: no.
- Open pull requests (from the state notes; I could not re-list them by API because the network call timed out): #3 payee, #6 Mark 139, #2 draft, #1 draft. Unmerged branches: claude/game-pay-chain-085185 (ea2469c), cloud/payee-*, local/payee-f10-f13, feat/price-block-fx, p1/mark-139.

## 3. Version history

| Version | Date | What | Commit | Deploy |
|---|---|---|---|---|
| 0.1.0 | 19 Nov live (first build 17 Nov, ec68fd0; audit rounds 1 to 19; wallet module 19 and 20 Nov) | Hash-chained credits ledger, signed API, five key types, wallet | 65b86c8 | 5d8ac727 live now (rollback 8f26e747) |
| 0.2.0 | 27 Nov | Real exchange-rate sources (Exchange Rate API with fawaz fallback), rate max age 24 hours (was 72), INR orders refused while the rate is a stub, quote answers carry source and attribution; migration 0005 | cd3218b, PR7 merge 3f09172 | not deployed |
| 0.4.2 | 5 Dec LIVE | Returned credit 365 days to 23:59:59.999 IST for a cancelled fully paid game; workers_dev kept on + guard test; audits moneypenny-042-C/D PASS | 393e466 | d4cfe90a live now (rollback aacd1fab) |

Rows in version-history-part3.csv. No git tags exist.

## 4. How it works

- A Cloudflare Worker with a SQLite Durable Object (MoneypennyDO) keeps a hash-chained ledger: each entry includes the previous entry's hash, so any change shows as a broken chain.
- 100 credits equal one US dollar. Rupee prices are converted with a rate that carries a 5 percent margin and is locked for 120 minutes for the buyer.
- The API is signed with HMAC. Headers: x-mnp-key, x-mnp-timestamp, x-mnp-nonce, x-mnp-signature; money-moving calls also need an Idempotency-Key. Five key types exist. Contract: contract/v1/openapi.json and API.md in the repo.
- Three money layers (owner, 27 Nov): all pay through Moneypenny credits; the payee and the gateway behind it are swappable. Payments go only through IT Services (the payee) and Razorpay (the gateway).
- Game pay chain: a game console asks Moneypenny to spend credits. Branch claude/game-pay-chain-085185 holds that work and is unmerged. Audit gamepay-A passed; gamepay-B: the console side failed and the Moneypenny side passed.
- A common chat (see moneypenny-chat.md) is meant to sit on every site and use this wallet.

## 5. How to build, test, deploy, roll back

- Tests: node --test "test/*.test.js" (the builder reported 304 passing at 0.2.0, 259 at the first build; current count unchecked).
- Deploy: wrangler deploy from the repo (needs the Cloudflare token location above and the MNP_MASTER_SECRET secret set in the Worker). Preview first; write down the current deployment id first.
- Rollback: Cloudflare dashboard, Workers, moneypenny, Deployments, roll back to the previous id (8f26e747 today). Data: Durable Object storage has no time travel I could confirm (unchecked); take an export before any schema change.
- Never deploy with the money switch on without the owner's go (gate G2).

## 6. Tests

- Unit tests as above. STATE.md in the repo records audit rounds: 1 to 15 FAIL, 16 and 17 PASS on ccd4f24, then 18 and 19 on the "Worker loading fix".
- Live checks: /health answers but with ok:false (see section 2). No end-to-end paid journey has been run on live.

## 7. Audit history

- Rounds 1 to 19 of the first build (above). PR7 (0.2.0): two PASS comments on 27 Nov (a1 and a2).
- gamepay-A PASS; gamepay-B split (console FAIL, Moneypenny PASS).
- Full rows in audits.csv.

## 8. Owner rulings that apply

- One wallet and one chat for all products and sites (26 Nov).
- Money three layers, permanent (27 Nov): everything is paid in Moneypenny credits; payee and gateway can be changed without touching products.
- Payments only through IT Services and Razorpay: one payee, one gateway, in all texts.
- Central payment ledger rules (1 Nov): one ledger for all games and consoles; secrets pattern; site codes; D1 token. IT Services site codes: TAM BNG TTT SNL LBC LDR DPD COA ITS.
- Gentle wording, no tick-boxes anywhere (23 Nov).
- Registry code MNP (12 Nov).

## 9. Known faults and pending work

- Faults M1 to M7 are listed in STATE-PLATFORM-2026-12-02.md; I did not restate them here.
- /health ok:false: no rail and no FX rate.
- 0.2.0 not deployed; payee work (PR #3), Mark 139 (PR #6) and the two draft PRs are open.
- Pending lines 20 and 291 in pending.csv.
- Docs: KNOWLEDGE.md (FX), OWNER-DECISIONS.md, RULES.md, API.md, STATE.md, contract/.

## 10. Where to find more

- Repo: README.md, API.md, RULES.md, OWNER-DECISIONS.md, KNOWLEDGE.md, STATE.md, CHANGELOG.md, contract/v1/openapi.json.
- ops-register: state/STATE-PLATFORM-2026-12-02.md, releases.csv, audits.csv, pending.csv.
- Memory notes: moneypenny-common-chat-and-wallet-2026-11-26, money-three-layers-permanent-2026-11-27, central-payment-ledger-rules-2026-11-01, payments-only-itservices-razorpay-2026-10-29.
- Other dossier files: moneypenny-chat.md, platform-cloudflare-domains.md.

## 11. First 5 steps for a fresh session

1. Read GATES.md and NOW.md, then STATE-PLATFORM (faults M1 to M7).
2. Open https://moneypenny.corporatetambola.com/health and note what it says.
3. Decide with the owner what to do about the rail and the FX rate before any deploy of 0.2.0.
4. Work only on a branch; run the tests one command at a time (the machine has little memory).
5. After any release, update this file and add rows in releases.csv and VERSIONS.csv.

## Update 5 Dec 2026: 0.4.1 paid path deployed DARK
- Invoice engine 0.3.1 (1a1cec7): fix round after mnpinv-A/B FAIL on e14a87c; folded into the paid path.
- Paid path 0.4.0 fac93b8: mnp-A FAIL (Rs text not rupee sign), mnp-B PASS. Fix round 2 -> 0.4.1 7936165: mnp2-A PASS, mnp2-B PASS.
- Deploy: Worker version a635e129 (includes 511142a: Hub off-switch URL); rollback 8893855d. /health db true, rail ok false (dark, correct).
- Go-live steps 1-5 done. CORRECTED 5 Dec: steps 6-9 DONE 5 Dec 09:05-10:00 with the master secret found on the laptop (C:\Users\Dell\.moneypenny\master.txt, never printed); step 10 owner Rs 1 test PASS ~10:00 (NOW.md). Rail on. Only owner item left: paste the Razorpay webhook secret in the Razorpay dashboard (fault 1).

## 5 Dec 2026: owner payment SOP and refund ruling
- Chain: any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny games credit, valid 365 days, ends at the end of the 365th day.
- Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- Moneypenny: /v1/refund type order returns a captured order's credits; the console will call it on a cancel before start.
- Status 5 Dec: the credit return on cancel is NOT built yet (see BOSS-PROMPT.md section 13); building in priority 1.

## 6 Dec 01:20 IST (DEPLOYER) - Moneypenny 0.5.0 LIVE (INR + US$)
- Head be7931623f66 (PR #8), clean worktree C:\ct\dep-mnp050, 421/421 tests, migrations.gen.js matches commit.
- Worker version 2ef05323-becb-4206-a1d5-5da6d9df5039 (100%), rollback d4cfe90a-4041-4d91-884c-1c58b0793c71; migration 0007_paylink_currency.sql applied (in-DO on first request, additive nullable column); DB is a SQLite Durable Object not D1: no bookmark id API from wrangler, point-in-time restore reference = 2026-12-05T19:49:05Z (DO PITR 30 days).
- /health before and after identical (workers.dev + custom domain): ok:false (stale FX since 4 Dec 10:46 UTC), db:true, rail ok:true. /health has no version field; version per wrangler message "0.5.0 be79316".
- Unauthenticated POST /v1/purchase, /v1/spend/reserve, /v1/credit: 401. EUR refusal (bad_currency) sits behind auth: skipped, covered by test/currency.test.js. Console live 0.4.8: /auth/me ok, /pay/credits 403 bare; signed-in billing balance view NOT checked (needs sign-in); /v1/balance unchanged in this diff.
- currency rules per the BOSS ruling; US$ not proven until the first real US$ payment; console 0.4.9 next.

## 6 Dec 2026 version reconcile (append, audit-reports/2026-12-06/version-reconcile.md)
- Live: Moneypenny 0.5.0. Worker moneypenny deployment 4554b1b9 created 2026-12-05 19:49:49 UTC = 2026-12-06 01:19:49 IST at 100% of version 2ef05323-becb-4206-a1d5-5da6d9df5039 (uploaded 19:49:35Z, message '0.5.0 be79316'). Rollback version d4cfe90a (0.4.2 393e466; deployed 5 Dec 12:03:19Z = 17:33:19 IST). /health has no version field.
- Repo: PR #8 (be793162) merged 2026-12-05 19:51:18Z into the stacked branch mnp-returned-credit-365, NOT master. Master head 3f09172bdc9b is still 0.2.0; be79316 is 23 commits ahead of master. CHANGELOG headings 0.5.0 and 0.4.2 still say 'not deployed'. Merging the chain to master is a proposal for an audited step.
- The database is a Durable Object (SQLite), not D1; it was not read. Nothing in the repo's migrations writes an app version row.

## 6 Dec 2026 merge (append): live 0.5.0 chain merged into master by PR #9, merge commit a1d739295bfd; master head tree equals mnp-returned-credit-365 (git diff empty). Tests before/after green. See audit-reports/2026-12-06/branch-merges.md.

## 7 Dec 2026 reconcile (append, audit-reports/2026-12-07/version-reconcile-2.md)
- LIVE (recorded from deploy reports; NOT verifiable from outside): Moneypenny 0.5.3, commit f9477ca (PR 12). Worker version 643d82f3-af8c-4e86-b382-ba18d988be60, 7 Dec 2026 11:05 UTC. ROLLBACK 8d40df9c-ee4f-4420-adfd-925666b8c4dc (0.5.2, 196a8d4). Live /health has no version or commit field (read 7 Dec 13:06 UTC: ok false, db true, rail ok true, fx stale since 2026-12-04T10:46:27Z).
- Chain of live releases: 0.5.0 (2ef05323, 6 Dec 01:19 IST, rollback d4cfe90a) -> 0.5.1 (d72fc8e2, 6 Dec 18:06 IST, rollback 2ef05323; credits pay only a game in their own currency) -> 0.5.2 (8d40df9c, 7 Dec, rollback d72fc8e2; R25 fixed, US$ goes through the IT Services rail) -> 0.5.3 (643d82f3, wording: "pay in US$" not "USD" in 4 messages).
- Audits: 0.5.0 A3 PASS + B2 PASS; 0.5.1 A PASS + B2 PASS (B FAIL steps 3 and 7 before); 0.5.2 A (Sonnet) PASS + B (Haiku) PASS as recorded in the UAT log, no report file (unchecked); 0.5.3 A PASS + B PASS.
- Status words: Built YES, Audited YES, Live YES (by deploy record), Proven NO: live US$ and INR payments are not proven until the owner's real payments (G1, G2); the 8/8 UAT money checks ran on the replica with a fake Razorpay.
- Open faults: STALE FX RATE: live /health ok false, rate fixed since 2026-12-04T10:46Z; new INR orders at a non-fixed price are refused (rate_stale), US$ and the 8 fixed pack prices are unaffected (decision b: refresh the live rate). refund_money_enabled default is 1 while the owner rule is no money back to the card (decision a: switch it off and change the default to 0; whether any screen can use it is unchecked). Invoice currency line "USD ($)" (render.js:31; decision e). Repo CHANGELOG headings 0.5.1, 0.5.0, 0.4.2 still say "not deployed"; KNOWLEDGE.md line 21 says live 0.5.2. Live /health should carry version and commit (needs an audited release). Payment link life 72 h vs 7 days unchecked.

## 7 Dec 2026 evening, reconcile 3 (append; docs-only repo PRs, no code change, no deploy)
- Live: Moneypenny 0.5.4, commit ab16b62 (PR 13 merge eb7af87), Worker version 6e7d502f-af13-4870-a976-3b531c6855d8, rollback 643d82f3-af8c-4e86-b382-ba18d988be60 (0.5.3). Deployed 7 Dec 2026; refund_money_enabled 0 live and in the code default. /health still shows no version or commit, so this is known from deploy records only (UNVERIFIED from outside). Earlier lines in this dossier that name 0.5.3 as live are history.
- Repo docs fixed by moneypenny PR #14 (docs only, CI test green): MERGED (3c221f2cf) into master. CHANGELOG headings 0.3.0 to 0.5.4 carry live status (0.5.1 d72fc8e2 6 Dec 18:06 IST, 0.5.0 2ef05323, 0.4.2 d4cfe90a, 0.4.1 a635e129); KNOWLEDGE.md stale 'Live 0.5.2' line replaced; STATE.md got a status line. Source: this pass; per-product ids in VERSIONS.csv canonical rows and version-history.csv RECONCILE 3 rows.
