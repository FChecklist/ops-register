# HANDOFF S-D (priorities 10, 11) — updated 11 Dec 2026 08:50 IST

## Completed (verified on GitHub)
- ops-register #32 merged (reconciled plans and checklists; supersedes #24, #25, #27, #29, which were already merged).
- vastu-draw #7 merged (search-indexing note; CI pass).
- jyotish-engine #9 merged (0.1.0 VERSION, CHANGELOG, D1 schema draft not applied, disclaimer draft not published; CI pass).
- Vastu Draw 1.0.0 live, free (deployment e236be70-f07c-4ab3-bd84-0f7a01a1ec29; rollback e10acc43-7d15-48f0-93d1-cd1df09dc27a).
- Vastu Draw branch protection on main (owner approved in chat; checks: `test`; no force push, no deletion).
- jyotish-engine public history rewritten (owner approved); verified from a fresh clone.
- Purge request drafted at audit-reports/2026-12-11/S-D/purge-request-draft.md (not sent; coordinator sends).

## Decisions (and who decided)
- Vastu Draw licence: all rights reserved (owner). Price: free (owner). Governing law: India, New Delhi courts (owner). Contact: grievance officer, mobile only (owner).
- Lal Kitab licence: AGPL-3.0 kept, source public (owner). Version 0.1.0 for the engine, not released (S-D under owner delegation, 11 Dec).
- Search indexing for Vastu Draw: allowed (owner).
- Lal Kitab hosting: option A (server container for the Python engine) recommended; NOT chosen, NOT bought. Cloudflare Python Workers cannot run the Swiss Ephemeris packages (checked in Cloudflare docs).

## Next step
1. Owner: merge ops-register #33 (LALKTB 75 partial, rebuilt on master; counts VDRW 50 YES / LALKTB 24 YES). Nothing else pending in this branch.
2. Vastu Draw build (medium effort): add one regression test for a 0.13.1 fix (plan step 44), on a new branch and PR; check first that no open PR already does it.
3. jyotish-engine #2: conflicts with main; needs a rebase by its own session. Not S-D's branch; do not touch without asking.
4. Owner device test script: audit-reports/2026-12-11/S-D/device-test-script.md (plan steps 54–65, 69).

## Owner-needed (ask in chat; do not do)
Device tests; hosting cost confirmation (option A); D1 schema approval; disclaimer wording and India-only line; relay room limit; purge request sending (coordinator).

## Update 08:55 IST
Completed since 08:50: ops-register #33 rebuilt on master; VDRW step 44 mapping in ops-register #34 (2 of 6 fix areas covered by tests).
Next step: check whether import.js's altered-file check can run from node; else list as owner device test.
Owner-needed: merge #33 and #34; device tests; hosting cost; D1 schema; disclaimer wording; relay room limit.

## Update 09:10 IST
Checked the altered-file fix: browser-only (import.js); moved to owner device tests, not a node test.
Next: LALKTB 18 (record permission status for lalkitab_web_v1 from the third-party register).
Owner-needed: as in the 08:55 update.

## Update 09:25 IST
Done: LALKTB 18 (permission NOT CLEARED recorded) and 24 (by design). PR #33 branch updated (fa43ac8).
Re-check: nothing else is safe without a device, an owner yes, a live host, or a new registry file.
Next: wait for owner merges (#33, #34), then re-check.

## Update 10:00 IST
Done: REG-WORKLOG.csv (VDRW 7, LALKTB 11). One counts source now: ops-register PR #34 (supersedes #33).
Next: owner merges #34, then closes #33. Then re-check the open list.
Counts: VDRW 51 YES / 35 open / 14 owner; LALKTB 27 YES / 40 open / 33 owner.

## Update 10:50 IST
Done: phone steps 1–3 on OnePlus via adb (local build). #36 merged. D1 schema NOT applied (table name conflict; existing rules table; privacy rows in vc_person / owner_*).
Owner-needed: pick the D1 option; decide the privacy rows; hosting cost check before deploy; say which "yes" you mean.

## Update 10:46 IST
Done: VDRW 46 (palette test, vastu-draw PR #8; ops-register PR #38). H08 timestamp corrected to 10:46.
Next: check VDRW 45 (photo-per-place) readability from code.
Owner-needed: merge #8 and #38; D1 option; privacy rows; hosting cost; which "yes"; phone internet.

## Update 11:07 IST
No new safe step this hour: VDRW 45 (photo rule) needs a DOM harness. Candidate next: VDRW 49 if sync.js's join check can be isolated.
Owner-needed: as in 10:46 update.

## Update 11:50 IST
LALKTB 68 partial (IST fixed offset). Flag: personal.py HOME coordinates in a public repo (owner decision).
Next: re-check the list after owner decisions. Two candidates need a harness or a RAM grant (VDRW 45, LALKTB 66).
