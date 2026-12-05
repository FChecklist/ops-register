AUDIT: PASS
Head audited: 3a9d3d071503471178c4e07686791170fadfbee0 (independent session, auditor A)

No HIGH or MEDIUM defects found. Files read: `git diff ede2ee7 HEAD` (22 files; source, screens, bundle, config, notes). The builder's own tests were re-run by me; none of the numbers below are copied from REPORT.md.

## Requirement check (BRIEF.md items 1-7)
1. **Switch (OK).** `pages/wrangler.toml:27` is the only config change, `CLAIM_HOLD = "1"` in `[vars]`. `apps/edge/wrangler.toml` and `apps/cron/wrangler.toml` are untouched. No TEST_MODE, payment flag or payment code appears in the diff. `PAY_VIA_CONSOLE` stays "0".
2. **Screens pass the holds (OK).** `big.js:33-34`, `board.js:34`, `zc.js:1711` (`ZG.cleanHolds(cf.holds)`), `gamelog.js:21` and `gamelog.ts:54` (`storedHolds`) all pass the holds. I grepped every `resolveControl` caller. The remaining ones are `lifecycle.ts` (already passes holds), `modes.ts` (reads only `goRound`, which a hold cannot move), `zgame-browser.ts`, and `tools/` simulators (not shipped). No missed product caller.
3. **A hold is not an Organizer pause (OK).** `CLAIM_HOLD_STORY` and `CLAIM_HOLD_BANNER` (`story.ts`) are used on big, board, console (`zc.js:1417`, `:1483`) and phones (`z.js`). `board.js:176` has `paused = pausedNowB() && !holdNowB()`, so Resume is not enabled by a hold alone. `gamelog.ts` lists only Organizer or Host pauses (`stOrg`). The Organizer's own pause is covered by the in-hold test.
4. **Safety (OK, by tests).** `claimHoldNow` returns false in host-call mode. The 60 s limit, the 2,000-person rule, auto/manual start and the worst-case finite-time test are all in `claim-hold-modes-1-17-3.test.ts` and `claim-hold.test.ts`, and they pass. `worker.ts` now wraps `startClaimHold` in try/catch, so a database error cannot fail a stored claim.
5. **zgame.js (OK, LOW note).** The diff is one added line (`Object.assign(globalThis.ZG, {cleanHolds, claimHoldNow, CLAIM_HOLD_STORY, CLAIM_HOLD_BANNER})`), and nothing else changed. The bundle-vs-source test runs the shipped bundle against the source and compares answers. My break 3 failed it.
6. **Version and wording (OK).** `package.json` 1.17.3, `releases.json[0]` 1.17.3, CHANGELOG 1.17.3, KNOWLEDGE 19. `version.json` and the footer are generated from `releases.json[0]` by `pages/version.mjs`, so they agree (`version-stamp` test passes). The added lines have no "free", no address or city words, no tick boxes. `customer-strings` (183) and `no-address` (250) pass. No HTML pages were changed. No mailto or link was added or changed.
7. **Tests (below).**

## Test counts (each file on its own, final tree)
| File | Result |
|---|---|
| gameday-pages | 15 pass, 0 fail (59 s on this machine) |
| claim-hold-modes-1-17-3 | 17 pass, 0 fail |
| claim-hold | 7 pass, 0 fail |
| release-1-11-2 | 15 pass with `--timeout 300000`; 13 pass, 2 fail with the default 5 s timeout (see LOW-1) |
| customer-strings | 183 pass, 0 fail |
| no-address | 250 pass, 0 fail |
| gamelog (edge) | 12 pass, 0 fail |
| claim-ui-pages | 25 pass, 0 fail |
| story-pages | 6 pass, 0 fail |
| version-stamp | 4 pass with `--timeout 300000`; 3 pass, 1 fail at the default timeout (LOW-1) |

## Planted breaks (each reverted with `git checkout`; `git status` clean at the end)
1. `pages/wrangler.toml` flag changed to "0": `claim-hold-modes-1-17-3` failed (16 pass, 1 fail).
2. `big.js` stops passing holds to `resolveControl`: `claim-hold-modes-1-17-3` failed (1 fail), and gameday "big screen" tests failed (2 fail).
3. `zgame.js` hand-added `claimHoldNow` loses its host-call rule: the bundle-vs-source test failed (1 fail).
4. `gamelog.ts` passes `[]` instead of the stored holds: the gameday game-log test failed (1 pass, 1 fail).

All four guards caught the break.

## Findings
- LOW-1: `release-1-11-2.test.ts` (the 30 s "owner's mailbox name" text scan) and `version-stamp.test.ts` (the real build, about 60 s) exceed bun's default 5 s timeout on this slow machine. They pass with `--timeout 300000`. They are timeouts, not defects, and the builder reported the same flake. Run them with a longer timeout when deploying from a slow machine.
- LOW-2: `apps/web/public/zgame.js` is hand-patched, not rebuilt, so the bundle is older than `more-games.ts`. The live game log shows 6 games and the source says 3. The builder flagged this as a separate decision, and it is not part of this release. The bundle-vs-source test protects the four new exports only.
- LOW-3: `bun run typecheck` and the full ~300-file suite were not run by me. I ran the claim-hold, screen, wording, address and version files.

## OWNER items (do not fail the audit)
- Decide the `zgame.js` rebuild and the 6-vs-3 games question (LOW-2).
- After deploy, run the live false-claim run with kit2 as REPORT.md section 7 describes. It needs an owner game with the TSTE IDs on its list.
- If the site is ever served from the standalone Worker, `CLAIM_HOLD = "1"` must also be set in its own `[vars]`.
