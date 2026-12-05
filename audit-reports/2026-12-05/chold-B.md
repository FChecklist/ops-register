AUDIT: PASS
Head audited: 3a9d3d071503471178c4e07686791170fadfbee0 (independent session, auditor B)

Scope: diff of ede2ee7 (live 1.17.2 base) to 3a9d3d0, 22 files. Nothing was edited, committed, pushed or deployed. The tree was clean after every plant (`git status` empty).

## Brief checks
1. **Flag.** PASS. `pages/wrangler.toml` gains only a comment and `CLAIM_HOLD = "1"` (2 added lines). The payment lines (`PAY_HOP_URL`, `PAY_VIA_CONSOLE = "0"`) are unchanged. There is no `TEST_MODE` and no `FAKE_BEACON`. No payment code is in the diff.
2. **Every screen passes the holds.** PASS.
   - `big.js:33-34`, `board.js:34-35`, `zc.js:1712`, `gamelog.js:21` and `gamelog.ts:54-55` all pass the cleaned stored holds.
   - `gamelog.ts` writes `schedule.holds` only when there are some.
   - `lifecycle.ts:67` already passed holds.
   - `modes.ts:19` reads only `goRound`, which a hold cannot move. That is acceptable.
   - Other callers are in `tools/` (simulators). `control.js` and `v2.js` only touch the control messages and do not compute call times. I found no missed caller.
3. **A hold is not shown as an Organizer pause.** PASS.
   - New `claimHoldNow`, `CLAIM_HOLD_STORY` and `CLAIM_HOLD_BANNER` are used on the big screen, board, console and phones.
   - The console and board Resume state is computed from the Organizer's own pause only.
   - The server game log lists only the Organizer's and Hosts' pauses (`stOrg`).
   - The tests cover this, including a real Organizer pause after a hold.
4. **Safety.** PASS. `claimhold.ts` is unchanged. The 60 s limit, host-call, above-2,000, and auto/manual start rules are covered by the 17 tests in `claim-hold-modes-1-17-3`, and all pass. `claimHoldNow` returns false in host-call mode. The `worker.ts` change wraps the hold write in try/catch, so a database error cannot fail a stored claim.
5. **`zgame.js`.** PASS. I did a character diff. The old file is a strict prefix up to `...claimRuleText:BQ});`, and the only change is one inserted `Object.assign(globalThis.ZG,{cleanHolds:wY, claimHoldNow, CLAIM_HOLD_STORY, CLAIM_HOLD_BANNER})`. `wY` is confirmed as `cleanHolds` and `n$` as `resolveControl` in the bundle. The bundle-vs-source test runs the shipped bundle against the source (planted break 5 shows it fails).
6. **Version and wording.** PASS.
   - `package.json`, `releases.json[0]`, `CHANGELOG` and KNOWLEDGE 19 all say 1.17.3.
   - `version.json` is generated at build from `releases.json[0].version` (`pages/version.mjs:12`), and the footer follows it, so they agree.
   - The added lines have no "free", rupee, address, city or tick-box content.
   - No HTML file is in the diff. The `१३९` mark is still in the 46 files that carry it, and none of those were touched.
   - The customer wording is gentle ("A claim is being checked ... carries on by itself").
7. **Tests.**

| File | Result |
|---|---|
| `gameday-pages` (alone, ~12 min) | 15 pass, 0 fail |
| `claim-hold-modes-1-17-3` | 17 pass, 0 fail |
| `claim-hold` | 7 pass, 0 fail |
| `customer-strings` | 183 pass, 0 fail |
| `no-address` | 250 pass, 0 fail |
| `release-1-11-2` | see below |

`release-1-11-2` with the default 5 s timeout gives 13 pass and 2 fail, both on the repo-wide mailbox scan, which takes 34-41 s here. With `--timeout 180000` it gives 15 pass, 0 fail. Those two failures are timeouts caused by the slow environment, not a defect.

## Planted breaks (each reverted with `git checkout`)
1. `CLAIM_HOLD = "0"` in `pages/wrangler.toml`: `claim-hold-modes` gives 1 fail.
2. `gamelog.ts` resolves without holds: `claim-hold-modes` plus the `gamelog` test give 1 fail.
3. `claimHoldNow` loses its host-call rule in `control.ts`: `claim-hold-modes` gives 1 fail.
4. `big.js` drops the holds: `gameday-pages -t "big screen"` gives 2 fail.
5. `zgame.js` bundle `claimHoldNow` loses its host rule: bundle-vs-source test fails.
6. Flag line deleted from `pages/wrangler.toml`: `release-1-11-2` gives 1 fail (pin test).

All six were caught.

## Findings
- LOW: the bundle `zgame.js` is hand-patched, not rebuilt. It is older than the source (the game log "more games" list is 6 in the bundle but 3 in the source). It is correct and tested. A later rebuild must also change `story-pages.test.ts` to expect 3 games. This is a decision for the owner, not a defect of this PR.
- LOW: `release-1-11-2` needs `--timeout` on slow machines (the 5 s default is exceeded by the scan).
- LOW: `modes.ts:19` is the only `resolveControl` caller without holds. It is safe because it reads only the Start press.
- OWNER: run the live false-claim run (REPORT2 section 7) after deploy. The `kit2` `--live-ok` switch is outside this repo and was not reviewed. Decide whether the `zgame.js` rebuild comes later. Check that the live `CLAIM_HOLD` is set wherever the site is served; the Pages config is the only one set.

No HIGH or MEDIUM defects found.
