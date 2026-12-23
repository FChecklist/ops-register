AUDIT: PASS 11330b71d102ddd6e32a8275c8e7dda20e12c2a9
Head audited: 11330b71d102ddd6e32a8275c8e7dda20e12c2a9 (independent session)

Repository FChecklist/corporate-luckydraw, pull request 37 (WO-17, Lucky Draw privacy, version 1.7.3). Open, not merged, not a draft. Base branch `feat/luckydraw-on-engine-2026-10-31`, tip `cfee7857aea28a0f93c6fffc292b64310e1d46de` (confirmed with `gh`; it is also the merge base). 5 commits, 33 files, +230 lines. Read-only audit: nothing was pushed, merged, commented or deployed.

Counts: Critical 0, Major 0, Medium 2, Minor 5.

## Findings

### Critical
None.

### Major
None.

### Medium

**M1. `docs/RETENTION.md:10`: a blank line added by this PR breaks the retention table.**
The PR put an empty line between the first data row (line 9, participants) and the second (line 11, data requests). A Markdown table ends at a blank line, so on GitHub only the first row is a table; the other 21 rows (lines 11 to 31, including the winners rows and the new three-counter row 21) show as one run of text with pipe signs. The new test does not see it because it picks lines by their first words. Fix: delete line 10. No effect on code or customer pages.

**M2. `docs/PRIVACY_AND_LIFECYCLE.md` still says the things this PR corrects elsewhere.**
The work order names only `consent.ts`, `docs/KNOWLEDGE.md:84` and `docs/RETENTION.md:18`, and those are fixed. The sister document in the same folder was not touched and now contradicts them:
- lines 9, 12, 14: "Two boxes, never ticked in advance", "The Join button stays disabled until both are ticked", the row holds "the Terms version, the boxes, a hash of the exact wording". The code has no box, and hashes only the one notice line (`consent.ts:40`).
- line 37: "Consent record: ... Terms version, boxes, hash of the wording ... To show the boxes were ticked".
- lines 34, 37, 53, 129, 168, 173: "23 h after the end", "23 hours after the end (`PURGE_AFTER_MS`)", "`end + 23 h`". The code value is 20 hours (`lifecycle.ts:30`).
Docs only; the promise to players (24 hours) is still kept by the code. It should be fixed in this PR or a follow-up, otherwise the same audit rows (AUD-LKD-05, REG-S0466) can be raised again from this file.

### Minor

**m1. `apps/edge/src/consent.ts:44` and `:59`: two comments left with the old claim.** Line 59: "Has this subject ticked this point under the CURRENT Terms version?"; line 44: "the current Terms version and every box of this point". Nothing is ticked, and the version is the consent wording version. The new test only bans three exact old phrases (`ticks a box`, `every box of that point is ticked`, `keeps its button disabled`), so it passes.

**m2. "23 hours" remains in 13 code comments** although the code deletes at 20: `admin.ts:91` ("the job deletes at 23 (PURGE_AFTER_MS)") and `:96`; `audit.ts:11`, `:420`; `cancel.ts:6`, `:104`, `:150`; `lifecycle.ts:90`, `:343`, `:402`, `:421`, `:424`; `worker.ts:1710`. Comments only.

**m3. The erase-word guard (REG-S0442 test) has two gaps.** (1) It skips any text without a space (`/\S\s+\S/` filter, test line 121), so a one-word label is not checked. Proven: adding `"Erased"` and `"Erasing..."` as strings to `apps/web/public/common.js` in a scratch copy left all 11 tests passing. (2) It checks only the banned words, not the second half of the rule ("a timer says auto-deleted"): timer sentences that say "deleted" stay in customer text (the privacy line; `lifecycle.ts:256`; `report-layout.ts:67`, `:153`; consent text K4). The builder reports this under REG-S0466 as owner wording (DRAFT 1), which is the right place.

