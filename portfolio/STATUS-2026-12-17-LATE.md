# Status 17 Dec 2026, late (registry session): releases, audits and owner decisions

Records only. Earlier notes: portfolio/STATUS-2026-12-17-EVENING.md and portfolio/STATUS-2026-12-17-NIGHT.md. The facts come from the PM session of 17 Dec 2026. Anything the registry could not confirm is written as "unverified". Proven stays 0 of 7.

## Live (read back)

- **Housie 1.17.16 (P05).** PR 69 squash-merged as c91e05695abdf022a0250e86732120b2c0b907b6 (audited head 0a209fc29863712446e570df4bc0f2285ba3c5ef). Pages project corporate-tambola, deploy 380c5a64-62ec-4b0e-8d51-5d26e6b7a7a6 (deployed with `bun run pages:deploy` from a clean checkout). Rollback 78936a43-d75b-456b-8bb3-27f446a7a2ca (1.17.15, commit 601c23a). Live /version.json read back: 1.17.16, commit c91e05695abd, dirty false, releasedAtIST "17 Dec 2026, 22:15 IST".
  - What changed: per-network daily allowances for claims, vote and game-over reports; fail-closed 503 when the counters are closed; free demo cap now 10 (owner decision); owner demo links stay at default 100, max 250 (owner-only testing tool).
- **Vastu Draw 1.1.1 (P10).** PR 57 squash-merged as a687abf768843a5e5c8077d1c885385b8add3ce1 (audited head d803efc26c505405082ac9f4348c53e167f99201), tag v1.1.1. Cloudflare Pages deploy b9ef3d4d-9ec8-41fc-bdd4-493b2897fb83; rollback 34db243d-9cd4-46df-8aae-98c7286fb701 (1.1.0). check_live.py OK; /version.json app 1.1.1.
  - What changed: follow-ups from audits A7 and B7 of 1.1.0 (see the 1.1.1 entry in the product CHANGELOG). Sync stays off; the relay is not deployed.
  - No app_versions database: n/a (browser-only app).

## Merged to main, NOT released

- **Sumeet Vastu 0.2.12 (P13).** FChecklist/sumeet-vastu PR 3 squash-merged as 118f1657facab8abd873c220ee94643389dbc372. Final head e1e7b7907d95bbd2807496797bc85d731d8f9289 = audited head 95784caf24e8808426d4e7cdd0a56fa90a9b83e9 plus one test-only change to e2e/audit-a7.spec.js. GitHub CI green.
  - The preview https://preview.sumeet-vastu.pages.dev still serves 0.2.10 (commit 04283f4). Updating the preview to 0.2.12 is pending.
  - Production release waits until P05 to P10 are done (owner order).
  - Known limits (recorded): a junction-to-junction wall gap is silent but disclosed in step 3 (PM decision); /404 is a soft 200; an angled T-junction gives a false alarm.
- **Vastu relay (sync-relay/, Worker vastu-draw-sync).** PR 55 squash-merged as 6a29fc64e3c5ea6bfb76105c3479384fd92747eb (merged head 37a9f53ea16c8782fc1a7e6b0a874c9bfb7d64bc). The sync-relay tree (497ced497dd0bf58c59ffb8020da26268661d6c5) is identical to the audited commit ec233a80fb7f0480f52b493eb861899fec7bdde2. PR 54 was closed as superseded.
  - NOT deployed. App sync stays off (SYNC_ENABLED=false, app 1.1.1).
  - Deploy needs owner Cloudflare secrets TICKET_KEY (32 bytes or more) and ADMIN_KEY (names only here), then a separate app release with sync on and its own two audits.

## In flight, NOT merged

- **Vastu Draw 1.2.0 Astro layer (layer 2).** PR 58, head 25ec5c540d96cc0579a35be84b703699ba72ba4d. Audits VD-A9 FAIL (report ring labels are 4.9 px on a 360 px phone) and VD-B9 FAIL (DEPLOYS.md lacked the 1.1.1 row). The builder is fixing; two new audits are needed on the new head.
  - The sign table comes from the owner's Final Plan v1.7 (25 Nov 2026). It is not published. Research note: C:\ct\vd-research\notes-D-108-pada-astro-vastu.md (cite the path, do not copy).

## Audits recorded in audits.csv

