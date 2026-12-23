AUDIT: PASS
Head audited: 22b31fc19a0d8271bd3da3b8cb222940c18415f8 (independent session)

Repo FChecklist/corporate-tambola, pull request 86, branch fix/stale-e2e-tests-2026-12-23, base master. Audited 23 Dec 2026 from `gh pr diff`, the files at the head (via `gh api .../contents`), the CI run and the harness run. Nothing was installed, built, pushed, merged or commented on.

Head confirmed: `gh pr view 86` gives headRefOid 22b31fc19a0d8271bd3da3b8cb222940c18415f8, state OPEN, MERGEABLE, merge state CLEAN. Two commits (8b65f8af, 22b31fc1), no force-push signs.

## Answer to the key question
The tests are still honest. No assertion was removed or loosened, no threshold, timeout or expectation changed, and TT-01 became stricter (three new assertions). The diff is 3 files, 14 lines added, 6 removed, all test code or test tools. No product code is touched.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. CI, not this pull request: `apps/edge/test/param-people.test.ts:18-24` is a flaky required test. Attempt 1 of each-file on this exact head failed only "US number ... is accepted and stored sealed" (files=351 pass=5151 fail=1); attempt 2 passed (files=351 pass=5152 fail=0). The file is not in this diff. The builder's explanation is plausible from the code: line 23 checks that the JSON of every `person` row does not match `/9876543210|50 123|7911/`. The sealed text is `v1.<nonce>.<ciphertext>` in base64 with a fresh random 12-byte nonce on every call (`apps/edge/src/pii.ts:29-33`), so the four characters "7911" can turn up by chance in the sealed text (or in any other digit-bearing column of the row). The same line runs in all 14 "VALID" cases, so any of them can fail this way; it is chance that it was the US case. Also, the pattern has no digits of the US number at all and "50 123" contains a space that a stored number would not keep, so for the US and UAE cases the line cannot catch a real leak and can only fail by accident. The CI log keeps only the last 60 lines of the file's output, so the exact failing `expect` line is not visible; this is a judgement from the code. Suggested later fix (separate pull request): check for the full normalised digits of each case's own number. This does not affect the verdict on pull request 86.

