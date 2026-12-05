# Audit C: corporate-console 0.4.7 (cancel -> Moneypenny Credits), fix round 2

- Repo: FChecklist/corporate-console, branch `console-cancel-credit`
- Head audited: `7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb` (previous head `c0ebebf`, audit 047-B FAIL). `git fetch` worked; `git rev-parse HEAD` matches the stated head.
- Auditor worktree: `C:\ct\aud-con47b`, detached at 7d4eb03. The old probe file `tests/zz-audit-b-probe.test.ts` did not block the checkout and was left in place, untracked. The builder worktree `C:\ct\conref` was not touched.
- Audit only: no product edit except the temporary falsify line, which was reverted. Nothing committed, pushed or deployed in the console repo. No live D1, no live Moneypenny, no Vercel. Moneypenny behaviour was read from the local clones `C:\ct\aud-mnp042a` (0.4.2, `2df3c7b`) and `C:\ct\mnp-ret365` (0.4.2 fix round 1, `393e466`).
- Method: `git diff c0ebebf 7d4eb03` (37 files, +462/-143) and the full `functions/_lib/cancel-credit.ts`, `pay-core.ts`, `apps/cron/src/index.ts`, `migrations/0005_pay_refund.sql`, `public/screens/billing.js`.

## 1. 047-B findings at 7d4eb03

| 047-B finding | What changed (file:line at 7d4eb03) | Verdict |
|---|---|---|
| **H1** one heavy organizer aborts every run (1,000 D1 calls) | `pay_check` is now a per-note turn mark with `next_ms` (migration 0005 lines 21-29). The cron pair query reads only due rows, using the `pay_check_due` index and a limit of `DUE_ROWS` 2000 (`cancel-credit.ts:181`). Notes per pair are capped at `PAIR_NOTES` 500, only due ones are read (`:191`), and pay_refund rows come in `IN (...)` chunks of 90 (`:199-203`). Stamps go in `db.batch` of 100 (`:194`). Games that are over or a day past their start move to `FAR` and are never read again (`:210`, `:217`, `:221`, `:228`). Each pair has its own `try/catch`, and a failed pair is moved 30 minutes ahead (`:184-185`). A D1 budget of 400 is counted by the `counted()` wrapper (`:51-56`), and a pair needs 30 calls left (`:183`). | **FIXED.** Test "600 kept notes of one organizer" and "another organizer's 600 failing notes" in `cancel-credit-limits.test.ts`, with the D1 wrapper throwing past 1,000 the way Cloudflare does, are green. Falsified: see section 5. |
| **M1** a fully paid game is refused after an earlier credit order failed | `paidInFull()` (`:103-107`) counts only `WAITING = {awaiting_payment, pending_rail}` (`:48`) as an open order. A `failed` or expired earlier order no longer blocks. | **FIXED.** There is a test, and the mutation `cancel-credit-failed-order-refused` targets it. |
| **M2** the returned credit's date is never Moneypenny's; Billing shows the account's soonest `next_expiry` | `creditView` no longer reads or sends `next_expiry` (`:262-266`). Billing shows one line per returned game, using `validUntilMs` from the refund answer's `expires_at` (`billing.js:73`). The fake Moneypenny now sends `expires_at` only when a test asks for it (`fake-moneypenny.ts:93`), so both paths are tested (`cancel-credit-limits.test.ts:163-176`). Moneypenny 0.4.2 fix round 1 (`mnp-ret365` `393e466`, `src/spend.js:313`) does return `expires_at`. | **FIXED, with a deploy dependency.** The real date appears only if the Moneypenny deployed first is the fix-round-1 build (393e466 or later), not 2df3c7b. Otherwise every returned game shows the console's own fallback text (see N2). |
| **M3** past 50 outside calls, pairs are stamped without being looked at | Fetch budget 45 for the cron, 40 on the daily run (`cron/index.ts:21`), 40 for Billing (`pay-core.ts` /pay/credits), and 27+3 for the pages run (`cancel-credit.ts:243-244`). `cardsOf` returns `"budget"` before each page (`:73`). A pair, or a note, that does not fit is NOT stamped, and the run stops (`:196`, `:224-226`). A refund is only tried when 12 or more outside calls remain (`:224`); 12 is the worst case of status + 10 pages + refund. The held pairs keep the oldest `next_ms`, so they come first in the next run. | **FIXED.** The limits test (50-call cap enforced) is green. |
| **M4** every note is read on every run, so the daily row cost grows | Covered by the H1 changes: the sweep reads only due rows through an index, never the whole `pay_order` table. `seed()` (`:237-246`) gives older notes a turn mark 200 per run, from a kept watermark (`pay_mark`) through the new `pay_order_made` index. Notes written later get theirs from `watchNote` in `noteGame` and `settle` (`pay-core.ts`). | **FIXED.** The test "a run after everything is looked at reads a handful of rows, no full table scan (`EXPLAIN QUERY PLAN`)" is green, and it goes red when the due filter is removed (section 5). |
| L1 H2 is detected, not prevented | Unchanged by design: the fault row, `/stats/pay-faults`, and the go-live gate (no game sets `PAY_VIA_CONSOLE` until it refuses a reopen). Returned games are now watched every 6 hours until a day after the start (`:217`). | **ACCEPTED (Low, gate).** Keep it as a deploy check for every game. |
| L2 fault rows counted as "came back" | `creditView` selects only `state='returned'` (`:256`). | **FIXED.** |
| L3 an `open` note of a paid game is purged after 90 days | `purgeOld` (`pay-core.ts:135-150`) deletes only after Moneypenny answers that the game is not paid (not `paid`, not `status:paid`, no `hold_id`). It runs from the daily cron (5 a day) and the pages run (3), and is no longer called on every `/pay` request. | **FIXED.** A new Low side effect is listed as N1. |

