# Completion plan: six products, deadline 12 Dec 2026 06:00 IST

Owner order, 11 Dec 2026: "completion of all 6 is the objective to be completed by 0600 IST 12 December 2026".
Owner decision, 11 Dec: Vastu Draw launches without a login console ("Yes, no console").

## 1. What can and cannot be done by 06:00
No product has the owner's full design (one console login plus a proven payment chain) today. Building that for all products by 06:00 is not realistic. So the work is split:

- **R1 (due 06:00 IST 12 Dec, all six):** current features working, honest wording, no payment promised that cannot be taken, tested, versioned, recorded, live.
- **R2 (starts now for Games only, then copied):** one console login and the Moneypenny -> IT Services -> Razorpay chain, switched on only after one real payment by the owner passes.

This split is the coordinator's proposal. The owner can overrule it.

## 2. R1 scope per product
| Product | Session | R1 means | Not in R1 |
|---|---|---|---|
| Games | S-B | all five pages live and walked; free play works; payments stay OFF and no page asks for money it cannot take | single login, paid packs |
| Townhall | S-B | home, HOA, RWA, voter list, attendance live and correct; unlaunched modules not advertised as available; public key hash rotated or the paid path closed | meetings, elections, console, payment |
| DPDP | S-B | site live and correct, failed app test run fixed, owner's phase-1 wording decisions applied | console, payment |
| Projexa | S-C | #507 fixed, two audits PASS, released; open Sumeet rows listed honestly | rows that cannot be proven in time |
| Startup | S-C | free booking works end to end, both addresses serve it, checkout stays closed | single console, payment |
| Vastu Draw | S-D | current app, open checks done or listed, device script run | console, accounts |
| Jyotish (P11) | S-D | not one of the six; keep working, no release promised | release |

## 3. Time gates (IST). Coordinator checks each at the next 30-minute review.
| By | Every session must have | YES/NO |
|---|---|---|
| 14:00 11 Dec | R1 gap list per product: each REL-*-100 step needed for R1 marked YES/NO with evidence; owner items in one list | |
| 18:00 | all code fixes for R1 on branches with PRs | |
| 21:00 | CI green; two independent audits PASS on each release commit | |
| 23:00 | owner approvals collected in one batch | |
| 02:00 12 Dec | merged and deployed, rollback id recorded first | |
| 04:00 | live checks: version, main journey, phone view, no console errors | |
| 05:00 | registry rows, CHANGELOG, handoff, status updated | |
| 06:00 | coordinator's final report: per product RELEASED or NOT RELEASED with the reason | |

A step that misses its gate is cut from R1 or the product is reported NOT RELEASED. Nothing is called released without a live check.

## 4. Order of work if sessions compete for time or RAM
Projexa first (owner, 11 Dec), then Games, Startup, DPDP, Townhall, Vastu Draw. Projexa work has first claim on the partner laptop.

## 5. Always owner only
Payments, key rotation, secrets, DNS, live database writes, sending mail or posts, deletions. Merge and deploy need the owner's yes: per release, or one standing yes recorded here.

Standing release authority: GIVEN by the owner, 11 Dec 12:26 IST (11 Dec). Question asked: "May sessions merge and deploy their release changes once tests and two audits pass?" Owner: "Yes, release them".
Limits: only release changes for the six products in this plan; tests pass AND two independent audits PASS on the exact commit; rollback id recorded before deploy; live check after. Expires 12 Dec 06:00 IST. It does NOT cover payments or switching payments on, key rotation, secrets, DNS, live database writes or migrations, sending mail or posts, deletions, or new paid services.

## 6. Owner answers for Vastu Draw (11 Dec 12:29 IST)
Asked: grievance mailbox, 7-day retention, who monitors, 139 mark and sync rate limit, device script and sign-off. Owner replied: "1. grievance - raajat.agarwal@gmail.com 2. ok 3. ai - you or the session any time i say 4. yes 139 is mandatory 5. ok".
Sync rate limit: not answered separately.

## 7. Owner on Projexa (11 Dec 12:41 IST)
"projexa is important to be completed find ways , use partner laptop, projexa have zero customers so everything is development and testing there"
Partner laptop answered SSH on both addresses at 11 Dec 12:41.

