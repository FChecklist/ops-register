# P07 rollback (DPDP site, Cloudflare Pages project veridian-dpdp-app)

- Rollback target now: deployment **1b057898-566b-4154-a052-a9037710f855** (commit d6c05ae, live 0.2.3). Verified read-only 12 Dec 2026 with `wrangler pages deployment list --project-name veridian-dpdp-app`.
- Current live: 1a8fcfb5 from 5fbc0a5 (0.2.7), recorded in VERSIONS.csv.
- Do NOT use 8a0f420e (old 0.2.2 deploy).
- Steps (owner tries once; not run by an agent):
  1. Open the Cloudflare dashboard, Pages, veridian-dpdp-app, Deployments.
  2. Find 1b057898-566b-4154-a052-a9037710f855 and choose "Rollback to this deployment" (or "Promote" if that is the wording shown).
  3. Check: https://dpdp.veridian-aios.com/version.json shows 0.2.3; /api/status/health returns ok.
  4. Record the result in VERSIONS.csv and tests.csv.
- CLI rollback command: NOT written here, because it has not been tested against this project. Owner confirms the command before any CLI use.
