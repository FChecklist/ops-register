# P10 Vastu Draw: owner sheet

Updated 12 Dec 2026 by the P10 session. Each item needs one answer from the owner. Recommended answer first.
Plain words: "yes" means approve the recommended answer. Nothing below is done until you say so.

## Decisions (one answer each)

| # | Decision | Recommended answer | Why it matters | Checklist |
|---|---|---|---|---|
| 1 | Privacy page wording for sync. | DECIDED: YES (DEC-P10-001, 12 Dec 2026, owner delegated recommended option). Wording in vastu-draw PR 15 (1.0.3). Coordinator uploads after rollback is recorded. | The page now says what the relay stores and sees. | CL-VDRW-017, 051 |
| 2 | Sync: keep sync shown as "not available yet" for 1.0.x. | YES, keep it off until the relay is deployed and tested live. | The relay is not reachable from the site. Live sync tests cannot run. | CL-VDRW-055, 084, 085 |
| 3 | Rate limit on the sync relay (per IP). | YES, approve the limit when the relay is deployed. | Stops one client from flooding the relay. | CL-VDRW-082 |
| 4 | Sync room-count limit (was "Not now"). | Keep "Not now" until the relay is live. | No data yet to set a number. | CL-VDRW-081 |
| 5 | Compass result wording: keep "estimate" label on the compass result. | YES, keep the estimate label. | The compass method is not sourced. The label stops it looking like a fact. | CL-VDRW-072, 076 |
| 6 | Attribution screen for PaddleOCR, ONNX Runtime and pdf.js. | YES, add a footer link to the licence list. | Apache-2.0 and MIT licences ask for notices to be shown. | CL-VDRW-026 |
| 7 | Branch protection on main (private repo, plan limit). | ACCEPTED LIMITATION (coordinator, 12 Dec 2026, recommended option; no plan upgrade because it costs money). Work stays by pull request. | GitHub refuses this rule on a private repo on the current plan (API 403, read 12 Dec). | CL-VDRW-041 |
| 8 | Grievance contact email: confirm the spelling on the privacy page. | Confirm it is right. | The page shows the owner's email for grievances. A typo means users cannot reach you. | CL-VDRW-016 |

## Device tests (cannot be done from the builder's machine)

These need the owner's phone and laptop. The builder has no access to them. The phone's internet (Tailscale issue) must work first.

Phone (OnePlus, 360 px wide):
1. Open https://vastu-draw.pages.dev on the phone. Note the version shown in the header (should be 1.0.2).
2. Do the ten drawing steps (Details, Trace walls, Rooms, Openings, Photos, Compass, Plan, Report, Compare, Sync). Write "pass" or "fail" for each step.
3. Add about 200 photos to one room. Check the list still scrolls and loads.
4. Run compare on the phone. Write pass or fail.
5. Sync (only after decision 2 is changed by the owner). Otherwise write "not available".
6. Compass: stand at the real main door. Take 3 readings in and 3 out. Write the 6 numbers. Compare with a phone compass app. Write the difference.

Laptop (1366 x 700):
1. Do the ten drawing steps. Write pass or fail.
2. Check keys: arrow keys, R, Delete, Ctrl+Z. Write what happened.
3. Open Compare, then press Delete. Nothing should be deleted. Write what happened.

Send back: the pass or fail list and any bug in plain words. The builder will log each bug with an ID in pending.csv and the audit folder.

## Facts the owner does not need to act on

- Live site: https://vastu-draw.pages.dev serves 1.0.2 (read 12 Dec 2026). Privacy and terms pages return 200.
- Rollback for 1.0.2: 9427f933 (from DEPLOYS.md). Deployment for 1.0.2: 64a65102.
- No deploy has been made in this session. The builder has no Cloudflare upload access here, so any new release needs the owner or the coordinator to upload it.
- Free use and all rights reserved (owner decisions, 10 Dec 2026). The repo is private. The old mobile number is in git history from when the repo was public. No history rewrite (owner decision).
- Search indexing is allowed (owner decision, 10 Dec 2026).

## Relay timer (7-day erase) and relay release

- Rule as coded: a room is erased 7 days after its last save or delete (sync-relay/worker.js). Reads do not reset it. Live connections do not reset it.
- The privacy page now says exactly that (1.0.3). So no wording change is needed for the timer.
- Not in 1.0.3. The relay cannot be tested here (no Workers runtime, no fake clock run), so it is not a patch. It goes to the next relay release, with a comment fix: worker.js header says "without use", which is wrong.
- Relay deploy needs the owner: Cloudflare Worker deploy and the sync feature decision (BLOCKERS 2).

## Flowchart asks (one line each)

- Two-device sync test (flowchart V06): needs the sync relay deployed and two of your devices; say when ready.
- Live deletion test on a test plan (flowchart V07): needs the relay deployed; say when ready to run it.

## Relay: owner instructions (waiting for owner: relay deploy and RELAY binding)

Rows 051, 055, 083, 084, 085 wait for the relay. They need the Pages /r/ function live with a RELAY binding to the Worker vastu-draw-sync. Do this in the Cloudflare dashboard (or wrangler), in this order:

1. Deploy the Worker from sync-relay/ (repo FChecklist/vastu-draw): `wrangler deploy` in that folder (wrangler.toml name vastu-draw-sync). Note the version id it prints.
2. In the Cloudflare Pages project vastu-draw, add a service binding named RELAY that points to the Worker vastu-draw-sync (Settings, Functions, Service bindings).
3. Deploy the Pages project with sync-relay/pages/functions included, from a clean checkout of the agreed commit.
4. Check: `curl -s -o /dev/null -w "%{http_code}" https://vastu-draw.pages.dev/r/abcdef0123456789abcdef0123456789` should not be 404 (the Worker answers).
5. Tell the builder; the five relay checks then run read-only and save reports.

## Relay: how to read the rollback version (owner)

Before any relay deploy, record the current Worker version so you can roll back:
- Cloudflare dashboard: Workers and Pages, vastu-draw-sync, Deployments or Versions. Copy the id of the current version (write it down before you deploy).
- Or with wrangler (logged in as the owner): `wrangler deployments list` in sync-relay/ lists the deployments with their ids; `wrangler rollback <version-id>` returns to one of them (only if needed).
The relay has no version history from the builder side, so this step must be done by the owner.
