AUDIT: PASS (head d14b3f4979e0db0483f4768c2e06c152e1152382)
Head audited: d14b3f4979e0db0483f4768c2e06c152e1152382 (independent session)

Repository FChecklist/corporate-tambola (Housie), pull request 90 (WO-29, re-vendor the console bridge, version 1.17.22). Base master 3512bf8398ec (PR 88, 1.17.21). Audited 24 Dec 2026. Read-only: nothing pushed, merged, commented, deployed or edited in any repository.

Counts: Critical 0, Major 0, Medium 0, Minor 7.

## How it was checked
- Head confirmed at the start and again at the end (`gh pr view` / `gh api pulls/90`): d14b3f49..., base `master` 3512bf8398ec, open, not a draft, merge state clean. Master was still 3512bf8398ec at the end.
- Whole diff read (15 files, +352 / -23, 604 diff lines). Read in full at the head: `lifecycle.ts` delete section, `console-adapter.ts` (mail, pay step, payFlag), `pay-flag.ts`, `pay.ts` `sendMail` / `resendSend` / `resendAttempt` / `cloudflareSend` / `tookMail`, `mode.ts` `logMail`, `console-bridge/schema.ts`, the bridge's `eraseRoles` / `endRoles` / `revoke` / `bumpInvite`, the three callers of `eraseEverything` in `worker.ts` and `test-data.ts`.
- Console audit reports of PR 40 and PR 41 read from the registry (origin/master of `C:\ct\ops-register-1526` after `git fetch`), for what the copied code must do (PR 41 Medium 2 is the rule checked in (d)).
- Shallow, sparse clone at the exact head under `scratchpad\p1\audit-clones\tambola-90`, deleted at the end. No install: the two `@noble` packages were copied from this laptop's bun cache into the throw-away clone. The partner laptop was not used. One test file at a time.
- RUN BY ME at the head (bun 1.3.14): `apps/edge/test/wo29-bridge-revendor.test.ts` 7 pass 0 fail; `migrations.test.ts` 1 pass; `release-text-1-17-16.test.ts` 5 pass; my own probe file 16 pass (results quoted below). `release-1-11-2.test.ts` could not run in the sparse clone (it reads `pages/wrangler.toml`, not checked out): READ FROM CI.
- RUN BY ME, mutations on the throw-away clone, new test file only: (1) the `eraseRoles` call removed: 2 fail; (2) the log write after a good send no longer caught in `pay.ts`: 2 fail; (3) `payFlag` always "1": 1 fail; (4) the `eraseRoles` call wrapped in a catch: 0 fail (Minor 3).
- READ FROM CI: run 51482842581, event pull_request, head d14b3f49..., conclusion success. `typecheck` pass. `each-file` pass: `files=356 pass=5206 fail=0` (every `*.test.ts` under packages, apps and tools/control-worker, one process per file). The log prints file names only for failing files, and there are none.
- My probe file is kept at `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\pr-audits\tambola-90-notes\probe.test.ts`.

## Findings

### Critical
None.

### Major
None.

### Medium
None.

### Minor

