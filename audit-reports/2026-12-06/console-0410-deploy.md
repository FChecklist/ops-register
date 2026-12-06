# Console 0.4.10 deploy (06 Dec 2026, ~03:01 UTC)
Commit ee88e7d8f835 (audited 00153703e2e0 + releases.json time restamp). Deploy 0b7e2328, rollback 303b22ce. Waited for 03:00Z (check-dist refused earlier: release time in future).
All live checks passed (see dossier/console.md 0.4.10). Wrangler was not on PATH, so deploy.mjs guard ran its checks and the identical wrangler command was run via npx.
Follow-ups (not blockers):
1. Audit A: consent.css / footer.css lack ?v=.
2. Audit A: clone path currency note.
3. Audit A: reload undoes the currency switch.
4. Live /sw.js answers Cache-Control max-age=14400 although _headers says no-cache for /sw.js (check Cloudflare rule / header merge); a 4 h SW cache can delay updates.
5. deploy.mjs should call npx wrangler when wrangler is not on PATH.