**m4. `apps/edge/src/worker.ts:2320`: the new deletion fails silently, and its write-limit prefixes come from a live object.** Each delete sits in `safe()`, which swallows the error with no log and no alarm (same pattern as the rest of the sweep; the next tick tries again). The `wlim/` prefixes are built from `Object.keys(WRITE_PER_IP_DAY)` (today: claims, over, stats); if a route is ever taken out of that object its old counters would never be deleted. No effect today.

**m5. `docs/RETENTION.md`: the new first paragraph promises "the who-played record 365 days" but no row of the table names that record** (the game log / `audit_log` core). The builder lists this as not tested. A reader cannot find where it is kept or which code deletes it.

Commit trailer: all 5 commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Nothing to record.

## Point table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-LKD-02 | FIX | CONFIRMED | `worker.ts:2320` deletes `wlim/<route>/`, `tlg/`, `demo/` keys older than 2 days by key range; 4 tests fail on the base and pass on the head; 4 mutations of the line are caught; `docs/RETENTION.md:21` lists them (but see M1) |
| AUD-LKD-05 | FIX | CONFIRMED | `consent.ts` diff is comments only (lines 1-9 and the doc line above `wordingHash`); new texts match the code; `KNOWLEDGE.md:84` corrected; leftovers at `consent.ts:44,59` (m1) and in `PRIVACY_AND_LIFECYCLE.md` (M2). The comment and doc test is a wording check (weak by nature); the hash and row tests exercise the code |
| REG-S0442 | ALREADY-OK | CONFIRMED | No erase word in any customer string at base or head (my own search: the only hits under `apps/web/public` are a radio `value`, a JS property and a code comment; under `apps/edge/src` they are comments, identifiers and the API key `erase`). Guard has gaps (m3) |
| REG-S0466 | NEEDS-OWNER-WORDS | NEEDS OWNER | Timers match D-15 (20 h, under the 24 h promise; 365 days; billing kept). The customer sentence is not given word for word in the pack, so a draft in the PR body is correct. The 96-hour hold limit is in the tracker row (F11) but not in the D-15 answer: an owner question |

## What was checked, by the task's letters

**(a) Deletion of the three counter kinds**
- Statement: `DELETE FROM kv WHERE k >= ? AND k < ?` bound to (`prefix`, `prefix` + cutoff day), for `wlim/claims/`, `wlim/over/`, `wlim/stats/`, `tlg/`, `demo/`. Cutoff = UTC date of now minus 2 days. `kv.k` is a plain `TEXT PRIMARY KEY` (binary order), so only keys that begin with the prefix can fall in the range.
- Scope proven with my own probe test (scratch copy, 3 pass): 38 look-alike keys survive (`demopass/…`, `demo`, `demo0/…`, `tlgx/…`, `wlim/`, `wlim/claimsx/…`, `wlim/other/…`, upper-case twins, `housekeeping_day`, `pub/`, `control/`, `contact/`, `orgmail/`, `aikey/`, `consolemail/`, `rptsalt/`, `seats-base/`, `ann/`, and counters dated today, yesterday, the cutoff day and tomorrow); only the 6 counters older than the cutoff go. The statement touches table `kv` only: games, winners, invoices, payments, the game log and `legal_party` are in other tables and cannot be reached.
- These key prefixes are written in three places only (`worker.ts:428`, `:1147`, `:1577-1578`), always as `<prefix><UTC day>/…`; no other code reads an older day's counter.
- Limits not weakened: each limit reads only today's UTC key (`writeKey`, `tlg/${day(now)}`, `demo/${d}`), and the sweep keeps today, yesterday and the day before. I tried to get round a limit: a network at its `over` limit five seconds after UTC midnight is still refused after two sweeps on that day (probe test). Mutation "delete after 1 day" is caught by the builder's test. The sweep's clock is `Date.now()` on every path (cron, `/api/lifecycle/tick`, first organizer request of the day, platform-only `/api/purge`); a caller cannot move it. Note: `TEST_LOGINS_PER_IP_DAY` is unlimited by an earlier owner order, so `tlg/` protects nothing today.
- Trigger: `retentionSweep` runs at the start of `purgeOld`, which runs from the scheduled handler, from `runTick`, from `housekeeping` and from `POST /api/purge` (platform key). Failure: swallowed, no throw (probe test with a broken database passes), retried on the next run; see m4.

