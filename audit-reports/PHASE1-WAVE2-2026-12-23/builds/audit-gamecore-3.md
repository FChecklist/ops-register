AUDIT: PASS
Head audited: 5a31baa6fbf93f8db6a10ed7ca1fc0388fcf5e18 (independent session)

Repo FChecklist/corporate-game-core, pull request 3, branch fix/audit-docs-ci-2026-12-23-game-core, base main (be96e7bc, which is the current tip of main, so the branch is up to date). Audited 23 Dec 2026 from `gh pr diff`, the GitHub contents API at the exact head, and the CI job log. Nothing was installed, cloned, built, pushed or commented.

## Plain statement on what CI proves
The green check proves Lucky Draw only: 14 tests in one file (`tests/luckydraw-owner/luckydraw.test.ts`). The repo at this head has exactly four test folders and four test files: `tests/luck-owner`, `tests/tictactoe-owner`, `tests/snakes-owner`, `tests/luckydraw-owner`. There are no Housie, Bingo or shared-core test files anywhere (checked the full file tree, 104 files, not truncated). `packages/bingo` (5 files) and `packages/core` (18 files) have no tests; there is no Housie package in this repo at all. `tools/conformance.ts`, `tools/sim/*` and `tools/journey/*` exist but the workflow does not run them, and `tsc` typecheck is not run either. The old failing Luck by Chance test (`tests/luck-owner/luck-owner.test.ts:169`, "R8 reactions") is still in the repo, unchanged and still failing; it is simply not run.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. PR body, lines 1, 3 and 4: three lines are really cut off at 120 characters and end in a literal "..." (checked through the REST API, not a display effect). The cut lines are the opening summary ("...nothing for Tic Tac Toe, Snakes and Ladders or Luc...") and both per-point descriptions (AUD-GCR-01 and AUD-GCR-04). What can be read is true and matches the diff, and the follow-up paragraph and the CI paragraph are complete, so the body is not misleading; but the record of what changed per point is incomplete. Fix by editing the PR description (this does not change the head).

### Minor
1. PR body, line 9: the follow-up paragraph (commit 5a31baa, the exclusion) sits under the heading "Not verified". It is a change, not an unverified item; it belongs under "What changed".
2. `.github/workflows/test.yml:31`: Bun version is not pinned (`oven-sh/setup-bun@v2` default). The audited run used bun 1.5.0 (9749a871a). A later Bun release could change the result with no repo change. The PR body says this openly.
3. `.github/workflows/test.yml:30-31`: actions are pinned by tag (`@v4`, `@v2`), not by commit SHA. `.github/workflows/test.yml:32`: `bun install` runs without `--frozen-lockfile` although `bun.lock` is committed.
4. `.github/workflows/test.yml:15,23`: workflow and job are both named `test`. A green "test" check can be read as "all tests pass" when it means "Lucky Draw tests pass". The comment at lines 9-14 explains it, the check name does not.
5. Branch `main` has no branch protection, so no check is a required check. `test` is the only check that exists and it is green; nothing enforces it at merge.
6. `README.md` was not updated to mention the new workflow or the new test folder. `README.md:28` still says "Coders do not test here; independent test authors own the conformance suite", and the three older test folders each have a `README.md` mapping tests to their rules book; `tests/luckydraw-owner` has none.
7. No version step: `VERSION` and `package.json` stay at 0.9.11 and `docs/VERSIONS.md` gets no new row. Earlier rows 0.9.9 to 0.9.11 are "test tooling only" and "docs only" steps, so by this repo's own habit a row could be expected. No sources that a site vendors are changed, so nothing needs re-vendoring. Owner's call; not a defect in the claims.
8. `tests/luckydraw-owner/luckydraw.test.ts:70-76`: helpers use `as any` throughout, and CI runs no typecheck, so a change to the shape of setup, events or state would be caught only if it changes behaviour.
9. Test gaps (not wrong, just not covered): the entry cap and "The draw is full." (`packages/luckydraw/src/index.ts:58,64,79`); the `rehearsal` cap; `idKind: "email"`; `prizes` parsing; `prizePositions`; a second draw in manual mode (only the automatic mode is re-tried at line 156-162); "organizer" as a positive manual drawer (only "host" is the positive case at line 154); fractional winner counts.
10. Builder results CSV (`build-results/docs-ci-bingo-gamecore.csv`, the two AUD-GCR rows): still gives the old head bf4e4b8 and says the job is RED with an owner decision needed. It was not updated for commit 5a31baa. The task text speaks of "five files"; the PR changes four.
11. Commits are not signed (verified=false on all five). The last commit uses scope `game-core`, the first four `core`.

