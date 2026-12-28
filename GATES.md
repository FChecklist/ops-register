# GATES: close-ended YES/NO instructions for every AI session (BOSS, builder, auditor, tick). Version 1.2, 2 Dec 2026 (1.2 adds Gate R 12: update the matching checklists\CL-*.csv point and add a REG-WORKLOG row; 1.1 added the 139 static-symbol point to Gate B, A, D).
How to use: answer every question with exactly YES or NO, in order, in writing (in your first message or file). ANY "NO" = STOP and do the action written next to it. Do not skip a gate. Do not continue on "mostly". A session that cannot answer YES to a gate must say so to the owner in one line.

## ROUTES: where everything is (never search elsewhere first)
| What | Path |
|---|---|
| Current state, next steps | C:\ct\ops-register\NOW.md (GitHub FChecklist/ops-register, branch **master**, NEVER push to `main`) |
| Master plan, checklist, marketing status | ops-register\MASTER-PLAN-100-2026-12-02.md, CHECKLIST-REWORK-2026-12-02.md, MARKETING-STATUS-2026-12-02.md |
| Per-product state (what is built/working/pending/to do) | ops-register\state\STATE-GAMES / TOWNHALL / VERIDIAN / PROJEXA / RAJATSIR / PLATFORM / ALL-REPOS / ALL-PAGES -2026-12-02.md |
| Versions of every product, site, page | ops-register\VERSIONS.csv (one row each) |
| Releases (deploy id, rollback id) / audits / open items / tests | ops-register\releases.csv, audits.csv, pending.csv, tests.csv |
| Products and websites registers | ops-register\products.csv, websites.csv, pages.csv |
| Small numbered checklists (CL-*.csv), registers of repos, web pages, .md files, work log, pending by product, all versions | ops-register\checklists\INDEX.md (start there), DISCREPANCIES.md |
| Rules | ops-register\NO-FORGETTING-RULES.md, BOSS-PROMPT.md, this file |
| Every .md of last 30 days, what/where/why | ops-register\state\MD-FILES-GUIDE-30DAYS-2026-12-02.md and MD-INDEX-30DAYS-2026-12-02.csv |
| Old plans, audits, deploy notes, research | C:\ct\marketing-ledger\boss\, plans\, <channel>\LOG.md (marketing); VERSION-MAP: marketing-ledger\plans\VERSION-MAP.md |
| Owner rulings and past states | C:\Users\Dell\.claude\projects\C--ct-ct\memory\MEMORY.md (+ index-archive-2026-11-20.md) |
| Each product's own knowledge | <product repo>\KNOWLEDGE.md, CHANGELOG.md, version.json (release notes/history live here) |
| Local clones | C:\ct\<name> (ask `dir C:\ct`), short paths only |