**(b) `consent.ts` and docs** Comments and docs only: the only changed lines in `consent.ts` are `//` lines 1-9 and one `/** */` line; `wordingHash`, `consentMissing`, `recordConsent` are untouched. True to the code: row columns are `id, subject, kind, ref, version, boxes, text_hash, at_ms`; `text_hash` is sha256 of `NOTICE_TEXT` for every point; `version` is the consent wording version (`2026-12-06`, or the accepted older one the browser sent); the 400 answer is `{ error: "Please refresh this page.", code: "consent-required", kind, version }`; `consent.js` fills `boxes` itself and shows one line with three links; K4 rows are deleted by `erasePersonal` (`lifecycle.ts:153`).

**(c) Participant deletion time** `lifecycle.ts:30`: `PURGE_AFTER_MS = 20 * 3_600_000`; `personalDeleteAt = end + PURGE_AFTER_MS` (`:51`); the tick deletes when `now >= personalDeleteAt(...)` unless a legal hold is set (`:391`, `:403`, `:412`). `docs/RETENTION.md:9` and `:11` now say 20 hours. Correct. Other files still say 23 (M2, m2).

**(d) Tests**
- Read from CI: test-only commit `f14986b` on 1.7.2 code, run 51418893806: new file 5 pass, 6 fail; `param-people.test.ts` 1 fail ("+91 and spaces"), 187 files, 2456 pass, 7 fail. Head, run 51420025470 (head SHA matches): typecheck pass, each-file pass, 187 files. No other check exists on the PR.
- Run by me, head, partner laptop (bun 1.4.4, fresh copy of the head tree, `bun install --frozen-lockfile`): new file 11 pass, 0 fail, 61 checks.
- Run by me, this laptop (bun 1.3.14, fresh scratch copy of the head tree, modules linked from an existing local store, no install; dependency patch versions differ slightly from the lockfile), new file only, one process at a time:

| run | change in the scratch copy | result |
|---|---|---|
| head | none | 11 pass |
| m0 | the four non-test files as on the base | 6 fail, 5 pass (same six as CI) |
| m1 | new delete line removed | 3 fail |
| m2 | `demo/` taken out of the list | 1 fail |
| m3 | new line deletes after 1 day | 1 fail |
| m3b | new line deletes after 4 days | 2 fail |
| m4 | `wordingHash` hashes the K text instead of the notice | 2 fail |
| m5 | RETENTION.md says 23 hours | 1 fail |
| m6 | "erased" back in the `consent.ts` header | 1 fail |
| m7 | a server sentence with "erased" | 2 fail |
| m8 | one-word strings "Erased", "Erasing..." in a page script | 0 fail (gap, m3) |
| probe | my 3 scope and bypass tests | 3 pass |
| head again | files restored (byte-compared) | 11 pass |

- No existing test file was changed, deleted or weakened; the only test change is the one new file.

**(e) Release files** 1.7.3 dated 2026-12-24 in `version.json`, `package.json`, `CHANGELOG.md` (lists all four point ids, says not merged and not deployed), `apps/edge/src/releases.json` (commit "unverified"), `docs/KNOWLEDGE.md` (old line kept word for word after the new head), `apps/edge/src/site-shell.gen.ts`, and the footer of all 22 pages that have one (no page still shows 1.7.2). Cache name `cb-game-v43` in `zsw.js`. Every one of the 22 page diffs, the legal pages included (terms, legal, privacy, refund-policy, partner-terms, legal-position, dpa, subprocessors), is exactly the one footer version line (checked by script).

