# Six-product progress report for independent review (14 Dec 2026, evening IST)

Written by the release coordinator (Claude). Read-only reviewers: please check every claim against the repositories named; nothing here is proof. Rule of the programme: a product is PROVEN only with an exact-SHA CI run, two independent audit PASS reports, a deployment id, a rollback id, a live check and a customer journey; today ZERO of six are PROVEN, and nothing was deployed today.

CORRECTIONS 14 Dec late (second ChatGPT review, portfolio/CHATGPT-REVIEW-2-EVALUATION-2026-12-14.md): the headline is now the four states (Built, Audited, Live, Proven) and checklist counts; percentages below are my judgement only, with no rubric, and must not be used as evidence. Proven 0 of 6. Deployments 14 Dec: 0.

How the percentages are made: completion % = distance to a safe commercial release, my judgement, using checklist closure as one input and discounting for open audits, owner decisions, privacy or security findings and unproven journeys. They are estimates, not audit scores. Confidence is stated.

Owner decisions of 14 Dec (DEC-PORT-016 to 020, operations/DECISION_REGISTER.md): Townhall consent box stays hidden and pre-ticked; Townhall retention forever (automatic erasure off); DPDP exception EXC-003 accepted; Projexa release confirmed (Vercel project stays paused until the owner unpauses it); RajatSir is a simple website with no product (Proof Forge parked); no 'company email' wording anywhere, gmail accepted; English is the default language of all six; strict disk cleanup order. Earlier ChatGPT audit evaluated in portfolio/CHATGPT-SIX-AUDIT-EVALUATION-2026-12-14.md.

## 1. Summary table
| Product | Completion (distance to safe release) | Confidence | Live now | Biggest blocker |
|---|---|---|---|---|
| Games (Home, Console, Housie, Bingo, Lucky Draw) | 65% | medium | Home 2.6.6, Console 0.4.17, Housie 1.17.15, Bingo 1.8.12, Lucky Draw 1.6.10 (read live 14 Dec) | Housie PR 69 and PR 71 failed audits and are being fixed; Cloudflare deploy and rollback ids unverified; signed-in live journey not run |
| Townhall Records (app 0.3.9) | 45% | medium | Marketing site only; app 0.3.9 not deployed | Release candidate dedec344 is CI-green but failed several audit rounds on erasure TEXT; one new code path (flat erase) unaudited; owner decisions open |
| DPDP Veridian | 55% | medium | 0.2.9 live (compliance-tracker); new sign-in in veridian-dpdp merged but flag OFF, not live | New sign-in not wired to production; migration and owner steps; release audit B FAIL accepted as EXC-003 |
| Projexa | 60% | medium-low | Marketing site only; app paused (Vercel) | PR 492 (test-only plus one guide) failed two audits; fixes pushed, CI still failing one check; backend items owner-only |
| Startup RajatSir | 70% | medium | 1.4.2 live (simple site, legacy payment endpoints answer 410) | Removal-of-payment-text PR 20 CI failing; owner wording approval; free booking decision B-28 |
| Vastu Draw | 78% | high | 1.0.8 live, offline mode | Laptop part of row 054 and some device checks; sync stays OFF; old number in git history (owner) |

## 2. Per product: done, pending and why, plan, boolean action list

