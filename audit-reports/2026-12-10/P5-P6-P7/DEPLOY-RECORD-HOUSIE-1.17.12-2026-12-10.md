# Deploy record: Housie (corporate-tambola) 1.17.12 (10 Dec 2026, UTC 14:18)
Record: CHG-P5-20261210-HOUSIE-1.17.12. Owner go-ahead given in chat ("Go ahead").

- Deployed commit: b4f6d09cd1d5da06d1f98c13552337858450f584 (live /version.json: commit b4f6d09cd1d5, dirty false, version 1.17.12).
- Method: `bun run pages:deploy` (Cloudflare Pages project corporate-tambola, branch main, production).
- Pages deployment id: f83f8569 (URL https://f83f8569.corporate-tambola.pages.dev).
- Server code: the Pages Functions import apps/edge/src/worker directly (pages/functions/api/[[path]].ts), so the 500-hold server cap shipped in the same deploy. No separate Worker deploy.
- wrangler.toml names a Worker `corporate-tambola-edge`; it does not exist on this account (Cloudflare code 10007). Not used.
- Rollback id: 5958a622-82c5-49e3-94c8-15f023b2b08d (Pages deployment of 1.17.11, commit efa4eb1535ad). Rollback = redeploy that deployment in Cloudflare Pages.
- Verified live: /version.json 1.17.12 on b4f6d09; /zgame.js HTTP 200, contains slice(0,500), no slice(0,40), contains "Housie / Tambola".
- Not verified live: server cap behaviour (claim hold runs only when CLAIM_HOLD=1; not checked in production); game-play walk; phone check.
- Security: an earlier command printed the Cloudflare API token and account id to a session transcript. Rotate the token.
