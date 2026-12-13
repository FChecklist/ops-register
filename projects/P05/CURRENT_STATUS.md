# P05 Games: current status

Date: 13 Dec 2026. Owner of this file: P05 Games session. Plain status; evidence is in the linked files. This replaces the 12 Dec first note, which is out of date.

## Live versions (per coordinator, 13 Dec 2026; the product repos hold the evidence)
- Home 2.6.6: live. Pages deployment bcf62a05 from commit 7e873b1 (tag v2.6.6). Rollback 7b6aebbf.
- Lucky Draw 1.6.9: live (claims device check made unconditional; Pages deployment 6c1a65a6). Rollback c119ec5f (1.6.8).
- Bingo 1.8.11: live (claim device rule, cache cb-game-v39 on zsw.js and autoupdate.js together). 1.8.10 was PR 31, merged 98d46fd.
- Housie 1.17.15: live.
- Console 0.4.17: live. Pages deployment 3e9a2b54 from commit d8abc5f (tag v0.4.17). Rollback f9b0b9ac (0.4.16).

## Games status
- D1 (device binding on pid-only writes) is closed on all three games: Bingo, Housie, Lucky Draw.
- Group C: 3 steps YES (46, 29, 38). The Bingo and Housie reviews add 25 and 34 as YES; see GROUP_C_REVIEWS.md.
- Games step status table: projects/P05/GAMES_STEP_TABLE.csv (59 owner-list steps). Steps 19, 28, 37 and 45 are recorded as NO owner (needs a browser walk with a test account or a form submit).

## Registers
- USB registers: Bingo in corporate-bingo PR 32 (merged); Common in corporate-game-core PR 2 (merged). Housie USB was done earlier (corporate-tambola PR 68).

## Owner items
- Bingo brochure.pdf: check that the old sentence is gone (owner item; not verified by the builder).
- Cloudflare JavaScript detections: kept ON (DEC-P05-014). Step 77 is recorded as NO, accepted by the owner.
- Housie wording constant: the money wording in apps/edge/src/console-words.ts differs from live Terms 2.3. Live Terms 2.3 is the source of truth (ops-register PR 161). A DEC row for this has not been assigned by the P05 builder.
- Tolerance window for cached clients: 4 hours recommended (owner decision).
- Lucky Draw: check that no live game is running before a deploy.

## Decisions
- DEC-P05-014: Cloudflare JavaScript detections kept ON.
- DEC-P05-015: Bingo wording option B (PR 29, merged; 1.8.10 in PR 31).
- DEC-P05-016: Lucky Draw cross-page cancel wording, option A (later release).
- DEC-P05-017: login rules per game.

## Follow-ups (not started)
1. Generator fixes for legal pages (Bingo; ops-register PR 167). make-legal-pages.mjs is disabled by design; the frags are the source.
2. Per-IP caps (D2) for claims, vote and over routes in Housie and Bingo.
3. Lucky Draw cross-page wording (DEC-P05-016) in a later release.
4. Bingo 1.8.12: remove the cached-client tolerance once the window has passed.
5. Lucky Draw form-error checks (steps 19, 28, 37, 45): owner browser walk, as above.

## Live versions, verified 13 Dec 2026 (replaces the older version lines above)
| Product | Version | Commit | Deploy id | Rollback |
|---|---|---|---|---|
| Lucky Draw | 1.6.10 | e9f87e0b8f6c | a0d50b57 | 6c1a65a6 (1.6.9) |
| Bingo | 1.8.12 | 2c7bb228ae14 | a1a55826 | 69616765 (1.8.11) |
| Housie | 1.17.15 | 601c23a4b96d | 78936a43 | fb156d39 |
Housie 1.17.16 (PR 69) and the reload fix (PR 71) are not deployed. The older Lucky Draw 1.6.9 and Bingo 1.8.11 lines are history.
