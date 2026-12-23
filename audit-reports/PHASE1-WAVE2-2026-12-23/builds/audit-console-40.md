AUDIT: PASS e330302685fcc259a89ff0ec67a157bd3d3a0435
Head audited: e330302685fcc259a89ff0ec67a157bd3d3a0435 (independent session)

Repo FChecklist/corporate-console, pull request 40, branch fix/decision-bridge-invite-limits-2026-12-23, base claude/master-console-complete-882589 at 4cd3b7989d2695f7b18e437479bc4b1bd1ac1a29. Work order WO-08, decision D-23 (owner answer A, 23 Dec 2026). State OPEN. Head confirmed with `gh pr view` at the start and again at the end of the audit (24 Dec 2026). Three commits (483d8c8, 2486ca9, e330302). Read-only: nothing pushed, merged, commented, deployed or edited in any repository.

Counts: Critical 0, Major 0, Medium 3, Minor 11.

## How it was checked
- Whole diff read (946 lines); `packages/bridge/src/bridge.ts`, `schema.ts`, `email.ts` and `tests/support/fake-host.ts` read in full at the head.
- Fresh shallow clone at the exact head in `scratchpad\p1\audit-clones\console-40` (left unchanged; `git status` clean). All runs on this laptop with the bun already installed (1.3.14; CI uses 1.4.4), one process at a time, no install.
- RUN BY ME: `tests/bridge-d23.test.ts` on the head: 16 pass, 0 fail. `tests/bridge.test.ts`, `bridge-stale-marking`, `vendor-bridge`, `bridge-assertion`, `mail-test-mode`: 81 pass, 0 fail.
- RUN BY ME, fail-before: the same test file against the base bridge (`bridge.ts` and `schema.ts` of 4cd3b79, in a throwaway copy): 15 fail, 1 pass (the release-record test). See Minor 9 for how they fail.
- RUN BY ME, mutations on fresh copies: 18 of my own plus the builder's 6 `tools/mutations/d23-*.json`. 23 of 24 CAUGHT. The one that survives is "Gmail dots not folded" (the builder said this rule has no test). Table below.
- RUN BY ME, probes: a probe file kept outside the clone (`scratchpad\p1\pr-audits\c40-work\probe.test.ts`, log `probe.log`) that attacks the counting, the paths, the step-up, the ended-game rule, the pay flag and the deletion function against the real bridge code and the repo's miniature game.
- READ FROM CI (not run by me): run 51390034763 on the exact head: "bun test --isolate" 1787 pass, 0 fail, 114 files; "pay proof (tsc, targeted tests, status dump, mutations)" pass (its mutation step runs only on manual dispatch, so it did not run).
- Compatibility: the adapters of the three games read from GitHub default branches (`apps/edge/src/console-adapter.ts` of corporate-tambola, corporate-bingo, corporate-luckydraw). Read only.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
M1. `packages/bridge/src/bridge.ts:245-258`: a failure AFTER the allowances were taken does not give them back. The give-back runs only on the two planned refusals (over a limit; the insert refused). If `ad.seal` throws (line 252, evaluated after the three counters were raised) the game counter, the organizer counter and the mailbox counter each stay one higher with no invitation and no mail (probe P4: 500, counters 1/1/1, 0 rows). If `ad.sendRoleInvite` throws (line 258) the role row stays, the three allowances stay used, no mail went out, and the next try for that address is 409 "already on this game" (probe P4). The per-game counter is for the life of the game, so a mail-provider outage can use up a game's 20 invitations with nothing delivered, and three failed sends close a mailbox for the day. It fails closed (no bypass), but there is no way back except a database edit. No test covers a throwing seal or mail. Whether the live Housie mail function throws on a provider error was not traced.