### 2.1 GAMES (repos: corporate-home, corporate-console, corporate-tambola (Housie), corporate-bingo, corporate-luckydraw)
Done: live versions above match the registry status (read from live version.json 14 Dec). Housie mail-log masking (PR 72) and Bingo CHANGELOG fix (PR 35) merged. English default confirmed for Home, Housie, Console; Bingo and Lucky Draw declare lang en.
Pending and why:
- Housie PR 69 (per-network daily write limits; head 665f48ff): two audits FAILED on 4d4de8e8 (counter rows never purged, release text and numbers not matching code, shared-address risk, per-ticket bound bypass by @1/@2 keys). Builder fixed them; typecheck green, each-file failing on the latest head (to be read).
- Housie PR 71 (setup step 1 restore after reload; head 6452ff89 diagnostic): audits AT1 FAIL, AT2 PASS with conditions, AX1 FAIL on test strength; a real bug (untrimmed occasion name) fixed; one test (typed time zone kept after a late restore) fails and the cause is not yet found.
- Registry records stale: VERSIONS.csv still has the 6 Dec rows; Cloudflare deploy and rollback ids mostly 'unverified'.
- Not done: signed-in save and reload live journey (owner), real payments stay OFF.
Plan and timeline (working days from 15 Dec): D1 fix each-file failures on PR 69 and the zone-test cause on PR 71, new heads green; D1 to D2 two fresh independent audits per PR; D2 to D3 fix findings (bounded: at most 2 more rounds); D3 merge both, ONE deploy of 1.17.16 only with owner go-ahead and deploy and rollback ids recorded; D3 registry rows (VERSIONS, releases, version-history); D4 owner runs the signed-in journey.
Boolean action plan:
- [ ] PR 69 (head 8e0067802dd470fbed39081413b7d5f0b18d2935) each-file green: typecheck success, each-file still running when read 14 Dec (not failed; an earlier failure was on an older head and was fixed)
- [ ] PR 71 (head df8b6416fd394d5adf19dd2d8f5cec32a6691f0a) each-file green: typecheck success, each-file still running (earlier failure fixed: zone box now matches form state after redraw)
- [ ] PR 69 two audit PASS (false)
- [ ] PR 71 two audit PASS (false)
- [ ] 1.17.16 merged and deployed with ids recorded (false; owner go-ahead needed)
- [ ] VERSIONS, releases, version-history reconciled for all five live games (false)
- [ ] Owner signed-in journey on live (false)