## Judgement per claim

### (1) AUD-GCR-01
- `docs/VERSIONS.md:1` now reads "Version history of the core (0.1.0 to 0.9.11)". The table in the same file starts at 0.1.0 and its last row is 0.9.11; `VERSION` is 0.9.11 and `package.json` version is 0.9.11. True.
- `README.md:26`: the sentence "a release is a git tag `core-X.Y.Z`" is replaced by "The repository has no git release tags; every version is listed in `docs/VERSIONS.md`." Checked: `gh api repos/.../tags` returns an empty list, `git/matching-refs/tags` returns an empty list, releases count is 0. The PR created no tag. True.
- Docs-only change, no test is possible or needed.

### (2) AUD-GCR-04: workflow and test
- `.github/workflows/test.yml`: triggers `pull_request` and `push` to `main`; `permissions: contents: read`; one job on `ubuntu-latest` with a 20 minute limit; steps checkout, setup-bun, `bun install`, `bun test $KEPT_TESTS`. No secrets, no deploy, no database. Matches the claim, with the follow-up limit in (3).
- The test file imports the real code: `luckyDrawRules`, `winnersFor`, `rankOf`, `registerWhy` from `packages/luckydraw/src` and `newClock` from `packages/core/src`. Nothing is mocked or stubbed. Read against `packages/luckydraw/src/index.ts` (81 lines) and `packages/core/src/ids.ts` at the same head.
- 14 tests, 45 expect() calls; no `skip`, `todo` or `only`. No test that cannot fail. Per test (line numbers in the test file):

| # | Line | Test | Real path exercised | Would fail if |
|---|---|---|---|---|
| 1 | 78 | same entries, same beacon, same winners | `init`, `registerMany`, `tick`, `finishDraw` | the draw used anything random, did not end, or drew a different count. Partly a sameness check of a pure function, but it also asserts `over` and 5 winners. |
| 2 | 86 | registration order does not matter | same, entries reversed | winners depended on entry order |
| 3 | 91 | another beacon, another draw | `winnersFor` | the beacon were ignored in the rank |
| 4 | 96 | rank is SHA-256 of public inputs | `rankOf`, `winnersFor` against `node:crypto` SHA-256, a separate implementation from the repo's own `sha256Hex` | the prefix, field order, hash or sort direction changed. Strongest test in the file. |
| 5 | 102 | nobody wins twice with repeated entries | `winnersFor` de-duplication | the `Set` were removed (5 winners with repeats) |
| 6 | 107 | same ID typed two ways is one entry | `normId` through `registerMany`, `register`, `registerWhy` | cleaning or the already-in check broke |
| 7 | 114 | more winners wanted than entries | `finishDraw` outcomes and place names | extra or repeated winners, wrong places, missing end outcome |
| 8 | 121 | winners 0, -2, NaN, "lots" refused | `init` line 43 | the at-least-one check were dropped (closeAt is valid here, so only that check can throw) |
| 9 | 127 | automatic draw without draw time refused | `init` line 45 | the draw-time check were dropped (winners is valid here) |
| 10 | 130 | bad IDs not entered | `register`, `registerMany`, `registerWhy` with "", spaces, "--", "A@1", 31 characters | any of these were accepted, or the reason text changed. Time and clock are valid, so the ID is the only reason. |
| 11 | 138 | no registration at draw time or while paused | `step` lines 53 and 58, `registerWhy` | the close-time check or the pause check were dropped (with a paused clock frozen at 0 the entry would otherwise go in) |
| 12 | 144 | automatic draw waits for time and beacon | `tick` at 999 with beacon, `tick` at 1000 without, `draw` event in auto mode | any of the three conditions on line 69 or the mode check on line 67 were dropped |
| 13 | 150 | manual draw only by Organizer or Host, with a beacon | `canControlClock`, line 67 | a player could draw, an empty beacon could draw, or a host could not |
| 14 | 156 | a finished draw never draws again | `step` line 53, `registerWhy` line 75 | the `over` check were dropped (winners and outcomes would change) |