## 2. Migration `migrations/0005_pay_refund.sql` on the live console D1 (0.4.6 data)
- Every statement is `CREATE TABLE IF NOT EXISTS` or `CREATE INDEX IF NOT EXISTS`, so it is safe to run again. There is no `DROP`, `ALTER`, `DELETE` or `UPDATE`. "pay_order_who dropped" means the file no longer creates that index; nothing removes one.
- The only change touching an existing table is the new index `pay_order_made ON pay_order(created_ms)`, on the 0004 table. It is additive, and 0.4.6 code is unaffected by it.
- 0.4.6 code never reads `pay_refund`, `pay_check` or `pay_mark`, so running the migration first and deploying the code after is safe.
- `TABLE_PREFIX = ""` in both `wrangler.toml` files, so the unprefixed table names in the file match what the code uses.
- Pre-run check (Info): CHANGELOG says 0005 was "not run anywhere yet". If an earlier draft of 0005 had ever been run on the live DB, `CREATE TABLE IF NOT EXISTS pay_check` would keep the old `(order_ref, checked_ms, done)` table, and `CREATE INDEX pay_check_pair(email_hash, ...)` would then fail. Before running it, confirm `PRAGMA table_info(pay_check)` returns no rows.
- Data that already exists on live gets turn marks through `seed()`, 200 notes per run, oldest first. No back-fill step is needed.

## 3. Wording
- The owner's sentence is in `billing.js:8` (NO_REFUND, shown as the Billing lead), `status.js:44`, `zc-flow.js:302`, `cancel-credit.ts` CANCEL_CREDIT_WORDS and `releases.json` userNote. In each place it is exactly: "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." `customer-text-guard` and `release-0-4-7` are green.
- Other customer-facing refund wording found by grep (`refund|money back|365|valid for|valid until|cancellation date`) in `public/` and `packages/game-pack/`:
  - **New in this round:** `billing.js:73`, a per-game line "<Game>: valid for 365 days from the cancellation date", shown when Moneypenny gave no `expires_at`. See N2.
  - Pre-existing, not part of this change: `zc-flow.js:280` label "Cancelled, refund requested" and `:303` "This game was cancelled and a refund was requested. ..." (the same text was live in 0.4.6, and the pack is byte-shared with Bingo). Info: the owner may want this aligned with the Moneypenny Credits rule later.
  - `billing.js:77` "Valid until" belongs to the existing per-game Billing credits (not refunds). Lines with "365" in `account.js` and `en.json` are about record retention, not refunds.

## 4. Tests (one file at a time, `bun test --isolate --timeout 60000`, free RAM about 650 MB)

| File | Result |
|---|---|
| `tests/cancel-credit-limits.test.ts` | 7 pass, 0 fail (50 expects) |
| `tests/cancel-credit.test.ts` | 14 pass, 0 fail (137 expects) |
| `tests/release-0-4-7.test.ts` | 3 pass, 0 fail (30 expects) |
| `tests/customer-text-guard.test.ts` | 15 pass, 0 fail (77 expects) |

