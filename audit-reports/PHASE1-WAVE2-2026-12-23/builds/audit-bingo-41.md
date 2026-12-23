AUDIT: PASS (head 4c83f5589eef69af05581d7979f7926031b43d96)
Head audited: 4c83f5589eef69af05581d7979f7926031b43d96 (independent session)

Repository FChecklist/corporate-bingo, pull request 41, branch fix/decision-claimhold-readers-2026-12-23-bingo, base master d15de92bf9fd1a8ab47fcd48039a799a4ed519ac. Audit date 23 Dec 2026. Read-only: nothing pushed, merged, commented, deployed or edited in any repository.

Finding counts: Critical 0, Major 0, Medium 2, Minor 5.

## How this was checked

- Head confirmed through the GitHub API: 4c83f5589eef69af05581d7979f7926031b43d96, open, mergeable, state clean. Two commits (9f133cf, 4c83f55), parent of the first is d15de92. No force-push event on the pull request.
- Whole diff read (35 files, 165 added lines). Fresh clone in `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\bingo-41`, base worktree in `...\audit-clones\bingo-41-base`.
- The new test was run here with bun 1.3.14 (the CI version), from outside the clone, with absolute paths. No install: the dependency folders of the existing checkout `C:\ct\bingo` were linked in for the run and the links removed afterwards.
- Logs: `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\bingo-41-notes` (test-bingo-41.log, test-bingo-41-base.log, mut-m1..m4 logs, each-file.log, pr.diff).

## Critical

None.

## Major

None.

## Medium

