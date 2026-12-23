AUDIT: PASS
Head audited: 5a3f6886b429d4531d203b48244c49ad76ca7930 (independent session)

Repo FChecklist/corporate-tambola, PR 82, base master (merge base 1c2d10e0, which is also current master). PR is OPEN and MERGEABLE. Two commits: b0ec6360 (REG-S1347) and 5a3f6886 (REG-S0202). Six files changed, 107 lines added, 8 removed.

## Findings

### Critical
None.

### Major
None.

### Medium
1. apps/edge/src/ai-go.ts:132 (guided start, fifth choice) has no test. The change swaps the label and address for FREE_LINE and FREE_URL, and it reads correctly, but no test file asserts the "start" screen's free choice (apps/edge/test/ai-go.test.ts has no such check; the new test covers only mapText and frontDoorText). The builder's note "AI map, front door and guided start ... tests fail before and pass after" is true for two of the three surfaces only. A later edit could put /demo.html back on the guided start and nothing would fail.

### Minor
1. apps/edge/src/lifecycle.ts:317,320 with apps/edge/src/report-email.ts:60,86: each Host receives the Organizer's exact mail, whose footer reads "Sent to <Organizer's address>". The Host's copy therefore names the wrong recipient and shows the Organizer's e-mail address to every Host. Same team, so low impact, but the line is not true for the Host's copy.
2. apps/edge/src/lifecycle.ts:337 with apps/edge/src/credit.ts:56: "Hosts" means every live Host of the account (org), not Hosts tied to this one game. This matches the existing mailTeam rule for money mails and the row's wording, but each of them now receives the report link (report.html?e=..&k=..), which opens every participant's name and mobile number until the 20-hour deletion. Worth the owner knowing; not a defect against the row.
3. apps/edge/src/lifecycle.ts:340-342: a Host's failed send is swallowed and never retried (only the Organizer's send gates the retry). Stated in the code comment as a deliberate courtesy rule, but not in the builder's CSV note, and no test covers a failing Host send. Also, if the worker stops after the mails go out and before the "done" stage is saved (lifecycle.ts:321-322), the next tick re-sends to the Organizer and every Host; this window existed before for the Organizer alone and is now up to 6 mails wide.
4. apps/edge/src/ai-functions.ts:32: the "what" text now says "one button, nothing to type. It opens in the console." Whether the console page at that address really offers one button with nothing to type was not checked here (another repo).
5. REG-S1389 note is partly inaccurate: llms.txt is generated from apps/edge/src/trust-page.ts:98 (edge source) and tied word for word to apps/web/public/llms.txt by tests (apps/edge/test/ai-enablement.test.ts:201, wp06-for-it.test.ts:71). The row is still not a server-only fix, and removing llms.txt from a game site is an owner call (the R2 free line lives in it), so NEEDS OWNER would describe it better than CANNOT.
6. The four "one link" rows (REG-S0213, S0458, S1315, S1421) cite an owner rule that already exists (1 Nov ID-only model, "one-option model approved"). The open question is really when and how to retire personal /j/ links, not whether. Still a correct OWNER-DECISION because it retires a core flow (apps/edge/src/people.ts:4,351), not a plain fix.

