# Owner pack, 13 Dec 2026: device rows and relay steps

Project: Vastu Draw (VDRW), P10. Purpose: finish the 13 owner-only checklist rows in one sitting, and give the five relay steps.

Live site: https://vastu-draw.pages.dev (header should show v1.0.7; checked 12 Dec 2026).
Rule: write what you saw. Do not guess. If something does not work, write "fail" and what happened. Do not put phone numbers, names or addresses in any evidence.

## Part A: Device rows (one sitting, about 45 minutes)

Before you start
- [ ] Open https://vastu-draw.pages.dev on the phone. Check the header says v1.0.7.
- [ ] Open the same address on the laptop. Check the header says v1.0.7.
- [ ] If the header says anything else, stop and write it down. Tell the coordinator.

Each row has an evidence file. Fill it in with: date, device, "pass" or "fail", and one line per check. Evidence file = the path shown.

### Phone (OnePlus)

- [ ] **Row 059: ten steps at 360 px width.** Turn the phone to portrait, make the browser width about 360 px. Go through these ten steps in order: Details, Trace walls, Rooms & openings, Place & edit, Centre, Chakra & North, Entrances, Area chart, Photos, Report. For each step: can you read the panel and press its buttons? Write pass or fail per step.
  Evidence: audit-reports/2026-12-13/device/ROW-059.md

- [ ] **Row 061: compare on the phone.** Compare is in the stage row, not a menu. The stage row (Before, "+ Suggested", After) shows only from step 4 onward, and only after you place at least one object (or add a colour mark). So: go to step 4 "Place & edit", place one object, then tap "+ Suggested" in the stage row, then tap "⇄ Compare". Check it opens, the Before and Suggested views show, and you can close it.
  Evidence: audit-reports/2026-12-13/device/ROW-061.md

- [ ] **Row 062: photo list with about 200 photos.** Add about 200 photos to one room (the same photo more than once is fine). Scroll the list to the end and back. Check it loads and does not freeze.
  Evidence: audit-reports/2026-12-13/device/ROW-062.md

- [ ] **Row 060: sync from phone to live.** Sync is shown as "Sync is not available yet" in 1.0.x. Write exactly what the sync panel says. Do not try to fix it. This row stays NO until the relay is live (see Part B).
  Evidence: audit-reports/2026-12-13/device/ROW-060.md

- [ ] **Row 068 (phone part): compass reading.** Use the compass step in the app (see row 067 below). Then open a phone compass app. Write both numbers in the evidence file, and the difference.
  Evidence: audit-reports/2026-12-13/device/ROW-068.md

### Laptop (1366 x 700)

- [ ] **Row 063: ten steps at 1366 x 700.** Same ten steps as Row 059, on the laptop window at about 1366 x 700. Write pass or fail per step.
  Evidence: audit-reports/2026-12-13/device/ROW-063.md

- [ ] **Row 064: keyboard keys.** Test these and write what happened for each: Left arrow, Right arrow, R, Delete, Ctrl+Z.
  Evidence: audit-reports/2026-12-13/device/ROW-064.md

- [ ] **Row 065: Delete is ignored behind Compare and Sync.** Open Compare. Press Delete. Check nothing was deleted. Close Compare. Open the Sync panel (it shows "not available"). Press Delete. Check nothing was deleted. Write what you saw.
  Evidence: audit-reports/2026-12-13/device/ROW-065.md

- [ ] **Row 054: ten-step drawing flow, live, on laptop and phone.** The same ten steps as Row 059 and Row 063, both devices. Save one line per device: "live 1.0.7, all ten steps pass" or the steps that failed.
  Evidence: audit-reports/2026-12-13/device/ROW-054.md

### Compass (both at a real main door)

- [ ] **Row 067: compass at a real main door.** Stand at the real main door of the building. Use the app's compass step. Take 3 readings going in and 3 going out. Write all six numbers (0 to 360). Do not include the address.
  Evidence: audit-reports/2026-12-13/device/ROW-067.md

- [ ] **Row 068 (main part): compare with a phone compass app.** Use the same door. Compare the app result with the phone compass app. Write the difference for each reading.
  Evidence: audit-reports/2026-12-13/device/ROW-068.md (the phone part is above; both go in the same file)

### Rows that need the owner to decide (write what you see, do not decide)

- [ ] **Row 066: sync between the laptop and the phone.** Needs the relay (Part B). Write "not available" if the panel says so. Do not test.
  Evidence: audit-reports/2026-12-13/device/ROW-066.md

### Recording bugs (rows 069 and 070)

- [ ] **Row 069: save the evidence.** Each file above is the saved evidence. Do not add screenshots unless asked.
- [ ] **Row 070: bugs.** For each bug you find, write one line in the evidence file of the row where it happened. The builder adds a bug ID to pending.csv. Do not edit pending.csv yourself.

### Send back

- [ ] Fill in every file above. Send the text of the files (or the file folder) to the coordinator in one message. Say "device rows done" and list any row you could not finish and why.