M2. `packages/bridge/src/bridge.ts:76, 78-85, 102, 230`: the alias and hidden-character closing is narrower than the release text says ("alias ... closed", "zero-width ... closed").
- Hidden characters: `INVISIBLE_RE` is a list of six code points (U+0085, U+200B, U+200C, U+200D, U+2060, U+180E). Other characters that do not show pass the check and make a "different" address with its own mailbox allowance and its own duplicate check: soft hyphen U+00AD, the direction marks U+200E/U+200F/U+202A-U+202E/U+2066-U+2069, U+034F, U+061C, the invisible operators U+2061-U+2064, variation selectors U+FE00-U+FE0F, the Hangul fillers, tag characters, and the control characters U+0000, U+0008, U+007F (`EMAIL_RE` at line 102 allows anything that is not a space or "@"). Probe P1: U+00AD, U+0000, U+0008 and U+007F were invited (200, mail recorded); the others reached the seal step (the miniature game's `btoa` then threw, which is a limit of the test game, not a refusal by the bridge; a real game's seal takes them).
- Trailing dot on the domain: `[fixture e-mail address].` passes `EMAIL_RE`, is a second mailbox for the counter, and at the Gmail domains also switches the dot folding off (`[fixture e-mail address].` is not folded). Probe P2: four invitations to one mailbox went through where three are allowed.
- Not folded (and not claimed): quoted local parts, "-" / "=" / "_" sub-addresses of other providers.
Effect is bounded: every invitation still needs the Organizer key and a fresh step-up, and the per-game (20) and per-organizer-day (30) allowances still hold, so one organizer account can send one mailbox at most 20 to 30 mails a day in one game product instead of 3. Whether a real mail provider delivers such addresses to the same mailbox was not tested (no real mail). Suggested: allow only printable ASCII (or letters, digits and the usual marks) in the address, and strip one trailing dot before counting and hashing.

M3. `releases.json:5` (userNote of 0.5.2): "Inviting Hosts and Co-hosts now has a fair daily limit, a game that is over opens only its results for you, and Host and Co-host details are deleted together with the game." This is the sentence the public What's-new page shows once 0.5.2 is stamped. Nothing in this pull request makes any of the three parts true for a user: the bridge runs inside the games, and the games take it only by WO-29, WO-31, WO-32. The third part is a privacy statement and is true only after each game calls `eraseRoles` from its own erase step; in this repo `eraseRoles` has no caller (searched: only its definition, the docs and the test). If console 0.5.2 is deployed before the games, the page says something that is not yet so. Either hold the sentence until the games ship, or word it for what the console itself changed. (Not shown today: `releasedAt` is null.)

