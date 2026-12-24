AUDIT: PASS
Head audited: f829dc09299cfa8d67779fe9ce594b96d368b300 (independent session)

Repository FChecklist/corporate-luckydraw, pull request 38 (WO-32, version 1.7.4), open, not merged, mergeable CLEAN, not a draft. Round 2 (delta audit) of the round-1 FAIL on head 541a9eb8d4d0ff605b499b13e7032f4f95158477. Audit date 24 Dec 2026. Read-only: nothing pushed, merged, commented or deployed in the repository. The throwaway clone was deleted (list at the end).

Step 1 done: `gh pr view 38` answered headRefOid f829dc09299cfa8d67779fe9ce594b96d368b300, the exact head given. The history is linear: f829dc0 has parent 541a9eb (round-1 head), so nothing was rewritten or force-pushed.

Verdict: the round-1 Major M1 is really fixed, in the code and by tests that fail on the old code. No Critical, no Major. One Medium is carried from round 1 unchanged (Med2, an open owner question that the builder reports honestly). Five Minor findings, none blocking.

## Findings by severity

### Critical
None.

### Major
None. Round-1 M1 is closed (proof below).

### Medium
**Med2 (carried from round 1, unchanged, honestly reported as an owner question). `sendRoleInvite` through the console is saved, counted, answered `ok: true`, and no mail leaves. `apps/edge/src/console-adapter.ts` (the `sendRoleInvite` that sends nothing and never throws).**
The builder did not change it and says so: PR body "Owner questions" Q1 (A recommended: a small follow-up makes `sendRoleInvite` throw until roles are wired, so the bridge takes every console invitation back with a 503; B: keep as is) and "Audit of PR 38 ... Med2: unchanged ... Not built in this PR." CHANGELOG 1.7.4 (line 12) says the same. The round-1 measurements still hold (the auditor's round-1 case D1 gives the same output on the new head: 10 invitations answered 200 `ok`, then 429 allowance refusals, 10 rows, counter 10, no mail, `capabilities.features.roles` false). Not a defect of this round. It stays open until the owner answers Q1 and the follow-up is built, and the allowance counters and the `ok: true` answer ship with this PR until then.

### Minor
- **Min-A. Owner-answer claim on Med1 cannot be seen from the repository or the PR. `apps/edge/src/console-adapter.ts:193-196`, `CHANGELOG.md:14`, PR body Q3 ("answered by the owner on audit Med1: exactly '1' only. Built").** Round 1 left Med1 as an owner question. The owner's standing default is option A (22 Dec 2026). The code now matches `docs/CONTRACT_V1.md` 8(c) and the game's own go-live check (`goLiveState` says "PAY_VIA_CONSOLE is not 1" for anything but exactly "1"), and it is the stricter, closed-unless-switched-on direction; the live value is "1" (`pages/wrangler.toml:29`, unchanged). So no live behaviour changes. I could not verify that a specific owner reply exists. Observation carried from round 1 and still not in the PR text: with the switch at "0", a paid notice now gets 404 (the console reads 404 as "keep the order and repeat it") instead of a definite refusal; only matters if the switch is turned to "0" while an order is open.
- **Min-B. The new pass can be starved by 25 entries that never clear. `apps/edge/src/lifecycle.ts:191` and `:195` (both `LIMIT 25`, no cursor).** Measured (auditor case E6): 25 marked games under a legal hold sort before a clearable mark; one pass cleaned 0 and the clearable mark stayed. The same would happen with 25 games whose role erase fails for good. The main tick avoids this with a cursor (`lifecycle.ts:418`). Rare (needs 25 held or stuck games), no data is lost, it only delays a retry.
- **Min-C. `isHeld` is not guarded inside `roleErasePass`. `apps/edge/src/lifecycle.ts:192` and `:197`.** Measured (auditor case E4): if the `legal_hold` table does not exist, the pass throws ("no such table: legal_hold") before any retry; the tick catches it (`lifecycle.ts:463`) and tries again next tick, so it never blocks anything else. That table is made by the audit schema, and the existing erase paths (`lifecycle.ts:398`, `:430`, `:442`, `:451`) depend on `isHeld` in the same way, so this is no new exposure in practice.
- **Min-D. The data map does not list the new data. `docs/PRIVACY_AND_LIFECYCLE.md` and `docs/RETENTION.md` have no entry for `game_role` (sealed Host and Co-host e-mail addresses) or the new key `kv roleerase/<game>` (time only).** No test forces it. The owner may want the data map to say when these rows go (with the game's participant data at 24 hours, swept by the tick, at the latest at 365 days). Existed since round 1; not raised then.
- **Min-E. PR description still says "The contract kit in `apps/edge/test/console-contract/` was already identical" in the first re-vendor bullet,** next to a second bullet that says the second copy changed `fixtures.json` and its manifest. The CHANGELOG (the repository file) is fixed (round-1 Min1, `CHANGELOG.md:10`); only the PR text still has the loose sentence.

## (a) Round-1 Major M1: confirmed fixed

**Code (`apps/edge/src/lifecycle.ts`).**
- `erasePersonal` (lines 153-167) now runs the participants' batch first (154-161), then `await eraseRolesOrMark(env, eid, now)` (165), then `shredParticipantAudit` (166). The unguarded `await eraseRoles(...)` before the batch is gone, and so is the comment that said "a failure stops this step".
- `eraseRolesOrMark` (174-184): `try { [optional CREATE statements]; eraseRoles; delete the mark; return true } catch { try { write kv roleerase/<eid> = time } catch {}; return false }`. It never throws, even when the mark write itself fails.
- `roleErasePass` (189-199): (1) every `kv roleerase/<game>` mark is retried (25 per pass, legal holds skipped), first re-running the bridge's own `BRIDGE_SCHEMA` CREATE statements so a bridge table that went missing is made again; (2) a sweep finds `game_role` rows of games whose participants' data is already deleted (`invited_ms <= life.purged_ms`) or whose game row is gone, so a failure that left no mark is still found. The tick calls it (`lifecycle.ts:463`, inside its own try/catch).
- 24-hour path: the tick reaches `erasePersonal` at `:430`, `:442`, `:451` and `unplayedPass` `:399`; all call the same function. 365-day path: `eraseEverything` (201-206) calls `erasePersonal` then `deleteEngagementRows`; neither depends on the bridge any more.

**The round-1 auditor test re-run unchanged on the new head** (`luckydraw-38-round2-auditor-test-r1cases.log`; 8 pass, 0 fail). The round-1 results were on head 541a9eb; now:

| Round-1 case | Round 1 (541a9eb) | Round 2 (f829dc0) |
|---|---|---|
| B3 table dropped after the connection marked the bridge ready | threw "no such table: console_invite_count"; 1 participant left; game not marked done | no throw; participants left 0; purged 1 |
| B4 the database refuses every bridge statement | threw; participant and person rows left; `eraseEverything` also threw; game row left | no throw; participants 0, persons 0, purged 1; `eraseEverything` no throw, engagement rows left 0 |
| B5 tables absent and CREATE refused | threw; participant row left | no throw; participants left 0 |
| B6 the Organizer's own erase route, bridge delete failing | 500 "Something went wrong", participant row left | 200 `{"ok":true,"erased":1}`, participants left 0 |
| B1, B2 | pass | pass |

**The same cases with real assertions, plus the retry** (auditor's own round-2 test, 12 tests, 12 pass: `luckydraw-38-round2-auditor-test.ts.txt` and `.log`):
- R1 through the real tick: a paid game that ended 2 days ago, bridge fault on: ONE `lifecycleTick` deletes the participants (people 0), marks the game done (`purged_ms` set), sets the mark, role row left; a second tick with the fault still on keeps role row 1 and mark 1; once the fault is lifted the next tick answers `rolesErased: 1`, role row 0, mark 0. R2: same tick with no fault leaves no mark and no rows.
- B3 to B6 each also assert: participants 0, game marked done, mark 1, and then `roleErasePass` heals it (mark 0; for B3 the missing table is made again; for B5 once CREATE works again).
- B4's 365-day step (`eraseEverything`) with the fault on: engagement row gone, participants gone, mark 1, role row 1; after the fault is lifted one pass cleans it.
- E1: even when the mark itself cannot be written (kv insert refused), the participants are deleted and the sweep still finds and erases the rows (mark 0, rows 0 afterwards).
- E2: a game under a legal hold is left alone (pass answers 0, row and mark stay) until the hold is lifted, then it is erased.
- E3: a partial failure inside `eraseRoles` (only the last delete refused): rows gone, counter left, mark set; the retry finishes (counter 0, handoff 0, mark 0); the key made for the role stays revoked.
- E5: 30 marks drain in two passes (25 then 5).

**The builder's own new tests fail on the old behaviour** (mutations made in my throwaway clone only, source restored with git afterwards; logs `luckydraw-38-round2-mutationA.log` and `luckydraw-38-round2-mutationBC.log`):
- Mutation A (the round-1 behaviour: unguarded `eraseRoles` BEFORE the batch, `eraseRolesOrMark` removed): 4 of the 5 new M1 tests fail (role erase throwing; a bridge table missing; the Organizer's route answering 200; the 365-day path). The 5th (the sweep of games deleted before 1.7.4) correctly still passes because it calls `roleErasePass` directly. 9 pass, 4 fail.
- Mutation B (guarded but no retry mark): the same 4 fail (they assert the mark). 9 pass, 4 fail.
- Mutation C (the tick does not call `roleErasePass`): the "next tick retries and clears it" test fails. 12 pass, 1 fail.
So the tests cover both halves of M1: the delete is not stopped, and the failed role erase has its own marker and is retried.

The builder's test file (`apps/edge/test/wo32-bridge-revendor-1-7-4.test.ts`, 234 lines, 13 tests) was run in full on the head locally: 13 pass, 0 fail (same as CI).

## (b) Every other round-1 finding

- **Med1 (`payFlag`)**: FIXED in code and tests. `console-adapter.ts:196` now answers "1" only for exactly "1" (`isOne`), so unset, empty, "0" and slips all give the ordinary 404. The round-1 pay-route test re-run on the new head: payable and paid with the switch unset now give 404 (round 1: 200 and the game marked paid); "1" gives 200 with item "100"; "0", empty, "true" give 404 on both routes and the game stays unpaid (pack 0). This now matches `docs/CONTRACT_V1.md` 8(c). Only the adapter's reader changed; `PAY_VIA_CONSOLE`, `consolePayOff`, `ownPayClosed` and the game's own pay paths are untouched, `pages/wrangler.toml` is untouched. The builder's old unit assertion (`flag(undefined)` = "1") was replaced by the stricter `flag(undefined)` = "0" plus null, " 1", "1 ", 1 and "yes" cases; the old paid-notice loop gained the unset value. Nothing was weakened. See Min-A for the owner-answer wording.
- **Med2 (`sendRoleInvite`)**: unchanged, honestly reported as owner question Q1 (see Medium above).
- **Min1 (CHANGELOG "already identical")**: FIXED in `CHANGELOG.md:10`. PR text leftover is Min-E.
- **Min2 (rows of games purged before 1.7.4)**: FIXED by the sweep (`lifecycle.ts:193-197`). Builder test "invitations of a game whose participants' data was deleted earlier ... are swept; an invitation made after an early delete stays" passes; my E1 and R-cases agree. The documented limit (an invitation made after an Organizer's early delete stays until the game's own erase, at the latest the 365-day step) is stated in the code comment, CHANGELOG and PR body.
- **Min3 ("player's screen view" in a code comment)**: FIXED (`console-adapter.ts:6` says "participant's screen view"; the delta shows the line changed).

## (c) The delta 541a9eb..f829dc0, read in full
Seven files changed (`git diff` between the two heads): `CHANGELOG.md`, `docs/KNOWLEDGE.md`, `apps/edge/src/console-adapter.ts`, `apps/edge/src/lifecycle.ts`, `apps/edge/test/console-only-1-6-2.test.ts`, `apps/edge/test/console-paid.test.ts`, `apps/edge/test/wo32-bridge-revendor-1-7-4.test.ts`. Nothing else: no copied bridge file, no page, no `wrangler.toml`, no workflow, no migration, no `version.json`, `package.json`, `releases.json`, `site-shell.gen.ts` or `zsw.js` (the 1.7.4 records from round 1 stay as they were and still agree; no page changed, so the cache name stays `cb-game-v44`).
- Weakened or deleted assertions: none. Every removed test line in the delta was replaced by a stricter one (listed under Med1). The two existing tests (`console-paid.test.ts`, `console-only-1-6-2.test.ts`) only add `PAY_VIA_CONSOLE: "1"` to the paid-notice calls, which is required by the exact gate; run locally on the head: `console-paid` 26 pass, `console-only-1-6-2` 28 pass (CI: 26 and 28).
- Mid-line `//` after code, in all added code and test lines of the delta: none (scripted scan of every added line in the `.ts` files). The `catch { /* ... */ }` blocks are block comments that close on the same line and disable nothing. (One older line, `lifecycle.ts:158`, has two `//` comments in the middle; it is not touched by this PR or this delta.)
- Personal data: no e-mail address and no phone number in any added line of the delta. The tests reuse the earlier fixture e-mail addresses ([fixture e-mail address], `.invalid` domain, defined in the test's header line) and add a person row with a placeholder name and a "test-hash" value only. No real number.
- Payment code, prices, legal text: no price, GST, refund, court or legal text changed; the only payment-adjacent change is the one-line `payFlag` gate (Med1), no payment, order, invoice or credit code. No change to `PAY_VIA_CONSOLE`, `CLAIM_HOLD`, `TEST_MODE`, `DEMO_GAME`, `SEND_ENABLED` or any switch.
- Secrets: none. The only secret-looking string is the test's placeholder platform value in its env object, as before.
- Owner wording rules in added text: no "I / my" and no first-person plural in the new CHANGELOG, KNOWLEDGE or comment text (the matches are in older entries on the same long KNOWLEDGE line); the rupee sign and Rs are not used; no tick box or Accept wording; the word used for the role-row removal is "delete", not "erase", in customer-facing text (`releases.json`, unchanged: "deleted with the game's other personal data"). No customer page changed in the delta, so the Devanagari-mark test is not affected.
- Records: CHANGELOG 1.7.4 and KNOWLEDGE.md were updated for the new behaviour (`CHANGELOG.md:13-14`, `docs/KNOWLEDGE.md:3`), and still say "Not merged and not deployed". Version stays 1.7.4 (unreleased), which is consistent.
- Commits: all 5 commits on the PR (88b432a, 0eb4985, 31d0524, 541a9eb, f829dc0) end with the Claude Sonnet 5.5 co-author trailer ([the Claude noreply address]); the PR body ends with the required "Generated with Claude Code" line.

## (d) CI
`gh pr checks 38`: `typecheck` pass (11 s), `each-file` pass (1 m 14 s). No other check ran; `gh pr checks --required` reports no required checks on the branch (the base is a feature branch), so the two checks that exist are the whole CI. Run 51492993126 (`pull_request`, branch `fix/wo32-revendor-bridge-2026-12-24`) is on head f829dc09299cfa8d67779fe9ce594b96d368b300, status completed, conclusion success, created 2026-12-24 02:36 UTC. The `each-file` log ends "188 files, 2479 pass, 0 fail, 0 file(s) failed", exactly the builder's report. Per file in that log: `wo32-bridge-revendor-1-7-4.test.ts` 13 pass, `console-paid.test.ts` 26, `console-only-1-6-2.test.ts` 28 (edge) and 7 (web), `console-key-limits.test.ts` 3, `customer-text-1-6-0.test.ts` 13, all 0 fail.

## Table

| point_id | Builder outcome | Verdict | Reason |
|---|---|---|---|
| REG-S1019 (`eraseRoles` in the erase step) incl. round-1 M1 | FIX | CONFIRMED | Participants' batch runs first, role erase never throws, own retry mark `kv roleerase/<game>`, tick pass plus sweep; round-1 B3 to B6 now keep the delete; builder tests fail under mutations A, B, C; my 12 round-2 cases pass |
| Round-1 Med1 (`payFlag`, unset switch) | FIX (owner answer claimed) | CONFIRMED (code and tests) | Exact "1" only, matches contract 8(c) and the go-live check, live value unchanged; the owner's reply itself was not seen (Min-A) |
| Round-1 Med2 (`sendRoleInvite`) | OWNER-DECISION (Q1, A recommended) | NEEDS OWNER | Unchanged, not built here, honestly reported; follow-up needed (Medium, carried) |
| Round-1 Min1 (CHANGELOG sentence) | FIX | CONFIRMED | `CHANGELOG.md:10` corrected; PR text leftover is Min-E |
| Round-1 Min2 (rows of games purged before 1.7.4) | FIX | CONFIRMED | Sweep in `roleErasePass`, tested; limit for post-delete invitations disclosed |
| Round-1 Min3 ("player's" in a comment) | FIX | CONFIRMED | `console-adapter.ts:6` says "participant's" |
| Changed existing tests (`console-paid`, `console-only-1-6-2`) | FIX | CONFIRMED | Only add the switch at "1" to the paid-notice calls; nothing weakened; pass locally and in CI |
| REG-S0920, REG-S0967, REG-S1158 (re-vendored bridge) | FIX (game side) | CONFIRMED | No copied bridge file is in the delta; round-1 hash check stands; the hash test passes (13 of 13) |
| Release records (1.7.4, cache v44, footers) | FIX | CONFIRMED | Not touched by the delta; still agree; no page changed |
| CI on the exact head | reported | CONFIRMED | Run 51492993126 success on f829dc0: typecheck pass, each-file pass, 188 files, 2479 pass, 0 fail |

## Not verified
- No live check; nothing deployed. The live database and the live value of any Cloudflare-side variable were not read (only the repository's `wrangler.toml` files: `PAY_VIA_CONSOLE = "1"` and `CONSOLE_PUBKEYS` are set only in `pages/wrangler.toml`).
- The full test suite was not run locally (read from CI). Run locally, one file at a time: the builder's `wo32-bridge-revendor-1-7-4.test.ts` (13 pass), `console-paid.test.ts` (26 pass), `console-only-1-6-2.test.ts` (28 pass), the round-1 auditor test unchanged (8 pass), my round-2 test (12 pass), and three mutated runs of the builder's file. `console-key-limits.test.ts` and `typecheck` were read from CI only.
- The faults are injected (a wrapper around the in-memory SQLite stand-in `d1-sqlite`, refusing named statements), not real Cloudflare D1 faults. Real D1 batch atomicity and real error messages were not exercised. The scheduled cron itself was not run; `lifecycleTick` was called directly.
- Local test packages (`@noble/curves` 1.9.7, `@noble/hashes` 1.8.0, `libphonenumber-js` 1.13.15) were copied from another local clone because the audit clone has no installs; CI's own resolved versions may differ.
- That the owner really answered Med1 as "exactly 1 only" (Min-A); only the standing default A (22 Dec 2026) is known to me.
- Whether the console screen hides role invitations when the game answers `features.roles: false` (relevant to the open Medium).
- The builder's results CSV was not supplied; REG-S0920, REG-S0967, REG-S1158 were judged only as "the copied bridge is untouched in the delta and the hash test passes".
- How likely a lasting bridge-table fault is on the live database was not measured.

Auditor's files beside this report (all in the same folder as this file):
- luckydraw-38-round2-auditor-test.ts.txt (the round-2 test, 12 tests) and luckydraw-38-round2-auditor-test.log
- luckydraw-38-round2-auditor-test-r1cases.log (the round-1 test unchanged, on the new head)
- luckydraw-38-round2-mutationA.log and luckydraw-38-round2-mutationBC.log (the builder's tests under the three mutations)

Deleted at the end of this audit: only the folder `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\ld38r2` and what it held: the shallow clone (two fetched commits, working tree at f829dc0), the copied test packages inside its `packages\*\node_modules`, the two throwaway test files `apps\edge\test\zz-audit-ld38.test.ts` and `apps\edge\test\zz-audit-ld38r2.test.ts`, and my scratch helper files (moved into `ld38r2\_aud-helpers` first: the delta diffs, the saved PR body and commit list, two small scan scripts, the downloaded CI log, a backup of `lifecycle.ts`). Nothing outside that folder was deleted (the two scan scripts I had written one level above were moved into the clone first and went with it; no other file of mine was left behind). Result: every file inside `ld38r2` is deleted (28 MB freed). The now-EMPTY directory `ld38r2` itself could not be removed ("Device or resource busy"): a command I started earlier from inside that folder (a stray `python3` heredoc, background task bw5ulm22k, which waits for input) still holds it as its working directory. I did not kill it (rule: do not kill any process). The empty folder can be removed once that process ends.