## Part B: Relay steps (owner only, Cloudflare)

These make the sync rows (051, 055, 066, 083, 084, 085) possible. They are Cloudflare settings changes, so only the owner does them. Do not skip the rollback record in step 0.

- [ ] **Step 0: record the current version (rollback).** Cloudflare dashboard, Workers and Pages, vastu-draw-sync, Deployments or Versions. Copy the id of the current version and write it down before you deploy. Or, logged in with wrangler, in the sync-relay folder: `wrangler deployments list`. Write the id down.

- [x] **Step 1: deploy the Worker. DONE 13 Dec 2026** (rollback 288f25b5-5519-4134-8bb5-dc29bbf03bad; new version 81421919-ac97-4d6d-bd5b-9e22cd7bdee1; see audit-reports/2026-12-13/relay-step1-deploy.txt). In the sync-relay folder of the vastu-draw repo: `wrangler deploy`. The Worker name is vastu-draw-sync (wrangler.toml). Write the new version id it prints.

- [ ] **Step 2 (OWNER CLICK, not done): bind the Worker to the Pages site.** Exact clicks: Cloudflare dashboard > Workers & Pages > Pages project **vastu-draw** > Settings > Functions > Service bindings > Add binding: variable name **RELAY**, service **vastu-draw-sync**. Save. Tell the coordinator when it is saved. Cloudflare dashboard, Workers and Pages, the Pages project vastu-draw, Settings, Functions, Service bindings. Add a binding named RELAY that points to the Worker vastu-draw-sync. Save.

- [ ] **Step 3: deploy the Pages site with the relay function.** Deploy from a clean checkout of the agreed commit, with sync-relay/pages/functions included. The coordinator normally does the upload. Tell the coordinator which commit.

- [ ] **Step 4: check the relay answers.** Run this in a terminal (any result other than 404 is a pass):

```powershell
curl.exe -s -o NUL -w "%{http_code}" https://vastu-draw.pages.dev/r/abcdef0123456789abcdef0123456789
```

- [ ] **Step 5: tell the builder.** Message the coordinator that the relay is up, with the Worker version id from step 1. The builder then runs the five relay checks read-only and saves the reports.

## Part C: Facts for the owner (no action)

- Live version: 1.0.7 (deploy ee4493f1, rollback f92efdc1). The previous version is 1.0.6 (rollback id in DEPLOYS.md).
- The sync panel says "not available" in 1.0.x. That is correct for now. Rows 060, 066 and the relay rows stay NO until Part B is done.
- Nothing in this pack changes any payment, secret, DNS record or live database.

## Step 3 (coordinator gate): Pages upload with the relay function

Script: projects/P10/relay-step3-deploy.ps1 (in ops-register). Modes: Check (read only, builds the upload folder from main 58db6aed, nothing uploaded), Deploy (asks for a typed confirmation, then uploads), Verify (read only: version.json, /r/ route, the 11 live probes). Rollback id to restore if needed: ee4493f1 (the live 1.0.7 deployment).

## Before sync is turned on (owner and coordinator list, 13 Dec 2026)

Sync stays OFF ("Sync is not available yet") in 1.0.8. Do not enable it until every item below is done or decided. The relay is not enabled in 1.0.8 either.

1. **Write generation keys (atomic write).** Today a save writes parts under the same names, then the index. A failure between them can leave mixed parts. Target: write the new parts under a new generation, then write the index in one put, then delete the old generation. Not in 1.0.8: a larger change that needs its own tests and audits.
2. **Cloudflare rate-limit rule on /r/*, plus a cost alert (owner step).** The code does not limit the number of rooms or the write rate: a room is capped at 50 MB and 8 waiting requests, but the total number of rooms is unbounded in code. Set the rule and an alert in the Cloudflare dashboard.
3. **Drop CORS "*" when the app and relay share one origin.** The relay answers "access-control-allow-origin: *". The app is served from the same site through the Pages function, so the wildcard can go. Decide and test.
4. **31-character pairing alphabet (client side, sync.js).** Decide whether to change the alphabet. A change changes pairing codes for everyone; make it before sync is ever on.
5. **Websocket connections and the 7-day timer.** Live connections do not restart the timer. This is intended: the privacy page says 7 days after the last save or delete.
6. **8-connection limit.** Documented, not changed. Decide whether 8 is the right number.
7. **RELAY binding verified in the Cloudflare dashboard** (Pages project vastu-draw > Settings > Functions > Service bindings). The [[services]] block in sync-relay/pages/wrangler.toml is not read by the direct upload.
8. **Step 3 deploy with the relay function** (projects/P10/relay-step3-deploy.ps1): two audits PASS on the exact deploy commit, rollback id ee4493f1 recorded first, Verify shows /r/ answers, and /e2e/, /package.json, /functions/ return 404.
9. **Two-device test on live** (rows 055, 066): run only after items 1 to 4 and 7 to 8 are done.
