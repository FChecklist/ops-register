AUDIT: FAIL
Head audited: 541a9eb8d4d0ff605b499b13e7032f4f95158477 (independent session)

Repository FChecklist/corporate-luckydraw, pull request 38 (WO-32, version 1.7.4), open, not merged. Base `feat/luckydraw-on-engine-2026-10-31` at 231cb7330aef3a511f282e4f730e567dc3ce0a92. Audit date 24 Dec 2026. Read-only: nothing pushed, merged, commented or deployed. The throwaway clone was deleted.

One Major finding (the delete step). Everything else the builder reported was confirmed.

## Findings by severity

### Critical
None.

### Major

**M1. A failing `eraseRoles` stops the participants' data delete (24-hour and 365-day). `apps/edge/src/lifecycle.ts:156`.**
`erasePersonal` now runs `await eraseRoles(consoleAdapter(now), env, eid);` with no guard, BEFORE the batch that deletes participants, persons, seats, claims, waiting rows and data requests. If `eraseRoles` throws, nothing of the participants' data is deleted and the game is not marked as done. The builder's own comment at lines 153 to 155 says this is intended ("a failure stops this step ... the next run tries the whole step again"). The task rule is that this must not happen.

Proved with the auditor's own test (8 tests, run locally on the exact head; file and output saved beside this report):

| Case | What was done | Result |
|---|---|---|
| B1 | All five bridge tables absent, fresh database connection | PASS: tables are made, participants deleted, game marked done |
| B2 | Only the new table `console_invite_count` absent (a build-2 database), fresh connection | PASS: table made, participants deleted |
| B3 | `console_invite_count` dropped after this connection had already marked the bridge tables ready | `erasePersonal` throws "no such table: console_invite_count"; 1 participant row LEFT; game not marked done |
| B4 | The database refuses the bridge's statements (`eraseRoles` throws) | `erasePersonal` throws; participant and person rows LEFT; `eraseEverything` (365-day) also throws; the game row and participant row LEFT |
| B5 | Tables absent and the connection may not run CREATE TABLE | `erasePersonal` throws; participant row LEFT |
| B6 | Organizer's own erase route, bridge delete failing | Route answers 500 "Something went wrong"; participant row LEFT |

What this means:
- A short fault is retried at the next tick (the tick catches the error, `lifecycle.ts:375` and `:419`), so it heals.
- A lasting fault in the bridge part (its tables, its CREATE step, the key-stop step) blocks the participants' delete for that game for ever, and silently: the tick swallows the error and no alert is raised.
- Before this pull request `erasePersonal` did not depend on the bridge at all. The bridge part is seven CREATE statements on first use, one read, and four separate writes, none of them inside the game's own batch.

Missing table and migration: there is NO migration in this pull request, and none is needed in the normal case. `eraseRoles` calls `ensureBridgeSchema`, which runs `CREATE TABLE IF NOT EXISTS` for all bridge tables once per connection (B1 and B2 prove it). The code does NOT cope when that step itself fails (B5) or when a table goes missing after the connection was marked ready (B3).

No test in the pull request covers a throwing `eraseRoles`. The builder's test only covers the good path and a game with no invitations.

