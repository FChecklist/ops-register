# corporate-tambola: the 5 tests the CI never runs (master 7c936a3f, 23 Dec 2026)

Investigator, read-only. Nothing was changed, pushed or commented on. Sources: the files at 7c936a3f (via `gh api .../contents`), the Linux log (rulecheck-harness run 51366157087, job 158698769166), the Windows log `tambola-rerun.log`, and two runs on the Windows clone (`bun run tools/sim/crowd.ts 100`, `bun test tools/load/capacity.test.ts`), both at 7c936a3f.

| Test | Verdict | Root cause |
|---|---|---|
| TT-01 | STALE-TEST | PR 67 (12 Dec) changed a test helper: it now adds the ticket's own device id to any vote that has no `device`, so the "forged" votes reach the server as 3 real phones |
| TT-02 | STALE-TEST | Same cause as TT-01 |
| CRD-10 | STALE-TEST | PR 69 (17 Dec, owner PM decision of 16 Dec, fail closed): claims/vote/over answer 503 when no counter key is set. `tools/sim/crowd.ts` has no `DATA_KEY` |
| CRD-11 | STALE-TEST | Same cause as CRD-10 |
| capacity | STALE-TEST | Same 503 as CRD (PR 69). Behind it is a second stale point: the claim burst sends a fixed wrong device (PR 67 rule) |

None of the five is an ENVIRONMENT failure. The runs take 0.1 s to 36 s, far under their 60 s to 480 s timeouts, and they fail the same way on Linux and on Windows.

---

## TT-01: one phone cannot forge the winners

**Verdict: STALE-TEST.** I found no path today by which one phone forges a winner.

**What the test sends** (`tests/e2e/timetravel/10-game-integrity.test.ts:12-25`):
- 12 people join. `lib.ts:50-53` sends each join with `device: dev("p"+i)`.
- `currentRules` (line 9) sets `created_ms = CHECKIN_FROM_MS`, so the device rule applies.
- The attacker then posts 3 votes, using the public pids of seats 1-3, for "full house = ticket 12" (line 20). The body is `{ pid, results }` with **no `device` key**.

**What the server answered** (the same on Linux and Windows):
`[{"counted":1,"accepted":0,"need":3},{"counted":1,"accepted":0,"need":3},{"counted":1,"accepted":1,"need":3}]`, and the result `full -> ticket 12` was settled.

**Why the server answered that.** The votes did not reach the server as the test wrote them.
- `lib.ts:7` takes `handle` from `apps/edge/test/with-terms.ts`.
- Since PR 67 (commits b0c2e6a48b and 996cf14a9a, merged 12 Dec 2026, "test phones send their ticket's device on join and later calls"), `with-terms.ts:49-66` (`phoneCall`) remembers the device each ticket joined with. It then **adds that device to any join/claims/bogey/vote/over body that has no `device` key** (line 63: `if (!dev || "device" in b) return realHandle(...)`, otherwise it injects `device: dev`).
- So the 3 votes reached the Worker carrying the real device ids of seats 1, 2 and 3. To the server that is 3 different genuine phones agreeing. With 12 people the quorum is 3 (`need:3`), so accepting on the third vote is correct (`winners.ts:60-67`).
- The test was written on 6 Oct and last changed on 1 Nov (4f405c21e4). Then, leaving out `device` meant "not the ticket's phone".

**The product rule that does forbid forgery** (unchanged in intent, and stricter since PR 67):
- `apps/edge/src/winners.ts:38`: `if (!(await ticketDeviceOk(env, e, eid, b.pid, b.device))) return json({ error: "This ticket belongs to another phone.", code: "other-phone" }, 403)`
- `apps/edge/src/checkin.ts:31-32`: for a game made on or after 23 Oct 2026, `ticketDeviceOk` calls `deviceMatches`.
- `apps/edge/src/checkin.ts:22-25`: `deviceMatches` returns false when the device is missing or malformed, or when its hash does not equal `seat.dev`.
- So a phone that knows only public pids (the seat list) gets 403 for every vote. One phone cannot vote as other tickets. The only way to post as a ticket is to hold that ticket's own random device id, which is never published.