## 8. Change at 14:07 IST
14:00 gate missed by all six. Order of checks that need no owner: tests and build on the live commit; secret scan; terms, privacy, 139 mark; not-found page; live version and 200s; console errors. Then the rest.

## 9. Sessions from 11 Dec 17:42 IST (owner order)
| Session | Id | Work |
|---|---|---|
| S-A2 | local_4f2c813f-1a47-4c1e-b509-60b9fbcbd550 | priorities 1, 2, 3, 4, 12; RAM master |
| S-B2 | local_9c616993-2c10-478e-8383-1579318b2bdc | Games, Townhall, DPDP (100-step lists) |
| S-C2 | local_80e6a02c-68f7-4df1-8e66-88fe2a370183 | Projexa, RajatSir (100-step lists) |
| S-D2 | local_f979aacb-a1d9-4632-aea7-b23d0d82de44 | Vastu Draw, then Jyotish |
The earlier S-A to S-D chats are retired and must not merge or deploy.

## 10. Owner approval for Projexa (11 Dec 19:22 IST)
Asked: release Projexa although one audit says fail; accept for later the unchecked field values, three older duplicate-save problems and live routes not yet checking; deploy the small server function with the release. Owner: "Yes, release Projexa".
Not covered: any new finding; tests must be green on the exact head.

## 11. Order of completion (11 Dec 19:26 IST, replaces sections 4 and any earlier order)
1 Games, 2 Projexa, 3 DPDP, 4 Townhall, 5 RajatSir, 6 Vastu Draw (released). DPDP is no longer parked. Partner laptop: Games first, then Projexa.

## 12. F1 accepted (11 Dec 19:27 IST)
Asked: release Projexa with the long-title rename problem fixed later? Owner: "Yes, fix later". Covers F1 only; first item on the later list.

## 13. Three machines (11 Dec 19:35 IST, owner: use this machine, partner laptop and OnePlus to complete all 100 steps and release)
| Machine | Used for | Who |
|---|---|---|
| M1 this laptop (about 1 GB free) | sessions, code fixes, audits, merges, deploys, live checks, records. No heavy builds. | all sessions |
| M2 partner laptop (about 1.5 GB free, reachable 19:34) | test suites, builds, repeat runs. One job at a time, lock C:\ct\_coord\partner-lock.txt | S-B2 and S-C2 |
| OnePlus (USB, serial ONTK95DII7RCFEBY, seen 19:34) | phone view, main journey walk, not-found page, load time, on public pages | S-D2 only |

Order on every machine: Games, Projexa, DPDP, Townhall, RajatSir, Vastu Draw.
Phone rules: public pages and test data only; no payment, no message or SMS, no sign-in with the owner's accounts, no app installs.

All 100 steps: every step ends as YES, NO, LATER (needs building after release 1: console login, money flow) or OWNER. 'Complete' means no step left NOT CHECKED; it does not mean LATER work gets built tonight.

## 14. Current state (11 Dec 19:38 IST)
Order: Games, Projexa, DPDP, Townhall, RajatSir, Vastu Draw. Next time gate 21:00 (tests and two audits per release commit).

| Product | Released | 100 steps: yes / no / not checked | Open work | Waiting on owner |
|---|---|---|---|---|
| Games | no new release | 10 / 11 / 79 | S-B2 filling all 100; phone test running | browser walk (earlier question) |
| Projexa | no (live 0.2.2) | 3 / 3 / 77 | D3 PASS on 751c6b4b; CI #514 Test running; edge audit G2 after | none (release, gaps, F1, edge deploy approved) |
| DPDP | no (live 0.2.3) | 5 / 11 / 84 | after Projexa; #7, ct #2235 open | backup mail address (public repo) |
| Townhall | no | 7 / 13 / 80 | #27 held: a name reached a public report in 1 of 20 runs | officials' names masked? menu wording |
| RajatSir | live 1.4.0, not complete | 9 / 18 / 51 | version text fix; steps after Projexa | one real free booking |
| Vastu Draw | YES 1.0.1 | 20 / 16 / 58 (checklist behind) | phone check after others; vastu-draw #11 | mobile number on privacy page; merge #11 |

