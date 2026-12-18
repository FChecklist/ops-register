# REPLY RECORD P06-001 from Gemini (build version not shown)

Saved by the project manager at 2026-12-18 05:17 UTC (GitHub UTC). The owner pasted the reply into chat. This is a SUMMARY, not the verbatim text. AI-stated times: issue time copied 2026-12-18 04:58 UTC, reply 05:03 UTC (unverified). A reply is a lead, not a gate.

Result: USEFUL BUT FROM THE REGISTRY ONLY. Gemini read the P06 registry files and the live home version.json. It could not open the townhall-records source files, VERSIONS/tests/audits/PROJECTS or the live pages, so it made no code finding (F15 says so). Its F06, F08, F09 and F10 are marked as read from the registry, not from the source.

## My check
- CONFIRMED (F02 price maths): NEXT_ACTIONS.md line 79 lists Elections list Rs 6,210 (= USD 69 at 1 USD = 90 INR) and Meetings list Rs 3,510 (= USD 39). The 17 Dec decision pack says the Elections page shows USD 59. So the rupee list price and the dollar page disagree for Elections (USD 59 vs 69). The owner must say which is right. Meetings agrees (USD 39).
- NOT YET CHECKED: all other findings (they restate registry notes).

## Findings (Gemini's ids)
- F01 Critical: three conflicting price stories (version.json 0.8.5 packs vs app USD 19 per meeting/election vs the app's pricing.ts USD 5 / 15).
- F02 Major: Elections list price USD 59 vs Rs 6,210 (see check above).
- F03 Major: stale status files (CURRENT_STATUS says site 0.8.0 and suite NOT RUN; live is 0.8.5); branches fix/townhall-085 and fix/townhall-089 diverged; the masking branch ci/townhall-suite-e0522e8 shows 1,414 pass and 1 fail.
- F04 Major: apps/api and the cron worker are not deployed, so masking, retention erasure and the 139 mark in mail are not running for real users.
- F05 Critical: public key hash in a public repo, rotation is owner-only, steps not yet written.
- F06 Critical (registry): officials' full names leak on 11 unauthenticated paths per audit A-e0522e8.
- F07 Major: the organizer cannot see the full names they typed (Team tab masked).
- F08 Major: docLast4 stored and not disclosed on the privacy page.
- F09 Major: retention policy contradicts itself (open decision vs 365-day default in undeployed code).
- F10 Major: 139 mark missing on the live attendance page and in outbound mail (PR 35).
- F11 Critical: Terms link missing and consent box hidden and pre-ticked (K7, owner-accepted under DEC-P06-006; lawyer review needed).
- F12 Minor: release.json says stage live before deploy. F13 Minor: old USD 5 / 15 labels in payment SQL.
- F14 Major: end-to-end flows not run in a browser or worker. F15 Major GUESS: UI flows (double submit, reload, two tabs, offline) unchecked because code was not opened.
Simplicity: Home/Pricing FAIL; Organizer sign-in FAIL; Team tab FAIL; Public event page FAIL; Attendance FAIL; Outbound email FAIL; Meetings and Elections deferred.
Owner decisions asked: one price table (and Elections USD 59 or 69); key rotation; free-text fields; docLast4; retention period and wording (lawyer); official-name design; plain-text 139 mail rule; branch merge, uptime owner and deploy inputs.
Not opened: townhall-records source, VERSIONS/tests/audits/PROJECTS, live interactive pages.

## PM next steps
The P06-002 prompt (self-contained, raw code links) lets Gemini read code. Put the price conflict (F01, F02) on the owner list. Verify F06 and F10 in the branches.
