# P05 blockers and owner items

| # | Item | Type | Source |
|---|---|---|---|
| 1 | **Bingo Terms mismatch**: the Terms text changed under the same version (owner: keep it, section 8 wording changes under the same version). Open mismatch: `documents.ts:72` still says the product "keeps no credit", while `terms.html` says the payment stays as credit. | OWNER decision recorded (keep version); code wording fix Open | plan sections 31 and 37 |
| 2 | **Console test choice**: `release-0-3-0.test.ts` is red on PR 30. Owner picks: (a) drop 0.3.0 from the list, (b) raise the cap to 21, or (c) later. | OWNER-NEEDED | plan sections 38 and 40 |
| 3 | **Home Terms credit wording** for Bingo (release 2.6.6). Rollback id unverified. | OWNER-NEEDED | plan sections 38 and 40 |
| 4 | Cached `consent.js` (max-age 3600) could record a consent hash for a sentence the page never showed, for up to an hour | Open (builder) | plan section 37 |
| 5 | Lucky Draw refund wording held; co-host accept screen not built | Owner hold recorded | plan sections 25 and 27 |
| 6 | Hidden games (tic-tac-toe, snakes-and-ladders, luck-by-chance) release decision | OWNER-NEEDED | VERSIONS.csv |
| 7 | Bingo label check 1.8.6 vs 1.8.7 (S-B brief) | Open until confirmed | SESSIONS-24H section 3 |
| 8 | Load test for 10,000 players (Bingo, Housie) and 100,000 (Lucky Draw) on a replica. No capacity promise until it passes. | Open (builder) | SESSIONS-24H section 3 |
| 9 | Live payment switch state | UNKNOWN; check live | [GATES.md](../../GATES.md) money switch rule |