Sessions: S-A2 local_4f2c813f (P1-4,12, RAM master), S-B2 local_9c616993, S-C2 local_80e6a02c, S-D2 local_f979aacb (phone tester). Machines: section 13.
Owner approvals recorded: sections 5 (release authority), 10 (Projexa), 12 (F1). Vastu option A given in chat.

## 15. Games prices (11 Dec 19:48 IST)
Asked: should the Games prices and Razorpay mention stay visible for this release? Owner: "Keep them". Payments stay off; no working pay or checkout action allowed.

## 16. Game payments (11 Dec 20:00 IST)
Coordinator read live status: bingo, housie, luckydraw mode razorpay, siteMode LIVE, freeCap 100, via console (the plan wrongly assumed OFF). Asked: should game payments stay switched on for this release? Owner: "Switch them on". No setting changed. No real payment proven yet; the owner's own test payment is still pending. Replaces 'payments stay OFF' for Games only.

## 17. Games refund wording (11 Dec 20:36 IST)
Asked: merge the checkout wording "no refund except as the Terms say"? Owner: "Yes". Normal release rules apply (tests, two audits, rollback, live check). Terms and refund behaviour unchanged. Card refunds for wrong/double charges (per Terms) were raised and not separately answered.

## 18. State change (20:37 IST)
Projexa CI Test and Offline e2e PASS on 62e87c96. Saved checklists: Games 17 yes/11 no, Townhall 16/6, DPDP 8/6. 21:00 gate will be missed for Games, Projexa, DPDP, Townhall; merge-and-deploy gate 02:00 still open.

## 19. Projexa findings and game refund sentence (11 Dec about 20:56 IST)
Owner answered "YES" to both coordinator questions.
- Projexa: accept NEW-2, NEW-3 and the AI assignee rule for this release, fix later. NEW-A and NEW-B (% save defects) are fixed before release; if not possible by 02:00, hold and ask again.
- Games: Housie and Lucky Draw checkout use the same refund sentence as Bingo (changes their current refund wording).
Normal release rules apply to both.

## 20. Projexa held (11 Dec)
Asked: release Projexa now and fix the task % completion route afterwards? Owner: "No, hold". No merge or deploy. S-C2 may fix the route on its branch and re-audit; releasing needs a new owner approval.

## 21. Current state (11 Dec 21:07 IST, replaces section 14 table)
| Product | Released | 100 steps yes/no/later/owner | Blocker |
|---|---|---|---|
| Games | NO | 17/11/13/59 | owner: refund sentence; S-B2 audits |
| Projexa | NO (live 0.2.2) | 17/52/19/12 | CI + audits N1/N2 on e01720c1; owner release approval (held) |
| DPDP | NO | 8/6/64/22 | audits; owner backup address |
| Townhall | NO | 16/6/49/29 | owner: names, price; S-B2 order |
| RajatSir | live 1.4.0 | 10/43/38/9 (new classification) | owner booking; Razorpay own-keys conflict |
| Vastu Draw | YES 1.0.1 | 20/16/- (58 not checked) | phone VPN |
21:00 gate missed for Games, Projexa, DPDP, Townhall. Plan change: S-B2 does everything not touching the refund wording while the owner decides.

## 22. Projexa task % on the second route (11 Dec)
Owner: "option B Require PM instead approved": any % change on /api/schedule/tasks/[id] needs PM or above. Not a release approval; Projexa stays held.

## 23. Sumeet BOQ and scope items (11 Dec)
Owner: "Yes, start them": R-93, R-97, R-98 after the task-% fix, on a separate branch. No merge, deploy or live database change. Not part of the current release.

## 24. 21:37 IST
Projexa CI Test fails on 30cdf45d. Plan change: S-B2 runs DPDP and Townhall audits in parallel with Games.

## 25. Owner answered "yes to all" (22:00 IST, 11 Dec)
Yes: PM required for % on new Projexa task; redeploy edge function with the release (not a release approval); Lucky Draw co-hosts re-accept (only if the re-accept screen works); mask Townhall officials' names; $19 is the Townhall price; remove mobile number from Vastu privacy page; merge vastu-draw #11; stop P8 reminder (done); plain-text Townhall mail accepted for this release; new DPDP backup address (address still to be given).
Coordinator default, not separately asked as yes/no: DPDP failing tests stay recorded as blocked.
Still held: Projexa release.