### 2.2 TOWNHALL RECORDS (repo townhall-records, app 0.3.9)
Done: branch townhall-089-retention-copy head dedec3444471a33ed6b840754ce2480056b068d2, Full suite and Typecheck success (run 49267623420). Includes secret-ballot protections (weighted secret ballots refused, small-cell floor), signed log, verifier bundle (byte-identical test), phone and e-mail scanner (best-effort backstop, recorded gaps), crypto-shred, retention sweep OFF by default (retention forever by owner decision), English default language, one short erasure statement, flat erase clears the handshake name and token, handshake guard after a shred, Recreate copy-contacts unticked, terms 2026-12-14.4 (tamper-evident wording).
Pending and why:
- Audit history: pair on 7dabae9d FAIL; delta pairs on f2b46e37, 1608f402, 0daf6e27 all FAIL, each on erasure or retention TEXT that did not match the code (no Critical, no data exposure found); dedec344 NOT audited.
- Owner decisions: one last independent check or accept with exceptions; Release 1 scope (payments, free-text publication of names, elections, public voter list could be cut); public contact number; flat weights appear in the public roll log even when weighting is off.
- Accepted exceptions (owner): hidden pre-ticked consent box (the audits' view: not a clear affirmative act under GDPR Art. 7 and DPDP s.6; owner accepted the risk); retention forever; scanner gaps best-effort (docs/KNOWN_ISSUES.md, expiry 2027-03-31); email_idx keyed hash cannot be removed (append-only table, needs a migration).
- Deploy plan needs the owner: migrations 0001 to 0011 forward-only, roll_documents must be empty before 0011.
Plan and timeline: D1 owner chooses (check or accept); D1 to D2 one audit pair on dedec344 if chosen; D2 to D3 fix findings (final round); D3 owner approves the exact deployment plan and migration; D4 deploy only with owner go-ahead; D5 live checks. If the pair fails only on narrow text points, the owner chooses cut, exception or external review (DEC-PORT-015).
Boolean action plan:
- [x] Release candidate green in CI on exact SHA (dedec344)
- [ ] Independent audit pair PASS on the final head (false)
- [ ] Owner decision on Release 1 scope and public contact number (false)
- [ ] Owner decision on flat weights shown in public roll log when weighting is off (false)
- [ ] Owner accepts exceptions list in writing (false; consent and retention are already decided in DEC-PORT-016, this item is the audit exceptions only)
- [ ] Independent privacy/legal review of hidden pre-ticked consent and indefinite retention before real residents' data is processed (owner decision stands; reviewer advice recorded, owner to choose; false)
- [ ] Migration rehearsal on a separate database (false)
- [ ] Owner-approved deploy plan (false)
- [ ] Deployed, live check, deploy and rollback ids recorded (false)

### 2.3 DPDP VERIDIAN (repos veridian-dpdp, compliance-tracker)
Done: 0.2.9 live; new sign-in implementation in veridian-dpdp (PR 44, 47 merged; flag OFF). 14 Dec: PR 48 (operator mailbox moved to a secret), 49 and 50 (email wording, privacy page line 57) merged; EXC-003 (release audit B FAIL on Q4 and Q5) accepted by the owner; step 81 reopened in the records.
Pending and why: new sign-in is a copy in veridian-dpdp, not the live deployment source; database driver and live wiring incomplete; migration 0003; approved sign-in e-mail wording; sender configuration; owner approval. Owner-only steps: wrangler secret put FALLBACK_FORWARD_TO; deploy dpdp-ai-link edge function after the copy change; name a role mailbox.
Plan and timeline: D1 owner does the two secrets and deploy steps; D2 to D3 wire the driver on a non-production database with the flag OFF; D3 to D4 two independent audits on the release head; D5 owner approves enabling the flag; D5 live check.
Boolean action plan:
- [x] PR 44, 47 to 50 merged, flag OFF
- [x] EXC-003 owner decision recorded
- [ ] English-default check on DPDP pages (false, not yet done)
- [ ] Role mailbox named (owner) (false)
- [ ] FALLBACK_FORWARD_TO secret set (owner) (false)
- [ ] dpdp-ai-link deployed (owner) (false)
- [ ] Database driver and migration 0003 on a test database (false)
- [ ] Two independent audits PASS on the release head (false)
- [ ] Owner approves enabling sign-in; live journey check (false)

### 2.4 PROJEXA (repos projexa, compliance-tracker; Vercel project paused)
Done: release confirmed by the owner 14 Dec; marketing site live; requirement register 93 of 111 on record; PR 492 (guided live-rerun test harness plus one small production guide for 'Only N on hand') opened.
Pending and why: PR 492 failed both audits on 79f620fd: the write guard did not cover every write path, guided specs sent real e-mail, base URL check was circular, whole-file line-ending churn, wrong run commands, rerun-evidence claims unproven. Builder pushed 88443924 fixing path, lint and fixture issues; Offline e2e still failing (a font-loading failure that also occurs on main in some runs). Backend items owner-only (edge function v24 redeploy, app_versions migration, R-A1 and R-A2 rotations); Vercel unpause is the owner's action.
Plan and timeline: D1 all required checks green on exact head; D1 to D2 two fresh audits; D3 merge; then PRs 502, 469, 506 rebased; owner steps D4; deploy only after the owner unpauses and approves.
Boolean action plan:
- [x] PR 492 required checks green on head 8844392468457540e59dcd8e30ebf2f7493e49d7 (required: Lint, Type Check, Test, Build, Secret Scanning; read from branch protection 14 Dec). Separate warning: Offline e2e (not required) failed.
- [ ] Guided specs G1 to G4 actually run live with evidence and test-data cleanup (false; PR text says they were not run)
- [ ] PR 492 two audits PASS (false)
- [ ] Guarded fixture covers every guided spec by construction (in the head, unaudited)
- [ ] Real e-mail sends skipped unless E2E_ALLOW_REAL_SEND=1 (in the head, unaudited)
- [ ] Owner unpauses Vercel and approves backend steps (false)
- [ ] Live deploy and journey check (false)

### 2.5 STARTUP RAJATSIR (repos rajatsir-site, startup-coach-site)
Done: 1.4.2 live (simple site; legacy payment endpoints answer 410); PR 19 (email example), startup-coach-site PR 3 (README personal contact) merged; owner decided: no product, Proof Forge parked.
Pending and why: rajatsir-site PR 20 (head e3b7d94) removes price, fee, GST, Razorpay and payment text and the dormant checkout code, renumbers the terms; CI build failing on the head; owner must approve the removed wording before it is published; free booking form (collects day, slot, name, mobile, verified e-mail; stored in D1; mail only when BOOKING_MAIL_LIVE=1, off) needs the owner's decision B-28; three Razorpay secret names in the Pages dashboard (B-23, owner).
Plan and timeline: D1 green CI; D1 to D2 one audit pair; D2 owner approves wording; D3 deploy 1.4.3 with ids; D3 live check of all pages (no price, no payment text).
Boolean action plan:
- [ ] PR 20 CI green on exact head (false)
- [ ] PR 20 two audits PASS (false)
- [ ] Owner approves removed wording B-25, B-26, B-27 (false; PR 20 says "do not merge until the owner approves"; its "no price, fee, GST, payment path" line goes beyond the recorded owner words "simple website, no product" and is being reworded)
- [ ] B-16 booking privacy sentence approved; 365-day deletion job stays off (false)
- [ ] B-23 three unused Razorpay names removed from Pages project (owner) (false)
- [ ] B-24 owner runs one real free booking (false)
- [ ] B-29 owner accepts that copy changes go live only through the gate (false)
- [ ] Owner decides free booking form B-28 (false)
- [ ] Deploy 1.4.3 and live check (false)

### 2.6 VASTU DRAW (repo vastu-draw)
Done: 1.0.8 live and read (version.json); checklist CL-VDRW recounted from the CSV: 84 of 100 YES, 16 NO (9 owner-blocked, 7 open); rows 054 NO, 059 YES with evidence; audit reports Q, R2, G, H recorded (agent ids not recorded; reports written from relayed verdicts, said in each file); sync relay deployed but NOT enabled (Pages binding absent), stays OFF.
Pending and why: laptop part of row 054; Compare, photo upload, compass and further device checks; sync controls (global rate limits and cost controls) before any enabling; old mobile number in git history (decided: DEC-OWN-011; was: owner decides leave or rewrite); DPDP and Vastu English-default check not yet done.
Plan and timeline: D1 English-default check; D2 owner or partner laptop run of row 054; D3 record rows; sync remains OFF in Release 1 (recommended offline-only).
Boolean action plan:
- [x] Live 1.0.8 verified
- [x] Checklist recount computed from the CSV
- [ ] Row 054 laptop part run (owner or partner) (false)
- [ ] Remaining 16 NO rows: 041 (closed by owner decision, label says not counted but it is in the 16), 044 (partial), 051 and 055 (relay ciphertext, two-session), 054 (laptop part), 058, 060 to 062, 066 to 070, 084 and 085 (relay not live)
- [x] Old number in git history: RESOLVED by DEC-OWN-011 (repo private, no history rewrite)
- [ ] English-default check on Vastu Draw (false)
- [ ] Exact-SHA audit pair on deployed 1.0.8 head 3acfc722 (false; audits Q/R2 were on PR 49/50 heads, G/H failed the relay deploy; agent ids not recorded)
- [ ] Owner confirms Release 1 is offline-only (false)

## 3. Cross-cutting
- Laptop: disk was full (0.3 GB free), now about 13 GB free after the cleanup under the owner's strict order (manifest C:\ct\_coord\cleanup\manifest-2026-12-14.csv); RAM tools closed; seven finished sessions archived.
- Process: audits are read-only Haiku auditors reading with gh api; their findings are claims to verify. Several audit rounds failed on the same class (itemised erasure text); method changed (DEC-PORT-019).
- Daily Marketing: sending OFF; opt-out footer and contact basis are owner decisions.
- Known weaknesses of this report: estimates of completion are judgement; audits by small models have shown false positives and missed items; no product has the full evidence set.

## 4. Owner queue (everything that cannot be done without the owner)
Townhall: audit-or-accept choice, Release 1 scope, public contact number, flat weights in public log, deploy and migration approval. DPDP: FALLBACK_FORWARD_TO, dpdp-ai-link deploy, role mailbox, enabling the flag. Projexa: Vercel unpause, edge function and migration steps, rotations. RajatSir: wording approval, B-28, B-23. Vastu: row 054 laptop run, old number in history, offline-only decision. Games: deploy go-ahead, signed-in journey. Daily Marketing: opt-out footer and contact basis. Visibility of domain-registry and corporate-internal-notes. Which two products launch first. The 14.2 GB transcript archive go-ahead.

## 5. Links to evidence
operations/DECISION_REGISTER.md, portfolio/STATUS-2026-12-14-EVENING.md, portfolio/STATUS-2026-12-14-LATE.md, portfolio/CHATGPT-SIX-AUDIT-EVALUATION-2026-12-14.md, operations/PROGRESS-LOG-30MIN.md, checklists/INDEX.md, VERSIONS.csv, releases.csv, audits.csv. Open PRs: corporate-tambola 69 and 71, projexa 492, rajatsir-site 20. Townhall branch townhall-089-retention-copy.
