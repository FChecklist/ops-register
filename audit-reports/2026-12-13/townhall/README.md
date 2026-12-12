# Townhall live evidence, 13 Dec 2026 (P06 checklist pass 3)

Read-only GETs with a browser User-Agent. No write, no login, no form submit.

Files
- hosts-version-404-robots-app-2026-12-13.txt: version.json and health.json for the four site hosts, 404 status on each host, robots.txt and sitemap.xml, the app hosts (voter-list, voterlist, attendance, console) with the 139 mark, and the apex redirect.
- sweep-35-pages-2026-12-13.txt: 35 saved pages (home 10, hoa 16, rwa 4, strata 5): version, canonical, description, JSON-LD, retired prices, buy phrases, rupee figures, the 139 mark. Produced by analyse.cjs.
- links-46-2026-12-13.txt: 46 unique internal links from the 35 pages and their HTTP codes.
- ci-run-49017055067-site-tests-2026-12-13.txt: CI log summary for run 49017055067 (head 839bf1d): 1421 pass, 0 fail, and the site-related test names that passed.
- analyse.cjs: the script that produced the sweep file (run on the saved pages).
- CL-TOWNHALL-100.csv: the 100-row checklist after pass 3.

Reproduce: curl -L -A "<browser UA>" on each URL above; node analyse.cjs in a folder with pages/*.html.

## Owner items: what deploying the Townhall app (apps/api, 0.3.8) would need

The 13 "app not deployed" rows depend on this. Nothing here is done by a session.
1. Owner yes to deploy apps/api to Cloudflare (Worker or Pages, per the owner's choice of host).
2. D1 database for the app, with migrations applied in order (the registry says migration 0032 for voter-list is applied; townhall app migrations are not).
3. Secrets: payment keys (owner-only; key_hash rotation first, G6), Turnstile site and secret keys (DEC-P06-010), mail settings. Names only; values stay with the owner.
4. DNS and routes for the app host (owner action).
5. Payment SQL docs/payments/0013_townhall_site.sql: owner only (changes live payment rows).
6. Phone walks (steps 79-83): owner.