## 26. DPDP backup address (11 Dec)
Owner: "Keep Gmail for now". Accepted for now, not fixed.

## 27. Lucky Draw refund wording held (11 Dec)
Owner: "Yes, hold it". No co-host screen now; Lucky Draw wording changes stay out of this release. Later list: co-host accept screen.

## 28. 22:07 IST
Vastu Draw 1.0.2 released (live check passed). Projexa #514 d34371b3 CI pending. Others unchanged since section 21.

## 29. Owner: "Yes to both" (11 Dec)
RajatSir releases without moving payments to IT Services (later list). Vastu history left as is; checked afterwards: vastu-draw is PUBLIC, so the old mobile number is publicly readable in history (owner told). No history rewrite.

## 30. 22:37 IST
Projexa CI: only the attendance-sheet timeout fails. Plan change: audit Games heads without waiting for full suites; ask owner to restart the partner laptop.

## 31. Bingo Terms version (11 Dec 22:49 IST)
Owner: "Yes, keep it". Terms version unchanged; section 8 wording changes under the same version; note the date in the CHANGELOG.

## 32. Owner delegation, 11 Dec ~23:20 IST

Owner, verbatim: "UPDATE THIS IN YOUR SCHDULER ALSO" and "i give you approval to choose the recommended option on my behalf and keep working so that all 6 (GAMES, TOWNHALL, DPDP, PROJECTS, RAJATSIR, VASTU DRAW) gets completed END TO END WITH ALL 100 steps COMPLETED and get released".

Read as: take the recommended option on open questions; release under the existing gates (tests, two audits PASS on the exact commit, rollback id first, live check after). Supersedes section 20 (Projexa hold). Not covered: payments, keys, secrets, DNS, live DB writes, mail, deletions, paid services, and marking a step done without evidence.

Done now:
- ops-register #43 and vastu-draw #13 merged.
- FChecklist/vastu-draw made private (was public, 0 forks, no GitHub Pages). Live site version.json still 1.0.2.
- Partner laptop: stopped a leftover e2e Next server (C:\work\ct-e2e, PID 7488, started 8 Dec) instead of restarting; free RAM 1.04 -> 1.97 GB.
- Townhall: mask officials' names in the two public data links (signed log unchanged) passed to S-B2.
- RELEASE CHECK cron replaced (job 01fa1792) with this instruction.

## 33. Coordinator choice, 11 Dec ~23:10 IST (under section 32)

Projexa audits found two gaps: Q4 outbox update_task skips the PM gate (fails d34371b3); Q5 v1 route in compliance-tracker lets a member change completionPercentage (fails eaa47b8e4). Chosen: fix the outbox path and create-route range check now; v1 route is a separate backend change (branch only, no deploy). To be stated in the Projexa release request.

## 34. Coordinator choice, 11 Dec night (under section 32)

Projexa outbox fix needs a server role for "PM or above"; no mapping exists in code. Chosen for a BRANCH ONLY: rank manager (3) and above. Not to be merged or deployed until the owner confirms the mapping (a PM whose users.role is below manager would be refused). Not part of the Projexa release; the release request lists both gaps (outbox, v1 schedule route). Local-first is on by default in code.

## 35. Owner go, 11 Dec night (direct, in the coordinator chat)

Owner, verbatim: "go ahead, release when audits pass and you take decision."
Applies under the section 32 gates (tests, two audits PASS on the exact head, rollback id first, live check after). Relayed to S-B2. S-C2 was waiting on the user in its own chat (needs_input), so it was not messaged; the owner is asked to answer it there.

## 36. Choices at 00:40 IST (under sections 32 and 35)

- Projexa: release the web app (PR 507, candidate bd654f66 / merge 1888198d) with the edge function left at v24. Accepted gap: the edge has no PM gate on percentage changes until the owner redeploys the edge (owner step, needs Supabase deploy access; too large for the connector). Same as live today. Open items also listed: outbox path, v1 schedule route, role mapping (manager and above, branch only).
- RajatSir: docs merge into release/1.4.0-startupcoach-2026-12-10 (no main branch). Deploy waits for the public Turnstile site key (owner copies it from the Cloudflare widget rajatsir-one-page). Test e9a0fa1: 196 run, 194 pass, 2 skipped, 0 fail.
- Games: Console 70aec41 passed both audits (CI on PR 30 failing on release-list checks, under repair). Bingo and Housie under fix round. K3 row kept under the same Terms version.

