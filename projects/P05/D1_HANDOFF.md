# P05 D1 handoff: device-bind the pid-only writes (Bingo and Housie), NOT DONE (12 Dec 2026)

Status: NOT DONE. Stopped on purpose: the served client and the source disagree, and the work is too big for one session. Start each as its own fresh session.

## Why (the defect)
Pid-only writes (the card id is public in the seat list) let anyone with a pid post claims, votes or "over" for that participant. Housie's winners come from claims. Full table: projects/P05/GROUP_C_REVIEWS.md (route reviews, 12 Dec).

## Session 1: Bingo D1
Evidence (served files, curl, 12 Dec 2026):
- Served card script: https://bingo.corporatetambola.com/zgame.js (150,509 bytes). Its claim call POSTs /api/z/:eid/claims with { pid, claims } and NO device.
- Served /z.js POST /over sends device: myDevice().
- Served /zgame.js POST /vote sends device: this.device().
- Repo source: packages/beacon/src/phone-runtime.ts line 332 (claims, no device) and line 457 (vote, { pid, results }, NO device). So the source does NOT match the served bundle.
- Build path: package.json line 15 "build:zgame" = bun build packages/beacon/src/zgame-browser.ts --target browser --format iife --minify --outfile apps/web/public/zgame.js (tracked in git).
- Server route lines (Bingo repo, commit 5a7b2b5): claims apps/edge/src/worker.ts ~1497 (participant check only); vote apps/edge/src/winners.ts 34-35; over apps/edge/src/lifecycle.ts 110-111; people guest branch apps/edge/src/people.ts ~138-140.
Open items, in order:
1. Port the served zgame.js behaviours into packages/beacon/src so source and served bundle agree (vote sends device, plus anything else the served file does).
2. Add the claim device in the client source (line 332).
3. CI step: build zgame.js from source and diff it against the committed served file; the PR lists every difference; reject any unexplained difference (in particular, the vote call must keep its device).
4. Server: device-bind claims, vote, over and the guest branch, as confirmPrize does (winners.ts 80-82). Tests with and without device.
5. Service worker cache name bump (apps/web/public/zsw.js) so phones replace the old script.
6. Owner item (tolerance window): for old cached clients, allow a missing device for N hours, logged, removed in the next release. Builder recommendation: N = 4 hours (the script cache lifetime).

## Session 2: Housie D1
Evidence (served files, 12 Dec 2026):
- Served client https://housie.corporatetambola.com/zgame.js: the claim encoder K9 reads J.device and keeps it (accepts device in the body). Its caller is NOT yet confirmed in the served z.js (the claim goes through callApi with ZG.compactClaim).
- Bogey: no bogey POST found in the served client (may be unused by the live client).
- Over: not checked in the served client.
- Server routes (Housie repo, commit 2968f4c): claims ~1555 (participant check ~1560), bogey ~1508 (participant ~1514), vote winners.ts 34-35, over lifecycle.ts 117-119.
Open items:
1. Find the caller of the claim encoder and of over and bogey in the served client; confirm which send device.
2. Only then bind the server routes (claims, bogey, vote, over, guest branch) with tests with and without device.
3. Same CI diff rule as Bingo if the client changes.
4. Service worker cache bump if a served script changes.
5. Same owner tolerance item (4 hours).

## Registry
NOT DONE. Group C steps 26 (Bingo) and 35 (Housie) stay PARTIAL until D1 is done.