No timeouts and no memory crashes. The whole suite was not run, as the brief said.

## 5. Falsification (H1 fix)
- **Mutation A (one line, H1/M4 core):** `cancel-credit.ts:181` `WHERE next_ms<=?` changed to `WHERE next_ms<=?+1e16`, so the cron reads every turn mark, due or not. Result in `cancel-credit-limits.test.ts`: **6 pass, 1 fail**, with "M4: once the kept notes are looked at, a run reads only what is due, by index ... never the whole table" failing (`toBeLessThanOrEqual`). **Red as required.**
- **Mutation B (one line, test-gap probe):** `:221` changed so an over / cancelled-after-start / past-start game is watched again in 30 minutes instead of being set to `FAR`. Both `cancel-credit-limits` (7/7) and `cancel-credit` (14/14) **stayed green**. Nothing asserts that an over game is set aside for good. The due-only read still bounds the cost, so this is a test gap only (N3).
- Reverted with `git checkout -- .`. Afterwards `git status --short` shows only `?? tests/zz-audit-b-probe.test.ts`, and HEAD is still 7d4eb037.

## 6. New findings in fix round 2

### N1 (Low): `purgeOld` can get stuck on the same oldest rows
`pay-core.ts:138` picks the oldest `created_ms` non-`told` notes with `LIMIT 5` (cron) or `LIMIT 3` (pages). A note Moneypenny says IS paid, or one where Moneypenny does not answer, is skipped but stays selectable. This is exactly the L3 case of a paid note never marked `told`. Once 3 or more such notes exist, every pages run re-selects them, and once 5 or more exist the daily cron does too. Never-paid notes behind them (with the sealed e-mail) are then kept past the 90-day retention for ever. No money is affected. Fix direction: mark a paid-but-open note so it leaves the purge query (for example set it `told`, or keep a watermark), or page the query with a cursor.

### N2 (Low): Billing fallback text is the console's own wording, not Moneypenny's date
`billing.js:73` shows "valid for 365 days from the cancellation date" whenever `pay_refund.expires_ms` is NULL. This is a second customer-facing refund-validity phrase besides the owner's one sentence, and it is worked out by the console, which goes against the CHANGELOG's own rule ("shows Moneypenny's dates only"). It is conservative (Moneypenny counts from the return day, which is never before the cancellation) and appears only if Moneypenny does not send `expires_at`. Make sure the Moneypenny build deployed first is `393e466` or later, so the fallback never shows on live. Otherwise the owner should approve this phrase.

### N3 (Low): test gap
No test asserts that an over game, a game cancelled after its start, or a game past its start is set to `FAR` (mutation B survived). Add one assertion, for example that `next_ms = FAR` after one run over a finished game.

### Info
- After a pair is picked, the D1 budget is checked only before a refund (`b.d1 < 12`). The per-note `void` and fault updates inside a pair are not checked. A pair would need several hundred void/fault rows in one run to near 1,000 calls, which is not realistic.
- Throughput: each pair with a paid upcoming game is looked at every 30 minutes, and the cron fits about 40-45 pairs a run. With hundreds of active organizers, the delay before a credit returns grows (oldest first, no starvation). Billing returns the signed-in organizer's own credits at once. This is documented as "returned on the next run with room, or sooner when the pages or Billing run".
- An organizer with more than 1,000 cards (more than 10 pages) for one game: a note whose card is not in the first 1,000 is treated as unlisted and looked at weekly. This edge case is carried over from 047-B.
- There is a circular import between `cancel-credit.ts` and `pay-core.ts`. The functions are used only at call time, and the tests run fine.

## Verdict
047-B's H1, M1, M3 and M4 are fixed. M2 is fixed, provided Moneypenny 0.4.2 fix round 1 (`393e466`, which returns `expires_at`) is deployed before the console. L2 and L3 are fixed, and L1 is accepted behind the go-live gate. Migration 0005 is additive, idempotent and safe to run before the code deploy. The four test files are green (39/39), and the H1/M4 fix goes red when it is undone. Fix round 2 adds no High or Medium. Open: 3 Lows (N1 purgeOld stuck on the same oldest rows, N2 fallback wording in Billing, N3 test gap) plus L1 (accepted).

AUDIT: PASS Head audited: 7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb
