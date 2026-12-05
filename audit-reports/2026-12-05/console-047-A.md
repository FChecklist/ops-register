# Audit A: corporate-console 0.4.7 (cancel -> Moneypenny games credit)

- Repo: FChecklist/corporate-console, branch `console-cancel-credit`
- Head audited: `291e3359335482e20af862931697cc75d2f4756d` (base `origin/console-0.4.6-live`, cdb136b)
- Auditor worktree: `C:\ct\aud-con47a` (detached at 291e335; builder worktree `C:\ct\conref` not edited; its `node_modules` linked read-only). `git fetch` failed (no GitHub network), so the local `origin/console-cancel-credit` ref was used. It matches the stated head.
- Nothing pushed, nothing deployed. No calls to live D1 or live Moneypenny. Moneypenny behaviour was read from the local `C:\ct\moneypenny` clone (`src/spend.js` refundOrder, `src/api.js` idempotency, branch `claude/game-pay-chain-085185` `src/gamepay.js`). Game behaviour was read from local clones of tambola, bingo, tictactoe, snakesladders, luckbychance and luckydraw-src.

## What I checked
1. The whole diff (43 files): `functions/_lib/cancel-credit.ts`, `pay-core.ts` (`/pay/credits`, purgeOld), `auth/[[path]].ts` lazy trigger, `apps/cron` (trigger, vars), migration 0005, `tables.ts` prefixing, Billing/status/zc-flow wording, docs, the fake Moneypenny, and the tests.
2. Money races, with new probe tests in my worktree (`tests/zz-audit-probe.test.ts`, 8/8 pass, every one confirms the behaviour described below):
   - concurrent cron + page + Billing: **1 refund** (OK)
   - Moneypenny succeeds, then the console sees a timeout: retried later, **1 refund** (OK; same body gives the same idempotency key, Moneypenny replays it, and `nothing_to_return` is a second guard)
   - lease expiry during the refund call: a second run **does call refund again** (2 calls). Only Moneypenny's own guard keeps it to 1 refund. With the 3 s client timeout this cannot happen in production. Info only.
   - starvation, the reopen cases, and an orphaned `due` row: see the findings.