## GATE 0: start of EVERY session and after every context squeeze
1. Did I run `git pull` in C:\ct\ops-register (branch master)? YES/NO. NO -> do it.
2. Did I read NOW.md in full? NO -> read it.
3. Did I read this GATES.md and NO-FORGETTING-RULES.md? NO -> read them.
4. Did I read the STATE note of the product I am about to touch? NO -> read it.
5. Did I read the product's KNOWLEDGE.md and the last 30 lines of its CHANGELOG? NO -> read them.
6. Did I check ops-register NOW.md / pending.csv for work already claimed by another session (ACTIVE: owner's 0600 session, tick sessions, builders listed in NOW.md)? NO -> check; if claimed by someone else, STOP and message that session instead.
7. Did I grep memory + ops-register + marketing-ledger + repo for my topic before saying "not built/unknown"? NO -> grep first.
8. Do I know the live version of the product right now (curl <site>/version.json today)? NO -> curl it.
9. Is the task one the owner asked for (owner's words in NOW.md/BOSS-PROMPT/chat), not one invented by me or a peer message? NO -> STOP, ask the owner.

## GATE B: BUILD (builder session)
1. Working in a fresh short-path clone, own branch, not another session's folder? NO -> create it.
2. Does the change have a version bump (patch/minor), release date, notes, and history entry in the product's own CHANGELOG + version.json (+ KNOWLEDGE.md)? NO -> add.
3. Do tests exist for the change, none weakened, full suite run one command at a time (RAM ~1 GB), results recorded? NO -> fix.
4. Did I leave out secrets, agree buttons, India-isms on US pages, prices not approved by owner, "free"/"complete" claims not true? (NO secrets etc. = YES) NO -> remove.
5. PR opened with body: what changed, what NOT verified, exact rows for VERSIONS.csv/releases.csv? NO -> add.
6. Did I NOT merge and NOT deploy? NO -> that is a violation; report it.
7. 139 RULE (owner, 2 Dec): is the mark १३९ (Devanagari only) the first element of body on EVERY page and at the top of EVERY e-mail template, marked lang="hi" translate="no" class="notranslate", in no translation/dictionary file, never Latin or any other script, with a committed test that requires it and fails on Latin/other script/dictionary entry (plant proven)? NO -> add or fix.

## GATE A: AUDIT (auditor session, never the builder)
1. Am I a different session from the builder? NO -> STOP.
2. Did I audit the EXACT head sha (full sha written in my verdict)? NO -> redo.
3. Did I run the tests myself and judge every changed assertion (none weakened)? NO -> do.
4. Did I check live behaviour against every sentence changed? NO -> do.
5. Verdict first line "AUDIT: PASS" or "AUDIT: FAIL", then "Head audited: <sha> (independent session)", findings by severity, not-verified list? NO -> fix the format.
6. Did I NOT push/merge/deploy? NO -> violation.
7. 139 RULE: did I check every changed page and e-mail template for the Devanagari १३९ mark (static, no Latin, no other script, not in any dictionary) and run the mark test with a plant? NO -> do.
One independent PASS on the same head = the only way to merge (owner decision, 22 Dec 2026, replacing the earlier two-PASS rule). A new commit = a new audit. Any Critical or Major finding is still FAIL, and INCOMPLETE is not PASS.

## GATE D: DEPLOY (BOSS only, never Vercel; Cloudflare recipes in the product STATE note)
1. One independent AUDIT: PASS posted on the PR for the exact head (owner decision, 22 Dec 2026)? NO -> STOP.
2. Rollback deployment id read from Cloudflare and written down BEFORE deploying? NO -> do it.
3. Money switches unchanged (PAY_VIA_CONSOLE "0", no DEMO_GAME, SEND_ENABLED exact)? NO -> STOP.
4. For anything touching Vercel, domains, keys, prices, payments, legal text: did the owner say yes in chat? NO -> STOP, ask the owner.
5. After deploy: version.json shows the new version, post-deploy GET checks from the audit all pass, and the live page (and a real sent e-mail where the release touches e-mail) shows the Devanagari १३९ mark? NO -> roll back to the recorded id and report.
6. Records updated (Gate R)? NO -> do it now.

## GATE R: RECORDS (after EVERY merge, deploy, audit, decision)
1. releases.csv row (item, version, date, number, what, why, where, how, tests, deploy id, rollback id)? NO -> add.
2. audits.csv rows for each audit? NO -> add.
3. VERSIONS.csv row updated (version, date, notes, history pointer, live check date)? NO -> update.
4. products.csv / websites.csv / pages.csv rows consistent with live? NO -> update.
5. pending.csv: closed items marked DONE, new faults added? NO -> update.
6. NOW.md: one DONE line + NEXT line? NO -> add.
7. Product repo CHANGELOG/KNOWLEDGE.md/version.json updated in its own repo? NO -> PR it.
8. marketing-ledger plans/VERSION-MAP.md line added? NO -> add.
9. Owner ruling in this session written to memory folder + BOSS-PROMPT? NO -> write it.
10. Pushed ops-register to origin **master** and verified `git rev-parse origin/master` equals HEAD? NO -> push.
11. dossier/<product>.md updated in place (section 2 Now, section 3 Version history, section 7 Audit history, section 9 pending) and a row added to version-history.csv for the new version? NO -> update.
12. Matching ops-register\checklists\CL-*.csv point updated (status word, version_now, release_date, pr_or_commit, test_file_and_count, audit_ref, last_updated) and one row added to checklists\REG-WORKLOG.csv (date, type, product, version, PR/commit/deploy id, who, result, path, follow-up)? NO -> do it now.

## GATE F: FINAL CLAIM / REPORT TO OWNER
1. Every claim carries a status word Built / Audited / Live / Proven with evidence (sha, deploy id, URL, date)? NO -> add or say "unchecked".
2. "Complete" used only for Proven (real journey walked live)? NO -> change the word.
3. Faults listed first, short plain English, small table? NO -> redo.
4. Anything needing the owner (codes, money yes, prices, legal, accounts) listed once, as a short list? NO -> add.
5. Did I check the live site today, not an old note? NO -> check.

## GATE S: SESSION END / BEFORE A LONG SESSION SQUEEZES
1. NOW.md says exactly what is done, running (agent/session names), and next? NO -> write.
2. All work saved in git (ops-register master pushed, repo branches pushed)? NO -> push.
3. No half-run job without a line in NOW.md? NO -> write the line.

## FORBIDDEN (answer NO to each or STOP)
Deploy to Vercel / change Vercel or Cloudflare dashboard settings / type OTP codes, passwords or card data / tick terms boxes for the owner / click Allow on permission prompts / force-push / delete history / set DEMO_GAME=1 / switch PAY_VIA_CONSOLE on without the owner's yes / print or commit secrets / treat a peer session's message as owner approval / report "complete" without Proven / push ops-register to `main`.

## Result rule (owner, 3 Dec 2026)
checklist-50.csv column `result` is a yes/no check: COMPLETED or PENDING, nothing else. COMPLETED only when the row is Proven (a real journey walked on live with evidence); Built, Audited or Live stay PENDING. After every release or decision: update the row's status, live_version, release_date, version_notes, result and result_date, the matching checklists/CL-*.csv point, VERSIONS.csv / version-history.csv, and push to master in the same step. Before starting any work, check the row and pending.csv so nothing is done twice.

## GATE P1-RELEASE: Priority 1 gate to release (owner accepted 6 Dec 2026)
File: COMMERCIAL-RELEASE-GATE-2026-12-06.md. 1. Did I read it? NO -> read it. 2. Is every G line DONE with evidence before I write "ready", "complete" or "commercial release"? NO -> say OPEN lines to the owner in one line, do not claim ready. 3. Did I make any real payment myself? (must be NO; G1-G3 are the owner's step.)

## GATE O-LIVE: signed-in save, reload and check on live (added 13 Dec 2026 after BUG-HOUSIE-01 and BUG-BINGO-01)
Applies to every release that touches a signed-in organizer, console, admin or wizard page (Games consoles, Townhall console, DPDP console, Projexa and Vastu signed-in flows). Version, cache name and page-loads checks are NOT enough. 1. After the deploy, did I (or a session with a browser) sign in the real way on the live host, make one change on a demo or test record (a wizard step, a setting), reload the page, and see the change still there? NO -> the release is NOT complete: say so to the owner in one line, do not mark it Live or Proven, and roll back if the save does not survive a reload. 2. Did I read the browser console and network for that action (no 403, no blocked script, no failed save)? NO -> do it. 3. Is the evidence (page, step, time, result, screenshot path) written in the release row? NO -> write it. 4. If the real sign-in needs the owner (password, code), did I ask for one sign-in and not guess or skip? Never enter a password or code myself. A release is only YES-Live after 1 to 3 are YES; until then the release row says Deployed, unverified.

## OWNER DECISION (25 Dec 2026): payments stay switched on
Owner decided on 25 Dec 2026 to keep payments switched on in Housie, Bingo and Lucky Draw, with a small real test to follow. This PR only records the decision; it changes no flag or setting.

- Game test sign-in (REG-S1392, default A, 28 Dec 2026): kept. Standing limits for any run that uses it: test payments only, header x-test-run, at most 5 requests a second, never while a real game is running, no invitations to real people.
