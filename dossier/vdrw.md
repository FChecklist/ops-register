# Vastu Draw (VDRW, AstroVastu brand) — dossier (written 2026-12-10; update in place after every release)

Version: 1.1.0 (checklist), app 0.13.1. Words: Built / Audited / Live / Proven. Nothing here is Proven. Commercial release is NOT approved; see plans/P10-VDRW-commercial-release-plan-2026-12-10.md and checklists/CL-VDRW.csv.

## 1. Identity (manifest)
- Name: Vastu Draw (room-by-room Vastu drawing app; AstroVastu brand). Project code VDRW.
- Market: India (owner's practice). Owner: practitioner (owner).
- Live URL: https://vastu-draw.pages.dev (Cloudflare Pages project `vastu-draw`). No custom domain yet.
- Repo: FChecklist/vastu-draw (PUBLIC). Default branch main. Latest code commit 2cce009 "0.13.1"; tag v0.13.1.
- Database: none on the server. Drawings and photos stay on the device.
- Sync relay: Cloudflare Worker `vastu-draw-sync` (created 2026-12-08), code in the repo under sync-relay/. Encrypted on device; relay keeps only encrypted data and erases after 7 idle days (CHANGELOG 0.12.0).

## 2. Versions (checked 2026-12-10)
| Place | Value |
|---|---|
| VERSION (repo) | 0.13.1 |
| version.json (repo and live) | app 0.13.1, drawFormat 2, database 0 |
| CHANGELOG top entry | 0.13.1 (2026-12-08) |
| DEPLOYS.md | 24 rows, 0.1.0 to 0.13.1, each with deployment and rollback ID; every row has a git tag |
| Live | GET https://vastu-draw.pages.dev/version.json = 0.13.1 (2026-12-10) |

## 3. Evidence today (2026-12-10)
- node --test: 32 of 32 pass. Saved: audit-reports/2026-12-10/2026-12-10-vdrw-node-tests.txt
- python check_version.py: OK 0.13.1. Saved: audit-reports/2026-12-10/2026-12-10-vdrw-version-check.txt
- Secret-pattern scan of the repo: no hits. Personal-data scan: no owner or family names.
- Live: https://vastu-draw.pages.dev/ returns 200. Saved: audit-reports/2026-12-10/2026-12-10-live-checks.txt

## 4. Open in the repo (PRs, not merged)
- FChecklist/vastu-draw PR 1 (docs/commercial-prep-2026-12-10): CI workflow (node --test and check_version.py), README, DRAFT privacy notice and DRAFT terms in docs/drafts/. Drafts are not linked from the app and not published.

## 5. Not decided / not done (owner or later)
- Product licence (none in repo).
- Privacy notice and terms: drafts only; wording, contact, price and governing law are owner decisions.
- Search indexing: DEPLOYS.md says "hidden from search engines", but no robots or noindex setting exists in the repo. Owner to decide and fix or correct the claim.
- Sync relay room limit (owner said "Not now").
- Compass north method (vector mean, 5/10 degree check) is not sourced; not tested at a real door.
- OnePlus phone test and owner real-device sync not run since 0.11 / 0.13.

## 6. Owner needed before any commercial release
Licence; privacy and terms wording; free or paid (VERSIONING.md: 1.0.0 is the first paid release); search indexing; relay limit; device tests; deploy approval (GATE D). Nothing is deployed by this dossier.

## 7. Compass method (written 2026-12-11 from engine.js `meanAngle` and `compass`)
- Input: readings in degrees 0 to 360 taken at the main entrance. Side A = facing INTO the house (several readings); side B = facing OUT (several readings). Readings outside 0 to 360 are not counted.
- Average of each side is a circular (vector) mean: sum the unit vectors of the readings, take the angle of the sum. It avoids the 359/1 problem of a plain average.
- Facing into the house = the mean of A and the mean of B turned by 180 degrees (B - 180), averaged again as vectors.
- Gap = the angle between A and (B - 180). Check on screen: 5 degrees or less = good; more than 5 and up to 10 = read again; more than 10 = move away from iron, wires and phones, then read again.
- Magnetic declination: an optional number added to the facing (fix). Default 0 (magnetic north).
- Not sourced to a book or survey. It is an estimate; the product says so. Owner decides wording (see plan step 72).

## 17 Dec 2026 late update (registry session; docs only, no code change here)
- Live: Vastu Draw 1.1.1, commit a687abf768843a5e5c8077d1c885385b8add3ce1 (PR 57, audited head d803efc). Pages deploy b9ef3d4d-9ec8-41fc-bdd4-493b2897fb83; rollback 34db243d-9cd4-46df-8aae-98c7286fb701 (1.1.0). check_live.py OK. Audits VD-A8 and VD-B8 PASS on d803efc.
- Open: GitHub test workflow on a687abf failed at Unit tests (cause not established); DEPLOYS.md 1.1.1 row being added.
- Merged to main, not deployed: relay sync-relay/ (PR 55, merged head 37a9f53ea16c8782fc1a7e6b0a874c9bfb7d64bc; audited tree identical to ec233a8). Audits RELAY-A15 and RELAY-B15 PASS on ec233a8. Sync stays off; relay max 20 rooms (owner decision).
- Not merged: 1.2.0 Astro layer (PR 58, head 25ec5c540d96cc0579a35be84b703699ba72ba4d); audits VD-A9 and VD-B9 FAIL; builder fixing.
