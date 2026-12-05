# Audit B: corporate-console 0.4.7 (cancel -> Moneypenny games credit), fix round 1

- Repo: FChecklist/corporate-console, branch `console-cancel-credit`
- Head audited: `c0ebebf81ae4e2ec5c3e49a9449eaef0d22f983f` (base `origin/console-0.4.6-live`). `git fetch` worked ("no new changes"); the head matches the stated head.
- Auditor worktree: `C:\ct\aud-con47b` (detached at c0ebebf; `node_modules` is a junction to `C:\ct\conref\node_modules`). Builder worktree `C:\ct\conref` and audit-A worktree `C:\ct\aud-con47a` were not edited.
- Nothing committed, pushed or deployed. No calls to live D1 or live Moneypenny. Moneypenny behaviour was read from the local clone at 0.4.2 (`2df3c7b`, `src/spend.js`, `src/gamepay.js`, `src/wallet.js`, `src/gate.js`). Cloudflare limits come from the Cloudflare docs (Workers limits, D1 pricing). The console account is on the **Workers Free plan** (`docs/CONSOLE_DECISIONS.md` item 1, `docs/CONSOLE_FACTS.md`: "10 of 10 databases on the free plan").
- Probe tests are in my worktree only: `tests/zz-audit-b-probe.test.ts` (B1-B7, not for commit).

## 1. Audit A findings: are they fixed in c0ebebf?

| A finding | Fix in c0ebebf | Verdict |
|---|---|---|
| H1 starvation | New `pay_check` (checked_ms, done). A run takes the organizer+game pairs looked at longest ago, reads the card list once per pair, stamps every note, and sets `done` for an over game with nothing to return. Tests: 120 notes from the same organizer, 150 from other organizers. | **Fixed in logic.** It breaks again under the Free-plan limits per run: see B1 and B2. |
| H2 reopen after return | Not prevented in code. A `returned` row whose card is no longer cancelled becomes `reopened_after_return` with `fault_ms`, is listed at `GET /stats/pay-faults` (owner key, no e-mail), and the cron logs `console.error`. Go-live gate written in CONSOLE_DECISIONS, KNOWLEDGE and PAY_STEP_DEPLOY: no game turns on `PAY_VIA_CONSOLE` until it refuses to reopen a console-paid cancelled game. | **Mitigated (detect + documented gate).** The gate holds today: bingo (`bgqm`) and luckydraw `pages/wrangler.toml` have `PAY_VIA_CONSOLE = "0"`. Remaining risk is L1 below. Probe B4: returned, reopened, cancelled again gives 1 refund only, and the fault row stays. |
| M1 no re-check | `returnOne` reads the card again after the claim and right before `POST /v1/refund`. A game that is on again parks the row as `void` (looked at again only if it is cancelled once more). | **Fixed** (test H2/M1, and my reading of lines 95-101). |
| L1 orphaned due row | The pair query also starts from `pay_refund state='due'`. `purgeOld` never deletes a note that has a `pay_refund` row. | **Fixed** (test L1). |
| L2 settle() claim | The CHANGELOG now says settle() was not changed. | Fixed (docs). |
| L3 retention | Owner ruling "for ever": a `told` note, a note with a refund row, and every `pay_refund` row are never deleted. Only never-paid notes go after 90 days (`RETENTION.unpaidPayNoteDays`). PAY_STEP.md is corrected. The sealed e-mail is kept by owner choice. | **Fixed as ruled.** No `DELETE FROM pay_refund` exists anywhere. |
| L4 365 days | Handed to Moneypenny 0.4.2: the end of IST day 365 from the return. | Moneypenny side done. **Console side not met:** see M2. |
| L5 /pay/credits rate | 30 per person per hour (`CREDITS_PER_HOUR`, 429 "slow"). Billing label is now "Your Moneypenny games credit". Runbook 2.8 and PAY_STEP_DEPLOY list migration 0005 and the cron's `MNP_KEY`/`MNP_SECRET`. | **Fixed.** |
| Complete payment only | Refund only when Moneypenny says `paid===true`, `status==='paid'`, the product matches, a hold exists, and no credit order is still open. Part-paid test. | Implemented, but it wrongly refuses a fully paid game: see M1. |
| Merge e53f51c (question marks) | Step-1 pure section (45 lines) and step-1 screen section (58 lines) of `packages/game-pack/zc-flow.js` are **byte-identical** (`cmp`) to `C:\ct\bgqm\apps\web\public\pack\zc-flow.js` (bgqm head d4b7c35). The question-mark CSS rules match. The cancelled-banner sentence is kept. | **OK.** |