**(f) Non-test, non-doc files changed** `apps/edge/src/worker.ts` (comment plus the one new delete line), `apps/edge/src/consent.ts` (comments), `apps/edge/src/releases.json`, `apps/edge/src/site-shell.gen.ts` (footer version), `apps/web/public/zsw.js` (cache name), 22 `apps/web/public/*.html` (footer version), `package.json`, `version.json`. No switch, price, payment code, pay route, hand-off, `TEST_MODE`, env or secret is touched; the only added line naming the switches is the CHANGELOG "Not changed" sentence.

**(g) Phone numbers and e-mail addresses added** 0 and 0, over all 230 added lines, tests included (the test uses a documentation network address and `.example`).

**(h) `//` inside a line of assertions** None. Every line of the new test was checked: apart from the header (lines 1-10), the `//` comments are two end-of-line notes with nothing after them (lines 57, 92) and one whole-line comment (line 129); line 40 is a web address inside a string and line 102 is inside a regular expression.

**(i) Commit trailer** 5 of 5 correct.

## Not verified
- No live site, live database, real browser, real e-mail or payment. Nothing deployed. Whether the live D1 holds old `wlim/`, `tlg/`, `demo/` rows, and how long the first range delete takes there, is not known.
- The full test suite was not run by me; the 187-file result is read from CI. The mutation runs used bun 1.3.14 and near-lockfile modules on this laptop, not the CI versions.
- The private 21 Dec audit text for LKD-02 and LKD-05 is not available to me either; I judged against the tracker rows and the work-order row (places only). If LKD-02 also asked for something other than deletion (for example how the address is hashed), that is not covered here.
- The "who-played record kept 365 days" path (`closeAuditFor`, `sweepAudit`) was not read or tested.
- Rendering of `docs/RETENTION.md` was judged from the Markdown rules, not seen in a browser.
- The builder's three owner questions (privacy line draft, 96-hour end of the hold, Terms version in the consent row) are owner questions and were not judged.

## Auditor's note (my own slip, outside the repository)
A batch I started on the partner laptop (`C:\work\p1-snap\ld37-mut\mut\run-mut.cmd`) used `bun --cwd … test <file>`, which runs the repo's `test` script (the whole suite) instead of the one file, eleven times in a row. The partner laptop stopped answering over ssh soon after and had not come back when this report was written, so I could not stop the batch or confirm it ended; it may still be busy. I repeated the runs correctly on this laptop (table above). Scratch folders left on the partner: `C:\work\p1-snap\ld37`, `ld37-mut`, `ld37-pristine`, `ld37-logs`, `ld37-head.tar`, `ld37-install.log`, `ld37-run-head.log` (the copy in `ld37` may hold a mutated file if the batch was cut off; it is scratch only). The same slip ran part of the suite once on this laptop in a scratch copy; I stopped those two processes and deleted the scratch copy.

---

# Delta audit on 351d3697

DELTA AUDIT: PASS 351d36971d92663bf468b9a403e2ce1d372e4b8a
Head audited: 351d36971d92663bf468b9a403e2ce1d372e4b8a (independent session; delta since 11330b71d102ddd6e32a8275c8e7dda20e12c2a9 only)

Head confirmed with `gh pr view 37` (OPEN). One new commit, parent 11330b71 (no force-push, no rewrite). Counts: Critical 0, Major 0, Medium 0, Minor 2.

## Files changed in the delta (8)
| file | + | - | kind |
|---|---|---|---|
| apps/edge/test/wo17-retention-consent-1-7-3.test.ts | 35 | 3 | test |
| docs/BREACH_RUNBOOK.md | 1 | 1 | doc |
| docs/CONSOLE_VOICE.md | 1 | 1 | doc |
| docs/GATES.md | 1 | 1 | doc |
| docs/OWNER_DESK.md | 1 | 1 | doc |
| docs/PRIVACY_AND_LIFECYCLE.md | 24 | 24 | doc |
| docs/RETENTION.md | 0 | 1 | doc |
| docs/STATE.md | 1 | 1 | doc |