### M1. The mark covers only the hold itself; before the hold starts the console still shows the unconfirmed win as won
- `apps/web/public/zc.js:1324-1325` sets `checking` only while `ZG.claimHoldNow(cf, now)` is true. `apps/edge/src/claimhold.ts:32-35` starts a hold `leadRounds` after the claim is stored (default 10 rounds, about 30 seconds).
- The console works out the win from the public numbers the moment the number is called, so from that moment until the hold starts it shows the win as before.
- Probe run on this head (the builder's own test world, clock put 2 rounds before the hold start): the hold started 13 rounds (about 39 seconds) after the claim; the console row read "call 5 1 participant · P2", "Ranking: top winners" was shown, and "prizes won so far" was 1.
- So during one claim the organizer can see: won (about 30 to 40 seconds), then "Being confirmed by the phones" (up to 15 seconds per claim, 60 at most), then won again when the check window ends, even if the phones never confirmed it (test 2 pins this last part on purpose).
- This matches the work order as worded ("during a claim hold") and the builder's description ("while a claim hold is in force"), so it is not a FAIL. But the release title "A claim being checked is never shown as won" (CHANGELOG.md, releases.json, test name) says more than the code does. No test covers the time before the hold.
- Suggested: either word the release as "during the claim pause", or in a follow-up mark any win not yet in `/results` as "Being confirmed by the phones" whenever `CLAIM_HOLD` holds exist for the game (a product choice; see owner question 3 below).

### M2. The report-download change has no test
- `apps/web/public/zc.js:1770` (`if (!s.checking)` in the CSV loop) is not exercised by `apps/web/test/claim-hold-not-won-1-9-2.test.ts`, although test 1 is named "... not ranked, counted or downloadable".
- Mutation check here: with only that condition removed, the new test still passes 3 of 3 (log mut-m3-csv.log). The other three changes are guarded: removing the ranking filter (zc.js:854), the count filter (zc.js:868) or the row wording (zc.js:887) each makes test 1 fail.
- The code itself is correct on reading. Suggested: add a click on `#csv` during the hold and assert the file has the header row only.

## Minor

1. `apps/web/public/zc.js:1323` comment says "The big screen and every phone show it the same way". Not true for phones: `apps/web/public/z.js:91-95` shows "You won" at once unless the optional `?claim=1` button is on (then at most 10 seconds). The builder's own owner question 2 says the same. Comment only; no behaviour.
2. During a hold the console still shows the row itself ("Line · call 5", zc.js:887) and the line "Win reports from phones: 1. All of them match the public numbers." (zc.js:879-884). The name, the count and the ranking are hidden, but the organizer can tell a valid claim exists. Not in the work order's list (rewards, ranking, count, report); noted for completeness.
3. `apps/web/public/zc.js:890`: "Download report" stays enabled when every row is being checked; the download is then a file with the header row only.
4. `KNOWLEDGE.md` live-status paragraph (unchanged by this PR) still says the default branch holds 1.9.0 (PR 38); after this PR it would hold 1.9.2. Stale line, not introduced here.
5. Test 3 (big screen) and test 2 (after the hold) pass on the base as well, as the builder says; they are pins. Test 3 cannot fail from any console change because `/results` is empty in that world. The console win in tests 1 and 2 comes from a stubbed `ZG.settleAll` and `ZG.logFrom` (the builder states this).

## Answers to the points asked

(a) Every place that lists, counts, ranks or exports wins
- Console, from its own computation (`S.settledPreview`), all four readers changed: rewards rows zc.js:887, "Ranking: top winners" zc.js:854, "prizes won so far" zc.js:868, report download zc.js:1770. No other reader of `S.settledPreview` shows a win (zc.js:890 only enables the button; zc.js:1768 only fetches names).
- Console, from the server: winners list with "Prize given" (zc.js:849-852, `/api/z/<id>/prizes`), "Confirmed so far" (zc.js:889), lucky draws (zc.js:875, already "Being confirmed by the phones"). These come from the `settled` table, written only when the phones' quorum agrees (`apps/edge/src/winners.ts:59-64`, results route `apps/edge/src/worker.ts:1994-1996`). Nothing unconfirmed can appear.
- New screens (`?flow=new`, `apps/web/public/pack/zc-flow.js:736-738`, 786-787): prizes and counts come from `/prizes` only. Confirmed wins only. The pack is not edited.
- Big screen `apps/web/public/big.js:60-62, 75`: winners come from `/results` with a winners list only. Confirmed wins only. Not changed.
- AI link reads `/results` and `/prizes` (server). Not changed.
- Missed place found: none inside a hold. The gap is in time, not in place: see M1.

(b) Outside a hold: `holdNow` is false, no `checking` key is added, the three filters are no-ops and the row text is the old expression. Output identical to the base by reading; test 2 confirms "1 participant" and count 1 after the hold. With `CLAIM_HOLD` off there are no holds, so nothing changes at all.

(c) New test, run here: head 3 pass, 0 fail (27 expects). Base d15de92 with the new test file copied in: 2 pass, 1 fail; the failing one is test 1 at line 63 (expected "call 5 Being confirmed by the phones"). The builder's claim is confirmed.

(d) Footer version lines: 22 pages plus `apps/edge/src/site-shell.gen.ts` changed. For every one, the head file with "Version 1.9.2, released" put back to "Version 1.9.1, released" is byte-identical to the base file. terms.html, privacy.html, refund-policy.html, partner-terms.html, legal.html, legal-position.html, dpa.html, pricing.html: version number only.

(e) Not touched (diff is empty for each): `pages/wrangler.toml`, `apps/edge/wrangler.toml`, `apps/cron/wrangler.toml`, every file in `apps/edge/src` except releases.json and site-shell.gen.ts (so pay.ts, console-pay.ts, pay-flag.ts, approvals.ts, cancel.ts, legal.ts, consent-text.json, claimhold.ts, winners.ts unchanged), `packages`, `vendor`, `.github`, `apps/web/public/zgame.js`, `z.js`, `big.js`, pay pages. No price, seller or legal wording change. Existing tests: only version and cache-name pins moved (1.9.1 to 1.9.2, v43 to v44), still exact values; no assertion removed or loosened.

(f) Secrets, e-mails, phone numbers: none added outside the test. The test uses the fixtures the other tests already use ([fixture e-mail address] in 21 test files, 98765 43210 in 13, [fixture number] in 2). No key or token.

(g) Commit trailers: both commits end with "Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>". Confirmed.

(h) The switch claim: CONFIRMED from the files and history.
- `pages/wrangler.toml:30` on this head and on d15de92: `CLAIM_HOLD = "1"`. First added, already as "1", in commit 97b90ca of 8 Dec 2026 ("Bingo 1.8.6: claim pause on ..."), where version.json is 1.8.6. Not present in its parent.
- `pages/wrangler.toml:28`: `PAY_VIA_CONSOLE = "1"`. Added as "0" in 7339257 (1.7.0, 2 Dec 2026), changed to "1" in 1002502 (1.8.2, 5 Dec 2026), unchanged since.
- Both commits are ancestors of bbd5a11617a9, the commit the register records as live 1.8.11; that commit's own `pages/wrangler.toml` has both lines as "1" and its version.json is 1.8.11.
- What REG-S1697 should say: the words "CLAIM_HOLD not set on Bingo" are wrong for the repository. Suggested text: "CLAIM_HOLD = \"1\" in pages/wrangler.toml since 1.8.6 (commit 97b90ca, 8 Dec 2026), present in the commit recorded as live 1.8.11 (bbd5a11617a9). Whether the live site runs with it is unverified until a live check (a live game's control file showing holds, or the Pages variable read). Open part: the false-claim live run." The same correction applies to P1-BINGO-CLAIM ("then switch CLAIM_HOLD on") and NOW.md item (c).
- Not proven here: that the live Pages project really runs with the variable (see Not verified).

CI on the exact head (run 51379091869, event pull_request, head 4c83f55...): typecheck pass, each-file pass (197 test files, 2676 passed, 0 failed, each file its own process, bun 1.3.14), zgame-source pass. No other check ran (no browser or end-to-end job exists in tests.yml). The master branch has no branch protection, so GitHub has no list of required checks; all three jobs of the workflow are green.

## Points table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| P1-BINGO-CLAIM (call-time readers big.js:24, zc.js:1297) | ALREADY-OK | CONFIRMED | Both lines pass `ZG.cleanHolds(...holds)` on the base and the head; in place since 97b90ca (1.8.6). |
| P1-BINGO-CLAIM (console rewards, ranking, count, report) | FIX | CONFIRMED, with WEAK TEST for the report download | Four readers changed correctly; test fails on base and passes on head; the download line is untested (M2); cover is the hold interval only (M1). |
| P1-BINGO-CLAIM (big screen) | ALREADY-OK (test added) | CONFIRMED | big.js lists `/results` winners only; the added test is a pin. |
| REG-S1697 | OWNER-DECISION (switch state) + same fix | NEEDS OWNER | Reason is right: the switch is already "1" in the repository since 1.8.6; the register text is wrong; the live false-claim run is a live step. |

## Owner questions (not defects)

1. Builder's question 1: the claim pause switch is already on in the repository (`CLAIM_HOLD = "1"` since 1.8.6) while the register says it is not set. A (builder's recommendation): keep it, correct the register, run the live false-claim check after the owner's go for 1.9.2. B: set it to "0" in a separate release until the live run has passed.
2. Builder's question 2: the winner's own phone shows "You won" while the claim is being checked. A (builder's recommendation): keep it; only the shared screens wait. B: hold the card back on the phone until the check ends (a phone flow change in z.js, its own release).
3. Raised by this audit (from M1): before the pause starts (about 30 to 40 seconds after the winning number) and after the check window ends without the phones agreeing, the console shows the win as won. A: accept, and word the release "during the claim pause". B: show "Being confirmed by the phones" for any win the phones have not confirmed, at any time, in a follow-up release.
Also noted by the builder, not changed: the work order says `PAY_VIA_CONSOLE` stays "0", but it is "1" in the repository since 1.8.2. Confirmed from history; left as is.

## Not verified

- The live site: no live game, no live database, no deploy. Whether the live Pages project runs with `CLAIM_HOLD = "1"` and `PAY_VIA_CONSOLE = "1"` (a dashboard variable or the deployed build could differ) was not checked. The register's statement that bbd5a11617a9 is the live commit was taken from the register, not re-checked.
- A real browser or real phones: the page tests run in the repository's happy-dom harness. The real public numbers and the real win computation are stubbed in the new test.
- The full test suite was not run locally (RAM rule); the 197-file result is from CI run 51379091869 on the exact head. Typecheck and zgame-source also from CI only.
- The builder's partner-laptop run (bun 1.4.4) was not reproduced on that machine; the same before and after result was reproduced here with bun 1.3.14.
- The report-download output during a hold was judged by reading the code, not by a run (M2).
- The registry rows the builder proposes (VERSIONS.csv, releases.csv) are not part of this pull request and were not audited. The local `C:\ct\ops-register` clone is 804 commits behind; register text was read from its origin/master ref dated 23 Dec 2026 without fetching.
- The repository has no `VERSION` file and no `app_versions` table check was made; the version was checked in version.json, both package.json files, releases.json, CHANGELOG.md, KNOWLEDGE.md, site-shell.gen.ts and the page footers only.