**Effect of the Bingo zone names on Housie and Lucky Draw.** Only the shown labels change ("Gulf time (UTC+4)", "UK time (UTC+0/+1)", ...). The time-zone ids (`Asia/Dubai` and the others) are unchanged, so no saved game or start time changes. Neither game has the pack's `zc-flow.js` today: tambola master tracks no `zc-flow.js`, and luckydraw-src's pack folder has no `zc-flow.js`. So nothing changes until their next `vendor-pack` run. Lucky Draw's own rule (`apps/web/test/names-and-zones.test.ts`: "a zone name with its UTC offset, never a city") checks its own `ZONES`, not the pack. The new labels follow that rule better than the old city labels, except "India (IST)" (no UTC offset) and "Singapore time" (a city name). Info only, no break.

## 2. Fresh money probes (c0ebebf)

- **Double refund:** cron, the pages run and two Billing calls at once (B3) gave 1 refund call and 1 refund. A timeout after success is answered by Moneypenny's idempotency (same body) and then `nothing_to_return`. A lease expiry is possible (the re-read `cardsOf` can take up to 10 pages x 8 s = 80 s, longer than the 60 s lease), but Moneypenny's `refunded_credits` guard still allows only one return. Info only.
- **Wrong person, org or game:** cards are fetched with `sub` = the note's own email_hash, the card must say `role:"organizer"`, `b.product === row.game` is required, and Moneypenny returns credits to the hold's own account. No path found.
- **Unpaid, part-paid, free, after start, not cancelled:** all refused (existing tests, plus my reading). Free games have no `pay_order` note.
- **Secrets and logging:** no `console.log` in cancel-credit.ts. The cron logs counts only. The owner route returns game, eid, credits and times, with no e-mail. It uses the existing `ownerOk` (`STATS_OWNER_KEY` must be set, `sameKey` compare). `MNP_MASTER_SECRET` appears only in docs text. No price, seller or `config/` change.
- **Migration 0005:** `CREATE TABLE IF NOT EXISTS pay_refund` and `pay_check`, plus `CREATE INDEX IF NOT EXISTS` (`pay_refund_due`, `pay_refund_who`, `pay_check_turn`, `pay_order_who` on the existing `pay_order`). Purely additive and safe on live. It is listed in GO_LIVE_RUNBOOK 2.8 and PAY_STEP_DEPLOY step 1, with "BEFORE the code deploy".
- **Wording:** the owner's sentence is word for word in billing.js, status.js, zc-flow.js, cancel-credit.ts and the docs. The rupee sign is used. Added lines have no "free" (except one code comment), no "Rs", no tick box or checkbox, and no address.

## 3. Findings

### H1 (High): one organizer with many kept notes makes every run abort, so nobody gets credits back (D1 limit of 1,000 queries per invocation, Free plan)
`returnCancelled` runs about 2 D1 statements per note (a `SELECT` from pay_refund and an upsert into pay_check) for **every** note of a chosen pair. This includes notes already `done`, because the per-pair notes query does not filter on `done`. Notes are now kept for ever. When one organizer+game pair holds about 500 notes, the run passes the Free plan's 1,000 internal subrequests per invocation and throws "Too many API requests by single worker invocation". The notes of that pair that were not reached keep the oldest `checked_ms`, so the same pair comes first in every later run, and every run aborts at the same place. The fault alert and the count log after the run are lost too. That organizer's Billing (`POST /pay/credits`) answers 503, so he can never get his credits back either.
Reproduction (`tests/zz-audit-b-probe.test.ts`, the D1 wrapper throws after 1,000 statements):
- B1: alice has 600 older paid notes of bingo, then pays and cancels WAIT001. **6 of 6 cron runs throw, Billing answers 503, 0 refunds.**
- B1b: another organizer has the 600 notes, and alice's pair has already been looked at once before she cancels. **6 of 6 cron runs throw, and alice's cancellation is never returned.** Every other organizer is blocked behind the heavy pair.
- B6: one cron run over 100 pairs with 300 notes already makes 701 D1 statements.

