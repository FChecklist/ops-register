# Priority matrix (12 Dec 2026)

Priority order is the owner's order (coordinator section 6 of the 24-hour brief: 1, 2, 3, 4, then 5 to 11, with 12 last). Release 1 (R1) is the target for 06:00 IST 12 Dec 2026 where the plan says so. Each line links to the product page.

| Priority | Product | R1 target (plan) | Critical open issue | Owner decision needed | Next step (builder) | Page |
|---|---|---|---|---|---|---|
| P01 | Daily marketing | not in R1 list | Three scheduled runs failed 10 Dec | Migration apply (live DB) | Find failure cause, send nothing | [P01](../projects/P01/PROJECT_PROFILE.md) |
| P02 | infisuite mail and Excel | not a product | No project code | Register code, mailbox spelling | Mail summary, drafts only | [P02](../projects/P02/PROJECT_PROFILE.md) |
| P03 | Partner Circle and API Hub | not in R1 list | Partner Circle not deployed | Register code | Check API Hub branch, re-run tests | [P03](../projects/P03/PROJECT_PROFILE.md) |
| P04 | Moneypenny, IT Services, Razorpay | R2 chain after first real payment | Payment switch state conflict; payment unproven | Owner payment (one real payment) | Read live switch state (GET) | [P04](../projects/P04/PROJECT_PROFILE.md) |
| P05 | Games | R1: five pages live, walked, payments OFF | Console test red; Terms mismatch; Home wording | Console a/b/c pick; Home wording | Bingo wording fix on branch; load test script | [P05](../projects/P05/PROJECT_PROFILE.md) |
| P06 | Townhall | R1: home, HOA, RWA, voter list, attendance | **Public payment key hash** | Owner rotates key | Rotation steps; full test run on 0.8.0 | [P06](../projects/P06/PROJECT_PROFILE.md) |
| P07 | DPDP | R1: site, failed tests fixed, wording | **0.2.3 source missing** | Public documents decision; DPA text | Find source; audit PR #4 | [P07](../projects/P07/PROJECT_PROFILE.md) |
| P08 | Projexa | R1: #507 fixed, two audits PASS | Edge v24 (PM gate missing); PAUSED conflict; app_versions missing | Edge redeploy; role mapping; PAUSED state | Sumeet rows 20 to 111; fix PR 509 CI | [P08](../projects/P08/PROJECT_PROFILE.md) |
| P09 | RajatSir startup | R1: free booking both addresses | Turnstile key; audits not recorded | Turnstile key; startup address | Live version read; audits and tests | [P09](../projects/P09/PROJECT_PROFILE.md) |
| P10 | Vastu Draw | R1: current app, device script run | Device tests owner-needed; count conflict | Device tests; licence; wording; price | Reconcile counts; regression tests | [P10](../projects/P10/PROJECT_PROFILE.md) |
| P11 | Jyotish and Lal Kitab | not one of the six; no release promised | Not live; hosting undecided | Hosting choice; licence | PR review 1 to 5; hosting options with cost | [P11](../projects/P11/PROJECT_PROFILE.md) |
| P12 | Moneypenny chats | not in R1 list | Live version unchecked | 18 owner items (list not in repo) | Live check (GET) | [P12](../projects/P12/PROJECT_PROFILE.md) |

Ranking rule for a tie: the item with money, security or data risk goes first (owner rule: no money, keys, DNS, live database writes, mail or deletions without owner yes).