No file under `apps/edge/src`, `apps/web/public`, `packages`, `vendor`, `tools`, config or workflow is touched: no code, switch, price, payment, hand-off, TEST_MODE or secret change. No version file is touched: 1.7.3 stays.

## (1) M1, `docs/RETENTION.md`: FIXED
The only change is the removal of the blank line. The header (line 7), the separator (line 8) and 22 data rows (lines 9 to 30) now touch. The new test counts exactly 24 touching `|` lines from the header and fails if any row sits after a break, so the old fault would now fail it.

## (2) M2, `docs/PRIVACY_AND_LIFECYCLE.md`: FIXED, two small leftovers (d1)
- No "two boxes", "ticked in advance", "stays disabled until both are ticked" or "hash of the (exact) wording" is left (searched). Section 1 and the consent row now say: one line below the Join button (`NOTICE_TEXT`), no tick box, the row holds the card id, the point, the game id, the consent wording version, the points, the sha256 of that one line and the time; the server refuses with HTTP 400 `consent-required`. This matches `consent.ts` (`consentMissing` lines 45-50, `recordConsent` 54-57, `wordingHash` line 40) and `consent.js`.
- Hours against the code: `lifecycle.ts:30` `PURGE_AFTER_MS = 20 h`; `lifecycle.ts:31` `REPORT_LINK_MS = 19 h` ("an hour before the deletion" is true); the reminder is sent from `reportLinkUntil - 6 h` (`lifecycle.ts:411`), that is 13 hours. The doc's 20, 19 and 13 are all correct, and `end + 20 h` matches `personalDeleteAt`.
- Extra doc fixes, each true and nothing invented: `BREACH_RUNBOOK.md:18` (auto-deleted 20 hours, `PURGE_AFTER_MS`); `GATES.md:9` (request rows go with participant data at 20 h; `erasePersonal` deletes `data_request`, `lifecycle.ts:153`); `OWNER_DESK.md:23` (20-hour deletion; but see d2); `CONSOLE_VOICE.md:13` (point texts in `consent-text.json`, recorded by version, not shown, no tick boxes: the file holds K1 to K7 and K9, so "K1 to K9" is a fair range); `STATE.md:64` ("consent point texts" instead of "tick-box texts").

## (3) Other checks
- Phone numbers added: 0. E-mail addresses added: 0 (the addresses visible in the diff are unchanged context lines).
- Mid-line comments: none. The two end-of-line comments I noted before were moved to their own lines; every new comment in the test is a whole line; no assertion is disabled.
- Existing assertions: none removed or weakened; the 3 removed test lines are the import line (one name added) and the two lines whose comment moved.
- Trailer: `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Correct.
- CI on the exact head, run 51432021333 (head SHA matches, conclusion success): typecheck pass, each-file pass. Read from CI; I did not rerun the tests on this head.

## Minor
**d1. `docs/PRIVACY_AND_LIFECYCLE.md:159` and `:174` still say "23-hour"** ("the 23-hour shredding below", "the automatic 23-hour erasure"). The new test looks for `23 h`, `23 hours` and `+ 23 h` only, so the hyphen form slips through. So "every 23 h is now 20 h" is true except for these two places.
**d2. `docs/OWNER_DESK.md:23` says the alarm rises "more than 30 minutes past" the deletion; the code waits 3 hours** (`admin.ts:92` `OVERDUE_GRACE_MS = 3 * 3_600_000`). Older text, not written by this commit, but it is on the very line the commit edited.

## Not verified in the delta
- Tests not rerun by me on 351d3697 (CI only). No live site, browser or database.
- "23 h" also remains in `docs/ROLES_AND_CONSOLE_SPEC_2/3/5.md` (old spec notes) and in the 13 code comments of finding m2; my other Minor findings m1 to m5 were not in this delta's scope and are unchanged.
