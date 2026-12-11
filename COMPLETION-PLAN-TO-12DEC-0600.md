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
