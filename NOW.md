# Now (read this first on every 30-minute tick)

Owner, 2 Dec 2026 early hours: "keep working as per the plan and complete everything. update your 30 minute scheduler".
Plan: PLAN-points-2026-12-01.md (13 points). Doer: session "BOSS all-report". Update this file after every step.

| Point | What | State |
|---|---|---|
| P1 | Console accepts game and demo links | Live (console 0.4.3), not Proven |
| P2 | Lucky Draw free path via console | Live (1.5.4), not Proven; owner test asked |
| P3 | Console public key on games | Lucky Draw done; Housie, Bingo with P4, P5 |
| P4 | Housie via console (1.16.0) | Live, checked by GET; not Proven (no browser journey) |
| P5 | Bingo via console | LIVE 1.7.0 (no invitations); owner sign-in test pending |
| P6 | Home and game sites lead to console | Home 2.5.0 LIVE; game-site bars: builder running |
| P7 | Console payment screen | Not started; owner test and yes before any switch |
| P8 | PROJEXA private pages noindex (0.2.2) | Live, checked |
| P9 | DPDP address (0.2.1) | Live, checked; monitors need fixing |
| P10 | Voter list US wording and US$ | PR33 built; audit B FAILED; builder fixing |
| P11 | Meetings, elections, attendance live + DNS | Not started |
| P12 | Startup accepts Bangladesh numbers (1.3.1) | Live, checked; no real booking made |
| P13 | PROJEXA identity, privacy, terms | Waits on owner |



DONE 2 Dec: key-limit fix live (Lucky Draw 1.5.5, Bingo 1.6.2); Housie 1.16.0 live. NEXT: P5 Bingo via console, P6 home links, P10, P11.
DONE 2 Dec: Bingo 1.7.0 live via console (rollback f917c841). NEXT: P6 home and game sites lead to console, records, final report.
DONE 2 Dec: Home 2.5.0 live (P6 home part). NEXT: games-bar source, P10, P11, records, final report.

Full reworked checklist: CHECKLIST-REWORK-2026-12-02.md. Daily marketing status in the same file's sibling MARKETING-STATUS-2026-12-02.md.

MASTER PLAN to 100% (owner order 2 Dec, all products + Moneypenny chat/credits + API hub + smoke + 3 audits + versions/knowledge): MASTER-PLAN-100-2026-12-02.md. Work its section 3 order; owner gates G1-G9 listed there.

2 Dec: state notes in state/ (VERIDIAN, PROJEXA, RAJATSIR done; GAMES, TOWNHALL, PLATFORM, ALL-REPOS, ALL-PAGES running). MD-FILES-GUIDE-30DAYS lists 1,303 md files. Next: reconcile MASTER-PLAN-100 with older plans (owner: all already built; mark done, no rebuild).

2 Dec: GATES.md (YES/NO gates + all routes) and VERSIONS.csv created. EVERY session: run GATE 0 first. ops-register branch is master (never main).
2 Dec: STATE-GAMES, TOWNHALL, VERIDIAN, PROJEXA, RAJATSIR, PLATFORM written; ALL-REPOS and ALL-PAGES still running; faults added to pending.csv. Games ~85% release/20% commercial each; nothing Proven.
2 Dec: STATE-ALL-REPOS (57 repos, 198 open PRs) and STATE-ALL-PAGES (67 addresses, 227 pages, 11 broken all on Bingo legal links) written; faults added to pending.csv.
2 Dec: TAMBOLA-STANDARD written (99 YES/NO rules, 8 topics). Step 2 running: COMPARE-GAMES, COMPARE-VERIDIAN-PROJEXA, COMPARE-RAJATSIR.

2 Dec: README.md is the index of ops-register (CANONICAL vs SNAPSHOT vs ARCHIVE). STATE-CLOUDFLARE written (25 Pages projects, 3 Workers, 6 zones, DNS). Rule: no new .md without an index row.

2 Dec: P6 bars LIVE: housie 1.16.1 (e0f0713b), bingo 1.7.1 (5917239a), luckydraw 1.5.6 (aba9eb1f). Two audits PASS each. Rollbacks f6211af7 / 003dc1b8 / 9e527f20. NEXT: voter-list PR33 round 2 (builder running), console 0.4.4, G-1..G-11 and RS/VP fixes after owner rulings (we/our, erased, Rs, prices). Housie page loads gamesbar.js with no ?v (4h cache): add in next release.

2 Dec: voter-list 0.27.0 LIVE (PR33 merge 9b16c48, deploy 6206b7f9, rollback 6321127e, migration 0032 applied, live D1 0 lists). Two audits PASS on a075132 after 2 FAIL rounds. NEXT: console 0.4.4, G-1..G-11, RS/VP fixes after owner rulings; Townhall DNS for other 3 products.

2 Dec: checklist-50.csv is the single checklist (replaces checklist-22.csv). Builders B1 (home+console), B2 (3 game sites), B3 (Rajat Sir) running; B4 dpdp, B5 projexa, B6 Moneypenny+API hub next.
DONE 2 Dec: dpdp 0.2.2 LIVE (PR2224, deploy 8a0f420e, rollback 84a4c821): X8 India-only legal pages, no Gmail, rupee sign, health 200. Checked by GET, not Proven. NEXT: Rajat Sir delta audit then merge, game sites (B2) audits, home 2.6.0/console 0.4.4/Townhall 0.3.1 audits.
DONE 2 Dec: Rajat Sir 1.4.0 LIVE (PR10, deploy 73b301de, rollback c2464dde) and IT Services allow-list live (deploy 51fa2067, rollback b533b4c2). Booking mail OFF until owner signs in to Cloudflare; payment gate closed (POST /api/checkout 410). NEXT: audits on home 2.6.0, console 0.4.4, Townhall 0.3.1, game sites B2.
DONE 2 Dec: Home 2.6.1 LIVE (deploy fea375b2, rollback 1953cc6f). Townhall app 0.3.2 merged (no live project). Console 0.4.5: audit A PASS, B running. Game sites B2 builder running.
DONE 2 Dec: Console 0.4.5 LIVE (deploy e32143c3, rollback 6888f90a). Game sites B2 builder still running.

OWNER RULINGS 2 Dec (later): IT Services needs no address, say only India (pending IT-ADDR-FIX). The 139 mark is DEVANAGARI (१३९) on ALL sites (pending M139-ALL; games PRs 49/19/16 told to switch before release; dpdp, startup, itservices, hoa, voterlist, townhall, console need a release each).
OWNER RULING 2 Dec (final): 139 only in Devanagari (१३९), never Latin or any other language, a STATIC SYMBOL (no translation/language switching), on ALL products, E-MAILS and web pages (M139-ALL).
DONE 2 Dec: itservices 0.2.0 LIVE (PR6 merge 48434c1, deploy ab4db358, rollback 51fa2067): India only, Devanagari 139 on 11 pages + both mails, privacy test clock fix; 4 audits PASS (2 per head); GET-checked 10 pages. NEXT: owner Qs IT-0.2.1; apply the 139 rule to the game PRs/others (M139-ALL).
