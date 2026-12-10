# Audit record: corporate-bingo claim check (1.8.7), head 9c58385b8a06e458369728a61de168de5933feca (10 Dec 2026)
Branch fix/bingo-claims-and-cap-2026-12-10 (cap 500 from c311b78; claim check from 7826c4c; fixes 743d702, 9c58385). NOT deployed.

## History of this branch's audits
- 7826c4c: audit A FAIL (round 2+ used the base game id; batch cost unbounded; test seam not reset; bad claims dropped silently). Audit B FAIL on item 9 wording (verdict re-read as PASS, intent met).
- 743d702: audit A FAIL (cache read in one statement over the D1 bound-parameter limit; retries never converge for late-game claims). Audit B PASS on intended meanings.
- 9c58385: audit A PASS (chunked read; batch cap 12 per request; late-game cold cache needs at most 13 requests, a slow first claim, not a safety defect). Audit B PASS on all 11 items.

## Gate status
- Two PASS on the exact head 9c58385 (A and B): MET.
- CI on 9c58385: NOT CONFIRMED. No workflow runs are listed for the branch at this check (GitHub unreachable at one check; the list was empty at another). Needs a passing CI run on this exact head.
- Owner go-ahead: NOT GIVEN.
- Rollback id to record before deploy: live Bingo 1.8.5 deploy 71da1007 (rollback 1ef0bca5). Confirm the live deploy id before deploy.
- zsw.js cache: branch carries cb-game-v37; live is v36 (not yet shipped), so the bump takes effect at the next deploy.

## Open items for the owner (not decided)
1. Refused claims: the server still returns success for a refused claim, so the phone drops it. Report refused claims back to the phone, or keep dropping?
2. Cap: 500 for Bingo (this branch) and Housie (live 500). Confirm.
3. Games above 500 players: no claims stored, no claim holds, no claim check. Capacity for 10,000 (Bingo, Housie) and 100,000 (Lucky Draw) is NOT verified; needs a load test.
4. Cold-cache first claim in a late game can take up to 13 retries (about 13 requests). Accept, or warm the cache from the lifecycle tick?
