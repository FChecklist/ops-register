# Deploy record: Bingo claim check (corporate-bingo), 11 Dec 2026
- Commit deployed: 72e6c9d865785036ea99b2ea3a77c121b4a84cf3 (branch fix/bingo-claims-and-cap-2026-12-10). Live /version.json: commit 72e6c9d86578, dirty false, builtAt 2026-12-10T18:56:05Z.
- Pages deployment: 119ee236 (https://119ee236.corporate-bingo.pages.dev), production, Cloudflare Pages corporate-bingo.
- Method: bun run pages:deploy build, then wrangler 3.114.17 pages deploy (the bunx-cached wrangler@3 was broken; a fresh install of the same major version was used).
- Rollback id (previous live deployment): 71da1007-19e0-4c67-ac5b-55afd6bae724.
- Verified live: zsw cache cb-game-v37; zgame.js HTTP 200, GG=500 present, slice(0,40) absent; /api/z/<unknown>/claims responds 404 (no 5xx).
- NOT verified live: an honest claim through a real game (needs a live game); the 1.8.7 label (live version file says 1.8.6; the CHANGELOG entry and version label must be corrected in a follow-up).
- Audits: A PASS, B PASS on 72e6c9d; CI tests.yml SUCCESS on 72e6c9d.
- Owner approval: "You decide and implement" (11 Dec 2026), following earlier deploy approvals.
