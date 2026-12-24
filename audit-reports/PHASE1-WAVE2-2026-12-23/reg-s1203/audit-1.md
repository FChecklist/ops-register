# REG-S1203 audit 1: PASS (code)
Head: 64314a7f2f9fda9591514d351e7479b623e9e8a2 (read-only, gh; tests not run here)
- Setting: pages/wrangler.toml:28 CLAIM_HOLD = "1"; apps/edge/src/claimhold.ts:12 on only for "1".
- Readers of call times pass holds: big.js:34, board.js:35, gamelog.js:21, zc.js:1840, edge gamelog.ts:69-70, lifecycle.ts:73 (callTimeMs, end bound, stop); phones use ControlTracker (control.ts:465).
- Without holds, by design or unaffected: zc.js:1840 Pause button state, modes.ts:20 (goRound only), control.ts:545-572 (organizer Pause/Resume).
- Tests: claim-hold.test.ts, claim-hold-modes-1-17-3.test.ts (flag and five readers), claim-hold-keep-all-1-17-12.test.ts. PR #91 head 44d3312: typecheck, each-file success. No checks on the merge commit itself.
Open: tracker evidence still says "Build pending" and nothing switched on without the owner's go, yet master sets "1": deploying master switches it on. Live state not checked. Done-when also needs a second PASS (or the owner's one-PASS rule) and a register evidence row.
