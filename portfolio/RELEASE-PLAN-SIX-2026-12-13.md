# RELEASE PLAN FOR THE SIX PRODUCTS, 13 Dec 2026 (all sessions and all three devices)

Products: Games, Townhall Records, DPDP Veridian, Projexa, Startup RajatSir, Vastu Draw. Written at the owner's instruction: "I need release of all 6". It extends https://github.com/FChecklist/ops-register/blob/master/portfolio/PLAN-OF-ACTION-FOR-CHATGPT-REVIEW-2026-12-13.md (revision 2) and the priority files `projects/Pxx/NEXT_ACTIONS.md`; no new code, repo or system.

Plain statement of limits (so the plan is honest): the coordinator and the sessions can finish everything that is code, tests, audits, merging, deploys inside the approved gates and live GET checks. Releases that touch payments, secrets, DNS, Cloudflare settings, live database migrations, legal wording or a person signing in need the owner's click, listed once in section 4. The owner's time is the pacing item, estimated at about 2 to 3 hours in total. A release is "complete" only at level PROVEN (revision 2, section 4): Built, Audited, Live and Proven are separate.

## 1. What "release" means for each product today

| Product | Live now | Release target | Release candidate (exact) |
|---|---|---|---|
| Games | Lucky Draw 1.6.10, Bingo 1.8.12, Housie 1.17.15 | Housie 1.17.17 (caps PR 69, reload fix PR 71) and Bingo 1.8.13 (draft load fix, tolerance removal), proven on live | corporate-tambola PR 69 head c1d0ece3, PR 71; corporate-bingo follow-up PR |
| Townhall Records | site 0.8.5 (app NOT deployed) | App 0.3.9 live on its own host, database created and migrated, proven | townhall-records fix/townhall-089 (round 13 pending), merged with site branch fix/townhall-085 |
| DPDP Veridian | 0.2.9 (console sign-in off) | Console sign-in wiring merged and the Supabase function mark fix deployed; flag stays OFF until the owner supplies wording, recipient list and the connection secret; then ON | veridian-dpdp PR 43 (119d92ee), PR 44 (ebd97238); PR 36 and 38 functions |
| Projexa | 0.3.0 | Release list to be fixed by the P08 session (open PRs 469, 492, 500, 502, 506, 519); edge function v24 redeploy and app_versions migration | to be named by P08 this round |
| Startup RajatSir | 1.4.2 (legacy payment endpoints closed 410 on the release branch) | Merge PR 17 so master equals live; Razorpay key names removed from the Pages project; one real free booking proven | rajatsir-site PR 17 head 0ca3ceaf |
| Vastu Draw | 1.0.7 | Commercial release: relay deployed and bound, device rows run, evidence filed | vastu-draw main; owner pack projects/P10/OWNER_PACK_2026-12-13.md |

## 2. Who does what (sessions and devices)

| Who or what | Role in the six releases |
|---|---|
| Coordinator session (this laptop) | Runs the audit pairs (read-only agents on exact heads), merges after the gates, deploys with wrangler and the Supabase and Cloudflare tools inside owner approvals, reads live versions, records evidence in the registry. Works through GitHub API because the disk is nearly full |
| p05-games | Housie PR 71 and PR 69, Bingo draft fix, time zone storage, CSP nonce (steps P05-11 to P05-22) |
| p06-townhall-039 | Townhall app 0.3.9 rounds, then the branch reconcile with the site branch; p06-townhall-b: deploy plan, subdomain register |
| p07-dpdp-b | Sign-in wiring PRs, go-live plan, mark fix function PRs |
| p08-projexa | Release list, R-93 test, recount on the exact head |
| p09-rajatsir | PR 17 evidence, the 410 assertion follow-up, owner checklist |
| p10-vastu | Relay steps, evidence, device pack |
| owner-review | After Housie and Bingo fixes: the end-to-end console walk (GATE O-LIVE) with the owner signed in |
| p10-oneplus (OnePlus phone, adb) | Phone rows for Vastu (054, 059, 061, 062) and the Games phone layout steps, read-only; starts when the owner turns Tailscale off on the phone |
| Partner laptop | Heavy test runs when RAM is 1.5 GB or more (Townhall and Projexa full suites; CI already runs them), and Playwright laptop rows for Vastu (063 to 065, 1366x700, keyboard) if the owner approves the browser download |
| GitHub Actions (public repos, unlimited minutes) | CI on every head; no new workflow |

## 3. Order and gates (existing steps only)

1. Containment first: P09 SEC-1 (done on the release branch, PR 17 carries it to master), then SEC-2 to SEC-6 (owner items).
2. Games: finish Housie PR 69 and PR 71 (audits running on PR 69), Bingo draft fix; deploy under GATE O-LIVE; owner signs in once for the walk.
3. Townhall: round 13, final audit pair (DEC-PORT-007: a FAIL is never turned into a PASS), branch reconcile, database gate (rehearsal on a separate database, recovery decision, owner approval), deploy, GATE O-LIVE.
4. DPDP: re-audit PRs 43 and 44 (audits running), merge, keep the flag OFF.
5. RajatSir: PR 17 merge, then owner removes key names and does one free booking.
6. Projexa: release list, tests on the exact head, then owner approvals.
7. Vastu: relay and device rows.

Every deploy needs: CI green on the exact head, two audits PASS on it, the rollback id read first, my diff check, a live check after, registry rows (VERSIONS.csv, releases.csv, audits.csv), and for signed-in pages GATE O-LIVE.

## 4. The owner's list: one action each, in this order (about 2 to 3 hours in total)

| # | Action | Unlocks |
|---|---|---|
| 1 | Turn Tailscale off on the OnePlus (or use mobile data) | Vastu phone rows and Games phone checks |
| 2 | Sign in once in the Chrome window on this laptop when the walk session asks (Housie organizer) | GATE O-LIVE for Games |
| 3 | Townhall: answer "accept break-glass as the only console recovery" (yes or change); approve the public wording lines listed in the CHANGELOG | Townhall final audits and release |
| 4 | Townhall: create the Cloudflare D1 database and a restore point, set the secrets (PEPPER, MASTER_SECRET, SIGNING_KEY, INTERNAL_SECRET, SUPER_EMAIL, GRIEVANCE_NAME, GRIEVANCE_EMAIL, MAIL_FROM, mail key, pay variables, ALERT_URL, Turnstile keys), choose the app address | Migrations and deploy (I apply and deploy only after your go and the rehearsal) |
| 5 | DPDP: approve the sign-in wording, choose the recipient list source, set the connection string and hash secret in the dashboard | Flag ON |
| 6 | DPDP: approve the Supabase function deploys (PR 36 and 38) | The 139 mark fix live |
| 7 | Projexa: approve the edge function v24 redeploy, the role mapping, the app_versions migration | Projexa release |
| 8 | RajatSir: remove the Razorpay key names from the Pages project; do one free booking and say nothing else | Proven |
| 9 | Vastu: Cloudflare Pages binding RELAY (step 2) and approve the Worker deploy (step 1) | Relay live |
| 10 | Approve the Playwright browser download on the partner laptop (optional) | Vastu laptop rows by machine |

## 5. Estimate (labelled, not a promise)

Builder work for all six is about 1 to 3 days if the audit pairs pass without new defect classes; Townhall is the long pole (12 audit rounds so far). The owner list is about 2 to 3 hours. If the owner completes list items 1 to 10 within a day, all six can reach LIVE within 2 to 3 days and PROVEN where the walk is done. Items that depend on a person physically (compass at a door, a real booking, a real payment) stay open until done.
