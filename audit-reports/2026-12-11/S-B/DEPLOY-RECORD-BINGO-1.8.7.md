# Deploy record: Bingo 1.8.7 version label (corporate-bingo), 11 Dec 2026, S-B
- Owner approval: typed in this chat, 11 Dec 2026: "Yes, deploy Bingo ba86860. CI is green and both audits passed. Rollback id 119ee236-c13d-42ad-8cb7-5f19eac943f9. Confirm the live version shows 1.8.7."
- Head deployed: ba86860c3f46642edf68d205615d8d6312633b51 (branch fix/bingo-version-1-8-7-2026-12-11). Clean tree before build.
- CI tests.yml: SUCCESS on ba86860. Audit A PASS, Audit B PASS on ba86860.
- Pages deployment: 725502d1 (https://725502d1.corporate-bingo.pages.dev), production, Cloudflare Pages corporate-bingo.
- Rollback id (live before this deploy): 119ee236-c13d-42ad-8cb7-5f19eac943f9.
- Method: bun run pages/build.mjs, then wrangler 3.114.15 pages deploy public (fresh install; bunx cache for 3.114.17 was broken).
- Verified live: https://bingo.corporatetambola.com/version.json = version 1.8.7, commit ba86860c3f46; footer on /about reads "Version 1.8.7"; zsw cache cb-game-v37; claims route 404 for an unknown game.
- Note: the live site is reached through clean URLs; /about.html returns 308, so check footers on the clean path.
