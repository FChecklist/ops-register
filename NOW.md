# Now (read this first on every 30-minute tick)

## STATE 10 Dec 2026: startup.rajatsir.com 1.4.0 DEPLOYED
- Deployed audited head 067ecc4 to Pages project rajat-agarwal-startup-coach (production). Deployment b7ce5d11. Rollback id 73b301de-69d2-425d-bc92-53cf855d4ff2.
- Live check passed: checkout 410, booking refused without a verified e-mail, canonical startupcoach.rajatsir.com, 139 mark present.
- DNS done (10 Dec 2026): CNAME startupcoach.rajatsir.com -> rajat-agarwal-startup-coach.pages.dev (proxied, zone rajatsir.com). Pages custom domain attached. https://startupcoach.rajatsir.com serves 1.4.0; checkout 410; canonical startupcoach.
- Still open: mail secrets and Cloudflare Email Sending for rajatsir.com (mail stays off); retention job decision (stays off, notice says not yet automated); version.json status text still says 'awaiting audit and deploy' (fix in next release).


## STATE 10 Dec 2026: startup.rajatsir.com 1.4.0 built, NOT deployed
- Version 1.4.0, date 2026-12-10, change note: see the releases.csv row. Branch release/1.4.0-startupcoach-2026-12-10 at 909cd27 (FChecklist/rajatsir-site).
- Audits: round 5 audit A FAIL (1 major: retention job wording, owner decision pending), audit B PASS (2 majors fixed in 909cd27). Round 6 not run.
- Blocked on: owner decision on the booking-data retention job (switch RETENTION_LIVE on, or reword the notice); DNS and Pages attach for startupcoach.rajatsir.com; mail secrets (mail stays off).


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
