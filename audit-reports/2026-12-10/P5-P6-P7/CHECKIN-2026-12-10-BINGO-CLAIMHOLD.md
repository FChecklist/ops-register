# Check-in record: Bingo claim-pause (corporate-bingo PR 26, release/1.8.6), 10 Dec 2026
Nothing deployed. Read-only audits on an existing branch head. Standing approval for internal audits only.

## What the earlier audit found (8d5ebd9, audit A FAIL, audit-reports/2026-12-08/bingo-186-A.md)
1. Server dropped holds after the 20th: already-called numbers moved on phones (reproduced: 531 to 1181 positions moved).
2. Game log wrote "Paused by the organizer" for every claim hold (false line in the 365-day log).
3. Claims route does not check idx or time against the calls made, so holds can be opened with untrue claims (including before the first number).
4. A claim for an already-won prize still holds the game.

## Follow-up commit on the same branch
- 5bd6134 (Sonnet 5.5 co-author): cap 300 holds per game, no new hold past it; game log lists only organizer pauses; new test claim-hold-many-1-8-6.test.ts.
- Status of items 1 and 2: addressed in 5bd6134 (to be confirmed by the audits below).
- Status of item 3: NOT addressed by 5bd6134 (to be confirmed by audit A, item 5).
- Status of item 4: not addressed (organizer/product decision).

## Consistency issue (should-fix)
- Bingo cap is 300 (MAX_HOLDS in packages/beacon/src/control.ts). Housie cap is 500 (MAX_HOLDS_PER_GAME, corporate-tambola 1.17.12, live). Two games, two numbers, same rule: the owner should pick one.

## Independent audits started 10 Dec, head 5bd613499eb4b16eb2fbe50bca2a277b1ab144b3
- Audit A (adversarial, Sonnet): running.
- Audit B (checklist, Haiku): running.
Results to be recorded in the next check-in.

## OWNER-NEEDED
1. Claims route (item 3): should the server check claim idx and time against the calls made before opening a hold? This is engineering work (its own PR), not a wording change.
2. Cap: 300 (Bingo) or 500 (Housie) for both? Which number do the public rules promise?
3. Deploy of the Bingo claim-pause fix (after both audits pass and CI on the head): needs your go-ahead, with a rollback id recorded first (current live Bingo 1.8.5 deploy 71da1007, rollback 1ef0bca5).