3. Moneypenny side: only successful answers are stored for idempotency (errors roll back the transaction), so an error is never replayed forever. `refundOrder` refuses a second return (`refunded_credits`) and returns credits to the hold's own account, which is the payer/organizer. A refund needs a `spend`-level product key, the same level as `/v1/game_pay/start`, so the console's existing key works.
4. Wrong person, org or game: `pay_order.order_ref` = `GAME-<game>-<eid>`. The card is fetched from that game's own origin with `sub` = the noting organizer's hash and must say `role:"organizer"`. Moneypenny `game_pay` is keyed by eid only, but the console requires `status.product === row.game`, and Moneypenny blocks a second person or product on an eid (`game_ref_used`). A Host or Co-host card gets nothing. I found no wrong-person path.
5. Cancelled after start: all six games refuse to cancel a paid game after its start time (`cancel.ts` "cannot be cancelled now" in all six). So leaving out `cancelledMs` (counted as "before start") is safe today.
6. Secrets and logging: no `console.log` in cancel-credit.ts. Cron logs counts only. The `/pay/credits` answer carries no e-mail (the test checks this). `MNP_MASTER_SECRET` is untouched. No price, seller or `config/games.json` change.
7. Wording: the owner's sentence is word for word in billing.js `NO_REFUND`, status.js, zc-flow.js, cancel-credit.ts and the docs. "Nothing is charged" is gone everywhere. Rupee sign (₹) is used. No tick boxes, no address and no new "free" wording were added (the Billing test asserts no `Rs` or `free`).
8. Migration 0005: `CREATE TABLE IF NOT EXISTS` plus two `CREATE INDEX IF NOT EXISTS`, purely additive, and correct under `TABLE_PREFIX`. It is safe to apply on live **before** the code deploy. If it is applied after, `/pay/credits` errors (Billing degrades to "no credit"), and the lazy and cron runs fail quietly.
9. Cron worker: `PAY_VIA_MONEYPENNY=1`, `MNP_URL`, `GAME_ORIGINS` (same as Pages), `TABLE_PREFIX=""`, the D1 binding, and `*/30` are present. It needs secrets `MNP_KEY`, `MNP_SECRET` (new) plus the existing `CONSOLE_SIGNING_KEY` (runbook 2.8). If MNP_* is missing, the cron does nothing, without any noise (status calls throw and rows stay `due`/unlooked), and the pages and Billing still run.
10. Tests, one file at a time (free RAM about 0.8-1.25 GB), all green: cancel-credit 6/6, smoke-pay 438/438, smoke-flow 225/225, rules-410/* (clone 5, games 21, report-pdf 8, report-send 9, retention-wording 8, roles-matrix 41), wording-g 7, customer-text-guard 15, pay-core 29, pay-step 15, pay-chain-its 12, sitemap-content 5, seo 12, release-0-2-2 to release-0-4-7 all pass.

## Findings

### H1 (High): the sweep starves; a newer cancelled paid game is never returned once older notes fill the batch
`returnCancelled` selects `pay_order` rows with no `pay_refund` row, `ORDER BY COALESCE(r.next_ms,0), p.created_ms LIMIT max` (cron 100, pages 20, Billing 20 per person). A paid game that is **not** cancelled (ready, playing, finished: the normal case) never gets a `pay_refund` row, and neither does a `not_paid` result. So the same oldest notes come back first on every run, forever. Paid notes are now kept **400 days**, so after about 100 paid games console-wide (20 for the pages, 20 per organizer for Billing), every later cancellation is never looked at. Credits are not returned, which breaks the "never lost" claim.
Reproduction: probe `PROBE starvation` inserts 120 older `told` notes, then pays and cancels WAIT001, runs the cron 5 times (max 100) and Billing once: **0 refunds**, balance 0.
Fix direction: record a "looked, not cancelled" checkpoint (e.g. a `last_checked_ms` column) and order by it, or page through all notes with a cursor. Only notes whose games can still be cancelled (start time in the future) need a look at all.

### H2 (High): a cancelled paid game can be reopened after its credits came back, so the organizer plays and keeps the credit
All six games (tambola `apps/edge/src/cancel.ts` `reopenGame`, and the same in bingo, tictactoe, snakesladders, luckbychance, luckydraw) let the organizer move a cancelled **paid** game to a new date and keep it paid. For a console-paid game the game has no local payment row, so `reopenBlocker` allows it for "365 days from the cancel". The console returns the Moneypenny credits within 30 minutes and never notices a reopen. Moneypenny's `game_pay` stays `paid`, so the game is never charged again. The CHANGELOG says "Housie must stop ... (not done here)", but the same gap exists in all six games, not only Housie, and the pay step is already open (`PAY_VIA_MONEYPENNY=1`).
Reproduction: probe `PROBE reopen after refund`: pay, cancel, sweep, so the balance is 5000. Then the game status goes back to `ready`, the sweep runs again, and the balance stays 5000.
Fix direction: do not deploy 0.4.7 until every game refuses to reopen a console-paid cancelled game (or the console tells the game "credits returned" through the bridge and the game blocks reopen), with a test on each side.

### M1 (Medium): a `due` row never re-checks the card
`if (!was && !cancelledBeforeStart(card))`: once a row exists, the card is not read again. If the refund call failed (Moneypenny down) and the game is then reopened, the next retry still returns the credits.
Reproduction: probe `PROBE reopen: ... 'due' row never re-checks`: refund fails once, the game goes back to `ready`, and the retry gives 1 refund.
Fix: re-check `cancelledBeforeStart(card)` before every refund attempt. If the card is no longer cancelled, park the row (for example as `state='void'`).

### L1 (Low): an orphaned `due` row is never retried
The sweep starts from `pay_order`. If the note is purged while a row is `due` (an `open` note after 90 days, a `told` note after 400), the row stays `due` forever and the credits are not returned. Probe `PROBE lost` reproduces it. This is rare (it needs Moneypenny down near the purge date), but purgeOld should keep any note that has a `due` refund row.

### L2 (Low): a claimed change is missing
The brief says "settle() returns credits if a cancelled game refused the paid step". `settle()` was not changed. The case is covered indirectly: the note stays `open`, the card says cancelled, and the sweep refunds it within 90 days. The claim or the docs should be corrected.

### L3 (Low, owner decides): retention
- `pay_order` holds the **sealed e-mail**. Paid notes are now kept 400 days, which is longer than the console's 365-day e-mail rule (`purge.ts` RETENTION_DAYS = 365, rules-410 retention tests and suite rules v1.2). `docs/PAY_STEP.md` line 35 still says "rows are removed after 90 days" (now stale). The "forget this e-mail" purge does not touch `pay_order`.
- `pay_refund` has **no purge at all**: email_hash, game and eid are kept forever.
- The retention-wording tests still pass, because they test the public wording, not this table.
- Owner to decide: keep 400 days (billing record "as the law requires"), or blank `email_sealed` on `told` notes at 365 days, and add a purge for `pay_refund`.

### L4 (Low, owner decides): "valid for 365 days" against what Moneypenny does
`refundOrder` puts the credits back with the lot's **original** expiry (365 days from purchase), with a minimum of `reinstate_min_days` = 30. Credits bought 340 days before a cancel come back valid for about 30 days, while the sentence says "valid for 365 days". Billing shows the real "Valid until" date, so nothing is hidden. The sentence is the owner's own words.

### L5 (Low): smaller points
- `/pay/credits` has no rate limit. Each POST runs up to 20 card fetches (8 s timeout) and Moneypenny status calls, so Billing can be slow for an organizer with many notes.
- The "Moneypenny games credit" row shows the whole Moneypenny balance (any credits), not only returned credits.
- `/v1/balance?email=` puts the e-mail in a signed server-to-server query string. That matches Moneypenny's existing contract, but it can appear in Moneypenny's request logs.
- `docs/PAY_STEP_DEPLOY.md` and `docs/GO_LIVE_RUNBOOK.md` 2.8 do not yet list migration 0005 or the cron's `MNP_KEY`/`MNP_SECRET` (only the CHANGELOG does).

### Info
- The lease (60 s) does not stop a second refund call if one call runs longer than 60 s. That is impossible with the 3 s `mnpClient` timeout, and Moneypenny's idempotency plus `refunded_credits` would still allow only one return (probe `PROBE lease`).
- Card trust rests on HTTPS to the game's own origin. The answer is not signed, which is the same trust as the console's existing pages. A bad answer can only return a hold Moneypenny already ties to that product and eid.

## Verdict
Two High findings (H1 starvation, H2 reopen after refund) and one Medium (M1).

AUDIT: FAIL
