AUDIT: PASS
Head audited: 20bf3abd8c54a8150846be04cf8149c9407cb703 (independent session)

Repo FChecklist/corporate-bingo, PR 37, base master 31e2fbbd5bfb0c4dd164213b717d4b6103d34458 (base is an ancestor of the head; master tip is still that commit). 6 commits, 49 files, +211 / -81. Judged by reading the diff, the tests and CI. Nothing was installed, built or run locally. Nothing in the repository or on GitHub was changed.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. tools/sim2/scenarios/ui/s06-lifecycle.mjs:27 - the builder edited this file but left the check `t.check("Submit is disabled until the box is ticked", await c.page.isDisabled("#cancel2"))`. After this PR the Submit button at the 2nd confirmation is never disabled, so this check will report FAIL the next time the sim2 browser scenario S06 is run. The other edits in the same file (lines 9, 29, 52-53) are correct by reading. sim2 is not run in CI (the workflow only finds `*.test.ts` under packages, apps and tools/control-worker), so this did not show in the green run. It is a wrong test tool, not a wrong product. It should be fixed before sim2 is next used as evidence.

### Minor
1. tools/sim2/scenarios/ui/s05-pay.mjs:135 - the check is still named "Submit is disabled until the box is ticked". It ends in `|| true`, so it always passes and tests nothing (that was already so on master). The name is now untrue. The edit at line 136 (the tick step removed) is correct by reading.
2. apps/web/public/zc.js:351, 819, 852, 1074, 1155 - five tick boxes remain in the console (prize choices twice, "Also bring your people list", "Prize given", the hide-names shield). The builder said so in its note. They are settings, not agreements, and the first audit's evidence pointed only at the cancel box (zc.js:761), so the row is confirmed. If the owner reads B83 "no tick boxes anywhere" literally, these five need a separate owner decision.
3. apps/web/test/ordinals-e3.test.ts:37 - the console line label (zc.js:845 `lineLabel`) is the one ordinal place not run by the test; the test only checks the old `s.ordinal + "th"` text is gone. By reading, line 845 carries the same rule as the seven helpers that are run. The served zgame.js is checked by text in this test, but the CI job zgame-source rebuilt it from source and found it equal, which is the real check.
4. apps/web/test/no-tick-cancel-b83.test.ts - this file is a text check only (weak on its own). The real proof is the click-through in apps/web/test/pages.test.ts:1079, 1120, 1631, 1641 against the real Worker, which is strong. No action needed.
5. apps/edge/src/releases.json:5 - `"commit": "unverified"` for 1.8.13. Honest (not deployed), but it must be filled at release time.
6. KNOWLEDGE.md:5 - the "Live status" paragraph still says the live site runs 1.8.5. It was already stale on master and this PR did not touch it; the file was moved, so the stale line now sits in the root file.
7. tools/sim2 (not this PR): s05-pay.mjs:134, 149 and kit.mjs still expect "Rs 2,399" and Terms tick boxes that the product no longer shows. This shows sim2 was already out of date before this PR. Noted only; not counted against the PR.

