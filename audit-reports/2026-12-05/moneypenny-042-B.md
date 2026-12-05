# Moneypenny 0.4.2 - audit B (independent second auditor)

- Repo: FChecklist/moneypenny, branch mnp-returned-credit-365
- Head audited: 2df3c7b8d32816f5c3e22f52633bf69b556a1938 (2df3c7b)
- Base (live): ead9d52 = Worker version aacd1fab (NOW.md:205 "vars in ead9d52; Worker aacd1fab"; tests.csv:28; version-history.csv:333)
- Own worktree: C:\ct\aud-mnp042b (detached at 2df3c7b). Builder worktree not touched. Auditor A's report not read.
- Nothing pushed, nothing deployed, live Worker/D1/settings not touched. One read-only GET of the live /health (see H1).
- Console checked: FChecklist/corporate-console branch console-cancel-credit, local C:\ct\conref at c0ebebf (= origin/console-cancel-credit, checked with ls-remote).

## What I checked

1. Full diff ead9d52..2df3c7b (3 commits: f5b33ea docs-only CHANGELOG release record; 55bd0c8 the change; 2df3c7b one CHANGELOG line). 13 files: API.md, CHANGELOG.md, KNOWLEDGE.md, OWNER-DECISIONS.md, RULES.md, contract/v1/openapi.json, docs/GO-LIVE-PAID-PATH.md, package.json, src/contract.js, src/settings.js, src/spend.js, src/util.js, test/returned-expiry.test.js (new). Code change is 3 lines of logic: new `endOfIstDayAfter` in util.js, new `returned_expiry_days` setting, one line in `refundOrder`. Nothing else changed by accident. wrangler.toml, migrations, worker.js, api.js, gamepay.js untouched.
2. No migration needed: settings are key/value rows in `tenant_setting`, `getSettings` starts from DEFAULTS, so the live tenant gets 365 without a write; a stored `reinstate_min_days` still parses (probe PB4). No new table/column.
3. Logic vs owner rulings:
   - `endOfIstDayAfter(t, 365)` = 23:59:59.999 IST on (IST date of t) + 365 days. Return on 20 Nov 2026 -> ends 20 Nov 2027 23:59:59.999 IST (day 1 = 21 Nov, day 365 = 20 Nov 2027). Checked at 23:59:59.999 IST, 00:00:00.000 IST and across the 2028 leap day (1 Mar 2027 -> 29 Feb 2028) (probe PB1).
   - Lot is live while `expires_at > now` (spend.js:81, wallet.js:54), so it is usable up to 23:59:59.998 and gone at .999: 1 ms, no practical effect.
   - "only if complete payment was done" / "no refund if payment not done": `refundOrder` refuses any hold not `captured` (409 hold_not_captured); capture refuses underpaid/unverified cash (RX4). The game_pay path (the console's) is credits-only (`reserveItem` + `capture`, gamepay.js:105-116), so the hold is always fully paid by the time it exists as captured.
   - Never shorter than the source lot, null stays null (RX2, RX3).
   - A second cancellation of credits that were already returned and spent again counts from its own day (probe PB3).
4. End to end with the console's real call (functions/_lib/cancel-credit.ts):
   - Request: `POST /v1/refund {type:"order", hold_id}` with the product key, Idempotency-Key = sha256(method+path+body) so every retry has the same key. Moneypenny: route needs an idempotency key (api.js:199), replays the stored 200 answer for the same key and hash (api.js:211-214). Probe PB2: start -> status hold_id -> refund -> same-key replay gives an identical body -> new-key call 409 nothing_to_return. Console counts 200 or `nothing_to_return` as done, anything else (409 hold_not_captured, 5xx, timeout, idempotency_conflict) as retry with back-off. Correct.
   - Before calling, the console demands `status:"paid"`, `paid:true`, a hold_id and no open credit order - matches the ruling.
   - Response: `{ok, returned_credits, money_due_minor}` only (PB2). See L1.
   - Billing "valid until": `creditView` takes `next_expiry` from Moneypenny `GET /v1/balance` (billing.js:72), so the date is Moneypenny's own. Note: next_expiry is the EARLIEST end over all live lots, so with leftover bought credits the date shown is that lot's end, not the returned lot's (PB2: shown 17 Nov 2027 14:30 IST, returned lot 20 Dec 2027). See L2.
5. Deploy steps (`npx wrangler@3 deploy`, `wrangler versions list` for the rollback id, `versions deploy <id>@100%` fallback): checked against wrangler 3.114.17's own deploy code in the local npx cache (wrangler-dist/cli.js). See H1.
6. Wording/docs: rupee sign used (₹1, no letter form); owner rulings quoted verbatim in CHANGELOG and OWNER-DECISIONS; openapi.json matches src/contract.js (ai.test.js regenerates and deep-compares it); package.json 0.4.2 = CHANGELOG top entry. `hold_not_captured` added to the error list (it was already thrown in 0.4.1, only undocumented).
7. Tests: every test file run on its own (free RAM 0.6-1.1 GB), on node SQLite and again with MNP_DB=do (Durable Object adapter). Results below. Probe file test/zz-auditb-probe.test.js (4 tests, all pass) deleted after.

## Test results

- 28 test files (27 shipped plus the probe), each run with its own `node --test --test-reporter=tap <file>`:
  - node SQLite: 409 pass, 0 fail
  - MNP_DB=do (Durable Object adapter): 409 pass, 0 fail
- That is the shipped suite's 405 (matches the CHANGELOG claim; includes the 7 new RX tests) plus 4 probe tests (PB1-PB4).
- Probe file deleted afterwards; the worktree is clean at 2df3c7b.

## Findings

### H1 (High) - the written deploy turns OFF the workers.dev address that the console and IT Services use right now

- Live fact: IT Services `MNP_BASE_URL` and console `MNP_URL` both point at `https://moneypenny.raajat-agarwal.workers.dev`, because the custom domain gives server calls a Cloudflare 403 (NOW.md:225, :231; version-history.csv:327, :332, :333 "workers.dev address switched on ... no code change"). Read-only check today: `GET https://moneypenny.raajat-agarwal.workers.dev/health` -> 200 `{"ok":true,"db":true,"rail":{"ok":true}...}`.
- wrangler.toml at 2df3c7b (unchanged since ead9d52) still says `workers_dev = false`. The switch-on was done outside the repo.
- wrangler 3.114.17 `deploy` (wrangler-dist/cli.js:106091-106155): `deployToWorkersDev = config.workers_dev ?? routes.length === 0` -> false; it reads the live subdomain state (`enabled: true`), sees it is out of sync, and POSTs `{enabled:false}` to `/workers/scripts/moneypenny/subdomain`.
- Effect if `npx wrangler@3 deploy` is run as written: moneypenny.raajat-agarwal.workers.dev stops answering. IT Services can no longer confirm payments to Moneypenny (paid credits not credited, game_pay not marked paid), and the console's game_pay status and the new /v1/refund call fail (refund rows stay 'due' forever, retried daily). The rail is live (rs1 test passed), so this is a live money-path outage.
- The written rollback does not undo it: `wrangler versions deploy <aacd1fab>@100%` only moves traffic between versions; it does not re-enable the workers.dev subdomain. No DB change is needed for rollback (true), but the outage would remain after it.
- Fix (either, before deploy): (a) set `workers_dev = true` in wrangler.toml (keep the custom-domain route) so the file matches live, re-audit that one line; or (b) deploy with `npx wrangler@3 versions upload` then `npx wrangler@3 versions deploy <new>@100% --name moneypenny`, which does not sync triggers/subdomain. In both cases add a post-deploy check of the workers.dev /health, not just the custom domain.
- Not caused by the 0.4.2 code; it is a gap between the repo and live that this release's deploy plan would trigger. It blocks the deploy as written.

### L1 (Low) - console expects `expires_at` in the refund answer; Moneypenny never sends it
cancel-credit.ts:107 reads `r.body.expires_at`; refundOrder returns only `returned_credits, money_due_minor` (PB2). `pay_refund.expires_ms` is always null. Billing does not show the per-game date today (it uses the balance's next_expiry), so nothing wrong is shown. Optional: return the returned lot's `expires_at` (latest end of the lots written) so the console can store the real "valid until" per game.

### L2 (Low) - Billing "Valid until" is the earliest end of all credit, not the returned credit's end
From Moneypenny (`/v1/balance` next_expiry), as required, but with leftover bought credits it shows the bought lot's end (exact purchase time, not end of day). Console wording, not a Moneypenny defect; worth one line to the console builder.

### L3 (Low) - stale text
- README.md:86 still says "credits returned from a refunded order get at least 30 days of life".
- STATE.md:129-132 still describes 0.4.1 as not deployed; no 0.4.2 line.
- CHANGELOG 0.4.1 release record (f5b33ea) says steps 9 and 10 are still to do; the dossier (moneypenny-credits.md:94) says both done 5 Dec.
- GO-LIVE-PAID-PATH.md title/section 5 still say 0.4.1 (historical, acceptable).
- Console repo (not this release): cancel-credit.ts:3-4, CHANGELOG.md:13 and docs/CONSOLE_DECISIONS.md:46 say Moneypenny "keeps the expiry the credits were bought with"; with 0.4.2 that is no longer true.

### I1 (Info)
- "Cancellation date" = the day Moneypenny receives the call. The console calls within about 30 minutes, so a cancel at 23:50 IST can count from the next day (one extra day, in the user's favour). Same if Moneypenny is down for a while.
- The 0.4.1 release record names an IT Services purchase key id (`mk_ef5c...`). It is the public key id, not a secret (the secret is HMAC(master, key_id), auth.js:7). No secret is in the diff.
- `returned_expiry_days` min 1: cannot be set to 0 = "no end" (unlike the other *_expiry_days). Matches the ruling.

## Verdict
One High (H1, the deploy step), no Medium. The 0.4.2 code, tests, contract and docs are correct for the owner rulings; the release must not be deployed with the written `npx wrangler@3 deploy` while wrangler.toml says `workers_dev = false`.

AUDIT: FAIL