### Minor
1. `tests/e2e/timetravel/10-game-integrity.test.ts:22` and `:37`: the forged votes now carry a well-formed, wrong device (the attacker's own). Before PR 67 the same lines sent no device at all. So TT-01/TT-02 now cover "another phone's device" and no longer cover "no device". Both go through the same line (`checkin.ts:22-25` returns false for a missing, malformed or non-matching device), and the new form is the more realistic attack. A one-line extra case with `device: null` would cover the other branch. I did not check whether another test under apps/edge/test already covers a vote with no device.
2. `tests/e2e/timetravel/10-game-integrity.test.ts:31`: TT-02's title and `expected` text ("cannot be corrected once it is accepted", "the honest result replaces or flags the forged one") describe the old finding F-01, not what the test now proves (the forgery is refused, the honest quorum settles). Wording only; unchanged by this pull request.
3. `tools/load/capacity.test.ts:60`, pre-existing and not made worse: nothing asserts that any claim was accepted. If all 200 claims answered 409 (late) the test would still pass. The builder reports 200/200 accepted on Windows; an `expect(claimOk).toBeGreaterThan(0)` would lock that in.
4. CI base: the green run 51370919415 tested the merge of the head into 7c936a3f. Master has since moved to 6b6455e23c (PR 85, merged 15:58 UTC, after attempt 2 started at 15:54 UTC). PR 85 changed none of the three files here, nor `apps/edge/test/with-terms.ts`, `apps/edge/src/winners.ts`, `checkin.ts` or `worker.ts` (its only `apps/edge/src` file is `releases.json`). GitHub reports the pull request MERGEABLE and CLEAN. Risk is low, but no CI run has tested this head on top of the current master.
5. No VERSION or CHANGELOG entry. The pull request body says so openly and gives the reason (test-only). Acceptable for a change that alters nothing that ships; the owner's registry rows (tests.csv, releases.csv) are outside this pull request and were not checked.
6. The five tests are still outside the each-file job (`.github/workflows/tests.yml:55` finds only `packages apps tools/control-worker`). So the required checks on this pull request do not run any of the changed files; the only Linux proof is the harness run. This is the owner's separate decision (a later pull request) and the body states it under "NOT verified".

Commit trailer: both commits end with the Sonnet 5.5 co-author trailer the owner asked for. No finding.

## Detail of the checks

### (1) TT-01 and TT-02: still a real forgery, refused for the right reason
- Setup is unchanged: 12 people join, each with `device: dev("p"+i)` (`tests/e2e/timetravel/lib.ts:51`); `currentRules` sets `created_ms = CHECKIN_FROM_MS` so the device rule always applies.
- The forged votes (`10-game-integrity.test.ts:22`, `:37`) use the public ids of tickets 1 to 3 as `pid` and name the attacker (seat 12) as the winner, exactly as before. The only change is the added `device: dev("p12")`: one phone, three other tickets' ids. That is the forgery the title describes.
- Because the body now has a `device` key, the wrapper passes it through untouched (`apps/edge/test/with-terms.ts:63`: `if (!dev || "device" in b) return realHandle(...)`). Its own comment at line 48 says a test "can still send another phone's device on purpose".
- `dev("p12")` is 32 hex characters, so it passes the format check in `checkin.ts:23`; the refusal comes from the hash comparison at `checkin.ts:25` (seat 1-3's kept device is not seat 12's), reached via `ticketDeviceOk` (`checkin.ts:31-32`) from `winners.ts:38`, which answers 403 with code `other-phone`. The new assertion on `code` separates this from the other 403 in the same function ("Not a participant", `winners.ts:37`, which has no code).
- Mutation thinking: if the server stopped checking the device (`ticketDeviceOk` always true), the three votes would count as three different seats, quorum for 12 people is 3 (`winners.ts:41, 60-61`), the result would settle. TT-01 would then fail four ways (`results` not `[]`, prize rows not 0, codes not 403, code not `other-phone`) and TT-02 would fail (settled pids would be the attacker, and the honest votes would find the prize `done`). So both tests still detect the defect they were written for.
- Assertions, old against new:
  - TT-01 old: `expect(res.results).toEqual([])`. New: the same line kept word for word (line 25), plus `expect(prizes).toBe(0)` (26), `expect(codes).toEqual([403, 403, 403])` (27), `expect(out.map(x => x.code)).toEqual(["other-phone" x3])` (28). Nothing removed.
  - TT-02: `expect(...settled pids...).toEqual([honest])` (line 41) unchanged; the honest votes (line 39) unchanged.
- The rest of the file (TT-03 onward) is not in the diff.

### (2) CRD-10, CRD-11, capacity
- `DATA_KEY: "a-test-only-key"` is the same literal, used the same way (a field of the in-process test env), as in the tests PR 69 changed, for example `apps/edge/test/claim-hold.test.ts:22`. It is read by `countersClosed` (`apps/edge/src/worker.ts:710-711`, used at `:823` and `:946`). It is a placeholder string, not a secret, and exists only in a test env object for an in-memory database. The other route round the 503 (`ALLOW_UNKEYED_COUNTERS=1`) was not used, which is the better choice: the tests now run with a key set, as production must.
- `tools/sim/crowd.ts:29`: the only change is the added key (and a comment). No check, FAIL line or count in the simulation is touched. `tests/e2e/timetravel/12-crowd-sim.test.ts` is not in the diff: still "no FAIL line" and "exit 0", timeouts still 240 s and 480 s.
- `tools/load/capacity.test.ts`, line by line:
  - Line 27: key added. No other env change.
  - Line 60, body: `device: "0".repeat(32)` removed. The joins go through `withDevice` (`apps/edge/test/device.ts:6`), which adds `deviceOf(phone)` before the wrapper sees the body, so the wrapper remembers each ticket's device (`with-terms.ts:59`) and adds it to the claim (`with-terms.ts:62-65`). Each claim now comes from the phone that holds the ticket. With the fixed zero device every claim would be refused 403 (seat has a kept device, `checkin.ts:33-35`) and the "claim burst" would measure no claim writes at all, so the change restores what the phase is meant to measure; it does not narrow it.
  - Line 60, counting. Old: 200 -> ok; 409 -> late; anything else -> `errors++`, on top of `call()` (line 30) already counting every status >= 500. New: 200 -> ok; 409 -> late; other status < 500 -> `errors++`; status >= 500 is counted by `call()` only. Every refused claim (any status other than 200 or 409) is still counted, exactly once. No status is newly ignored.
  - Line 79 `expect(errors).toBe(0)` unchanged: one refused claim still fails the test. Line 80 `d1ReadsPerSecond < 80` unchanged. Line 40 `pids.length > JOINS * 0.99` unchanged. `setDefaultTimeout(900_000)` unchanged. PHONES / JOINS / CLAIMS / SECONDS defaults unchanged.

### (3) Not mentioned by the builder
- Product code touched: none. Files changed: `tests/e2e/timetravel/10-game-integrity.test.ts`, `tools/load/capacity.test.ts`, `tools/sim/crowd.ts` only.
- Secrets: none. Personal data: none (no names, numbers or addresses added). No payment code, prices, legal text, TEST_MODE or switch changed. No user-facing wording changed, so the owner wording rules do not apply.
- The pull request body matches the diff; I found no change it leaves out.

### (5) CI coverage of these files
Unchanged: see Minor 6.

### (6) CI and the Linux proof
- `gh pr checks 86`: each-file pass (14m47s), typecheck pass (15s). Both are in run 51370919415, event pull_request, headSha 22b31fc19a0d8271bd3da3b8cb222940c18415f8, attempt 2, conclusion success. each-file: `files=351 pass=5152 fail=0`. typecheck: "432 in all, 432 in tests and tools (known debt), 0 in production code".
- Attempt 1 on the same head: typecheck pass, each-file fail with the one flaky test (Medium 1).
- master has no branch protection set through the API ("Branch not protected"), so "required" here means the two checks the owner treats as required; both ran and both are green. No other check ran.
- Linux proof: FChecklist/rulecheck-harness run 51370727700 (workflow `tambola-uncovered.yml`, harness commit ff8bbd6d, conclusion success). Its log shows the checkout of corporate-tambola at exactly 22b31fc19a0d8271bd3da3b8cb222940c18415f8 ("HEAD is now at 22b31fc"), the file list `find tests tools -name '*.test.ts'` without `tools/control-worker`, each file as its own `bun test --timeout 120000` process, and the summary line `files=8 pass=42 fail=0`. This matches the builder's claim.

## Table

| point_id | builder outcome | my verdict | one-line reason |
|---|---|---|---|
| TT-01 | FIX | CONFIRMED | Still one phone voting under three other tickets' ids; refused 403 other-phone at winners.ts:38; old assertion kept, three added; fails if the device check is removed |
| TT-02 | FIX | CONFIRMED | Same forgery form; the only assertion (settled == [honest]) is unchanged and still fails if the forgery settles |
| CRD-10 | FIX | CONFIRMED | One env line, the same test-only key PR 69 used elsewhere; no simulation check or timeout touched |
| CRD-11 | FIX | CONFIRMED | Same line as CRD-10 |
| capacity | FIX | CONFIRMED | Key added; claims now come from the ticket's own phone; each refusal still counted, once; errors == 0 and the reads threshold unchanged |

## Not verified
- I ran no test. The Windows results (13 pass, 2 pass, 1 pass; 200/200 claims accepted) are the builder's and were not reproduced.
- The harness log shows only the totals (8 files, 42 pass, 0 fail), not a pass line for each of the five tests by name.
- "Fails before": taken from the earlier investigation and its logs, not re-run by me.
- The exact failing `expect` in the flaky param-people test: the CI log does not show it (only the last 60 lines of output are kept).
- This head on top of the current master (6b6455e23c): no CI run exists for that combination.
- Whether another test covers a vote sent with no device at all.
- The owner's registry rows for this change (ops-register tests.csv, releases.csv, VERSIONS.csv) and any database version row: outside this pull request.
- typecheck counts type errors in tests and tools as known debt and does not fail on them, so it does not prove the three changed files are type-clean.