1. `apps/edge/src/lifecycle.ts:258` (the new `await eraseRoles(...)`, first line of `deleteEngagementRows`, not caught). A failure inside `eraseRoles` now stops the rest of the 365-day delete for that game, and in `worker.ts` `purgeOld` (the loop at about line 2616, no catch per game) it also stops every later game of the same run.
   - Probe B3 (the `DELETE FROM game_role` statement forced to fail): `eraseEverything` throws; the participants' part is ALREADY deleted (`erasePersonal` runs before and is committed: `life.purged_ms` set, participant-side kv row gone); the engagement row, the organizer contact (`kv contact/<id>`), the winners record and the role row stay; a second run completes and removes all of them.
   - Probe B4 (`purgeOld`, two due games, the first one's role delete forced to fail once): the run throws, BOTH games stay; the next run deletes both and all role rows.
   - Reach: low. `eraseRoles` is plain SQL on the game's own database (nine `CREATE TABLE IF NOT EXISTS`, one select, updates, three deletes); nothing in it depends on the data, so only a database fault can make it throw, and the same fault would very likely stop the old delete too. The delete is retried on every daily run and nothing is half-deleted that the old order did not already delete. No money row is touched (`keepLegalParty` runs after it; `console_paid`, `payment`, `invoice` are not in `eraseRoles`). The builder's reason (fail closed so no role row with a sealed e-mail is left without its game) is sound; the cost is that one lasting fault in the role tables would hold back the 365-day delete of the organizer's details and winners record. Suggested, not required: a catch per game in `purgeOld` so one game cannot hold back the others.

2. Table `console_invite_count` missing (migration 0035 not applied): SAFE, recorded with its limit.
   - Probe B1 / B1t / B1all (table dropped, then a NEW database object as a fresh Worker has; B1all drops all five bridge tables): the 365-day delete and the TEST clean-up both complete; engagement, role rows and contact gone. `eraseRoles` calls `ensureBridgeSchema` first, which makes the table.
   - Probe B2 (artificial: the table dropped on a connection the bridge had ALREADY marked ready): `eraseEverything` throws "no such table: console_invite_count" after the role rows were deleted, and the engagement stays until a fresh connection. This cannot happen from a missing migration (a new deploy starts with nothing marked ready, and `worker.ts` SCHEMA also holds the table); it needs someone to drop the table under a running Worker.

3. Test gap: no test pins that a failing `eraseRoles` stops the delete (mutation 4: the call wrapped in `try {} catch {}` passes all 7 tests). The choice "not caught" is stated in the code comment only. Not a defect.

4. `payFlag` also closes the console pay step when `PAY_VIA_CONSOLE` is NOT SET, which was open before; the records describe only the "0" case, and the test title says an unset value "stay closed".
   - Before (base): the two routes were gated only on `payInfo` / `markPaid` existing; `payOff` is true only for a written "0", so unset, "", "1", "true" were open. After: probe C: "0" -> payable 404 `not_found`, paid 404 `not_found`, pack 0, 0 payment rows, 0 entitlement rows. Unset -> the same 404 / 404, nothing written. "1", "true", "" -> payable 200 with the item, paid reaches the game's own `markPaid` as before (my wrong-size notice got its ordinary 409 `game_refused`, nothing written).
   - So the change only CLOSES (for "0" a different answer of an already closed route; for unset a route that was open). No value opens a payment route that was closed before. The live value is set in the Pages project and I could not read it (Not verified); with any value the direction is the safe one.
   - Changed assertions in `apps/web/test/console-audit-fixes.test.ts` test 3: only the status and error code of the two closed routes (was 200 with `item: null`, and 409 `game_refused`; now 404 `not_found` twice). The three money assertions below them (pack 0, no payment row, no entitlement row) are unchanged. Not weakened.
   - Side effect to know (console side, by the console's own design D-23 (c)): a paid notice for a game whose switch is "0" used to get a definite refusal (409, `definite`); it now gets 404, which the console reads as "keep the order and repeat". Only reachable if the switch is turned off between `payable` and `paid`. Belongs to owner question 1 (keep payFlag).

5. `sendRoleInvite` (`console-adapter.ts:161`, `pay.ts:110-128`): the builder's statement is true; one consequence recorded.
   - Probe D2 (the provider takes the mail, then EVERY database statement fails): no throw, 1 mail sent. Probe D3 (provider refuses and the mail log cannot be written): throw -> bridge 503 `unavailable`, no detail, role row gone, all counters empty, and a retry for the same address then succeeds. Builder's two tests agree, and mutation 2 shows they bite.
   - Probe D1 / D1n (provider refuses with 500, or cannot be reached, and the log CAN be written, the ordinary outage): `sendMail` answers false, the adapter drops it, the bridge answers 200; the invitation row stays, the allowances stay used, and the mail waits in `outbox` (sent=0, with body) for the game's own retry. So on an ordinary mail outage the organizer is told the invitation was made and the 503 give-back is NOT used; it is used only when the mail did not leave AND could not be queued. This is inside the bridge's rule ("throw only when no mail left"; it does not ask for a throw every time), it is the behaviour before this PR, and the invited person can still accept from the console without the mail. Probe D4 (no mail key): 200, row in `outbox`.
   - One narrow double fault, not new: every Resend try ends in "no answer" although Resend took the mail, AND the `outbox` insert then fails -> a throw after a mail may have left. Theoretical.

6. Records: `docs/RETENTION.md` has no row for the console role rows (`game_role`: sealed e-mail of an invited Host or Co-host), the hand-off links or the new `console_invite_count`, although this release fixes when they are deleted (with the game at 365 days). `docs/KNOWLEDGE/05-OPEN-ITEMS.md` carries it as owner question 2, so it can wait for that answer.

7. A fixture address inside a copied comment: `console-bridge/bridge.ts` (the `inviteAddress` comment) names `[fixture e-mail address]` twice. It is the console's own text, copied byte for byte, on the reserved `.invalid` domain; not a real address. No other e-mail address and no phone number is added anywhere in the diff (the new test takes its addresses from the contract kit's fixtures).

## The points asked, one by one

| point | builder's claim | my verdict | reason |
|---|---|---|---|
| (a) copied files identical | `--check` identical, no local edit | CONFIRMED | git blob ids of all five files at the head equal the console tree at 756266133e: `assertion.ts` 0c1ac0a0, `bridge.ts` 8854950c, `d1.ts` 90faf1a9, `email.ts` b556d52c, `schema.ts` 2508120e. sha256 of `bridge.ts` (7f457091...) and `schema.ts` (4dc6a6b4...) equal `MANIFEST.json`. Contract kit (not changed by this PR): `schema-check.mjs`, `schemas.json`, `fixtures.json` blob-identical to the console at that commit; `kit.mjs` differs in one line, the import path the vendor script rewrites. I did not run `tools/vendor-bridge.mjs` itself (network dropped while fetching it); the blob ids are the stronger proof. |
| (b) delete step | eraseRoles first in the delete step, both paths, tests | CONFIRMED | Order: legal hold check -> credit back -> `erasePersonal` (participants, committed) -> `eraseRoles` -> game record and legal copy -> the game's rows. Missing table: safe (B1). eraseRoles throwing: fails closed, retried, participants' data already gone, no money row touched (B3, B4; Minor 1). Mutation 1 proves the two tests fail without the call. |
| (c) payFlag | "0" -> ordinary 404 on both routes; switch unchanged | CONFIRMED | Probe C; closes only, opens nothing (Minor 4). Test change is status and code of closed routes only. |
| (d) sendRoleInvite | throws only before hand-over or when an unsent mail cannot be logged | CONFIRMED | Probes D1 to D4 and mutation 2 (Minor 5). |
| (e) migration 0035 | additive, listed in migrations.test.ts, not applied | CONFIRMED | One `CREATE TABLE IF NOT EXISTS`, same text as the bridge's schema line; number follows 0034; `migrations.test.ts` passes (files equal SCHEMA); safe applied or not (B1). |
| (f) switches, prices, secrets | unchanged | CONFIRMED | No value of PAY_VIA_CONSOLE, CLAIM_HOLD or TEST_MODE, no price, no secret in the diff (`re_test_dummy_wo29` in the test is a made-up word; no `wrangler.toml` or Pages file changed). Non-test, non-doc, non-vendored files changed: `apps/edge/src/console-adapter.ts` (+8: a comment and `payFlag`), `apps/edge/src/lifecycle.ts` (+6: two imports, the call and its comment), `apps/edge/migrations/0035_console_invite_count.sql` (new), `apps/edge/src/releases.json` (+12), `package.json` (version). Vendored: `console-bridge/bridge.ts`, `schema.ts`, `MANIFEST.json`. No phone file changed: cache name stays `ct-game-v57`. |
| (g) release files | 1.17.22, 2026-12-24, not deployed | CONFIRMED | `package.json` 1.17.22; `releases.json` top entry 1.17.22, date 2026-12-24, commit "unverified", says "Not deployed"; `CHANGELOG.md` 1.17.22 dated 2026-12-24 "Not deployed"; `05-OPEN-ITEMS.md` section added; pins moved in `release-1-11-2.test.ts` and `release-text-1-17-16.test.ts` (only the version string; the second one's comment moved to its own line). No tick-box guard test is in the changed files; CI ran all 356 files with 0 fail. |
| (h) addresses; mid-line `//` | counts only | CONFIRMED | Minor 7 only. All 12 added lines that carry a trailing `//` end in the comment: no code or assertion sits behind a `//`. Every added assertion line in both test files is live. |
| (i) trailer | Claude Sonnet 5.5 | CONFIRMED | 3 commits (863dea2, 813cd58, d14b3f4), all end with `Co-Authored-By: Claude Sonnet 5.5`. Commits with another trailer: 0. |

Owner questions (not defects, as the task says): keep payFlag; delete the role rows at 365 days or at 24 hours; approve the invitation numbers once in the console. Known and not Housie's: the console contract schema does not list the error code `unavailable`.

## Not verified
- Nothing live: no deploy, no live database, no live mail. The live value of PAY_VIA_CONSOLE (set in the Pages project) was not read.
- Whether the live database has the bridge's tables, or migration 0034 / 0035, was not checked (the code makes them itself; shown on the test database only).
- `tools/vendor-bridge.mjs --check` was not run by me; identity was shown by blob id instead.
- `apps/web/test/console-audit-fixes.test.ts` and `apps/edge/test/release-1-11-2.test.ts` were not run by me (page model and `pages/` not in the sparse clone): read from CI. The no-tick-box guard test likewise: CI total only, the log names no passing file.
- The rest of the 356 test files: CI only.
- The console's own behaviour on a 404 from `/api/console/paid` (keep and repeat the order) was read from the bridge comment, not tested against the console.
- The copied bridge code itself was not re-audited here (console PR 40 and PR 41 audits cover it; console PR 43 I did not read an audit for).
- Real D1 behaviour (the `RETURNING` upsert in `bumpInvite`, `CREATE TABLE` from the Worker) was run on bun's SQLite stand-in only.