## What the builder did not mention (checked)
- Changed assertions in an existing test: apps/edge/test/ai-enablement.test.ts:53 (was "contains ORIGIN/demo.html", now the exact new front-door line plus "no /demo.html") and :148 (was "demo.html exists on disk", now exact name and console address). Both are replacements that follow the fix, stricter than before; nothing deleted without a substitute. The builder's CSV lists the file.
- Files outside the listed rows: none. Changed files are exactly ai-functions.ts, ai-go.ts, ai-link.ts, lifecycle.ts, ai-enablement.test.ts and the new audit-fails-2026-12-23-edge.test.ts.
- CHANGELOG.md, version.json, package.json, KNOWLEDGE.md, apps/edge/src/releases.json: not changed. No version bump.
- Payment code: pay.ts and credit.ts are not changed; lifecycle.ts only reads teamEmails (credit.ts:48) and calls the existing sendReportMail (pay.ts:157). No price, pack, seller identity, legal text, TEST_MODE, money switch or claim-hold switch touched. No new env flag.
- Secrets and personal data: none added. Test addresses are @acme.com fixtures; the test key is the existing "a-test-only-key".
- Owner wording rules: no "Rs", no tick box or Accept button, no new "I / my" (the "Hello! I can set up" on ai-go.ts:132 is the AI's existing voice, unchanged by this PR). No Devanagari mark touched.
- Product specification: REG-S1347 adds recipients the row asks for; REG-S0202 changes one address and one label. apps/web/public/demo.html still exists and is untouched (front end, TW).
- mapText and mapJson already passed absolute addresses through unchanged (ai-functions.ts:77,82, not in the diff), so the console address is not prefixed with the game origin.
- FREE_URL equals the address in apps/web/public/llms.txt:16 and apps/web/public/site.js:14 (one match each for the full string).

## Rows

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S1347 | FIX | CONFIRMED | lifecycle.ts:320,333-345 mails each live Host once after the Organizer's send; credit.ts:56 selects kind='host', revoked=0 only, so a Co-host or revoked Host cannot be picked. Test drives the real lifecycleTick with 3 live Hosts (one sharing the Organizer's address, one mixed case), a revoked Host and a Co-host, expects exactly 3 recipients, one subject, no re-send. On master only the Organizer is mailed, so it fails before. |
| REG-S0202 | FIX | CONFIRMED | FREE_LINE / FREE_URL (ai-functions.ts:14-15) feed the map, front door and guided start; no /demo.html left in apps/edge/src AI text. Tests call the real mapText and frontDoorText and fail on master (exports missing, /demo.html present). Guided start is untested: Medium 1. |
| REG-S1429 | OWNER-DECISION | NEEDS OWNER | config.ts:140 records the 20 Nov owner rule (1 to 10, default 4); two owner rules conflict. |
| REG-S1440 | OWNER-DECISION | NEEDS OWNER | config.ts:212 default ties 'next'; equal split changes the prize rule on every phone. Not a plain fix. |
| REG-S0217 | OWNER-DECISION | NEEDS OWNER | worker.ts:2074 stores name or null; z.js:225 shows no name field in ID games, so a server-only refusal would lock those players out. |
| REG-S0239 | OWNER-DECISION | NEEDS OWNER | modes.ts:27 and control.ts:433-437 make Start-only above 2,000 a deliberate design. |
| REG-S0273 | OWNER-DECISION | NEEDS OWNER | lifecycle.ts:95 (+60 s) drives the report and deletion clocks; phone-runtime.ts:466 ends at number 90. Engine and timing change. |
| REG-S0292 | OWNER-DECISION | NEEDS OWNER | lifecycle.ts:231 erases Co-hosts at 20 h and fact 4 (ai-facts.ts:14) publishes that; keeping them 365 days changes a privacy promise. |
| REG-S1312 | OWNER-DECISION | NEEDS OWNER | empid.ts:4,8 records the 20 Nov owner change; the row is out of date, the code follows the later rule. |
| REG-S1348 | OWNER-DECISION | NEEDS OWNER | The report mail promises every participant's name and mobile (lifecycle.ts bodyFor); removing people rows changes what the Organizer is promised and needs reportgen.js (TW). |
| REG-S1375 | OWNER-DECISION | NEEDS OWNER | A DEMO_GAME flag OFF by default would switch off the free demo that REG-S0202's line offers; the two rows pull opposite ways. |
| REG-S1418 | OWNER-DECISION | NEEDS OWNER | Draw positions and value order live in the shared engine (packages/beacon). |
| REG-S1427 | OWNER-DECISION | NEEDS OWNER | brand.ts:11,13: name is "Corporate Housie (Tambola)", tag "Tambola"; the row's "Corporate Tambola" conflicts with X5. |
| REG-S1292 | OWNER-DECISION | NEEDS OWNER | control.ts:416-425: no pause profile above 2,000; a cost and scaling decision. |
| REG-S1303 | OWNER-DECISION | NEEDS OWNER | clone.ts:4,7: withPeople is an opt-in feature and Co-host links are per game; removing or adding either changes a documented flow. |
| REG-S0524 | OWNER-DECISION | NEEDS OWNER | Confirmation link and screenshot handling are new features with retention numbers to set. |
| REG-S1320 | OWNER-DECISION | NEEDS OWNER | "Move to this phone" is a new flow against one phone, one ticket; needs server and z.js. |
| REG-S1343 | OWNER-DECISION | NEEDS OWNER | Keeping invite chain and e-mail 365 days widens retention and changes published fact 4. |
| REG-S1437 | OWNER-DECISION | NEEDS OWNER | config.ts:67,158-167: Unlucky is a house in the engine and in the rule text; removal changes prizes. |
| REG-S0213 | OWNER-DECISION | NEEDS OWNER | people.ts:4,351: personal links are a core flow; see Minor 6. |
| REG-S0458 | OWNER-DECISION | NEEDS OWNER | Same question as REG-S0213; Bingo half is another repo. |
| REG-S1315 | OWNER-DECISION | NEEDS OWNER | Same question plus the default verify 'mobile' (config.ts:172-174,375); option A is the widest of the four and consistent with the other three. |
| REG-S1421 | OWNER-DECISION | NEEDS OWNER | Same question; the rest of the row is front end or already true. |
| REG-S1416 | CANNOT | CONFIRMED | No name-edit control or route exists; the control is z.js (TW). Note: the server route still needs an owner (TE) when TW builds it. |
| REG-S1415 | CANNOT | CONFIRMED | Front-end wording and viewer; the row itself says the 1 Nov model supersedes it. |
| REG-S0550 | CANNOT | CONFIRMED | CHANGELOG.md and KNOWLEDGE.md are excluded from this branch by instruction; PR triage and repo visibility are GitHub and owner actions. |
| REG-S1321 | CANNOT | CONFIRMED | The sentence is absent from apps and packages; its home is apps/web/public (TW). |
| REG-S1358 | CANNOT | CONFIRMED | Fact 6 is in edge source (ai-facts.ts:16) but ai-enablement.test.ts:200 ties trust.html to it word for word and fair.html, brochure.html, organizer-guide.html carry the same text; a server-only edit would break tests. Published fairness text, so one release with TW. |
| REG-S1359 | CANNOT | CONFIRMED | "Neither you nor the software" is in apps/web/public/zc.js here; the gap is in the Bingo and Lucky Draw repos. |
| REG-S1389 | CANNOT | NEEDS OWNER | Cross-area as said, but the note misplaces llms.txt (generated in apps/edge/src/trust-page.ts:98); whether game sites drop sitemap.xml and llms.txt is an owner call. Minor 5. |
| REG-S0637 | CANNOT | CONFIRMED | tools/onepager/organizer-manual.html:2 title, the rendered PDF and logo SVGs are apps/web or tools; needs TW with the PDF re-render. |

