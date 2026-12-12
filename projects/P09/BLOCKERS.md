# P09 blockers and owner items

Updated 12 Dec 2026 by the P09 session.

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Public Turnstile site key | **RESOLVED, no owner step needed.** The public key is already in the live site's lazy-loaded form code at startupcoach.rajatsir.com (file `/assets/islands-*.js`, the form that loads Turnstile). The key is public (not a secret). Its value is not written in this repo or in chat. The build step passes it in as `VITE_TURNSTILE_SITEKEY`. | Read-only fetch of the live chunk, 12 Dec 2026 |
| 2 | Startup address | **DECIDED 12 Dec 2026** (recommended option): `startupcoach.rajatsir.com` is canonical; `startup.rajatsir.com` serves the same page. No DNS change made here. See DEC-OWN-015 in operations/DECISION_REGISTER.md | DECISION_REGISTER |
| 3 | Two audits on the release commit | Recorded: audit-M1-e9a0fa1 and audit-M2-e9a0fa1, both PASS on commit e9a0fa1 (side-session notes of the earlier S-C2 session) | audit files |
| 4 | Version state conflict (built vs live 1.4.0) | Explained: live deployment b7ce5d11 holds the same app code as the 1.4.0 release commit (audit M1: only text files differ). Its version.json text still says "built, awaiting audit and deploy". The new deploy fixes that text. | wrangler pages deployment list, 12 Dec 2026 |
| 5 | Other owner items in the 100-step count (9) | OWNER-NEEDED (list not in this repo). Not touched by this session. | plan section 39 |
| 6 | Owner-only steps that stay open | Payment switch OFF (no owner yes). `BOOKING_MAIL_LIVE` stays unset (no owner yes to send confirmation mail). Retention job not run. Pages secrets not changed by this session. | DEPLOY-RUNBOOK 4b |
