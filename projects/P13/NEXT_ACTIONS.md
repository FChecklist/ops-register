# P13 Sumeet Vastu Project (SUMV): next actions

Updated 17 Dec 2026. Stage 1 only. Requirements: [REQUIREMENTS.md](REQUIREMENTS.md). Checklist: checklists/CL-SUMV.csv (19 points, all NO at start).

## Builder (no owner needed)
1. Create private repo FChecklist/sumeet-vastu and local folder C:\ct\sumeet-vastu; copy common Vastu Draw components (intake, outline, touch edit, compass).
2. Build requirements 1 to 19 as a mobile-only web app; tests for the two average formulas and the red/green/common-area logic; mobile viewport smoke test.
3. Branch and PR in sumeet-vastu; never push to main.
4. Cloudflare Pages project sumeet-vastu: PREVIEW deploy only, no production, no custom domain.

## Owner needed
- Definition of the 12-zone Sumeet Vastu chakra (zone angles and names). Not in Vastu Draw or the registry; not invented.
- Approval to promote anything beyond preview (none requested).

## Release gate
v0.1.0 is planned. Not live. Triple-sync (registry, repo, database if any) only after owner review of the preview.