| Product | Head | Auditors | Verdict |
|---|---|---|---|
| Vastu Draw 1.1.1 | d803efc | VD-A8, VD-B8 | PASS, PASS |
| Vastu Draw 1.2.0 (PR 58) | 25ec5c5 | VD-A9, VD-B9 | FAIL, FAIL |
| Housie 1.17.16 | 0a209fc | P05-A4, P05-B4 | PASS, PASS (B4 conditional on the owner's demo-link decision, confirmed in chat) |
| Housie earlier rounds | mixed | P05-A1, B1, A2, B2 | FAIL (heads unverified); P05-A3 PASS and P05-B3 FAIL on 52eec17 |
| Sumeet Vastu 0.2.12 | 95784ca | SUMV-A9, SUMV-B9 | PASS, PASS |
| Sumeet Vastu earlier rounds | mixed | A1 to B8 | all FAIL except A5 PASS (B5 FAIL); A7 has no verdict recorded |
| Vastu relay (merged) | ec233a8 | RELAY-A15, RELAY-B15 | PASS, PASS |
| Vastu relay earlier rounds | mixed | R6 to R12, RELAY-A13, RELAY-B14, RELAY-A14 | FAIL (R6 was already recorded on ec13853) |

Full SHAs, report paths and any unverified values are in audits.csv.

## Open issues

- **Vastu Draw:** the GitHub test workflow on merge commit a687abf FAILED at step "Unit tests". The cause is not established. The same code passed on the PR head, and later heads are green. Recorded as open.
- **Vastu Draw:** the DEPLOYS.md row for 1.1.1 was missing when it was deployed. Being added.
- **Housie:** alert on counted-route 503s; DEPLOYS.md row for 1.17.16 (product repo); check the live Pages variable ALLOW_UNKEYED_COUNTERS; app_versions database row (owner/db task, not done). Secret names only: DATA_KEY set, STRICT_KEYS set, VISIT_KEY not set.
- **Housie:** PR 71 (step 1 reload fix) was named as shipping with 1.17.16 in an older record. Status unverified; commit c91e056 is PR 69 only.
- **Relay Minors (RELAY-B15):** a 503 may still have committed a write; 15 s total body cap; README overstates the residual; Allow and Retry-After headers missing.

## Owner decisions (17 Dec 2026)

- Housie free demo cap is 10 (not 100).
- Owner demo and test links are for AI testing only, never for organizers. Housie, Bingo and Lucky Draw are fixed at 100. Townhall, DPDP, Vastu Draw, Rajat Sir and Projexa are fixed at 10 of each product's own unit (for example 10 rooms, people, projects, bookings or DPDP clients). Not yet verified that the non-game products have such a mechanism.
- Vastu relay: maximum 20 rooms in total.
- Parked (not decided): the 108-nakshatra-pada ring; the "345-15 Cancer at North" convention (conflicts with the owner's table).
- Vastu Draw privacy page still contains a personal e-mail address. Owner decision pending (the address is not recorded in the registry).
- Other owner items: Townhall key rotation, price, lawdata CSV, fallback address, GitHub secret for PR 2230, Resend sender.

## Portfolio Phase 1 estimates (PM estimates, not measured)

P05 85%, P06 60%, P07 55%, P08 55%, P09 90%, P10 85%, P13 85%. Phase 2 (commercial): 0 to 10% each. Proven: 0 of 7.

Reasons for the gap to 100%:
- The audit gate (two PASS on the exact head) caught real defects in every round.
- Builders fixed symptoms rather than the whole bug class until the class-wide approach was used.
- P06, P07 and P08 got less capacity because of the owner's release order (P05 to P10, then P13).
- Scope grew.
- Owner decisions and secrets are still pending.

## Process lessons

- Vastu Draw 1.1.1 was deployed while the GitHub unit-test CI on the merge commit was red, and without the DEPLOYS.md row. Both are being fixed.
- The CI-only e2e failure on Sumeet Vastu was a test timing issue: the test read state before the async IndexedDB clear had finished.
- Approvals relayed by peer sessions were refused by child sessions, so the PM session runs merges and deploys.
- GitHub was intermittently unreachable during the session.

## Records changed by this note

Registry (ops-register): VERSIONS.csv, version-history.csv, releases.csv (Housie row corrected; Vastu Draw 1.1.1 added), tests.csv, audits.csv, REG-WORKLOG.csv, pending.csv, checklists/CL-VDRW.csv (CL-VDRW-009, -081, -082), checklists/CL-HOUSIE.csv (CL-HOUSIE-04), checklists/CL-SUMV.csv (18 build points), checklists/CHECKLIST-VERSIONS.csv (three bumps), dossier/housie.md, dossier/vdrw.md, NOW.md (pointer), PROJECTS.json (pointer key), README.md (file row). Change numbers: Housie keeps CHG-CORP-20261214-69; Vastu Draw 1.1.1 has no change id in the sources (recorded as "PR 57, change id unverified").
