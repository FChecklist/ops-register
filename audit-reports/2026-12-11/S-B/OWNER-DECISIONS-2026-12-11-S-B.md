# Owner decisions received 11 Dec 2026 (S-B), and what was done
1. Step 17 (Housie create-game input audit): done (see below).
2. Housie PR 62: MERGED (merge commit 029da7b) after CI pass on b4f6d09 and mergeable CLEAN. Live 1.17.12 is unchanged; this merge does not deploy.
3. Housie PR 39 prices Rs 2,999 / 4,999 / 7,499: owner-approved as the prices. PR 39 is NOT merged (the owner did not say "merge PR 39"). Ask: merge PR 39 now?
4. Townhall payment key rotation: NOT done (owner: no key rotation).
5. Capacity load test without real game testing: engine-level synthetic run done (CAPACITY-SIM-RESULTS-2026-12-11.md). Platform test still needs a RAM grant and a replica.

## Step 17 result: Housie create-game input audit (corporate-tambola b4f6d09)
- Body size: capped at 60 KB (BRAND_BODY_MAX, for a logo).
- Game id: must match the ID pattern (4-40 characters, letters, digits, - and _).
- Start round: must be an integer. Upper limit: the MAX_AHEAD window (up to the paid window). FINDING: NO lower limit. A start round in the past is accepted at create time. A game whose start is already past has numbers derivable from public drand rounds before its first call. This is a fairness risk. Owner decision needed: add "start must be in the future" (a small code change on a branch, then audits, then deploy with owner go).
- Call gap: whitelisted values only (multiples of 3 at least 6).
- Player count (cap): 1 to 100,000 accepted for all game types (Lucky Draw needs up to 100,000; Bingo and Housie 10,000 by owner).
- Who can join: enum "list" or "anyone" only.
- Config validation: validateCfg; prizes gate (409 for an old game); demo cap.