- Test data: IDs are "E1000" to "E1199", "A1", "B2", "C3", "A-1101", "a 1101", "A/1101", "B-2", "E1", "E9999", "G1", "beacon-abc", "beacon-xyz". The only "@" value is "A@1", an obvious fake with no domain. No phone-like data, no names, no real e-mail addresses.
- Every item in the builder's list is present: same seed same winners (1, 2), independent SHA-256 (4), different beacon (3), nobody wins twice (5, 6, 7), wrong winner counts (8), no draw time (9), bad and e-mail-like IDs (10), late or paused registration (11), draw by a player (13), second draw (14).

### (3) The follow-up commit 5a31baa
- Visible: yes. `.github/workflows/test.yml:9-14` names the three folders left out, the three games, the date and the owner's answer A, and line 27 explains the `./` prefix.
- Reversible: yes. One value, `KEPT_TESTS` at line 28; adding a folder brings a game back. No other file is involved.
- Honest in the PR body: yes. The follow-up paragraph (complete, 682 characters) names the three folders, says the owner answered A, says no test was edited, deleted or skipped, and says Lucky Draw is the only kept-product test. The CI paragraph says the earlier head bf4e4b8 failed only on `tests/luck-owner/luck-owner.test.ts:169` and that the test "is just no longer run by this workflow". Only its place under "Not verified" is wrong (Minor 1).
- No test edited, deleted or skipped: confirmed. The PR's file list is four files (two added, two modified by one line each); none is under `tests/luck-owner`, `tests/tictactoe-owner` or `tests/snakes-owner`. The new test has no skip or todo.
- "No Housie, Bingo or shared-core tests": confirmed, see the plain statement at the top.

### (4) Anything else
- Files changed: exactly four. `.github/workflows/test.yml` (+27), `README.md` (+1 -1), `docs/VERSIONS.md` (+1 -1), `tests/luckydraw-owner/luckydraw.test.ts` (+100). No package source, no manifest, no wording, no payment code, prices, seller identity, legal text, TEST_MODE or switches. No product flow or specification change.
- Version: no bump (Minor 7).
- Secrets and personal data: none in the diff, the PR body or the commit messages read. The workflow asks for read-only contents permission.
- Owner wording rules: no "I / my", no "Rs", no tick boxes or Accept buttons in the changed lines. No user-facing wording is changed.
- History: five commits in a straight line from the tip of main. The PR timeline shows no force-push event.
- CI on the exact head: `gh pr checks 3` shows one check, `test`, pass. Run 51362219287, event pull_request, head SHA 5a31baa6fbf93f8db6a10ed7ca1fc0388fcf5e18, conclusion success. All steps success: checkout, setup-bun, `bun install`, `bun test $KEPT_TESTS`. Job log: bun test v1.5.0, 14 pass, 0 fail, 45 expect() calls, "Ran 14 tests across 1 file". It is the only run for this head. Checks that did not run: none other exist (no typecheck, no lint, no conformance, no push-to-main run).

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-GCR-01 | FIX | CONFIRMED | Heading 0.1.0 to 0.9.11 matches the table's first and last rows and `VERSION`; README line 26 no longer claims tags; the repo has zero tags and zero releases; the PR made none. |
| AUD-GCR-04 | FIX | CONFIRMED | Workflow runs `bun install` and `bun test` on pull_request and push to main; 14 real tests against `packages/luckydraw`, each can fail; CI green on the exact head. Scope is Lucky Draw only, by the owner's answer A, stated in the workflow comment and the PR body. |
| Follow-up 5a31baa (exclusion) | OWNER-DECISION applied | CONFIRMED | Visible, reversible, honestly described; no test edited, deleted or skipped. The builder CSV still shows the old head and RED (Minor 10). |

## Not verified
- The owner's answer A of 23 Dec 2026 itself: taken from the task text, not seen in any source available here.
- The tests were not run locally (no install or build allowed); CI is the only run evidence.
- The push-to-main trigger: it can only be seen working after a merge.
- That the old "R8 reactions" failure is the only failure on a full `bun test`: the run for the earlier head bf4e4b8 (51358297759) was not re-read; only the run for the exact head was.
- The three excluded test files and the Tic Tac Toe, Snakes and Luck packages were not reviewed, beyond confirming the PR does not touch them.
- `tools/conformance.ts` and the `tools/sim` scripts were not read or run.
- `newClock` and `gameNow` source lines were not read directly; their behaviour is taken from the passing boundary tests (999 does not draw, 1000 does).
- Whether a future Bun version changes the result.
- The registry rows (ops-register), the product database version record and any live site: outside this PR.