### Minor
m1. `packages/bridge/src/schema.ts:14-15` and `bridge.ts:237, 377-385`: the daily counters (`o/<day>/<account>`, `r/<day>/<hash of the mailbox>`) are deleted only when somebody sends the next invitation on a later day. `eraseRoles` deletes only the game counter. In a quiet game database the mailbox hashes (plain SHA-256 of "email|address", no secret) stay for as long as nobody invites. "swept the next day" and "Holds no address" are true only in that looser sense (probe P9).
m2. `bridge.ts:349-356` (not changed by this PR): `/api/console/preview` still answers a Host or Co-host key for a game that is over, until the game calls `endRoles` or the key runs out (probe P8: 200). Every hand-off target is refused for that key (409 x 6) and `role list` is 403, so preview is the one bridge route left. The work order names hand-off only.
m3. `bridge.ts:286, 300-304`: "the Organizer only the organizer page" is checked when the link is made, not when it is opened, and the page word travels only in the address. An Organizer link for `pay` made before the end opens after the end and gives a master key (probe P8: 200, `&to=pay`). The Housie and Bingo adapters make that key results-only for a game with an id (their `mintKey`), so the game holds the rule; the bridge alone does not.
m4. `bridge.ts:243`: the mailbox allowance is shared by all organizer accounts of one game product. Another account that invites the same address first uses it up (probe P6: account B refused after account A's invitation at a limit of 1). The CHANGELOG sentence "nobody can use up or lock out another person's allowance" is true for requests without a valid key and step-up, not for a second real organizer. This is what a per-mailbox limit means; say it plainly.
m5. `bridge.ts:86, 242-243`: the day is the UTC day, so allowances open again at 05:30 India time; the refusal says "try again tomorrow". Counters live in each game's own database, so the real ceilings are per product: 30 a day per organizer and 3 a day per mailbox in EACH of the three games. Both belong with the owner's wording question.
m6. `bridge.ts:256`: with an override of 1 the refusal reads "This game already has 1 Hosts."
m7. Gmail dots rule (`bridge.ts:82-83`) has no test: my mutation that removes it passes all 16 tests. The builder said so. By probe P2 it works (dots, googlemail and capitals share one allowance).
m8. `bridge.ts:318, 326`: after a game re-vendors this bridge, `/payable` and `/paid` are closed until that game's adapter also has `payFlag`. None of the three adapters has it today. That is the intended closed-by-default, but WO-29/31/32 must add `payFlag` in the same change, or a game whose pay switch is on would stop taking the paid notice (the console keeps the order and repeats). All three adapters describe the live setting as "0".
m9. Fail-before is partly incidental. On the base code the test file does not load at all (the new exports are missing), which is "all fail" in the weakest sense. With the three exports stubbed, 15 fail, but several (step-up, slash, refused duplicate, zero-width) fail at the `console_invite_count` query (table missing) and not on their main assertion. The mutation run is the real proof and it is strong (23 of 24).
m10. The four refusal sentences and the numbers are in the code that ships (`bridge.ts:69, 241-243, 256`), marked DRAFT in comments, the CHANGELOG and the PR body. A refusal needs some sentence, so this is the owner's wording question, not a defect; they must be approved before any game re-vendors.
m11. `tools/mutations/d23-*.json` (6 files) are not run by CI on a pull request (dispatch only). I ran all six: all CAUGHT.

## The questions asked

(a) Counting. Read and attacked.
- Same instant: each allowance is one `INSERT ... ON CONFLICT DO UPDATE ... RETURNING`; the live-Host count and the duplicate check sit inside the one `INSERT ... SELECT ... WHERE`. Probes P5: 30 parallel invitations over two games with limits 7 per game and 9 per day gave exactly 9 mails, 9 rows, counters 5 + 4 = 9, nothing leaked; six parallel `+tag` forms of one mailbox at a limit of 2 gave exactly 2 mails. A transient over-count can only refuse more, never allow more. The miniature game's database is synchronous SQLite with awaits between statements; real D1 was not used.
- Aliases: `+tag`, capitals, full-width letters and "@", inner spaces and tabs, Gmail dots and googlemail all share one allowance (P2). Not closed: trailing dot, other hidden characters (M2).
- Paths: `/role`, `/role/`, `/role//`, `?x=1`, `/./role`, `/x/../role` all count as one door; `%72ole`, `role%2F`, `role%20`, `role;x`, `//role`, capitals do not reach the invitation code at all (404). 16 path forms, 1 mail (P7).
- Step-up: missing 403; wrong action 403; other game 401; other person 403; another account's key 403; replay 401 "replayed"; one proof sent five times at once: exactly one 200 (P3, P3b). Nothing counted in any refused case.
- Roll-back: planned refusals give back (duplicate, over a limit, sixth Host). Exceptions do not (M1).
- Day rollover: one second after 00:00 UTC the daily allowances are fresh and yesterday's rows are gone (P6).
- Keys: `g/<game>` (life of the game), `o/<UTC day>/<account>` (all games of the account in that product), `r/<UTC day>/<hash of mailbox>` (all accounts in that product). Remove and re-invite the same address: 3 mails, then 429 (P10).
- Override: only whole numbers 1 to 1000 are taken; 0, negative, fractions, text and 5000 keep the default (test and mutation A12).

(b) Hand-off key change: no legitimate hand-off can newly fail. The bridge itself has always minted keys with `c:<person hash>` (session, line 167) or `r:<role id>` (lines 173, 217), and redeemed links carry the maker forward (line 306). All three live adapters already refuse, in `authOfKey`, any key that is not labelled "console" or whose maker is missing, not `c:`/`r:`, or equal to `c:<account>` (Housie and Bingo `consoleMade`, Lucky Draw lines 132-133): the same rule, one layer earlier. So for the live games the old `"c:" + org` fallback was already unreachable and the new line 284 is a second lock. An account id is 8 random bytes and a person id is a SHA-256 hash, so `c:<person>` can never equal `c:<account>`. Keys made before the change live at most 2 hours (16 hours from a link) and already carry a maker. A fourth game with a looser adapter would see 403 "Please open this game again from your console." for a key with no maker; that is the intended result.

(c) Ended game: Host and Co-host keys: all six hand-off targets 409; a Host link made before the end 409 at opening; a new session gives no scoped key; accept and decline 409; invite 409; role list 403. Still answered: `/preview` (m2), and the games and invited lists (read-only lists by assertion, unchanged). Organizer: `organizer` target 200, the other five 409; see m3 for a link made before the end. Whether the organizer may open results at all is the builder's owner question.

(d) Pay flag: the two changed lines only add a condition to an existing 404. `/payable` answered 200 only for the exact text "1"; undefined, null, "", "0", " 1", "1 ", "01", "true", "yes", "on", the number 1, true, "1\n" and ["1"] were all 404 (P11); an adapter without `payFlag` is 404; a throwing `payFlag` is 500 with nothing marked. No default of any switch is set or changed; `wrangler.toml` is not in the diff. `PAY_VIA_CONSOLE: "1"` appears only in `tests/support/fake-host.ts` (the miniature test game). Closes only.

(e) Deletion: `eraseRoles` (lines 377-385) deletes `game_role WHERE eid=?`, `console_handoff WHERE eid=?` and the one counter `k = "g/" + eid`, all bound parameters, after `endRoles` has stopped the keys. Odd ids ("%", "_", "READY0%", "' OR 1=1 --", "", "g/READY01", "READY01 ") deleted nothing; erasing one game left the other games' rows and counters (P9; mutations A14, A6, A11, A17 all caught). It is NOT called from any erase path in this repo: the console has no game-erase path, and each game must call it (WO-29/31/32). It does not remove the daily counters (m1) or `console_paid` rows (order ids, no person).

(f) Not touched: no file under `functions/` (so no `pay-core.ts`), `public/`, `config/`, `migrations/`, `apps/`, `vendor/`, `contract/`, no `wrangler.toml`, no price, no TEST_MODE, no switch default, no secret (`git diff --stat` over those paths is empty). Every non-test file changed: `CHANGELOG.md`, `docs/CONTRACT_V1.md`, `docs/GAME_PAY_CONTRACT.md`, `docs/KNOWLEDGE.md`, `package.json`, `packages/bridge/src/bridge.ts`, `packages/bridge/src/schema.ts`, `releases.json`, and six `tools/mutations/d23-*.json`. Test files: new `tests/bridge-d23.test.ts`; `tests/support/fake-host.ts` (+`PAY_VIA_CONSOLE: "1"`, +`payFlag`); 21 release-pin tests shifted by one (0.5.1 to 0.5.2, index +1); `tests/sitemap-content.test.ts` gained one assertion. No assertion weakened or deleted, no skip or todo added.

(g) Release files agree at 0.5.2: `package.json` 0.5.2; `releases.json` first entry 0.5.2 with `releasedAt` null above 0.5.1; `CHANGELOG.md` "## 0.5.2 - 23 Dec 2026 ... NOT deployed"; `docs/KNOWLEDGE.md` "## 0.5.2 (23 Dec 2026 ... NOT deployed"; all four point ids in all three texts; bridge build number 2 to 3; contract stays v1 (`rate_limited` and `too_late` were already in `contract/schemas.json`). See M3 for the public sentence.

(h) No secret, phone number or real e-mail address added. Every address in the diff is `[fixture e-mail address]` (35 occurrences); the counter table holds hashes and numbers only. Wording scan of added lines: no "I / my / we / our", no "Rs", no "USD", no "player".

(i) Commit trailer: all three commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Nothing to record.

## Mutations (fresh copy each, `tests/bridge-d23.test.ts`)
| id | change | result |
|---|---|---|
| A1 | live-Host limit taken out of the one insert statement | CAUGHT (3 tests) |
| A2 | `+tag` not folded | CAUGHT |
| A3 | give-back does nothing | CAUGHT (races test only) |
| A4 | Host link opens after the end (redeem) | CAUGHT |
| A5 | `/paid` ignores the pay flag | CAUGHT |
| A6 | `eraseRoles` keeps unopened links | CAUGHT |
| A7 | organizer counter per game instead of per account | CAUGHT |
| A8 | no sweep of yesterday's counters | CAUGHT |
| A9 | key filed under `c:<account>` allowed | CAUGHT |
| A10 | ended game: Organizer may open any page | CAUGHT |
| A11 | `eraseRoles` keeps the game counter | CAUGHT |
| A12 | override takes any number | CAUGHT |
| A13 | Gmail dots not folded | SURVIVED (no test; m7) |
| A14 | `eraseRoles` deletes every game's rows | CAUGHT |
| A15 | mailbox counter on the typed address | CAUGHT |
| A16 | game counter split by role | CAUGHT (2 tests) |
| A17 | `eraseRoles` does not stop the keys | CAUGHT |
| A18 | ended game: Host hand-off allowed again | CAUGHT |
| builder x 6 | d23-erase-keeps-roles, d23-handoff-ended, d23-handoff-null-maker, d23-no-recipient-cap, d23-pay-flag-ignored, d23-zero-width-allowed | all CAUGHT |

## Point ids
| point_id | builder outcome | my verdict | reason |
|---|---|---|---|
| REG-S0920 | FIX | CONFIRMED | null-maker fallback gone (line 284, 290), ended-game hand-off refused at making and opening (286, 300-304), pay routes gated (318, 326); each has a test that a mutation breaks. Console part only; live effect needs the re-vendor. |
| REG-S0967 | NEEDS-OWNER-WORDS | NEEDS OWNER | cap and rate limit built and proven under parallel load; the five named bypasses are closed as named. Numbers and four sentences wait for the owner. Residual gaps M1 and M2. |
| REG-S1019 | FIX | CONFIRMED (console part) | cap, pay-flag gate and `eraseRoles` exist and are tested; the Host e-mail rows are erased with a game only once each game calls `eraseRoles` (no caller here). |
| REG-S1158 | FIX (console part) | CONFIRMED | all four hardening items are in `packages/bridge`; the re-vendor into three games is WO-29/31/32. |

## Not verified
- No live site, no real browser, no real database (D1), no real mail and no real payment. Atomicity was shown on the repo's miniature game (synchronous SQLite), not on Cloudflare D1.
- Whether a real mail provider delivers a trailing-dot or hidden-character address to the same mailbox (M2), and whether the live Housie mail function throws on a provider error (M1).
- The full suite and `tsc` were not run by me; read from CI run 51390034763 on the exact head (1787 pass, 0 fail; pay proof pass). CI uses bun 1.4.4; my runs used 1.3.14. The happy-dom tests ran only in CI.
- The three game adapters were read from their default branches on GitHub (Lucky Draw's default branch is `feat/luckydraw-on-engine-2026-10-31`), not from what is deployed live. Only `console-adapter.ts` was read in each; I did not trace every caller of `/api/console/handoff` inside the game repos.
- The Bingo 1.7.0 audit rounds that first found the invitation bypasses were not found among `audit-bingo-37.md` to `audit-bingo-40.md` (those four files are about other Bingo pull requests); the bypass list was taken from the work order and tracker rows.
- The owner's two questions (the numbers and the four refusal sentences; whether the Organizer may open the results of an ended game) are open and are not judged here.
- The registry rows (tests.csv, releases.csv, VERSIONS.csv) and any database version record for this change were not checked; this audit covers the pull request only.