Fix direction: page the notes of a pair, using a cursor, a `LIMIT`, and a per-run statement budget. Skip `done` notes in the notes query. Stamp notes in one `db.batch()`, which counts as one query. Stop the run cleanly before the limit instead of throwing.

### M1 (Medium): a game paid in full is refused its credits forever when an earlier credit order of that game failed
The "complete payment only" check counts `b.order != null && b.order.status !== "paid"` as an open order. In Moneypenny 0.4.2, `view()` reports the order named by `game_pay.order_id`. `markPaid` never clears `order_id`, and `gate.js` turns an abandoned `awaiting_payment` order into `failed`. So this sequence leaves a fully paid game with `paid:true, status:"paid", hold_id` set and `order.status:"failed"`: the organizer presses Buy, the payment is abandoned or fails, then the game is paid in full from credits through `/pay/pay`. Cancelled before its start, it is refused every time. This goes against the owner's rule, which gives a refund for a complete payment.
Reproduction: probe B7 (Moneypenny status `{"paid":true,"status":"paid","hold":"h_WAIT001","order":"failed"}`, 3 sweeps, **0 refunds, balance 0**).
Fix direction: count only `awaiting_payment`/`pending_rail` as an open order (the states Moneypenny itself calls "waiting"). Alternatively, rely on `paid && status==='paid' && hold_id`, since Moneypenny's own `hold_not_captured` already refuses anything not captured. Add a test with a failed earlier order.

