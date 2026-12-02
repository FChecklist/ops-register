# Checklist rework, 2 Dec 2026 (BOSS). Words: Built / Audited / Live / Proven. "Complete" = Proven only.

## A. The 13 points
| # | Point | Built | Audited | Live | Proven | What is left | Who |
|---|---|---|---|---|---|---|---|
| P1 | Console takes game and demo links | yes | yes | yes (console 0.4.3) | no | home links now say demo=<game>; walk one real journey | owner e-mail code |
| P2 | Lucky Draw free path via console | yes | yes | yes (1.5.5) | no | owner test: sign in, create, publish, join, draw | owner |
| P3 | Console public key on games | yes | yes | yes, all three answer capabilities | yes (GET) | none | done |
| P4 | Housie via console | yes | yes (2 audits) | yes (1.16.0) | no | real browser journey; Housie console limits list | owner / BOSS |
| P5 | Bingo via console | yes | yes (2 audits) | yes (1.7.0, no invitations) | no | owner sign-in confirms PUBLIC_ORIGIN | owner |
| P6 | Home and game sites lead to console | home yes; game-site bars building | home yes | home 2.5.0 live | no | game-site bars (housie 1.16.1, bingo 1.7.1, luckydraw 1.5.6) PR + 2 audits + deploy; bar source folder is not in git | BOSS (builder running) |
| P7 | Console payment screen | no | no | no | no | build; needs Rs 1 test, US$ test, owner yes before any switch. PAY_VIA_CONSOLE stays "0" | owner yes |
| P8 | PROJEXA private pages hidden | yes | yes | yes (0.2.2) | yes (GET) | two token routes still lack X-Robots-Tag | BOSS |
| P9 | DPDP real address | yes | yes | yes (0.2.1) | yes (GET) | dpdp-live-smoke 14/127 failing, site-health: probes expect apex; close PR2219 | BOSS |
| P10 | Voter list US wording and US$ | yes (PR33) | FAILED audit B (dates, time zone, leftovers); builder fixing | no | no | fix, re-audit x2, merge, deploy 0.27.0. US$ price unset: owner decision | BOSS; owner price |
| P11 | Meetings, elections, attendance live + DNS | no | no | no | no | subdomains do not answer (DNS + Pages projects); app still has old prices/India wording; invite-only | BOSS; owner sign-in test |
| P12 | Startup accepts Bangladesh numbers | yes | yes | yes (1.3.1) | no real booking | landline-0 and +880 edge; payment form Indian-only; old rollback id in runbook | BOSS; owner payment route |
| P13 | PROJEXA identity, privacy, terms | no | no | no | no | waits on owner: what the site sells | owner |

## B. Open follow-ups (grouped, from pending.csv; 113 OPEN rows, many are old INFO ticks)
1. Security and bridge (BOSS, console repo): role-invite mail uncapped in shared bridge (live in Housie 1.16.0 and Lucky Draw 1.5.5), null createdBy c:org fallback, payable/paid not flag-gated, ended-game hand-off, Lucky Draw one-game key works account-wide. Decision: switch invitations off in Housie/LD or fix once in the bridge.
2. Records: marketing-ledger VERSION-MAP done to 2 Dec; add voter-list 0.27.0, bars; live version.json wrong for voter-list 0.26.1 and townhall-site 0.4.0 (fix in next release); startup DEPLOY-RUNBOOK rollback line.
3. Townhall: payment key_hash visible in public repo (rotate = owner/ledger); app prices (Rs 499/1499, USD 5/15) differ from site (USD 19..99); apps invite-only.
4. Games small items: Housie ticket-reset on old games, 1.15.0 edge cases, bingo rupee/Diwali leftovers, console shared pack copy, test account expired date (CI red) = owner date.
5. SEO / search: game sites noindex by owner order (owner choice), llms.txt/sitemap gaps on several sites, no Cloudflare Web Analytics click.
6. Owner questions open: console sign-in test; Housie 3 questions; US$ price and "suggested" tiers; PROJEXA identity; Moneypenny/IT Services invoicing; SMS; startup Rs 1972 vs 19,999; carry over existing organizers.

## C. Order of work now
1. P10 fix + two re-audits + deploy. 2. P6 game-site bars (3 PRs, 2 audits each, deploy). 3. P11 DNS + app wording. 4. Bridge hardening decision. 5. Records. 6. FINAL-2dec.md before 12:00 IST.
Cannot be finished by BOSS alone (owner act): P2/P4/P5 proof sign-in codes, P7 switch-on, P13, US$ price, key rotation, Instagram account.
