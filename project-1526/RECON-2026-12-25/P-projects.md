# Project completion report, 25 Dec 2026 (independent, read-only)

## Method and limits
- Code: snapshots in recon\code (shallow, default branches), plus gh api / gh pr (read-only) and public GETs on 25 Dec. No tests, builds or database reads were run here.
- Percentages are counts from a named list. Most checklists are dated 2-20 Dec and lag the code; that is stated per project.
- Private 21 Dec audit details were not available. "Not fixed" for those findings means no commit since 21 Dec touched the cited files.
- Across all seven: ops-register VERSIONS.csv lags live for PROJEXA and Townhall home, so it should not be used alone as the live version.

## P06 Townhall Records (townhall-records, voter-list)
**29%** (CL-TOWNHALL-100: 29 YES, 57 NO, 14 owner). Second view: CL-TOWNHALL 13 points = 2 Live, 2 Audited, 1 Built, 8 Open. Both lists are early December.

Done
- Home, hoa, rwa and strata sites live; home serves 0.8.5 (13 Dec), hoa site built up 1-3 Dec.
- voter-list 0.27.2 live (4 Dec, 139 mark); attendance 0.20.1 live (4 Dec); console and voter-list hosts answer 200.
- "I agree" tick box hidden in the app (PR 26, 11 Dec); test payments refused on the production host (PR 38, 19 Dec); OD-8 and OD-9 built (PR 39, 23 Dec, not deployed).

Not done
- The Townhall app (apps/api) is not deployed; payments are off; meetings and elections have no DNS.
- None of the 11 open audit findings TWN-02..11, 22 and 3 VTR findings is fixed in merged code (all 14 NOT_BUILT).
- voter-list Terms page is still headed "Draft". attendance home page shows no 139 mark.
- The live home 0.8.5 is not on the default branch (repo says 0.8.0); deploys are manual.
- Open PRs: townhall-records 29 (CI failing), 32, 36, 40 (held draft); voter-list 37 (draft).
- No journey is Proven.

Blocked on
- Owner: publish final terms; rotate the payment key hash noted as sitting in a public repo; where the app runs; approval of PR 39 reason lists; hold on PR 40.
- Builder: the audit fixes (need the private finding text), CI, full-suite run.
- Audit: independent PASS on each fix.

Plan
1. Fix TWN and VTR money/legal findings, one audited PR per repo.
2. Bring 0.8.5 into the default branch; close PR 29; decide 32.
3. Owner approves terms and rotates the key.
4. Deploy the app, then owner walks (voter list, attendance, sites).

## P07 DPDP Veridian (veridian-dpdp, compliance-tracker)
**69%** (DPDP-100 checked against code: 69 BUILT, 17 PARTLY, 13 NOT_BUILT, 1 CANNOT_CHECK; see DPDP100.csv). BUILT means merged or recorded as done, not Proven: 52 rows still need a live test.

Done
- 0.5.0 live 25 Dec: version.json and /api/status/health answer 0.5.0. releases.csv records migrations 0764-0797 applied (backup schema taken) and four functions redeployed.
- Points 1-18: invites and approval, contact types, seven groups, starter list, policy and officer screens, per-person answers, decisions, own history, data map (merged 24 Dec).
- New home page for CA, CS and auditors.

Not done
- No production walk-through (095), no back-fill (096, not written), no app_versions row (098). First Monday run is 28 Dec (097).
- Policy, public-page and four e-mail wordings not approved (035, 045, 069). Public client pages are off. Invite, decision and history e-mails are dry run.
- Points 19-37: owner text never supplied; PR 80 (draft) wrote its own list: 5 met, 11 partial, 3 missing.
- compliance-tracker: migration port is draft PR 2241 (not merged); head has 7 failing checks (includes DPDP site health); AUD-CTK-01/02 open.
- AUD-DPD-01, 02, 03, 05 not fixed (PR 79 says so). Payments and chat off.

Blocked on
- Owner: points 19-37, wording approvals, walk-through, deploy ownership (100), Monday watch.
- Builder: back-fill, CTK failures, DPD findings.
- Audit: audit of the released head ef000ba; private DPD finding text to the builder.

Plan
1. Before 28 Dec: confirm cron schedules and row counts read-only, save output.
2. Owner walk with one test client; watch the Monday run.
3. Record app_versions and audit the released head.
4. Settle points 19-37, then build the gaps.

## P08 PROJEXA (projexa)
**84%** of the pilot scope (Sumeet 111 requirements: 93 of 111 verified on 13 Dec, not re-run). **15%** on CL-PROJEXA (2 of 13 Live, dated 2-12 Dec). The two measure different things; a full commercial release is nearer the second.

Done
- 0.3.0 live 12 Dec (PR 507); refund wording merged 22 Dec (PR 526); OD-11 dropdowns merged 23 Dec (PR 527).
- Live projects.projexa-ai.com/version.json says 0.4.0, although its own note says "not deployed" and the registry says 0.3.0. Deploy record needs reconciling.
- CI on head 91388aa: 13 pass; only maintenance jobs fail.