**Leftover risks (not this test, for the record):**
- `checkin.ts:33-34`: a game made **before** 23 Oct 2026 whose seat never stored a device still accepts a pid-only vote. This is a deliberate legacy carve-out ("games already running are not touched"). Every such game is long over, but the branch is still in the code.
- Collusion by design: `quorumFor(people)` real phones (3 for 12 people) that report the same false result do settle it. The organizer can correct it afterwards with `overridePrize` (`winners.ts:168-184`), but only to a ticket that claimed the prize. This is a quorum-design question, not a forgery by one phone.

**Smallest fix (test code only):** in TT-01 line 20, send the votes as the attacker's phone, for example `{ pid: p, device: dev("p12"), results: [...] }`, or `device: null`. Because the body then carries a `device` key, `with-terms.ts:63` passes it through untouched. The expected answer becomes 403 `other-phone` three times, results `[]` and no prize row. Optionally also assert `status === 403` and `code === "other-phone"`. No product change and no owner decision is needed.

## TT-02: a forged result cannot be corrected once accepted

**Verdict: STALE-TEST. Same cause as TT-01.**
- Line 31 sends the "forged" votes from seats 1-3 without `device`. `with-terms.ts` injects each seat's real device, so `full -> attacker` settles as a genuine 3-phone result.
- The honest votes at line 33 (seats 4-10 with their own devices) then find the prize already settled (`winners.ts:48`, `done`).
- So the settled pids are the attacker's ticket (`12x...`) and not the honest one (`6x...`). The Linux log shows exactly that: `- "6xb1aa4c69208e" + "12xed76d952318c"`.
- With real forged votes (wrong or no device), all three get 403 at `winners.ts:38`, nothing settles, and the honest quorum settles `[honest]`. That is what the test expects.
- "First accepted result stands" (`INSERT OR IGNORE INTO settled`, `winners.ts:65`) is intended product behaviour and is not what is failing.