### M2 (Medium): the returned credit's own valid-until date is never shown. Moneypenny 0.4.2 does not send it, and only the fake does
The console stores `expires_at` from the refund answer (`pay_refund.expires_ms`), and the test "the valid-until date is Moneypenny's own" passes because the fake Moneypenny adds `expires_at`. The real Moneypenny 0.4.2 `refundOrder` (spend.js line 308) returns only `{ returned_credits, money_due_minor }`. In production, `expires_ms` is therefore always NULL (probe B5: `validUntilMs: null`). Billing's "Valid until" comes from `/v1/balance` `next_expiry`, which is the **soonest-expiring lot of the whole account** (wallet.js). An organizer with older bought credits sees their earlier date, not the date of the returned credit. The owner's rule is that the console shows Moneypenny's own date for the returned credit. That is not met, and the test checks a contract Moneypenny does not have.
Fix direction: Moneypenny returns `expires_at` (its reinstated lot's date) in the refund answer, with a contract test on both sides. Until then, the fake must not send it.

### M3 (Medium): the cron stops really checking once more than 50 external calls are needed (Workers Free: 50 external subrequests per invocation)
The cron takes up to 100 pairs and needs at least 1 external fetch per pair (card list, maybe up to 10 pages), plus 3 more per refund (Moneypenny status, card re-read, refund). Past 50 fetches, `fetch` throws. `cardsOf` catches it as "the game did not answer", but the pair is still stamped as checked (`pay_check.checked_ms = now`), so it goes to the back without a real look. With equal `checked_ms`, the same pairs fall past position 50 on every run.
Reproduction:
- B2: 150 other organizers' notes sort before alice's, everyone has been looked at once, then alice cancels. With the 50-fetch cap: **0 refunds after 10 cron runs** (5 hours); every run shows `fetches 100, skipped 100`.
- B2c (control, no cap): returned in run 2.

The pages run (20 pairs) and alice's own Billing look stay within the cap, so the credits are returned when someone opens the console, not "within 30 minutes" as documented. Fix direction: a per-run fetch budget, and stop before the budget instead of stamping notes that were not looked at.

### M4 (Medium, estimate, not measured on live): the sweep cost grows with every note ever kept, against the Free plan's daily D1 row limits for the whole account
The pair query reads all of `pay_order ⋈ pay_check` on every run: no index can serve `COALESCE(c.done,0)=0` plus a GROUP BY over a UNION. Runs happen up to 48 times a day (cron, every 30 minutes) plus up to 144 times a day (pages, every 10 minutes). Every note of each chosen pair, `done` ones included, is rewritten in `pay_check`, and the `pay_check_turn` index adds row writes. Notes that are never `done` pile up for ever: returned-and-cancelled games (kept to spot a reopen), cards the game no longer lists, games with more than 1,000 cards, and cancelled-unpaid games.
- Reads: about 30,000 kept notes x 192 runs is about 5.8 M rows read a day, above the Free plan's 5 M a day.
- Writes: B6 implies roughly 900 rows per cron run at 300 notes (about 43,000 a day from the cron alone), against 100,000 a day.

These limits are **per account**. Once one is reached, every D1 query on the account fails until 00:00 UTC: console sign-in and the games too. Fix direction: as in H1 (skip `done` notes, a cursor, batching), keep the stamps of `done` notes out of the run, and add a `done` (or "watch until") path for returned games after their start date.

### L1 (Low): H2 is detected, not prevented
The console still returns credits for a game that may later be reopened. Only the written go-live gate (no game turns on `PAY_VIA_CONSOLE` before it refuses a reopen) stops the gap, and no console code checks a game capability. The gate holds today (`PAY_VIA_CONSOLE = "0"` in the local bingo and luckydraw configs). Keep it as a deploy check for every game.

### L2 (Low): Billing counts fault rows as "Came back from N cancelled games"
`creditView` includes `reopened_after_return` rows, so a game that is on again is still counted as a returned game.

### L3 (Low): an `open` note of a paid game is still purged after 90 days
If Moneypenny paid the game but the game was never told (the note stays `open`) and the game is cancelled after day 90, the note is gone and nothing is returned. This is rare. The settle/tell retry normally moves the note to `told` first.

### Info
- The game pack's step-1 code is byte-identical to Bingo 1.8.1. The zone labels change for Housie and Lucky Draw only at their next pack copy, and their time-zone ids are unchanged.
- The lease (60 s) can be shorter than the re-read of the cards (up to 80 s). Moneypenny's idempotency and its `nothing_to_return` answer keep it to one return.

## 4. Tests
Run one file at a time (free RAM 0.7-0.85 GB, all on this laptop; no suite needed the partner laptop). Result: **88 files, all green.** Three files failed in the first pass only through the 5-second timeout under low RAM. Each passed when run alone or with `--timeout 60000`:
- `cancel-credit` 14/14
- `rules-410/retention-wording` 9/9
- `smoke-pay` 438/438

Among the others: `flow-question-marks`, `release-0-4-7`, `wording-g`, `pay-core`, `pay-step`, `pay-chain-its`, `smoke-flow`, `customer-text-guard`, `table-prefix`, `game-pack`, `flow-pack` and all of `rules-410` pass. My probes: B1, B1b, B3, B4, B5 and B7 confirm the findings above. B2/B2c show M3 and its control.

## Verdict
One High (H1: a heavy organizer makes every run abort under the D1 limit of 1,000 per invocation) and four Mediums (M1: a fully paid game is refused after a failed earlier order; M2: the returned credit's date is not given by the real Moneypenny; M3: the 50-subrequest cap stamps notes that were never looked at; M4: the daily D1 row cost grows with notes kept for ever). The Audit A findings H2/M1/L1-L5 are fixed or mitigated as described. Audit A's H1 is fixed in logic, but fails under the Free plan's per-run limits.

AUDIT: FAIL
