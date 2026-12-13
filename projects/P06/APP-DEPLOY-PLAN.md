# P06 Townhall app: deploy plan for owner approval (13 Dec 2026)

Scope: the Townhall app in townhall-records apps/api (version 0.3.8 on the PR 30 line; the app is not deployed anywhere). This plan covers the 13 checklist rows that wait for the app: 31, 32, 33, 38, 39, 41, 46, 50, 51, 52, 53, 54, 92, 93. It does not deploy anything. Each step needs an owner yes.

## 1. Decision (owner, one yes)

- Approve the app as release 0.3.8 for a first deploy to a TEST host only (no live money, payment OFF), with the payment and consent rules already decided (DEC-P06-006, DEC-P06-010, DEC-P06-017).
- Host choice: a Cloudflare Worker (apps/api functions, as the voter-list product does) or a Pages project. Owner picks one. Default proposal: Pages project, same pattern as townhall-site, so that routing and rollback match the live sites. TO CONFIRM by the owner.

## 2. Database (D1)

- Create one D1 database for the app (name: townhall-app, TO CONFIRM against the wrangler config in apps/api).
- Apply migrations in order from apps/api (folder name TO CONFIRM). Record the migration list and the applied version.
- No live data is written by this plan. Test data only, deleted after the walk.

## 3. Secrets (names only; values stay with the owner)

- TURNSTILE_SITE_KEY and TURNSTILE_SECRET (DEC-P06-010: the release keeps the live rule until both are set).
- Payment: the payment key variable names are in apps/api config (TO CONFIRM). Keys are owner-only; the key_hash in the public repo is rotated first (row 47, owner).
- Mail: the mail sender key name (TO CONFIRM). Plain text mail (owner ruling c, 12 Dec).
- No secret is written to the repo, the registry or this file.

## 4. DNS and routes (owner action)

- One app host, for example app.townhall-records.com or voter-list style host (owner names it; TO CONFIRM).
- Add the custom domain on the Pages project or the Worker route. Do not change the apex or the live site hosts.

## 5. Gate before any deploy (session does this)

- CI green on the release head (townhall-records CI, test.yml).
- Two audits PASS on the exact head (A: wording and leaks; B: tests and logic).
- Rollback id recorded before deploy (the previous Pages deployment id, or "none: new project").
- Coordinator diff check and deploy yes.

## 6. Rollback

- Pages: roll back to the previous deployment id recorded in step 5 (rollback to the id, verified newest production first, as for the site releases).
- Worker: redeploy the previous version id, or remove the route to switch off.
- DNS: remove the custom domain to take the host off.

## 7. Checks after deploy (read-only, recorded as evidence)

- GET the app host: HTTP 200, version file shows 0.3.8, the 139 mark on each page, footer X8 check (no address words).
- Payment shows test mode only ("nothing is emailed and no payment is real" wording, as on the voter-list host).
- Phone walks (owner): rows 79-83.

## 8. Owner list (one block)

1. Approve the host type and name.
2. Approve the D1 database and the migrations.
3. Name the secrets (names are above); owner sets the values in the Cloudflare dashboard.
4. Approve the DNS change.
5. Approve the gate in section 5.
6. Owner rotates the payment key (row 47) before any payment step.