## What was checked beyond the rows
- Payment code, prices, seller identity, legal text, TEST_MODE, switches: none changed. No file under packages/billing, no pricing.ts, pay.js, consent.js, consent-text.json, wrangler.toml, console-pay.ts, demo.ts, approvals.ts or people.ts is in the diff. The 22 changed HTML pages differ only in the footer line: "1.8.12," to "1.8.13," and "13" to "23" (the date). The seller name and address text in that line are byte-for-byte the same. apps/edge/src/site-shell.gen.ts has the same two changes only.
- New switch: `NOTIFY_ME_ON = false` in apps/web/public/pwa.js:28 is new and is set to off. It turns a feature off, which is what the row asks. No existing switch value changed.
- Product flow: the cancel flow keeps three confirmations and the server still requires `confirmations: 3` (zc.js:1614; pages.test.ts:1632 asserts the posted body). Only the tick box gate at step 2 is removed. No other flow changed.
- Changed assertions in existing tests: apps/web/test/pages.test.ts:1079 and :1631 flip `#cancel2 disabled` from true to false and drop the `tickAgree` helper. That is the direct result of the product change, and assertions were added (no `#cancelagree`, no checkbox in the panel, no "Tick to" text). Every other assertion in those tests is kept (nothing sent until the end, Go back, the credit sentence, the posted body). Version pins moved 1.8.12 to 1.8.13 and cache v40 to v41 in both bingo-1-8-3 test files; the cache test now also seeds v40 and expects it deleted, which is stricter. No test deleted. No `skip`, `todo` or `|| true` added.
- The two failed CI runs: run 51298283031 (head 64c1d84) failed in apps/web/test/no-internal-notes.test.ts; commit ffca0ee fixed it by rewording the pwa.js comment and a CHANGELOG line, and did not touch the test. Run 51299898272 (head ffca0ee) failed in apps/web/test/pages.test.ts; commit 20bf3ab fixed it by updating the paid-game cancel test at lines 1617 and 1631 to follow B83 (the earlier commit had missed that one test). Neither fix weakened an assertion.
- Version and changelog: version.json, package.json, apps/edge/package.json, releases.json, CHANGELOG.md, KNOWLEDGE.md, footer of every page and site-shell.gen.ts all say 1.8.13, 23 Dec 2026; zsw.js and autoupdate.js both move to cb-game-v41. CHANGELOG says "Not deployed".
- Wording rules in the added text: no "I / my", no "Rs", no tick box or Accept button added, no place other than India added, the Devanagari mark and mark139.test.ts untouched.
- Secrets and personal data: none in the diff.
- Force-push: not seen; the six commits are linear on top of the base.
- Open PR triage in KNOWLEDGE.md: GitHub shows 12 open PRs today; 11 without PR 37 itself (#34, #12, #11, #10, #7, #6, #5, #4, #3, #2, #1). The table lists exactly those 11 with the right dates. It only suggests; it closes or merges nothing.

## CI for the exact head
`gh pr checks 37`: typecheck pass (14s), each-file pass (7m10s), zgame-source pass (6s). All three are in run 51302008902, whose head SHA is 20bf3abd8c54a8150846be04cf8149c9407cb703. These are the only jobs in .github/workflows/tests.yml. The master branch has no branch protection, so GitHub marks no check as "required"; all checks that exist ran and are green. Not run in CI: tools/sim2 browser scenarios, any Pages build job (that is open PR 34), any deploy.

## Row table

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| REG-S0408 | FIX | CONFIRMED | zc.js:761 tick box and its handlers (old 1609-1612) removed; pages.test.ts clicks through three confirmations on the real Worker with no box; sim2 edits right by reading except s06-lifecycle.mjs:27 (Medium 1); sim2 was not run. |
| REG-S0561 | FIX | CONFIRMED | pwa.js:28-31 returns before anything is drawn; the new pwa.test.ts case runs the script in a fake browser and would fail with the switch on (a button would be appended). |
| REG-S0564 | FIX | CONFIRMED | Git shows a rename docs/KNOWLEDGE.md to KNOWLEDGE.md (one file); version.test.ts:18-19 reads the root file and fails if a docs copy returns; triage table matches the 11 open PRs on GitHub. |
| REG-S0509 | FIX | CONFIRMED | Same correct rule in all 8 places (z.js:242, big.js:12, zc.js:770 and 845, gamelog.ts:26, lifecycle.ts:42, game.ts:286, bingo-card.ts:122); ordinals-e3.test.ts runs 7 of them over 17 values incl. 11-13, 21-23, 101, 111, 122; zgame.js proven by the zgame-source CI job. No other "th" builder left in source. |
| REG-S1161 | OWNER-DECISION | CONFIRMED | Prices and the US$ move are owner matters; CI and footer version already exist. Not a plain fix. |
| REG-S0388 | OWNER-DECISION | CONFIRMED | worker.ts:2179 and winners.ts:166 are as cited; removing the override route changes the product flow and roles. |
| REG-S0407 | OWNER-DECISION | CONFIRMED | consent.js:12 K3 is first person, but it is approved consent text whose hash is the stored proof (consent.ts:32-33); changing it is a legal-text change. |
| REG-S1452 | OWNER-DECISION | CONFIRMED | approvals.ts:25 is 2099; people.ts:65 is 0 with an Owner rule v1.1 (20 Nov 2026) comment that is later than the row; two owner rules conflict. |
| REG-S1460 | OWNER-DECISION | CONFIRMED | gamelog.ts:1-5 kept for 365 days and says it holds card numbers only; removing it removes a feature and an audit record. |
| REG-S1509 | CANNOT | CONFIRMED | gamesbar.js:1 is v6 and names corporate-games-bar as the canonical copy ("do not edit a site's copy"); it cannot be fixed in this repo. |
| REG-S1026 | ALREADY-OK | CONFIRMED | mark139.test.ts checks the static mark on every page under apps/web/public and passes in CI; the live site and the other repos are outside this PR. |
| REG-S1298 | OWNER-DECISION | CONFIRMED | z.js:91 Claim button is off unless ?claim=1; a mandatory Claim changes the claim flow. |
| REG-S1434 | OWNER-DECISION | CONFIRMED | claimhold.ts:5 says winners are decided by phone quorum; a claim deadline changes the winner rule. |
| REG-S1436 | OWNER-DECISION | CONFIRMED | No "Claim now in" text in z.js; depends on REG-S1298. |
| REG-S0338 | OWNER-DECISION | CONFIRMED | people.ts:4 and :400 issue personal /j/ links; removing them changes the invite flow and live invites. |
| REG-S1290 | OWNER-DECISION | CONFIRMED | No startMode or callMode in packages/beacon/src/config.ts; a 4-mode port is a new feature, not a fix. |
| REG-S1454 | OWNER-DECISION | CONFIRMED | worker.ts:1456 Host key signs pause and resume; removing it changes roles. |
| REG-S0460 | OWNER-DECISION | CONFIRMED | config.ts:103 is 4 with an "owner decision 1 Nov 2026" comment; a 1 to 10 range would overrule that. |
| REG-S0461 | ALREADY-OK | CONFIRMED | worker.ts:1575 takeDemoPlace and demo.ts:11 DEMO_PER_DAY = 3 exist on master (the first audit looked only at line 1556). Two honest limits the builder stated: the count is per IST calendar day, not a rolling 24 hours, and DEMO_GAME is false (demo.ts:8), so the free demo is switched off today. |

None of the 12 OWNER-DECISION rows is a plain fix in disguise: each one needs a price, a legal text, a game rule, a role or an earlier owner ruling to change. No FIX row hides a product-specification change beyond what the row itself asks for.

## Not verified
- This PR is judged against master (base 31e2fbbd), not against what is live. The audited default-branch head is 6 commits ahead of the live commit (the live commit is an ancestor). The difference between live and master was not audited here.
- The sim2 browser scenarios (tools/sim2/scenarios/ui/s05-pay.mjs, s06-lifecycle.mjs) were not run by the builder, by CI or by this audit. They were judged by reading only.
- No test was run locally (no install or build, as instructed). Test results rest on CI run 51302008902 for the exact head. The pass and fail counts in the each-file job log were not read; only the job result (pass) was.
- "Fails before, passes after" was judged by reading the old code against the new tests, not by running the tests on the base commit.
- The live site, a deploy, the deployed footer or version.json: not checked (the PR says "Not deployed").
- Other repositories (corporate-games-bar, corporate-tambola, housie, luckydraw) cited in the rows: not opened.
- The contents of the 11 other open PRs: only number, date and title were compared with the triage table.
- The registry (ops-register) rows and any database version record for 1.8.13: not checked; outside this PR.
- Whether the owner reads B83 as covering the five settings tick boxes left in zc.js.