No OWNER-DECISION row was found to be a plain fix in disguise, and no product-spec change is hidden inside either FIX. All cited file and line evidence in the 21 OWNER-DECISION rows that was opened (config.ts, empid.ts, modes.ts, control.ts, lifecycle.ts, phone-runtime.ts, people.ts, clone.ts, brand.ts, worker.ts, z.js, ai-facts.ts) matches the code at this head.

## CI
Workflow "tests", run 51298169660, head SHA 5a3f6886b429d4531d203b48244c49ad76ca7930, conclusion success.
- typecheck: pass (16 s).
- each-file: pass (13 m 11 s). Log total: files=350 pass=5133 fail=0.
No other checks exist on this PR; none skipped. Branch master has no branch protection (API answers "Branch not protected"), so no check is formally marked required; both jobs of the only workflow are green on the exact head.

## Not verified
- No test was run locally (brief: no installs or builds). "Fails before" is judged by reading: on master ai-functions.ts exports no FREE_LINE or FREE_URL and reportStep mails only the Organizer.
- The CI log prints totals only, not file names, so the new test file having run is inferred from the workflow's find pattern (apps/**/*.test.ts) and the zero-fail total.
- What the console shows at https://console.corporatetambola.com/?from=housie&visit=first&demo=tambola (another repo, live site).
- Real mail delivery to Hosts through the mail service in live mode, and TEST mode gating for Host addresses.
- Whether the branch was ever force-pushed.
- The rows' claims about the Bingo, Lucky Draw, console and corporate-home repos.
- The remaining OWNER-DECISION evidence not opened line by line: report-layout.ts:228, v2-support.ts:40-60,96, worker.ts:1996, lifecycle.ts:336-337, config.ts:203,296-319.
