AUDIT: PASS (head 3e53be6f10676e8ec3d7f54f353e2f7bbac81291)
Head audited: 3e53be6f10676e8ec3d7f54f353e2f7bbac81291 (independent session)

Repository FChecklist/corporate-console, pull request 41 (WO-08b, console 0.5.4, follow-up to PR 40). Built by an Anthropic cloud session. Audited 24 Dec 2026. Read-only: nothing pushed, merged, commented, deployed or edited in any repository.

Counts: Critical 0, Major 0, Medium 2, Minor 11.

IMPORTANT, read with the verdict: the PASS is for the code and tests of this exact head. This head can NOT be merged as it stands: PR 42 (0.5.3) was merged into the base branch on 23 Dec 2026 20:16 UTC, after this PR's CI ran, and GitHub now reports PR 41 as CONFLICTING (and it is still a Draft). Resolving that makes a new head, which this audit does not cover (Medium 1).

## How it was checked
- Head confirmed with `gh pr view 41 --json headRefOid,baseRefName`: head 3e53be6f..., base branch `claude/master-console-complete-882589`, PR base c6db367f4f (PR 40 merged, 0.5.2). Three commits, no merge commits.
- Whole diff read (36 files, +455 / -92). `packages/bridge/src/bridge.ts`, `email.ts`, `schema.ts` (the two tables), `tests/support/fake-host.ts` and `tests/bridge-wo08b.test.ts` read in full at the head.
- Fresh clone at the exact head: `scratchpad\p1\audit-clones\console-41` (left unchanged, `git status` clean). Throwaway copies, probes and scripts are in `scratchpad\p1\audit-clones\console-41-notes`. All runs on this laptop (bun 1.3.14; CI uses its own bun), from outside the clone, absolute paths, one process at a time, no install. The partner laptop was not used.
- RUN BY ME at the head: `tests/bridge-wo08b.test.ts` 12 pass 0 fail (401 expects). `bridge-d23` 16/0, `bridge` 55/0, `bridge-stale-marking` 5/0, `vendor-bridge` 6/0, `bridge-assertion` 10/0, `mail-test-mode` 5/0, `payfix12-release` 6/0, `release-0-2-2` 5/0, `release-0-4-3..9` all pass, `release-0-4-16` 4/0, `release-0-4-17` 1/0, `release-0-4-19` 5/0, `release-0-5-0` 8/0, `sitemap-content` 5/0, `wording-wo03` 5/0.
- NOT run by me (this laptop's shared `node_modules` has no working `happy-dom`): `release-0-4-2`, `release-0-4-10` to `release-0-4-14`. They load a page model; the failure is "Cannot find package 'happy-dom'", not an assertion. READ FROM CI instead.
- RUN BY ME, fail-before: the new test file against the bridge of the base (only `bridge.ts` of c6db367f4f put into a throwaway copy of the head): 9 fail, 3 pass. The 3 that pass are the one the builder named (space-like characters) and the two record tests (M3, V1), which read `releases.json` of the head. This agrees with the builder's "11 of 12 fail on 0.5.2" (the record tests fail too when the records are the old ones; that part I did not run).
- RUN BY ME, mutations: 15 of my own on fresh copies (table below) and the builder's 7 mutation files (6 new, 1 re-pointed): all 7 of the builder's are caught.
- RUN BY ME, probes: `console-41-notes\probe.test.ts` (7 probe groups, results quoted below as P1 to P7).
- READ FROM CI (run 51415507058, event pull_request, head 3e53be6f..., both jobs success): `bun test --isolate` 1799 pass, 0 fail, 115 files; `pay proof (tsc, targeted tests, status dump, mutations)` success (52 pass and 1 pass in its two test steps). The mutation step of that job runs only when started by hand with ids, so CI did NOT run the new mutation files; I did.

## Findings

### Critical
None.

### Major
None.

### Medium

M1. The audited head cannot be merged; the PASS does not carry to the head that will be merged.
- PR 42 (WO-07, 0.5.3, head a223cbd4) is no longer "open and under audit": it was merged into the base branch at 2026-12-23T20:16:28Z (base is now 92132bd1). PR 41 was opened at 19:03Z and its CI ran at 19:11Z against the old base. GitHub: `mergeable: CONFLICTING`, `mergeStateStatus: DIRTY`, `isDraft: true`.
- Same files in both: 26. All are version, changelog and release-pin records; NO source file is shared (PR 41: `packages/bridge/src/bridge.ts` only; PR 42: `functions/_lib/pay-core.ts`, `packages/game-pack/zc-flow.js`, `public/pay-link.js`). The list: `CHANGELOG.md`, `docs/KNOWLEDGE.md`, `package.json`, `releases.json`, `tests/bridge-d23.test.ts`, `tests/payfix12-release.test.ts`, `tests/release-0-2-2.test.ts`, `tests/release-0-4-2` to `-14`, `-16`, `-17`, `-19`, `tests/release-0-5-0.test.ts`, `tests/sitemap-content.test.ts`, `tests/wording-wo03.test.ts`.
- What the conflict looks like (trial `git merge-tree` of the two heads in my clone, nothing written to a branch): 26 files, 26 content conflicts, every one on the same lines: the top entry of `releases.json` / `CHANGELOG.md` / `KNOWLEDGE.md`, `"version"` in `package.json`, and the "newest release is X" lines of the pin tests (PR 42 says 0.5.3, PR 41 says 0.5.4).
- Beyond the text conflicts, three things will be wrong after a plain "take both" and need a real edit:
  (1) `tests/bridge-d23.test.ts` as merged by PR 42 asserts `rel[1].userNote` of 0.5.2 `toMatch(/\byou\b/i)`. PR 41 rewords that sentence to third person (M3), so that assertion must go (PR 41 removed it on its own side) and the index moves to `rel[2]`.
  (2) `tests/bridge-wo08b.test.ts:268` pins `[rel[0], rel[1], rel[2]]` = `["0.5.4", "0.5.2", "0.5.1"]` and its title says "directly above 0.5.2": it must become 0.5.4, 0.5.3, 0.5.2. Every shifted pin index in the other release tests moves by one more.
  (3) The records say "0.5.3 is held by PR 42 (WO-07) and is not in this branch" / "this branch does not contain it" (`CHANGELOG.md` 0.5.4 heading, `docs/KNOWLEDGE.md` 0.5.4 heading, `releases.json` 0.5.4 note): untrue after the rebase.
- Needed: rebase or merge the base in, fix the three points, CI green on the new head, and a short delta audit of the new head (records and pins only, if `bridge.ts` and the M1/M2 tests are byte-identical to this head).

M2. `packages/bridge/src/bridge.ts:288-292` with `:50` and `docs/CONTRACT_V1.md` section 8(e): giving the allowances back after ANY throw of `sendRoleInvite` is only safe if the game's function throws only when no mail has left. That rule is written nowhere.
- Probe P3 (the game's mail function sends, then throws, for example a time-out after the provider accepted, or a log write that fails after the send): 8 tries in a row for one address gave 8 answers 503, 8 mails to the one mailbox, 0 role rows, all counters empty. So the per-mailbox (3 a day), per-game (20) and per-organizer (30) allowances do not count such mails at all, and each mail invites to a role row that no longer exists (the "half-sent" case asked about: yes, it can happen, by the game's doing).
- Reach today: low. Housie's function (read at the head of Tambola PR 89, `apps/edge/src/console-adapter.ts:157` and `pay.ts:110`) does not throw when the provider refuses (it answers false, which the adapter drops) and it swallows a failed log write after a good send. Bingo and Lucky Draw have no role mail yet (Bingo's throws before sending; Lucky Draw's does nothing). But the three re-vendor work orders (WO-29, WO-31, WO-32) write or re-check these functions next, and the bridge is "copied byte for byte" into each game.
- Suggested (small): one sentence in the Adapter comment and in CONTRACT_V1 8(e): "sendRoleInvite must throw only when the mail was NOT handed to the provider; after a successful hand-over it must not throw." Optionally keep the per-mailbox allowance used when the throw comes from `sendRoleInvite` (give back only game and organizer). The builder did what the work order said ("give all three back"); this is a limit of that instruction, recorded so the game work orders do not open it.

### Minor

1. `bridge.ts:264-267` (undoInvite), probe P2: if the invited person accepts in the moment between the row being written and the failed mail being undone (the row is listed to them by `/api/console/games` with next action "accept"), the `DELETE ... AND state='invited'` removes nothing (no error), and the three allowances are still given back. Result seen: answer 503 "did not count against your limits", role row left in state `accepted`, counters empty, a retry answers 409. One allowance too few is counted per such event; no mail went out. Narrow (needs a failing send and an accept inside it). Fix: give back only when the delete reports 1 row (or when `madeRole` was never written).

2. `bridge.ts:292` wording against `:260` and `:265`, probe P5: when the undo itself fails the answer still says "it did not count against your limits". Seen: (a) the role-row delete throws: row stays, counters stay raised (as designed, safe side), answer 503 with that sentence, a retry would be 409; (b) the give-back statement throws: row gone, counters stay raised, same sentence. Fail-closed both times, but the sentence is then untrue. Rare (database failing twice in one request).

3. `bridge.ts:278-282` with `:265`, probe P6 (forced): `role_id` is 5 random bytes and the table's primary key. If a new id equals an existing one, the INSERT throws, and the undo then deletes the row with that id in this game if it is still `invited`: that is the OTHER person's live invitation (their mail already went). Seen when forced: second answer 503, the first person's row gone, counters still 1/1/1. Chance about (rows in the game) / 2^40 per invitation: theoretical. Same fix as Minor 1 (delete only what this request is known to have written), or a longer id.

4. `bridge.ts:81-82` (the address form), probe P1. All as the builder's CHANGELOG states, recorded so the owner sees it: (a) narrower than "printable ASCII": an apostrophe and the other rare marks (`' ! # $ & * / = ? ^ { | } ~`) are refused, so a real address such as o'name@... cannot be invited (400 "Please give a role and a valid e-mail address"); (b) a domain whose last part is digits is accepted (for example `[fixture e-mail address]`): harmless, not an address a mail provider delivers; (c) the look-alike folding of the 30 Oct 2026 rule still runs first, so full-width letters, a superscript or circled digit, a ligature, the Kelvin sign and bold mathematical letters are read as their plain letters and counted as that plain address (one form, one mailbox: correct), while the ideographic full stop, the dotless i and the capital dotted I are refused; (d) a leading dot and two dots in a row in the name are accepted (`.demo71@`, `de..mo71@`); for the Gmail domains the mailbox counter folds dots, elsewhere they are different addresses, as before; (e) `-` and `=` sub-addresses are not folded (not claimed).

5. Test gaps (my mutations that no test catches, in `bridge-wo08b`, `bridge-d23` and `bridge` together): A12 the undo delete without `AND state='invited'` (so an accepted row would be deleted); A13 `giveBack` allowed to throw; A14 the over-limit refusal at `bridge.ts:276` not giving back (this one is from PR 40, not new: its "a refused invitation gives its allowance back" for the 429 path is not pinned by these three files). None of these is a defect in the code as written.

6. `tests/bridge-d23.test.ts` (changed line in test "V1"): the assertion `expect(rel[0].userNote).toMatch(/\byou\b/i)` was removed, not moved. Right for M3 (the new 0.5.2 sentence promises nothing to "you"), and the new file pins the new sentence word for word; recorded because it is a deleted assertion in an existing test. No other existing assertion was weakened: every other test change is an index shift or 0.5.2 -> 0.5.4, and two added `releasedAt` null checks.

7. `tests/bridge-wo08b.test.ts:48`: the fixture `LEAK` holds a made-up text that starts with the live-key prefix of a payment provider ("sk_live_" + 9 characters). It is not a key (too short, invented) and it is the thing the test proves is NOT passed on, but a secret scanner or a later word scan may flag it. A neutral made-up word would do the same job.

8. `tools/mutations/d23-zero-width-allowed.json` and `tools/mutations/wo08b-ascii-check-off.json` now hold the identical find and replace (only the test file differs). Not wrong; one edit to the checked line breaks both.

9. `releases.json` (0.5.4 `userNote`): "The checks the games share for inviting Hosts and Co-hosts now take back a failed invitation cleanly and accept only plain e-mail addresses, ready for the games to take up." True and without marketing; "cleanly" and "ready for the games to take up" are builder's words. Both this and the 0.5.2 sentence are DRAFT (NEEDS-OWNER-WORDS) and must not be stamped (deployed) before the owner gives the words. Both break the "you" form the 0.5.0 / 0.5.1 sentences use, on purpose (nothing a user can see changed).

10. `bridge.ts:257` (not new, PR 40): the sweep of yesterday's counters runs before the `try`. If that one statement throws, the bridge throws out of `handleConsole` (the game's worker answers its own error page) instead of the plain 503. Nothing is counted and nothing is written in that case (probe P5). The step-up proof is used up, as on every other failure.

