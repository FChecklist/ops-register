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

## Bingo 1.8.10 follow-up: generators do not reproduce the committed pages (12 Dec 2026)
- The committed pages are the truth at deploy time. The generators do not run in the deploy, so this does not change what visitors see today, but a regeneration would bring back old wording.
- tools/make-legal-pages.mjs: DISABLED by design (it refuses to run; header comment says the pages are kept by hand). It still holds the old wording: line 130 "A sale stays as earned if the buyer cancels the game. We do not give refunds: ..." and the refund-policy.html entry ("there is no refund after payment").
- Real sources of the live pages: terms.html is kept by hand (apps/web/public/terms.html); refund-policy is hand-kept (apps/web/public/refund-policy.html) with its frag at tools/legal/refund-policy.frag.html (still says "There is no refund after payment", "Version 2.0"); terms frag tools/legal/terms.frag.html (clause 4.3 refers to the refund policy, no wording of its own).
- organizer-guide: written by two writers (apps/web/tools/make_site.py and the hand-kept apps/web/public/organizer-guide.html); the guide line "We do not give refunds. If you cancel a paid game before it starts..." is in both.
- apps/web/tools/make_site.py and site_shell.py regenerate page shells (head, header, footer); they carry the version footer (1.8.10 footers were updated by hand in 1.8.10).
- Follow-up (numbered, own release): (1) remove or fix make-legal-pages.mjs line 130 and the refund-policy entry; (2) update tools/legal/refund-policy.frag.html and terms.frag.html to the 1.8.10 wording; (3) decide one writer for organizer-guide; (4) make make_site.py reproduce the committed pages, checked by a CI diff.
