# P05 known issues

## Home site: browser blocks a Cloudflare script on every page (found 12 Dec 2026)
- Where: every Home page checked (/ and /games, desktop and phone size). Browser console: "Executing inline script violates the following Content Security Policy directive 'script-src 'self''."
- What the script is: not in our repo. It is Cloudflare's JavaScript detection bootstrap (it loads /cdn-cgi/challenge-platform/scripts/jsd/main.js; the inline code contains a per-request ray id, so its hash changes on every request). Cloudflare adds it at the edge; our Content Security Policy (from _headers) does not allow inline scripts.
- Visible effect: none seen. Pages render, links work, layout is fine. The effect is a console error and the bot-detection script not running.
- Why we cannot fix it in our code: a per-request hash cannot be pinned in the policy, and allowing inline scripts would weaken the policy. The clean fix is an owner decision on the Cloudflare zone (see BLOCKERS).
- Step 77 (browser console shows no errors on main pages): stays NO until the console is clean on the live site.
- Evidence: browser console messages on / (hash sha256-PhUI2...) and /games (hash sha256-SB1F...), 12 Dec 2026; live HTML from curl contains the injected block with "/cdn-cgi/challenge-platform/scripts/jsd/main.js".

## Lucky Draw 1.6.9 claims device check: cached phone scripts (found 12 Dec 2026)
- The 1.6.9 claim device check refuses a claim without the card's own device. An old cached client (before 1.6.9) would send claims without device and be refused after deploy.
- Facts: fixed script names (no hash); static JS Cache-Control max-age 14400 (4 h); service worker /zsw.js (CACHE cb-game-v36) pre-saves a fixed list and does not update on its own; autoupdate.js reloads a phone after a version change except during a running game; live pending-claims count not found (no read-only endpoint).
- Proposal: deploy only when no game is live; bump CACHE to cb-game-v37 in the same release; owner decision only for a time-limited tolerance (N hours, logged, removed in 1.6.10).
- Also open: the shipped card page does not load zgame.js (live 404), so it is not yet proven the claim client reaches phones at all.
