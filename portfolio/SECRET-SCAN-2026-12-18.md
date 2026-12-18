# Secret scan of all public FChecklist repos, 18 Dec 2026 (STATE NOTE)

Method: gitleaks (default rules, full git history, values redacted in reports) on a fresh clone of each of the 57 public repos, one at a time. Reports are kept on the project manager laptop (C:\ct\secret-scan\), not in git. This note holds NO secret values. Run by the project manager on the owner's request. Raw hits: 30 repos with hits; most hits are fake keys in test files.

## Needs the owner today (real exposure, rotate first, clean history second)
1. CRITICAL: compliance-tracker. A Supabase service_role key (full database access, bypasses row rules) for Supabase project ref jusqumifsmtcaujqyjuy was committed in CLAUDE-HANDOFF.md (first seen commit 95192c95, 28 Jun 2026; 5 commits touch the file). The file is gone from the current files but stays in public history. The project manager did NOT test the key (using a leaked secret is not allowed). Action: owner rotates the service_role key for that project (Supabase dashboard), updates the places that use it (secret names only), then decides whether to purge the history.
2. HIGH: projexa scripts/phase1-provision-projexa-accounts.mjs line 48 holds a hard-coded Veridian API key (vk_ key, minted in Phase 1). Action: owner revokes and re-mints it; the script must read it from an environment variable.
3. MEDIUM, to check: veridian-scripts pm-sentinel-tick.sh line 1132 (TARGET_KEY), partner-circle src/engines.js lines 143 and 206 (secret = ...), games-testing suite-smoke/suites/monopoly.js line 180 (MNP_SECRET), infisuite-reverse-engineering screenshots/console-*.log (user_token session tokens from July 2026; sessions are probably expired). Action: owner or a builder confirms each is a demo or expired value; otherwise rotate.
4. LOW: compliance-tracker apps/web/.next (a committed build folder with Next.js build keys) and corporate-tambola .ui4tmp seed files (organizer tokens of test events). Action: remove from the repo; expire the tokens.

## Checked and fine (public by design or not secrets)
Supabase anon (public) keys in compliance-tracker .env.example, CI workflow, ai-confirm.html, an audit note, and veda-advisors stage0 page (JWT role anon). Composio auth config ids (identifiers). IndexNow key in corporate-home (public by design). DKIM record text in ops-register state note (public DNS). Fake keys in test files across the game, Vastu Draw, Townhall and DPDP repos. A hash in townhall-records docs/payments (the known public key hash; rotation is already an owner item).

## Not done
No history was rewritten, no key was tested, no repo was made private. Cleaning history is the owner's decision after rotation.
