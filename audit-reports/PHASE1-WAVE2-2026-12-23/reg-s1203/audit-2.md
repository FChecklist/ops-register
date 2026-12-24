# REG-S1203 audit 2: PASS (minor findings)
Head: FChecklist/corporate-tambola master 64314a7f2f9fda9591514d351e7479b623e9e8a2. Read through gh only; tests not run; no CI runs or check-runs returned for this head.

Evidence (apps/):
- Stored holds are used for call times by web/public/big.js:33-34, board.js:34-35, zc.js:1840, gamelog.js, edge/src/gamelog.ts:69-70, lifecycle.ts:73 (report, claim window).
- A prize is recorded only after matching phone reports (edge/src/winners.ts acceptVotes); hand-over needs that prize row. Public results read only `settled`. No early payment path found.

Minor findings:
1. edge/src/gamelog.ts:91 labels every stored claim "accepted" (or "prize taken") before any check, including while held and D-22 extra rows; report e-mail counts them.
2. claimhold.ts: several claims in one POST add 1 to k (worker.ts, one startClaimHold per POST), and decidedCount counts any settled/bogey row, so numbers can resume with a claim unchecked.
3. PR 91 extra claim opens no new hold (worker.ts: `if (!slotTaken) fresh += got`); sent after the first hold closed, it is checked while calling continues.
4. pages/wrangler.toml:28 has CLAIM_HOLD="1", while the row says nothing is switched on without the owner's go. Deployment state not checked.