11. `bridge.ts:275`: an allowance is put on the give-back list only after its statement returned. If the database applied the +1 but the call still threw (a time-out), that one stays used. Safe side, theoretical; not tested.

No finding on (i): all 3 commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>` (7d2b4a3, 23e5508, 3e53be6). Count of commits with another trailer: 0.

## Answers to the points asked

(a) M1, the code path end to end (`bridge.ts:245-294`).
- Order: checks (key, game, step-up, role, address, game not over, not already on the game) -> sweep -> `try {` three allowances taken one by one, each pushed on `taken` after its statement -> `seal` -> `madeRole = roleId` -> one INSERT (duplicate and live-role count inside it) -> `sendRoleInvite` -> 200 `}` `catch {` undoInvite (delete the row of this id while `invited`, then giveBack) -> 503.
- A counter left raised after a throw: no, for a throw of `seal`, of the INSERT, of the follow-up SELECT or of `sendRoleInvite` (tests, probes P4, P5). Yes only where the undo itself fails (Minor 2, safe side) or the database is unclear about a +1 (Minor 11).
- A role row left behind: no for a failed send or INSERT (row removed, retry 200, tests and P5). Stays only if the delete itself throws (then the allowances stay too: an invitation that exists; Minor 2) or if the person accepted meanwhile (Minor 1).
- A mail half-sent (mail out, row removed): the bridge itself never removes a row after a send that returned. It happens only if the game's own function throws after sending (Medium M2, P3).
- A counter given back twice / below its real value: not by `giveBack` (a key is taken off the list before it is given back; second call finds nothing; the statement is `MAX(n-1,0)`, and a counter row that is gone is not re-created: P7 "counters gone before give-back" leaves 0 rows). Probe P5 "role full, then the SELECT throws": counters identical before and after, no double give-back. My mutation "give back twice" is caught by 2 new tests and 2 D-23 tests. The two real ways below the true value are Minor 1 (accept in the window: one too few, no mail) and Medium M2 (the game throws after sending).
- Concurrency (P4, run by me): 20 invitations at once to 20 addresses on one game, 5 with a throwing seal and 8 more with a throwing mail, random delays: 7 answers 200, 13 answers 503; 7 mails, 7 rows (all `invited`), counters game 7, organizer 7, seven mailboxes 1 each: exactly the successes. With `perGame` 4 and the same 20 at once: 16 answers 429 and 4 answers 503, 0 mails, 0 rows, all counters empty (a spurious refusal under load, the safe side; nothing lost). Same address 6 at once, 6 rounds, every second send failing: per round at most one passes the duplicate check; after a failed one the next round succeeds; end state 1 mail, 1 row, counters 1/1/1.
- My mutations of `bridge.ts` on fresh copies (new file / `bridge-d23` / `bridge`, fails):

| # | Mutation | wo08b fails | d23 fails | Caught |
|---|---|---|---|---|
| A1 | catch does not undo | 4 | 0 | yes |
| A2 | undo deletes the row but gives nothing back | 4 | 0 | yes |
| A3 | undo gives back but leaves the row | 3 | 0 | yes |
| A4 | give back twice | 2 | 2 | yes |
| A5 | give back only one allowance | 4 | 1 | yes |
| A6 | `madeRole` never set | 3 | 0 | yes |
| A7 | 500 instead of 503 | 4 | 0 | yes |
| A8 | name part: anything but space and @ | 2 | 1 | yes |
| A9 | domain: anything but space and @ | 3 | 0 | yes |
| A10 | all trailing dots dropped | 1 | 0 | yes |
| A11 | checked form right, raw form returned | 1 | 0 | yes |
| A12 | undo delete without the `invited` filter | 0 | 0 | NO (Minor 5) |
| A13 | `giveBack` may throw | 0 | 0 | NO (Minor 5) |
| A14 | over-limit refusal gives nothing back (PR 40 line) | 0 | 0 | NO (Minor 5) |
| A15 | a refused address counts one | 3 | 1 | yes |

- Builder's mutation files, run by me: `wo08b-seal-throw-keeps-counts` 1 fail, `wo08b-send-throw-keeps-row` 3, `wo08b-error-text-leaks` 3, `wo08b-ascii-check-off` 3 (+1 in d23), `wo08b-trailing-dot-kept` 1, `wo08b-mailbox-dot-kept` 1, `d23-zero-width-allowed` (re-pointed) 1 in d23 (+3): all caught. The M1 tests exercise the real route with a throwing adapter and read the counters, rows and mail list; they are not wording-only tests.

(b) M2, what each class does now (P1, through the real route; each code point tried at the end, start and middle of the name, inside the domain, and at the start and end of the domain):

| Class | Now | Counted / mail / row |
|---|---|---|
| U+00AD soft hyphen | 400 invalid | 0 / 0 / 0 |
| U+0000, U+0008, U+007F | 400 invalid | 0 / 0 / 0 |
| U+200E, U+200F | 400 invalid | 0 / 0 / 0 |
| U+202A to U+202E | 400 invalid | 0 / 0 / 0 |
| U+2066 to U+2069 | 400 invalid | 0 / 0 / 0 |
| U+034F, U+061C | 400 invalid | 0 / 0 / 0 |
| U+2061 to U+2064 | 400 invalid | 0 / 0 / 0 |
| U+FE00 to U+FE0F (and U+E0100, U+E01EF) | 400 invalid | 0 / 0 / 0 |
| Hangul fillers U+115F, U+1160, U+3164, U+FFA0 | 400 invalid | 0 / 0 / 0 |
| Tag characters U+E0001, U+E0020, U+E0061, U+E007F | 400 invalid | 0 / 0 / 0 |
| The six of 0.5.2 (U+0085, U+200B-D, U+2060, U+180E) | 400 invalid | 0 / 0 / 0 |
| 16 other invisible or format characters, C1 controls, a lone surrogate | 400 invalid | 0 / 0 / 0 |
| Space-like (U+0020, tab, line ends, U+00A0, U+1680, U+2000-200A, U+2028/9, U+202F, U+205F, U+3000, U+FEFF) | taken out first (30 Oct 2026 rule), then the plain address | counted as the plain address; a repeat is 409 |
| One trailing dot on the domain (also a full-width dot) | accepted as the address without it | same hash, same mailbox counter; 4th to one mailbox is 429 (builder's test, run by me) |
| Two trailing dots, empty part, hyphen at an edge, single-part domain | 400 invalid | 0 / 0 / 0 |
| Uppercase | lower-cased, same person | one counter |
| +tag | accepted and mailed with the tag; mailbox counter without it | one mailbox |
| Gmail dots, googlemail | accepted and mailed as typed; mailbox counter without dots, googlemail = gmail, also with a trailing dot | one mailbox |
| Punycode (`xn--`) domain, hyphenated domain, 64-character name, 63-character part | accepted | normal |
| Non-ASCII letter in name or domain, 65-character name, 64-character part, two @, quoted name, apostrophe | 400 invalid | 0 / 0 / 0 |
| `email` not a text (number, list) | 400 invalid | 0 / 0 / 0 |

- A refusal counts nothing: seen in every row above (counters empty, no mail, no row), and mutation A15 (count on refusal) is caught by 4 tests. The address check runs after the step-up, so a refused address does use up that one step-up proof, as before.
- Existing behaviour kept: `bridge-d23` 16 pass, `bridge` 55 pass at the head. The two patterns are bounded; 2000 runs on worst-case inputs took 3 ms (no slow-pattern risk).
- `/api/console/session` still uses the old wide pattern (`bridge.ts:121`, `:185`) for an address the console itself has just proven: not part of the order, stated in the CHANGELOG.

(c) M3. `releases.json` 0.5.2 `userNote` now: "The checks the games share for inviting Hosts and Co-hosts are now ready for the games to take up." Plain, true for the console alone (the bridge code is in this repo; the games take it by WO-29, WO-31, WO-32; `eraseRoles` still has no caller here), no claim to a user, no marketing. `releasedAt` of 0.5.2 is `null` before and after; the 0.5.2 `note` is unchanged. `CHANGELOG.md` and `docs/KNOWLEDGE.md` quote the same sentence, mark it DRAFT / NEEDS-OWNER-WORDS and add a follow-up line under 0.5.2; the 0.5.2 CHANGELOG line about the six code points now says it was too narrow. Consistent with each other and with `docs/CONTRACT_V1.md` (new code `unavailable` 503, 8(a) reworded, 8(e) added). Verdict: NEEDS OWNER (the words), as the builder said.

(d) Payment code, switches, prices, TEST_MODE, secrets: none touched. Every non-test, non-doc file changed: `packages/bridge/src/bridge.ts`, `package.json` (version only), `releases.json`, `tools/mutations/d23-zero-width-allowed.json`, and six new `tools/mutations/wo08b-*.json`. Docs: `CHANGELOG.md`, `docs/CONTRACT_V1.md`, `docs/KNOWLEDGE.md`. Tests: 22 existing test files (pins) and 1 new. `functions/`, `public/`, `migrations/`, `wrangler.toml`, `.github/` untouched. The words TEST_MODE, PAY_VIA_CONSOLE and CLAIM_HOLD appear in added lines only inside "nothing changed" sentences. `BRIDGE_SCHEMA_NUMBER` stays 3 (comment only changed); the three game clones I have (Bingo PR 43, Tambola PR 89, Lucky Draw PR 37 heads) are all still at bridge build 2, which fits "no game has taken build 3 yet".

(e) Release files: `package.json` 0.5.4; `releases.json` top entry 0.5.4, `releasedAt` null, note says NOT deployed; `CHANGELOG.md` "## 0.5.4 - 24 Dec 2026 ... NOT deployed" above 0.5.2; `docs/KNOWLEDGE.md` "## 0.5.4 (24 Dec 2026 ... NOT deployed" above 0.5.2; live-version line of KNOWLEDGE untouched. Commits are 23 Dec 2026 19:03 to 19:09 UTC = 24 Dec 2026 00:33 to 00:39 IST, so 24 Dec is the right date. Not deployed (nothing stamped). 0.5.3 is skipped on this branch on purpose; see Medium M1 for what that needs now.

(f) Phone numbers added: 0. E-mail addresses written in added lines: 26, all at `demo-test.invalid`. The Gmail domains and every special address are built at run time (no such address is written). Non-ASCII characters in added lines: 0.

(g) Mid-line `//` fault: every added line checked by script and by reading. 0 found. The two script candidates are an end-of-line comment (`bridge.ts:249`) and the text inside a mutation file's JSON string. All comments in the new test file and in `bridge.ts` end their line; `bridge.ts:260` uses a block comment inside the one-line `catch`.

(h) Tests on a fresh clone: see "How it was checked" (run by me vs read from CI).

(i) Commit trailer: correct on 3 of 3 commits.

## Table

| point_id | builder outcome | my verdict | one-line reason |
|---|---|---|---|
| M1 (failed invitation taken back) | FIX | CONFIRMED | seal, INSERT and mail throws all undo row and three counters, plain 503, retry works; 7 of my 10 M1 mutations caught (the 3 not caught are Minor 5), tests exercise the real route; limits: Medium M2, Minor 1, 2, 3 |
| M2 (plain ASCII, one trailing dot) | FIX | CONFIRMED | every class of the PR 40 audit is 400 with nothing counted; trailing dot is one person and one mailbox; old tests green; narrower than "printable ASCII" as disclosed (Minor 4) |
| M3 (0.5.2 public sentence) | NEEDS-OWNER-WORDS (draft) | NEEDS OWNER | draft is plain and true, `releasedAt` unchanged, records agree; the owner must give the words before any stamp |

## Not verified
- The head that will actually be merged (after the conflict with the merged PR 42 is resolved): not audited, does not exist yet.
- `release-0-4-2` and `release-0-4-10` to `-14` were not run by me (no working `happy-dom` on this laptop); taken from CI (1799 pass, 0 fail).
- The full suite, `tsc` and the status dump: read from CI only. CI's bun version differs from mine (1.3.14).
- The fail-before of the two record tests (M3, V1) on the old `releases.json`: not run; only `bridge.ts` was put back.
- Real mail: none sent. Whether a real provider delivers any of the accepted forms (leading dot, two dots, `%`) was not tested.
- The live games' default branches: only the three open game PR heads I already had were read (bridge build 2 in each). Whether Bingo's and Lucky Draw's future role mail functions throw after a send is not knowable yet (Medium M2).
- Cloudflare D1 behaviour (a statement that throws after it was applied; `RETURNING` on upsert) was exercised on bun's SQLite stand-in only.
- The cloud session's own transcript and environment were not read; only its commits, PR and CI.
- Registry rows (ops-register VERSIONS, tests, releases) and any database version table for 0.5.4: not checked (not part of this PR).

---

## Delta audit on d356a52c915e03a6d938dac24220e11aa0ef999a

DELTA AUDIT: PASS (head d356a52c915e03a6d938dac24220e11aa0ef999a)
Head audited: d356a52c915e03a6d938dac24220e11aa0ef999a (independent session, 24 Dec 2026). Scope: only the change from the audited head 3e53be6f to this head. Findings in this delta: Critical 0, Major 0, Medium 0, Minor 0. Medium M1 of the first audit (could not merge) is closed; Medium M2 (the unwritten rule) is closed in words (the rule is written; no code change, as suggested). The 11 Minor findings of the first audit stand unchanged (no code was changed).

What the new head is: two commits on top of 3e53be6f: 5a1fdbb (merge of the default branch 92132bd1, which is PR 42 / 0.5.3, into the branch) and d356a52 (docs: the sendRoleInvite rule). The current base tip 92132bd1 is an ancestor of the head. GitHub: not a draft, MERGEABLE, CLEAN.

1. `packages/bridge/src/bridge.ts` and the M1/M2 tests against 3e53be6f.
   - `bridge.ts`: exactly 2 added lines, 0 removed. Both are whole-line `//` comments (the RULE note in the Adapter comment above `sendRoleInvite`, and the RULE note above the `await ad.sendRoleInvite(...)` call). No code character changed.
   - `tests/bridge-wo08b.test.ts`: 2 lines changed, both in the record test V1 (title; the pin `["0.5.4", "0.5.2", "0.5.1"]` -> `["0.5.4", "0.5.3", "0.5.2"]`). The ten M1/M2 tests and the M3 test are byte-identical.
   - All 7 mutation files for the bridge (6 `wo08b-*`, 1 re-pointed `d23-*`) still match the source exactly once at this head.
   - RUN BY ME at this head: `bridge-wo08b` 12 pass 0 fail, `bridge-d23` 16/0, `bridge` 55/0, `vendor-bridge` 6/0, `payfix12-release` 6/0, `release-0-4-16` 4/0, `release-0-4-17` 1/0, `sitemap-content` 5/0.

2. Release order and pins.
   - `releases.json`: 0.5.4, 0.5.3, 0.5.2, 0.5.1, 0.5.0, all `releasedAt` null. `package.json` 0.5.4. `CHANGELOG.md` headings 0.5.4 (24 Dec 2026), 0.5.3, 0.5.2, 0.5.1 in that order; `docs/KNOWLEDGE.md` the same.
   - The 0.5.3 entry (PR 42) is untouched in all three files: against the base tip the only removed lines are the four known ones of PR 41 (the 0.5.2 "too narrow" line and Tests line in CHANGELOG, the 0.5.2 Tests line in KNOWLEDGE, the old 0.5.2 `userNote`) plus `"version": "0.5.3"` in `package.json`.
   - The false texts are gone: no "held by PR 42", "not in this branch", "does not contain it" or "directly above 0.5.2" anywhere in CHANGELOG, KNOWLEDGE, `releases.json` or the two bridge test files. The 0.5.4 entries now say "sits on top of the unreleased 0.5.3 (WO-07, PR 42) and 0.5.2".
   - Pins read line by line: `tests/bridge-d23.test.ts` (0.5.4 / 0.5.3 / 0.5.2 at index 2 / 0.5.1; the `you` assertion on the 0.5.2 sentence is removed as it must be; ids read from `rel[2].note`), `tests/bridge-wo08b.test.ts` V1, `tests/wo07-pay-audit.test.ts` (PR 42's own V1 test: 0.5.3 now at index 1, its checks moved with it, none dropped), `payfix12-release`, `release-0-2-2` (full list with 0.5.4 and 0.5.3), `release-0-4-16/17/19`, `release-0-5-0`, `sitemap-content`, `wording-wo03`, and the one-line `package.json` pins of `release-0-4-2` to `-14`. All are index shifts or 0.5.3 -> 0.5.4; the `you` checks on 0.5.0 and 0.5.1 moved to the right index.

3. `docs/CONTRACT_V1.md` section 8(e) now states the rule: "`sendRoleInvite` must throw ONLY when the mail was NOT handed to the mail provider; after a successful hand-over it must not throw", with the reason (a mail uncounted against all three allowances for a removed row) and the order to WO-29, WO-31, WO-32 to check each game's function. The same requirement is in the 0.5.4 CHANGELOG entry and in two comments in `bridge.ts`.

4. CI on this exact head (run 51431821817, event pull_request, headSha d356a52c..., conclusion success): `bun test --isolate` pass (1826 pass, 0 fail, 116 files, read from the job log) and `pay proof (tsc, targeted tests, status dump, mutations)` pass.

5. Nothing else changed.
   - Files that differ from the audited head and are not simply PR 42's own files arriving by the merge: `docs/CONTRACT_V1.md` (8(e) sentence), `packages/bridge/src/bridge.ts` (2 comment lines), `tests/bridge-wo08b.test.ts` (2 lines of V1). The docs commit d356a52 touches only `CHANGELOG.md`, `docs/CONTRACT_V1.md`, `packages/bridge/src/bridge.ts`.
   - What the PR now adds to the base (37 files): the 36 of the first audit plus `tests/wo07-pay-audit.test.ts` (pin shift only). No file of PR 42's payment code (`functions/_lib/pay-core.ts`, `packages/game-pack/zc-flow.js`, `public/pay-link.js`) differs from the base tip.
   - Added lines against the base tip: phone numbers 0; written e-mail addresses 26, all `demo-test.invalid`; non-ASCII characters 0; mid-line `//` fault 0 (the same two false candidates as before; the two new comments are whole lines).
   - Trailer: both new commits (5a1fdbb, d356a52) end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Other trailers: 0.

Not verified in this delta:
- `wo07-pay-audit`, `release-0-2-2`, `release-0-4-19`, `release-0-5-0`, `wording-wo03` and `release-0-4-2`, `-10` to `-14` could not be run on this laptop ("Cannot find package 'happy-dom'", an environment fault, not an assertion); their pins were read line by line and they pass in CI.
- The full suite, `tsc` and the status dump: CI only. The mutation step in CI runs only when started by hand; I did not re-run the mutations at this head (the code is unchanged and the find texts still match).
- The probes of the first audit were not re-run (no code change).
- PR 42's own content was not re-audited here.
- The drafts of the two public sentences (0.5.2 and 0.5.4) still wait for the owner's words before any deploy stamp.