Not done
- AUD-PRJ-04 (e-mail replies ignore roles) is fixed only in draft PR 528; merged code is unfixed.
- /terms, /privacy, /refund, /pricing redirect to login; only a DRAFT terms section on the landing page.
- No 139 mark on the login page; app_versions table missing (13 Dec note); 18 pilot rows unverified; journey not Proven.

Blocked on
- Owner: merge and deploy 528; seller, price and invoicing decisions; chat and payment yes; edge function redeploy; JWT setting (R-40).
- Builder: public legal pages, partial pilot rows.
- Audit: AUD-PRJ-03 recheck.

Plan
1. Audit and ship PR 528.
2. Reconcile the 0.4.0 record.
3. Publish legal pages after owner text.
4. Close remaining pilot rows, then walk the journey.

## P09 Rajat Sir / startup coaching (rajatsir-site, startup-coach-site)
**50%** (CL-RAJATSIR: 9 Live of 18; 1 Built, 4 Open, 4 Blocked; list dated up to 17 Dec, before 1.5.0-1.7.0).

Done
- 1.7.0 live 24 Dec: college seminar and founder home, booking topic dropdown, per-e-mail booking limit, /terms and /privacy (PRs 26-31). startupcoach.rajatsir.com 301s to startup.
- CI now runs on master.

Not done
- Booking confirmation mail off; payment closed; journey not Proven; chat not mounted.
- Razorpay payee sentence missing from live legal pages; /legal-position 404.
- README and retention-deletion claim still wrong (AUD-RJS-04, 05); RJS-01, 03, 06, 08 cannot be judged without the private text.
- Old startup-coach-site still holds old checkout code (do-not-deploy notice only); SCS-01, 03, 05 open.
- Open PRs 24 (superseded) and 29 (conflicting draft).

Blocked on
- Owner: Cloudflare sign-in for rajatsir.com mail; payment yes; grievance mailbox; approve the privacy sentence.
- Builder: rebase the useful part of PR 29; README; archive the old repo.
- Audit: RJS findings on 693ae85.

Plan
1. Merge payee sentence and retention wording.
2. Close PR 24; clean or archive startup-coach-site.
3. Owner enables mail, one live booking test.
4. Payment switch, then one paid test.

## P10 Vastu Draw (vastu-draw)
**84%** (CL-VDRW: 84 of 100 YES; list recounted 14-17 Dec, before 1.2.0-1.3.1).

Done
- 1.3.1 live 25 Dec (easy start, straighten, suggested walls, layered chakras, phones only); CI and live check recorded OK. /terms and /privacy pages live.
- AUD-VDR-01 README wording fixed (24 Dec).

Not done
- 16 rows: sync relay not deployed (sync off), two-device and OnePlus runs, owner compass checks, device evidence; one row closed by owner decision.
- Phone test of 1.3.1 by a person is not recorded; wall finding noted as needing improvement.
- The register has no report file for the PR 63 audit.

Blocked on
- Owner: real-device sync and compass tests; decide relay deploy.
- Builder: better wall finding; refresh the checklist to 1.3.1.
- Audit: file the 1.3.1 audit.

Plan
1. Re-score CL-VDRW against 1.3.1.
2. Owner phone and compass walk.
3. Decide sync: deploy and test, or drop from release scope.

## P13 Sumeet Vastu (sumeet-vastu)
**86%** (CL-SUMV: 19 of 22 YES; dated 20 Dec; several YES are "built, not Proven").

Done
- 0.3.1 first production release 24 Dec; https://sumeet-vastu.pages.dev answers 200. New screens, editable walls, two chakras, AUD-SUM-01 fixed (PR 5).

Not done
- Room and bathroom reading from the plan image (req 5, 6); objects (req 8, deferred).
- Phone test was on preview only; version.json on production says channel "preview".
- Home page shows no 139 mark in the fetched HTML.

Blocked on
- Owner: confirm manual room entry and the object deferral; 12-zone edge angles; a real-phone walk.
- Builder: channel field, mark, checklist refresh.
- Audit: file the PR 8 audit report.

Plan
1. Owner phone walk on production, including an iPhone portrait photo.
2. Two owner confirmations.
3. Fix the channel field and mark in one patch.

## Lucifer Tech (lucifer-site, read via gh api)
**No agreed list, so no percentage.** The only scoped release (1.0.0 new HOA site) is delivered.

Done
- 1.0.0 on 3 Dec (home, terms, privacy, accessibility, sitemap, robots, test; two audits PASS per NOW.md); 1.0.1 (139 mark) live 3-4 Dec.
- 25 Dec: /, /terms, /privacy, /pricing, /contact, /sitemap.xml, /robots.txt, /version.json answer 200 (no pricing.html or contact.html exists in the repo, so those two are probably fallbacks).
- No open PRs or issues.

Not done / unknown
- No checklist, dossier or product (HOA tools) plan found; no lead capture or analytics evidence checked.
- Lucifer marketing mail: last recorded bounce 22.7% against a target under 10%; the owner's 24 Dec instruction is to keep sending.

Blocked on
- Owner: say what "complete" means for Lucifer beyond the site.

Plan
1. Agree a short checklist (lead capture, analytics, SEO, content).
2. Score it, then build the gaps.