Fix needed (builder's work, not done here): the participants' batch must complete whether or not `eraseRoles` succeeds, and a failed role erase must still be retried. Note the trap: the tick picks a game only while `life.purged_ms` is empty and participant, person or waiting rows exist (`lifecycle.ts:386`), so simply swallowing the error would leave the sealed invitation addresses with no retry until the 365-day step. A retry marker of its own is needed, with a test for both.

### Medium

**Med1. `payFlag`: an unset pay switch opens the console pay routes; the claim "as in every other pay check" is not accurate. `apps/edge/src/console-adapter.ts:193-196`. Owner question, no change to the live game.**
- Measured answers (auditor test C1):

| PAY_VIA_CONSOLE | `/api/console/payable` | `/api/console/paid` |
|---|---|---|
| "1" | 200, item "100" | 200, game marked paid |
| not set | 200, item "100" | 200, game marked paid |
| "0" | 404 not_found | 404 not_found, game stays unpaid |
| "" (empty) | 404 not_found | 404 not_found, game stays unpaid |
| "true" (typing slip) | 404 not_found | 404 not_found, game stays unpaid |

- No payment route is opened that was closed before. At the base, "1" and unset already gave 200 on both routes; "0", empty and slips gave payable 200 with no item and paid 409 `game_refused`. Those three now give 404, which is tighter.
- One behaviour change to know: with the switch off, a paid notice used to get a definite refusal (the console returns the credits); it now gets 404, which the bridge comment says the console reads as "keep the order and repeat it". Only matters if the switch is turned to "0" while an order is open.
- "Unset counts as on" is true ONLY for `consolePayOff` (`pay-flag.ts:14-17`), the reader `payInfo` and `markPaid` already used. The game's other readers treat unset the other way: `isOne` (`pay-flag.ts:7`, used by `goLiveState` in `console-origin.ts:40`) reads unset as off, and `ownPayClosed` (`pay-flag.ts:9-12`) leaves the game's own pay paths open when unset. So in a deployment with console keys set and the switch not written, both the console pay routes and the game's own pay paths would be open. This was already so at the base; the pull request keeps it.
- The copied contract text (`docs/CONTRACT_V1.md` 8(c), and the `payFlag` comment in `bridge.ts`) says the routes answer only when the game's switch is exactly "1", "closed unless switched on". The adapter answers "1" for an unset switch, so the letter of that rule is not met for the unset case.
- Live game: `pages/wrangler.toml:29` has `PAY_VIA_CONSOLE = "1"` and line 26 has `CONSOLE_PUBKEYS` set. With "1" the routes answer exactly as before. `apps/edge/wrangler.toml` and `apps/cron/wrangler.toml` set neither value; with no console keys every console route is dark. Neither file is changed by this pull request. The live value is the owner's.

**Med2. `sendRoleInvite` through the console: saved, counted, answered `ok: true`, no mail. `apps/edge/src/console-adapter.ts:184`. Owner answer A covers it (follow-up makes it throw until set up).**
- Auditor test D1: 22 invitations on one game. The first 10 answered 200 `ok` with a `roleId` (5 Hosts, 5 Co-hosts); the rest answered 429 "This game already has 5 Hosts. Remove one first." 10 role rows with sealed addresses were saved, the game counter stood at 10, no mail left.
- Allowances used with nothing delivered: yes. Up to 5 live Hosts and 5 live Co-hosts, up to 20 per game for ever, and the per-account and per-mailbox daily counters, in this game's database only (other games have their own).
- False statement: yes. The route answers `ok: true` for an invitation that was not sent. If the console shows "invited" from that answer, the organizer is told something untrue. `capabilities` answers `features.roles: false`, so the console should not offer roles for this game; whether the console screen honours that was not checked.
- Not new: at the base the route already saved the row and answered `ok` with no mail. New in this pull request: the allowance counters, and the rows are now deleted with the game's personal data.
- Rule 8(e) itself is met: the function never throws, so no mail can leave uncounted.

### Minor

- **Min1.** `CHANGELOG.md` 1.7.4, first bullet says the contract kit "was already identical"; the wording bullet in the same entry says the kit fixture changed. `fixtures.json` and its manifest did change in the last commit.
- **Min2.** Invitation rows of games whose personal data was already deleted before this release are removed only at the 365-day step (the tick no longer picks those games).
- **Min3.** `apps/edge/src/console-adapter.ts:6` (a code comment, not customer text) still says "player's screen view".

## Checks asked for

**(a) Copied files identical to console commit 6a8fb89ca8e7c6a20fd3da179ad2d56730299ae9: CONFIRMED.** Git blob hashes from the console tree (GitHub API) against this head:

| File | Console | Lucky Draw head | Same |
|---|---|---|---|
| assertion.ts | 0c1ac0a0 | 0c1ac0a0 | yes |
| bridge.ts | 68d2cbe2 | 68d2cbe2 | yes |
| d1.ts | 90faf1a9 | 90faf1a9 | yes |
| email.ts | b556d52c | b556d52c | yes |
| schema.ts | 2508120e | 2508120e | yes |
| fixtures.json | 204044c8 | 204044c8 | yes |
| schemas.json | a6123451 | a6123451 | yes |
| schema-check.mjs | 13c06da9 | 13c06da9 | yes |
| docs/CONTRACT_V1.md | e2bd91eb | e2bd91eb | yes |
| kit.mjs | 10ed0d45 | c4b8a31c | one line differs |

`kit.mjs` differs by its one import path (`../src/assertion.ts` becomes `../../src/console-bridge/assertion.ts`). It is not changed by this pull request. The console commit is the merge of console PR 44 on the console's default branch.

**(b) Delete step:** see M1.

**(c) payFlag:** see Med1.

**(d) sendRoleInvite:** see Med2.

**(e) Switches, prices, secrets: none changed.** No `wrangler.toml`, workflow, migration, pricing or payment file is in the diff. `PAY_VIA_CONSOLE`, `DEMO_GAME`, `SEND_ENABLED`, `CLAIM_HOLD`, `TEST_MODE`: untouched. Every non-test, non-doc, non-vendored file changed:
- `apps/edge/src/console-adapter.ts` (+9: `payFlag` and comments)
- `apps/edge/src/lifecycle.ts` (+6: two imports, the `eraseRoles` call and comments)
- `apps/edge/src/releases.json` (+12: the 1.7.4 entry)
- `apps/edge/src/site-shell.gen.ts` (footer version)
- `apps/web/public/zsw.js` (cache name)
- 22 pages under `apps/web/public/*.html` (one footer line each; every changed line is the same line with 1.7.3 replaced by 1.7.4)
- `package.json`, `version.json` (version, title)

**(f) Release files at 1.7.4, dated 2026-12-24, not deployed: CONFIRMED.** `version.json` (1.7.4, 2026-12-24), `package.json`, `CHANGELOG.md` ("1.7.4 - 24 Dec 2026", "Not merged and not deployed"), `apps/edge/src/releases.json` (1.7.4, 2026-12-24, commit "unverified"), `docs/KNOWLEDGE.md`, `site-shell.gen.ts`, `zsw.js` cache `cb-game-v44` (was v43). 22 pages carry "Version 1.7.4, released 24 Dec 2026"; no page still says 1.7.3; the 12 other pages carry no version footer.

**(g) Addresses, numbers, comment fault: CONFIRMED clean.** Added lines hold 6 e-mail addresses, all test addresses at `demo-test.invalid` (4 in the copied contract text, 2 in the new test), and 0 phone numbers. Among added or changed code and assertion lines outside the copied files, one line has a comment after code: `zsw.js` line 10, a trailing comment that was already there; nothing is commented out by a mid-line `//`.

**(h) Trailer: CONFIRMED.** All 4 commits (88b432a, 0eb4985, 31d0524, 541a9eb) end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`.

**CI: CONFIRMED.** Run 51490109509 is on head 541a9eb, completed, success. Checks `typecheck` pass and `each-file` pass; no other check ran. Log: "188 files, 2474 pass, 0 fail, 0 file(s) failed". `apps/web/test/customer-text-1-6-0.test.ts` 13 pass; `apps/edge/test/wo32-bridge-revendor-1-7-4.test.ts` 8 pass (also 8 of 8 in a local run).

**Changed existing test:** `apps/edge/test/console-key-limits.test.ts` now expects 404 `not_found` on both routes with the switch off (was 200 with no item, and 409 `game_refused`). This follows the new gate and is disclosed. The direct checks of the game's own refusals (`payInfo` gives no item, `markPaid` throws "not switched on") are unchanged. Not a weakened test.

## Table

| Point | Builder outcome | Verdict | Reason |
|---|---|---|---|
| Re-vendor from console 6a8fb89, no local edits (REG-S0920, REG-S0967, REG-S1158 arrive with the copy) | FIX | CONFIRMED | Blob hashes equal; the hash test pins them |
| `eraseRoles` in `erasePersonal` (REG-S1019) | FIX | WRONG | Role rows are deleted on the good path, but a failing `eraseRoles` blocks the participants' delete (M1); no test for the failure |
| `payFlag` through `consolePayOff` | FIX | NEEDS OWNER | No route newly opened; unset counts as on only for this one reader (Med1) |
| `sendRoleInvite` unchanged, pinned | OWNER-DECISION | NEEDS OWNER | Never throws, rule 8(e) met; answers ok with no mail (Med2) |
| Switch-off test now expects 404 | FIX | CONFIRMED | Follows the gate; game-level refusals still tested |
| Version 1.7.4, cache v44, footers | FIX | CONFIRMED | All release files agree |
| CI on exact head | reported | CONFIRMED | 188 files, 2474 pass, 0 fail |

## Not verified

- No live check; nothing deployed. The live database and the live value of any Cloudflare-side variable were not read (only the repository's `wrangler.toml` files).
- The full test suite was not run locally (read from CI). Run locally: the builder's new test file and the auditor's own test file only.
- The console's own code and its audit reports for console PRs 40, 41 and 44 were not re-audited; the copied bridge diff was read and its identity to the console commit confirmed.
- Whether the console screen hides role invitations when a game answers `features.roles: false`.
- The builder's results CSV was not supplied; the three other point_ids (REG-S0920, REG-S0967, REG-S1158) were judged only as "the copied bridge is the console's bytes".
- The claim that the console's `tools/vendor-bridge.mjs --check` prints "identical" was not run; the hash comparison above stands in for it.
- Cases B3 to B6 use injected faults; how likely such a fault is on the live database was not measured.

Auditor's test and its output:
- C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\pr-audits\luckydraw-38-auditor-test.ts.txt
- C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\pr-audits\luckydraw-38-auditor-test.log
