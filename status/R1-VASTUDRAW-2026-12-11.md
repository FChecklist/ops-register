# R1 gap list — Vastu Draw (for the 14:00 IST 11 Dec gate)
Scope: R1 = current app working, honest wording, no payment, tested, versioned, recorded, live. No console, no accounts (owner decision "Yes, no console"). Evidence checked 11 Dec 2026 12:30 IST. Live version today: 1.0.0 (free).
Source rows: checklists/REL-VASTUDRAW-100-evidence.csv (status/S-D branch, commit 0abb3b8).

## A. Rows needed for R1 (console and account rows are N/A by the owner's decision)
| Step | Need for R1 | YES/NO | Evidence |
|---|---|---|---|
| 15 | Draw or upload main journey works end to end | NO (partial) | Phone steps 1–3 PASS on OnePlus (room R1, 4 walls, 48 sq ft). Steps 4–10 (photos, report, sync, compare) not run. |
| 19, 27, 35, 43, 51, 58 | Errors show a plain message and keep typed data | NO | Not tested. |
| 20, 28, 36, 44 | Automated test for the main journey | NO | node tests cover engine, compass, palette, sync alphabet; no journey test. |
| 59–61 | No Moneypenny, IT Services or Razorpay call or key | YES | git grep: none in app code. Planning files in project/ name the payment plan (not code). |
| 62, 63, 64 | No payment or credit promised; price matches; free launch confirmed | YES | No payment wording in pages; free (owner, 10 Dec); owner confirmed free in chat. |
| 65 | Terms linked on every page | NO | Linked from the home page footer only. Privacy and terms link back to home only. |
| 66 | Privacy page lists what is stored | YES | privacy.html: drawings on device, sync encrypted, 7-day erase, hosting, OCR in browser. |
| 67 | Retention decided and deletion job tested | NO | 7-day erase in sync-relay/worker.js; deletion not tested; owner confirmation of 7 days needed. |
| 69, 70 | No secret or personal data in repo or logs | YES (repo) / NOT CHECKED (logs) | Secret scan and personal-data scan 10 Dec: clean. Logs not checked. |
| 71 | 139 mark on every page and e-mail | NO | No "139" in index, privacy or terms. Owner rule: 139 mark required. |
| 72 | Grievance address shown and receiving mail | NO | Mobile number only; no mailbox. |
| 74 | Rate limit on open writes | NO | Sync relay has no per-IP rate limit (owner said "Not now"). |
| 75 | Test suite passes in CI on the release commit | YES | 52d9f67: CI runs 48598010685, 48598028557 pass (34 tests + version check). |
| 77 | No browser console errors on main pages | NO | Not checked. |
| 78 | Main pages load under 3 s on mobile data | NO | Not measured. |
| 79 | Keyboard and screen-reader basics on forms | NO | Not checked. |
| 81 | Second independent audit PASS on release commit | NO | Not done. Needs another session. |
| 82 | Audit findings fixed or accepted in writing | NO | Depends on 81. |
| 83 | Title, description, canonical, sitemap, robots | PARTIAL | Title and description set. No sitemap or robots file. Indexing allowed (owner). |
| 84 | Wrong address shows a proper not-found page | NO | Not checked. |
| 85–87 | Version, CHANGELOG, live version.json, registry rows | YES | 1.0.0 in VERSION, version.json, CHANGELOG; live 1.0.0; VERSIONS row fixed (ops #21). |
| 89 | Rollback id recorded before deploy | YES | e10acc43-7d15-48f0-93d1-cd1df09dc27a (DEPLOYS.md). |
| 90 | Rollback tried or command written | NO | Command not yet written in DEPLOYS.md for 1.0.0. |
| 91 | Owner approved the deploy in chat | NO for R1 | 1.0.0 approved 10 Dec. The R1 release needs a new approval. |
| 92 | Release branch merged to main | NO for R1 | Current main = 1.0.0. R1 changes not yet branched. |
| 93 | Every address answers 200 over HTTPS | YES (1.0.0) | /, /privacy, /terms = 200 on 11 Dec. Repeat after R1 deploy. |
| 94 | Error and uptime watch with a named person | NO | Not set up. |
| 96 | Short user guide for the main task | NO | Not written. |
| 98 | Open issues list to owner with priorities | NO | Not written as a list (status file only). |
| 99 | Handoff notes updated | YES | status/S-D.md and handoff/HANDOFF-S-D.md hourly. |
| 100 | Owner signs off released | NO | Owner, after R1. |

Count: 31 table rows covering 44 steps. By row: YES 9, PARTIAL 1, NO 21.

## B. Non-owner work I can do before 18:00 (branch and PR; no merge)
1. Terms and privacy links on every page (row 65).
2. Sitemap and robots.txt, and the not-found page check (rows 83, 84).
3. Short user guide and open-issues list (rows 96, 98).
4. Run the main journey on the phone (steps 4–10) and write results (row 15).
5. Check the console errors and mobile load time (rows 77, 78) if the browser check is allowed.

## C. Owner items (one list)
1. The 139 mark: confirm it is required on this product, then I add it to every page (row 71).
2. Grievance mailbox: create one, or keep the mobile contact (row 72).
3. Retention: confirm 7 days and approve the deletion test (row 67).
4. Rate limit on the sync relay: approve the per-IP limit now, or accept the risk for R1 (row 74).
5. Second audit: name the independent audit session (row 81).
6. Monitoring: name the person who checks errors for 7 days (row 94).
7. R1 deploy and merge approval, once the fixes are on branches (rows 91, 92).
8. Sign-off after R1 (row 100).
9. Device test script run on your phone and laptop: audit-reports/2026-12-11/S-D/device-test-script.md.

## D. Device test script
audit-reports/2026-12-11/S-D/device-test-script.md (steps 4–11 remain; phone steps 1–3 done today).

No merge or deploy has been done for R1. Waiting for your yes at the gates.
