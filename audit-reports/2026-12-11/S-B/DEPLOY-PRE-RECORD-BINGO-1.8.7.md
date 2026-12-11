# Pre-deploy record: Bingo 1.8.7 version label (corporate-bingo), 11 Dec 2026, S-B
- Head to deploy: fix/bingo-version-1-8-7-2026-12-11 at ba86860c3f46642edf68d205615d8d6312633b51 (after CI fixes; earlier 82fc31e failed CI on two version-pinned tests).
- Changes: version label 1.8.6 to 1.8.7 (version.json, package.json, releases.json, CHANGELOG, KNOWLEDGE); footers "Version 1.8.7, released 11 Dec 2026"; tests updated. No code change.
- Owner approval: "Yes, deploy the Bingo 1.8.7 version fix (82fc31e) once its checks pass. Record the rollback id first and confirm the live version shows 1.8.7." (11 Dec 2026, S-B). Note: the approved head was 82fc31e; the deployed head will be ba86860 because the CI fixes change the footer and tests. Owner to confirm that is acceptable.
- Rollback id (live production deployment BEFORE this deploy, Cloudflare Pages corporate-bingo, created 2026-12-10 18:56 UTC): 119ee236-c13d-42ad-8cb7-5f19eac943f9. (The earlier record 71da1007 is the 1.8.5 deployment and is no longer the live one.)
- Method: bun run pages:deploy (build), then wrangler 3.114.17 pages deploy to corporate-bingo, production.