## 37. Games status and later items, 01:20 IST

Live: Housie 1.17.14 (55383294, deploy fb156d39, rollback f83f8569). Projexa 0.3.0 (f6a35976, rollback dpl_H6dUxNyY21QMiBXiHiQALDASLAR8; edge stays v24, owner step). Bingo af6aa47: CI green (run 48857809974), auditor B PASS, auditor A pending.
Later list (from Bingo audit B notes, not blocking): documents.ts:72 still says "keeps no credit" while terms.html says the payment stays as credit; a cached consent.js (zsw.js:11, max-age 3600) could record a K3 hash for a sentence the page never showed for up to an hour; Terms text changed under unchanged version (owner decision recorded). Console: waits for owner pick on release-0-3-0.test.ts (drop 0.3.0 from list, raise cap to 21, or later).

## 38. 04:20 IST: registry records merged (under section 32)

ops-register PRs 45 (Housie 1.17.14), 46 (Bingo audits), 47 (Bingo rollback pre-record), 48 (Bingo 1.8.8 rows) merged by the coordinator, after PR 47 and 48 conflicts with earlier merges were resolved by keeping both sides of appended CSV rows (VERSIONS.csv: Housie 1.17.14 and Bingo 1.8.8 on the two live rows). Deployment ids confirmed in Cloudflare Pages: Housie fb156d39 (5538329), rollback f83f8569 (b4f6d09); Bingo 03370cfe (30d5181), rollback 725502d1 (ba86860).
Still waiting on the owner (both sessions need_input since ~01:25): home Terms credit wording (corporate-home branch fix/home-terms-2-3-credit-2026-12-11, release 2.6.6, rollback id unverified), console test release-0-3-0 (a/b/c), RajatSir Turnstile site key, Projexa registry rows.

## 39. 100-step counts at 04:35 IST (from the sessions' latest status files; NOT rescored after tonight's releases)

Games 17 YES / 11 NO / 13 LATER / 59 OWNER. DPDP 8 / 6 / 64 / 22. Townhall 16 / 6 / 49 / 29. Projexa 17 / 52 / 19 / 12. RajatSir 10 / 43 / 38 / 9. Vastu Draw 20 PASS / 16 NO / 6 PARTIAL / 58 NOT CHECKED. These are unchanged from the earlier counts: no session has rescored its checklist since Housie 1.17.14, Bingo 1.8.8, Projexa 0.3.0 were released. No product has 100 of 100.

## 40. FINAL REPORT, 12 Dec 2026 06:00 IST (scheduler job 01fa1792 deleted)

Live (checked 06:00, all HTTP 200): Vastu Draw 1.0.2, Projexa 0.3.0 (f6a35976; edge function still v24, owner step), Bingo 1.8.8 (30d51818e23d), Housie 1.17.14 (55383294081b). Not released: Lucky Draw (wording held, 1.6.7), console (0.4.16; PR 30 red on release-0-3-0.test.ts), DPDP (0.2.3, source missing), Townhall (0.8.0, no full suite run), RajatSir (1.4.0; text merged to release/1.4.0-startupcoach-2026-12-10, deploy waits for the public Turnstile site key).
100-step counts (latest session files, not rescored after the releases): Games 17 yes/11 no/13 later/59 owner; DPDP 8/6/64/22; Townhall 16/6/49/29; Projexa 17/52/19/12; RajatSir 10/43/38/9; Vastu 20 pass/16 no/6 partial/58 not checked. No product reached 100 of 100.
Owner items open: answer S-B2 (home Terms credit wording for Bingo, branch fix/home-terms-2-3-credit-2026-12-11 in corporate-home, release 2.6.6; console test a/b/c) and S-C2 (Turnstile site key); redeploy projexa-api edge; legal text for /dpa.html; DPDP source; Townhall masking branch tests; confirm role mapping before the Projexa outbox backend fix; make-private done for vastu-draw.
