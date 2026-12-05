# Moneypenny 0.4.2 audit A (returned credits valid to end of day 365 IST)

- Repo: FChecklist/moneypenny, branch `mnp-returned-credit-365`
- Head audited: `2df3c7b8d32816f5c3e22f52633bf69b556a1938`
- Auditor worktree: `C:\ct\aud-mnp042a` (detached at 2df3c7b; the builder worktree was not edited)
- Nothing pushed or deployed. The live Worker, D1, settings and secrets were not touched. No keys were read.

## Base claim
`git diff ead9d52 f5b33ea` touches only `CHANGELOG.md` (the 0.4.1 release record). **Confirmed.** I did not check from here that the live Worker is aacd1fab: that would mean touching live.

## Scope of the change (f5b33ea..2df3c7b)
Code: `src/util.js` (+`IST_OFFSET`, +`endOfIstDayAfter`), `src/spend.js` (one line in `refundOrder`), `src/settings.js` (+`returned_expiry_days` 365, 1..3650; `reinstate_min_days` doc only), `src/contract.js` (refund text, +`hold_not_captured` in errors), regenerated `contract/v1/openapi.json`, `package.json` 0.4.2. Docs: API, RULES, KNOWLEDGE, OWNER-DECISIONS, CHANGELOG, GO-LIVE-PAID-PATH section 9. New test file `test/returned-expiry.test.js`. Nothing else changed. No changes to prices, packs, seller or invoices, and nothing touches `MNP_MASTER_SECRET`. The ₹1 line in the CHANGELOG now uses the rupee sign.

## What I checked
1. **Date maths.** `endOfIstDayAfter(t,d) = (floor((t+330m)/DAY)+d+1)*DAY - 330m - 1`. I compared it with my own reference, which adds calendar days to the IST wall date using `Date.UTC`. Fixed cases: 00:00 IST; 23:59:59.999 IST (18:29:59.999 UTC); 00:00 IST next day (18:30 UTC); 05:29 and 05:30 IST (the UTC date crossover); 31 Dec to 1 Jan; 31 Jan; 1 Mar 2027 → 29 Feb 2028; 29 Feb 2028 → 28 Feb 2029; 28 Feb 2028 → 27 Feb 2029; 31 Dec 2027 → 30 Dec 2028 (leap year). I also brute-forced every ~7 minutes from 2026 to 2028 for d = 1, 365 and 3650. **All match.** IST has no daylight saving, so a fixed offset is correct.
2. **"365th day".** Cancel on IST day D → the lot ends at 23:59:59.999 IST on D+365, as the brief defines it. Through the API: balance and reserve still work at end−1 ms, the sweep at end−1 expires nothing, and at `end` the balance is 0 and the sweep expires the lot. Every read path (`spend.js:81/132`, `wallet.js:54/174`, `convert.js:41`) uses `expires_at > now`. `expireLots` and `reconcile` use `<= now`. These agree.
3. **Paid only.** A hold that was never captured gets 409 `hold_not_captured`. A partly paid cash part means capture is refused (422), so the refund is 409 and nothing comes back (builder's RX4 passes). The guard `h.status !== 'captured'` was already there and is unchanged.
4. **Multi-lot and partial returns (probe).** I built one hold over a bought lot with an end, a bought lot with no end, and a bonus lot whose own end had already passed. I returned 250 credits on one day and the rest on another, at 23:59:59.999 IST. Each returned lot's end = max(source end, end of day+365 from that return's own date). The no-end lot stays no end. The already-ended bonus source gets a fresh 365-day end. `verifyBalances` is clean.
5. **Reversed origins, debt withholding, chargeback.** Code is unchanged: `isReversed` → not restored, and `withholdDebt` runs before the expiry is worked out. Probe: a chargeback after a return removes the 365-day returned lot, the balance is 0, and the ledger is clean. The existing audit4/hardening tests pass.
6. **Idempotent replay.** Same key, replayed across IST midnight → same answer, one lot, end unchanged. A second return → 409 `nothing_to_return`.
7. **Other readers.** A grep finds no code that reads `reinstate_min_days` any more. The only other `reinstate` lot is in `convert.js:130` (rejected conversion, no end). It was already there, outside the claim and unchanged. `giveBack` (release before capture) restores the original lots and does not use this rule, which is correct.
8. **Settings.** A tenant can still store `reinstate_min_days` (900 → 200) and it is ignored. `returned_expiry_days` accepts 3650 and refuses 0, 3651, 1.5, "365", null and −1 (400). If a stored row lacks the new key, it falls back to the default (365) through `SCHEMA.def`.
9. **Contract and docs drift.** `ai.test.js`'s "file is up to date" check passes, so the openapi file was regenerated. The `gen-rules.js` output is in RULES.md line for line.
10. **Suite.** I checked free RAM first (0.88 GB), then ran one file at a time. **405 pass / 0 fail on node:sqlite and 405 / 0 with `MNP_DB=do`**, which matches the CHANGELOG. Probe tests (6, also run under `MNP_DB=do`) all passed and are now deleted. The worktree is clean.

## Findings

**L1 (Low): the last millisecond.** The docs say the credits are "valid to 23:59:59.999", but at exactly 23:59:59.999 IST they are already gone, because reads use `expires_at > now` and the sweep uses `<= now`. In practice they are usable to 23:59:59.998.
- Repro: return at 10:00 IST 20 Nov 2026, set clock = `endOfIstDayAfter(...)`, balance = 0.
- Effect: 1 ms, never longer than the ruling allows, so no money risk.
- Fix if wanted: store 00:00:00.000 IST of D+366 (exclusive), or change the wording to "until midnight".

**L2 (Low): stale docs.** Two docs still give the old rule:
- `OWNER-DECISIONS.md:31` says "returned credits last at least 30 days". It sits just above the new 5 Dec section, so the file now contradicts itself.
- `README.md:86` says "credits returned from a refunded order get at least 30 days of life".

**L3 (Low, for the owner): "cancellation date" is really the day of the refund call.** The date counted from is the day `/v1/refund` runs. That is later if the console retries late or if the call goes through an AI-key approval (`ai.js:41` runs on approval, up to 24 h later). It can only make the life longer, not shorter. The docs already say the console calls it right after the cancel.

**L4 (Low, for the owner): ruling interpretation.**
- "End of the 365th day" is taken as D+365 (the cancel day counts as day 0). If the owner counts the cancel day as day 1, it should be D+364.
- 365 days is not one year when 29 Feb falls in between. For example, a cancel on 1 Mar 2027 ends on 29 Feb 2028.
- Returned **bonus** credits, including ones whose own end has already passed, also get a fresh 365 days. Before 0.4.2 they got 30. This follows the ruling's wording but is worth the owner knowing.

No High or Medium findings. The money logic (paid-only guard, reversed origins, debt withholding, partial returns, idempotency, sweep) is correct and unchanged apart from the expiry line. The expiry maths is correct at every boundary I tested.

AUDIT: PASS