**Smallest fix (test code only):** in line 31, add `device: dev("p12")` (the attacker's own device) or `device: null` to the forged votes.

## CRD-10: 100-phone crowd

**Verdict: STALE-TEST. Not the same cause as TT-01/02.** The vote rule is not involved: the sim's game is created on a 2023 virtual clock, so it is on the old rules.

**Evidence:**
- The Windows run of `bun run tools/sim/crowd.ts 100` printed `[housie] counters_closed: the counted routes answer 503 because neither VISIT_KEY nor DATA_KEY is set`.
- Every claim and vote is refused: `claimed=0 unsent=7` on every sampled phone, `0 rejected of 0` claims stored, and `published 0 settled 7` because the votes at `crowd.ts:141` got 503.
- The 4 FAIL lines all follow from that one 503:
  - invented claims caught
  - organizer published the results
  - public results carry counts only
  - sampled honest phones claimed

**Product rule:**
- `apps/edge/src/worker.ts:708-711` (`countersClosed`) and `:823` / `:946`: the counted routes `/api/z/{id}/(claims|vote|over)` answer 503 when neither `VISIT_KEY` nor `DATA_KEY` is set. The only bypass is `ALLOW_UNKEYED_COUNTERS=1` outside production.
- It came in with PR 69 (commit c91e05695a, "Housie 1.17.16", merged 17 Dec 2026), from the owner's PM decision of 16 Dec 2026 ("fail closed").
- PR 69 added `DATA_KEY: "a-test-only-key"` to the env of about 25 test files under apps/ and packages/ (for example `apps/edge/test/claim-hold.test.ts`, `packages/beacon/test/phone-runtime.test.ts`). It did not touch `tools/sim/crowd.ts`, which CI never runs.

**What changed:** `tools/sim/crowd.ts:29` is still `const env: Env = { DB: d.db, ORGANIZER_SECRET: SECRET, DAILY_WRITE_BUDGET: "100000" };`. It was last changed on 2 Nov (eb66ce1a57).

**Smallest fix (test tool only):** add `DATA_KEY: "a-test-only-key"` to `tools/sim/crowd.ts:29`, the same line PR 69 added elsewhere. I did not re-run with the fix, because that would need an edit. The next things to check after the fix:
- The sim's phones (`PhoneRuntime`) must send their device on claims and votes. PR 67's legacy rule applies once a seat has a device (`checkin.ts:33-35`).
- `with-terms.ts` already injects the device for the organizer-side votes at `crowd.ts:141`.

## CRD-11: 250-phone crowd ('rich')

**Verdict: STALE-TEST. Same cause as CRD-10:** `tools/sim/crowd.ts:29` has no counter key, so it gets the 503s from PR 69.
- The Linux log shows the same 4 FAIL lines (`published 0 settled 6`, `0/199` sampled phones claimed).
- It took 36 s against a 480 s timeout, so it is not an environment problem.

**Fix:** the same one-line fix as CRD-10.

## capacity: join storm, sustained play, claim burst

**Verdict: STALE-TEST.**

**Where the 400 comes from:**
- `tools/load/capacity.test.ts:27`: the env has no `DATA_KEY` or `VISIT_KEY`. Both the Windows run and the Linux run print `counters_closed`.
- Each of the 200 burst claims (line 58) gets 503. Each one is counted **twice**: once by `call()` (line 30, `status >= 500`) and once by the loop's `else errors++` (line 58).
- 200 x 2 = 400. That is exactly `Received: 400` at line 77.
- Joins and reads all succeed (2000/2000 joins; the check at line 40 passes). The run takes about 6 s, so it is not an environment problem.

**What changed:**
- PR 69 (17 Dec), as for CRD. The test file was last changed on 28 Oct (31f48ff6a2).
- A second stale point lies behind it. Line 58 sends claims with `device: "0".repeat(32)`, but the joins used `deviceOf(phone)` (`apps/edge/test/device.ts`). The game is dated 1 Oct 2026, so it is on the old rules. Since PR 67 (12 Dec), `checkin.ts:33-35` still checks the device when the seat has one kept.
- With only the key added, I expect each claim to get 403 `other-phone`, which still counts in `errors` (line 58, else branch). This comes from reading the code; I did not run it.

**Smallest fix (test code only):**
- (a) Add `DATA_KEY: "a-test-only-key"` to the env at line 27.
- (b) At line 58, drop `device: "0".repeat(32)` so that `with-terms.ts` sends the ticket's own device. Or send `deviceOf("9" + String(100000000 + i))`.
- Optionally, count each failing claim only once.

---

## Summary
- **TT-01 and TT-02: STALE-TEST. Not a product defect.** The server rejects pid-only votes on current games (`winners.ts:38`, `checkin.ts:22-32`). The tests fail because PR 67 (12 Dec) made the shared test wrapper `apps/edge/test/with-terms.ts:62-65` give every vote without a `device` the ticket's genuine device. The "forgery" therefore reached the server as 3 honest phones, and accepting it with `need:3` is correct.
  - Fix in test code: send the forged votes with the attacker's own device or with `device: null`.
  - Leftover: one legacy carve-out for games made before 23 Oct 2026 (`checkin.ts:33-34`).
- **CRD-10, CRD-11 and capacity: STALE-TEST, a different cause from TT-01/02.** PR 69 (17 Dec, owner PM decision of 16 Dec, fail closed) made claims/vote/over answer 503 without `DATA_KEY`/`VISIT_KEY` (`worker.ts:708-711, 823`). PR 69 added a test key to the CI-covered tests but missed `tools/sim/crowd.ts:29` and `tools/load/capacity.test.ts:27`.
  - The one shared element with TT-01/02 is that all of these go through `with-terms.ts`; the failure mechanisms differ.
  - capacity also sends a hard-coded wrong device on its claims (line 58), which went stale with PR 67.
- **All fixes are in test code or test tools only.** No product change and no owner decision is needed.
- **Root process gap:** the CI job "each-file" never runs `tests/` or `tools/`, so neither PR 67 nor PR 69 could see these breakages. Suggest adding these files to CI, or at least a nightly run.
