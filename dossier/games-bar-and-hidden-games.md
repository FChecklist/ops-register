# Games bar and hidden games (Tic Tac Toe, Snakes and Ladders, Luck by Chance) dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv, BOSS-PROMPT s11-12, STATE-GAMES s8, COMPARE-GAMES fix lists, STATE-CLOUDFLARE, MASTER-PLAN-100 row A10); the canonical bar folder C:\ct\test-sites\corporate-games-bar (README.md, src/build.py, src/gamesbar.src.js, checksum.test.ts.example); fresh full clones of FChecklist/corporate-tic-tac-toe, corporate-snakes-and-ladders, corporate-luck-by-chance under C:\ct\docs1 (CHANGELOG.md, docs/REPO-KNOWLEDGE.md, docs/DEPLOYS.md, apps/edge/src/releases.json, version.json, pages/wrangler.toml, git log, tags, PR lists); the bar copies in the home, console, Housie, Bingo and Lucky Draw clones; game-core docs/VERSIONS.md (read through the GitHub API only); memory notes. Live state NOT re-checked now; "live" = ops-register record of 2 Dec 2026. Words: Built / Audited / Live / Proven (nothing here is Proven).

This one file covers FOUR things because they are tied together: (A) the shared Corporate Games bar, (B) Tic Tac Toe, (C) Snakes and Ladders, (D) Luck by Chance. B, C and D are the three "hidden games": built games whose public pages show only a "Coming soon" page by owner decision (27 Nov 2026).

## 1. Identity
### A. The shared Corporate Games bar
- What it is: the slim navigation strip at the very top of every Corporate Games website (`gamesbar.js` + `gamesbar.css`). Plain links only, nothing sent anywhere, no outside file, no inline script or style (works with a strict content security policy). Laptop (900 px and wider): one row; phone: the mark, the current game and an "All games" button that opens a sheet of big badges. The current game is marked with `aria-current`. Badges are inline SVG drawn from the home site's ticket and board art.
- Where it lives: ONE canonical copy in the folder **C:\ct\test-sites\corporate-games-bar** on the owner's laptop. It is NOT a git repo and has NO GitHub repo (`gh repo view FChecklist/corporate-games-bar` answers 404). So its history is not kept anywhere: back it up before any change. Files: `gamesbar.js` (generated, 31,823 bytes at v6), `gamesbar.css`, `src/gamesbar.src.js`, `src/badges.svg`, `src/build.py` (VERSION string and SHA-256 printout), `src/shots.mjs` (screenshots at seven widths, light and dark), `demo/`, `README.md`, `checksum.test.ts.example`.
- Every site is meant to carry a byte-for-byte copy and a checksum test. In practice the copies have drifted (see section 2).
- A different repo with a similar name, FChecklist/corporate-games-site (last commit 14 Nov, one open PR "Mark 139"; its live address is unchecked), is NOT the bar; games.corporatetambola.com redirects to home. The shared engine repo FChecklist/corporate-game-core (public, default branch `main`, version 0.9.11, last push 14 Nov 2026, 10 MB) holds the game rules books and the `vendor/game-core` copy each game carries; its docs/VERSIONS.md lists what each of its versions changed.

### B, C, D. The three hidden games
| | Tic Tac Toe | Snakes and Ladders | Luck by Chance |
|---|---|---|---|
| What it is | Knockout tic-tac-toe tournament for teams (one against one, or team against team), organizer shares one link, players join on phones; 3 stages of 300 s, free players paired by nearby points | Everyone throws their own dice on ONE shared 100-square board at the same time; 30 snakes, 15 ladders, reward squares give 2 extra throws; 8-minute limit; non-cash gifts only | Pure-luck dice game: 22 dice rounds of 20 s, score by how near the dice is to the target; top five win |
| Address | tictactoe.corporatetambola.com (also corporate-tic-tac-toe.pages.dev) | snakes.corporatetambola.com (also corporate-snakes-and-ladders.pages.dev) | luck.corporatetambola.com (also corporate-luck-by-chance.pages.dev) |
| Repo (GitHub, public) | FChecklist/corporate-tic-tac-toe, default `master`, ~7 MB | FChecklist/corporate-snakes-and-ladders, default `master`, ~11 MB | FChecklist/corporate-luck-by-chance, default `master`, ~6.5 MB |
| Cloudflare Pages project | `corporate-tic-tac-toe` | `corporate-snakes-and-ladders` | `corporate-luck-by-chance` |
| D1 database (binding DB; id is not a secret) | `corporate-tic-tac-toe`, 6f1d9846-7716-4209-8cad-85ed83dc8f1f | `corporate-snakes-and-ladders`, 3ed0dc2c-c3ab-489c-9e99-71c3644ff30a | `corporate-luck-by-chance`, c98bedfe-6de2-40bc-bcd8-ba79f0ef68c6 |
| Also | central analytics D1 `site-analytics` (binding ANALYTICS, 056cf051-6cf9-4e9e-b8f8-bc5fdfd3c817) in all three | same | same |
| Owner's rules book | game-core docs/TICTACTOE_RULES_BOOK.md | docs/SNAKES_RULES_BOOK.md | docs/LUCK_RULES_BOOK.md |
- Owner rules for the three (memory game-rules-owner-decisions-2026-10-31, never change a number without the owner): common shape = 2 min waiting room, about 7 to 8 min play, whole game about 10 min (Tic Tac Toe: waiting room 120 s, 3 stages of 300 s, within 15 min, cap 2,000 players; Luck: cap 2,000 on the new flow; Snakes: simultaneous race, not groups of 6, 10 s per throw).
- All three are built on the same family stack as the other games (Bun + TypeScript, apps/edge Worker with D1, apps/web/public pages, pages/ build and Functions, vendor/game-core engine copy). Luck by Chance carries the byte-for-byte console bridge and the dark pay step (PR12, 1.5.0); whether the other two carry the bridge: unchecked.
- Secrets (names only, values stay in Cloudflare Pages secrets): the same family as the other games (RESEND_API_KEY, CF_EMAIL_TOKEN, RAZORPAY_*, central-ledger and ANALYTICS keys, CRON_KEY, RUNNER_KEY). Exact lists are in each repo's config/SECRETS_NAMES.md: UNCHECKED here.

## 2. Now
### A. The bar
| Where | Bar it carries | Size | Notes |
|---|---|---|---|
| Canonical folder | v6 (file time 2 Dec 2026 12:37) | 31,823 B | Lists ONLY Housie (Tambola), Bingo, Lucky Draw; all three open the console with `?from=<site>&visit=first&demo=<game>`; hidden games not listed. NOT yet copied to any site. SHA-256 starts bb18b686 (js) and d65bc370 (css) |
| home (corporate-home, live 2.5.0) | v2 (hand-edited for console links) | 30,906 B | checksum test tests/gamesbar-checksum.mjs pins THIS edited copy, so it differs from the canonical source |
| bingo (live 1.7.1) | v2 (hand-edited) | 30,878 B | brand-site.test.ts and gamesbar.test.ts pin it; differs from home's v2 although both say "v2" |
| console (live 0.4.3) | v3 | 31,009 B | same bytes as Tic Tac Toe's copy; console hides the three games with config `hiddenGames` and tests/hidden-games.test.ts |
| luckydraw (live 1.5.6) | v5 | 32,232 B | Lucky Draw a normal link; Bingo and Tambola via console; brand-site.test.ts pins the CSS checksum, gamesbar.test.ts pins the exact link list |
| housie (live 1.16.1) | NOT the shared bar: an old small strip "cg-bar" | 1,715 B | Lists SIX games including the hidden ones ("Corporate Tambola", Tic Tac Toe, Snakes & Ladders, Luck by Chance); 1.16.1 only changed the Bingo and Lucky Draw links to the console; says "Close group online engagement" |
| snakes, luck repos | the same old small strip | 1,573 B and 1,581 B | list five games, link "Corporate Tambola" to corporatetambola.com (which redirects to home), do not list Lucky Draw; show only if their pages show the bar at all (pages are "Coming soon") |
| tictactoe repo | v3 (identical to console's) | 31,009 B | |

Note: checklist-50 row 9 says "Bars Live (v5/v2/v1)": the "v1" for Housie is really the old small strip, not canonical v1.

### B, C, D. Hidden games
| Item | Tic Tac Toe | Snakes and Ladders | Luck by Chance |
|---|---|---|---|
| Live version | 1.3.2 (/version.json built 28 Nov 2026 00:28 IST, commit e945864269f8) | 1.3.1 (built 28 Nov 00:33 IST, commit 94a17e25eb3b) | 1.5.6 (built 28 Nov 00:37 IST, commit ddfa7038f067) |
| Live deploy id | e6a326c6 (STATE-CLOUDFLARE, 27 Nov UTC) | c41b23d7 | dfd7b7c3 |
| Rollback id | not recorded | not recorded | not recorded for 1.5.6 (the 20 Nov deploy of 1.5.1 was 7fb0c286 with rollback 0e6b70dc) |
| What visitors see | "This game is coming soon" page with a link to home; noindex; /llms.txt and /sitemap.xml answer 404; join, host and API routes untouched | same | same |
| Switch | `SITE_HIDDEN = "1"` in pages/wrangler.toml [vars] (PR15 / PR23 / PR22) | same | same |
| Branch that deploys | `master`, deployed by hand with wrangler | `master` | `master` |
| Honest state | Built + Audited + Live as a placeholder; the game itself is not for sale and not Proven | same | same |
- Release decision still open: MASTER-PLAN-100 row A10 and checklist-50 row 10: "decide release or keep hidden (owner)". The rule meanwhile (ruling of 2 Dec): hidden games are listed nowhere (no bar, no card, no footer list, no "coming soon" word on other sites).

## 3. Version history
### A. The bar (canonical folder; no git, so only what is evidenced)
| Version | Date | What changed | Evidence |
|---|---|---|---|
| v1 | built about 29 Oct 2026 | First shared bar, badges drawn from the home site; "built, not rolled out" (memory boss-state-2026-10-29). Exact v1 text: unchecked | badges.svg and demo/ file dates 29 Oct; css 31 Oct |
| v2 | not recorded | Carried by home and Bingo before 2 Dec (each copy then edited by hand) | clones |
| v3 | not recorded | Carried by console and Tic Tac Toe (identical bytes) | clones |
| v4 | not recorded | Named in the README as an older version a site may carry; no site found carrying it | README |
| v5 | 2 Dec 2026 | Lucky Draw is a normal link (no longer "Coming soon"); Bingo, Tambola, Lucky Draw entries open the console with ?from=<site>&visit=first&demo=<game>; live on luckydraw 1.5.6 (deploy aba9eb1f) | luckydraw PR15 merge 9ac226b |
| v6 | 2 Dec 2026 (file time 12:37 IST) | Rebuilt canonical: only Housie (Tambola), Bingo and Lucky Draw listed (other three hidden); not yet in any site | canonical folder |
Total bar versions counted: 6 (v1 to v6), three of them with an evidenced date. Also in version-history-part1.csv (item corporate-games-bar).

### B. Tic Tac Toe (apps/edge/src/releases.json, 6 releases; live 1.3.2)
| Version | Date | What changed (plain) | Commit / PR | Live deploy id |
|---|---|---|---|---|
| 1.3.2 | 2026-11-27 | Public pages can be hidden with one switch (SITE_HIDDEN) | 15f4d3e (PR14 merge) + e945864 (PR15 merge: SITE_HIDDEN=1 written; this is the live commit) | e6a326c6 (27 Nov UTC; rollback id not recorded) |
| 1.3.1 | 2026-10-27 | Bigger daily write guard | f64da69 |  |
| 1.3.0 | 2026-10-27 | Same hardening as Corporate Tambola 1.3.3: joining, permissions, messages, simpler console | c00e029 |  |
| 1.2.0 | 2026-10-23 | One-door sign-in, protected pages, step state in the console | c7b2006 |  |
| 1.1.0 | 2026-10-14 | Owner desk, rights, colour, installable app | 7180609 |  |
| 1.0.0 | 2026-10-13 | Corporate Tic Tac Toe goes up | f803e25 |  |

- The release tags before numbering: tictactoe-release-2026-10-31, tictactoe-cache-2026-10-31, tictactoe-funnel-2026-11-01, tictactoe-private-2026-11-01 (31 Oct to 1 Nov, first live releases: funnel statistics, cache rule, private-site headers). Docs-only PRs: #7 knowledge map (14 Nov), #11 versioning (27 Nov, head a90e919, merge 4bf8b86), #16 mark 1.3.2 live (1 Dec).
- Version numbers 1.4.0 to 1.6.6 appear in OPEN PR titles (#9 "v1.4.2" console pay step, #12 "1.6.5" payment only through the console, #13 "1.6.6" SITE_HIDDEN, #3/#4/#5 test PRs for 1.4.1) but those branches were never merged: the live line is 1.3.x. If any of them merges, its number will collide with the numbers above (see section 9).
- Total versions counted: 6.

### C. Snakes and Ladders (releases.json, 7 releases; live 1.3.1)
| Version | Date | What changed (plain) | Commit / PR | Live deploy id |
|---|---|---|---|---|
| 1.3.1 | 2026-11-27 | Public pages can be hidden with one switch (SITE_HIDDEN) | f596219 (PR22 merge) + 94a17e2 (PR23 merge: SITE_HIDDEN=1 written; this is the live commit) | c41b23d7 (27 Nov UTC; rollback id not recorded) |
| 1.3.0 | 2026-10-27 | Snakes and Ladders gets the Tambola hardening | 778e6dc |  |
| 1.2.2 | 2026-10-23 | Product protection and a new sign-in | 274c350 |  |
| 1.2.1 | 2026-10-21 | Guided errors and the error log | 13888c4 |  |
| 1.2.0 | 2026-10-15 | Own domain and the same footer as the other games | 881b49d |  |
| 1.1.0 | 2026-10-14 | Rights, consent and the central ledger | 19c77db |  |
| 1.0.0 | 2026-10-13 | First release | 674ba0f |  |

- Tags: snakes-release-2026-10-31, snakes-cache-2026-10-31, snakes-funnel-2026-11-01, snakes-private-2026-11-01. Docs-only PRs: #11 knowledge map (14 Nov), #19 versioning (27 Nov, head 5eb675c, merge b13490e), #24 mark 1.3.1 live (1 Dec).
- Numbers 1.4.1 to 1.5.7 appear only in OPEN PRs (#14 owner rules v1.1 as 1.5.1, #17 "1.5.5", #20 "1.5.6" console payment, #21 "1.5.7" SITE_HIDDEN, #8/#9 tests for 1.4.1) never merged.
- Total versions counted: 7.

### D. Luck by Chance (no releases.json: version.json and CHANGELOG.md; live 1.5.6)
| Version | Date | What changed (plain) | Commit / PR | Live deploy id |
|---|---|---|---|---|
| 1.5.6 | 2026-11-27 | SITE_HIDDEN switch: "Coming soon" page; built standalone on the live code ef502b8 | PR21 merge 4e44955, PR22 merge ddfa703 (live commit, writes SITE_HIDDEN=1); PR23 a441f5d marks it live | dfd7b7c3 |
| 1.5.5 | 2026-11-22 | Wrong-ID limit counted by IPv6 first 64 bits; help text says an ID is matched, not proven; version on every public page. NEVER DEPLOYED; code only in open PR14 (branch claude/brave-darwin-gdk2ck), not in master although master CHANGELOG describes it | PR14 (open) | none |
| 1.5.4 | 2026-11-22 | Wrong-ID limit made exact (one atomic count); a right ID never stopped. Never deployed, not in master | PR14 | none |
| 1.5.3 | 2026-11-21 | A name, e-mail or mobile number is never an ID; no start before the pay step. Failed both audits; never deployed | PR14 | none |
| 1.5.2 | 2026-11-21 | Owner rules v1.1 put in the game (invite by ID only, two start options, console voice). Failed both audits; never deployed | PR14 | none |
| 1.5.1 | 2026-11-20 | Pay step fix (markPaid size race, audit High); deployed dark (PAY_VIA_CONSOLE unset) | PR12 merge 1736b9a (21 Nov) | 7fb0c286 (20 Nov 18:52 UTC), rollback 0e6b70dc |
| 1.5.0 | 2026-11-20 | Console Pay step, game side (dark): payInfo, markPaid, vendored console bridge and game pack, PAY_VIA_CONSOLE switch; shipped together with 1.5.1 | PR12 | 7fb0c286 |
- Before 1.5.0: no changelog and no number ("git history shows 1.4.x"). Reconstructed markers: tags luck-2026-11-01 (f4d3a34), luck-2026-11-01b (732e640), luck-funnel-2026-11-01 (c86e050), luck-private-2026-11-01 (9d4d17c); 5 Nov runner build ebda7644b98d (draw's last step can resume, "e-mail owed" recorded atomically; live before 1.5.1); 14 Nov knowledge map (docs). Docs PRs: #10 (14 Nov), #13 (record 1.5.1 deploy), #18 versioning (27 Nov, 8842a43), #23 mark 1.5.6 live (1 Dec).
- Total versions counted: 7 (1.5.0 to 1.5.6). Grand total in this file: bar 6 + Tic Tac Toe 6 + Snakes 7 + Luck 7 = 26.

## 4. How it works
### A. The bar
- `gamesbar.js` is one self-running script. It does nothing if an element with class `cgb` already exists. It builds the strip, adds `gamesbar.css` itself if the page has not linked it, and mounts right after the page's "Skip to the content" link so that link stays the first Tab stop. The bar has no z-index of its own (only the phone sheet has one).
- Which game is "current": the script tag's `data-game` attribute (tambola, bingo, tictactoe, snakes, luck, draw, home), otherwise the first part of the web address (housie., bingo., tictactoe., snakes., luck., luckydraw., home., corporatetambola, or the matching corporate-*.pages.dev name). `aria-current="page"` goes on the link whose address equals the page you are on; on the site's other pages the link says `aria-current="true"`.
- v6 game list: Corporate Housie (Tambola), Corporate Bingo, Corporate Lucky Draw. Each opens `https://console.corporatetambola.com/?from=<site>&visit=first&demo=<tambola|bingo|luckydraw>` (the `from` value comes from the site the bar sits on: housie, bingo, luckydraw, home, tictactoe, snakes, luck, or "games"); the current site's own entry keeps its own address as the "you are here" link. The mark links to https://home.corporatetambola.com/. The line "Close group online games" shows at 1440 px and wider. The small CORPORATE line is 12.5 px (the readable minimum the tests enforce). Never the word "private"; never the old hub games.corporatetambola.com.
- How a site uses it (README): copy `gamesbar.js` and `gamesbar.css` unchanged into the site's public folder (and into the build's file list), link `<link rel="stylesheet" href="/gamesbar.css?v=2">` and `<script src="/gamesbar.js?v=2" defer></script>` on every public page (raise `?v=` whenever the files change), serve both with `Cache-Control: no-cache` (Cloudflare Pages otherwise keeps them 4 hours), works under a CSP of `script-src 'self'; style-src 'self'`, add the checksum test from `checksum.test.ts.example` (it removes carriage returns before hashing because git may check files out with CRLF).
### B, C, D. The hidden games
- A small middleware, `pages/functions/_middleware.ts`, calls `apps/edge/src/site-hidden.ts` (`siteHidden`). With the variable `SITE_HIDDEN=1` the landing page and the sales pages (/, /index, /about, /brochure, /pricing, /trust, /organizer-guide and the how-it-works pages) show a short "This game is coming soon" page with a link to home.corporatetambola.com, send noindex (meta tag and X-Robots-Tag), and /llms.txt and /sitemap.xml answer 404. Join, host and API routes are left alone, so a game that already exists stays reachable. The request path is tidied first (safe percent-decode, repeated slashes collapsed, trailing slash dropped, lower case) so `//about` and `/%61bout` cannot slip past.
- Home hides the three games from its pages with the single switch `HIDDEN_GAMES` (home 2.2.1); the console hides them with `"hiddenGames"` in config/games.json (console 0.4.1; `"hiddenGames": []` shows all six again); nothing is deleted, the three stay in the configuration, the content security policy and the API fan-out.
- The games' own mechanics (rules in plain words): Tic Tac Toe keeps the server a mailbox only (the bracket and the moves are replayed on every phone from a sealed seed; docs/RULES.md has rules R01 to R32, each with a test whose name starts with the rule number; a guard test "server does no game work" stays green); Snakes and Luck use the common 10-minute shape; all three use the public randomness beacon for fate and ties. Code map for Tic Tac Toe: docs/GAME.md. Engine rules books: FChecklist/corporate-game-core docs/*_RULES_BOOK.md.

## 5. How to build, test, deploy, roll back
### A. Changing the bar
1. Back up C:\ct\test-sites\corporate-games-bar first (no git, no other copy).
2. Edit `src/gamesbar.src.js`, `src/badges.svg` or `gamesbar.css`; raise `VERSION` in `src/build.py`; run `python -I src/build.py` (writes `gamesbar.js`, prints both SHA-256 values).
3. Check it: serve the folder (`python -m http.server 8890`) and run `node src/shots.mjs` (screenshots at 360, 390, 768, 900, 1024, 1280, 1920 px, light and dark, keyboard and aria checks, into C:\ct\test-sites\data\ui\games-bar\). One heavy command at a time on this laptop.
4. Copy the two files into EVERY site (home repo root, console public/, Housie/Bingo/Lucky Draw apps/web/public/, and each hidden game's apps/web/public/), update each site's checksum test and its `?v=` and service-worker cache name where it has one (home: sw.js; test tests/gamesbar-checksum.mjs), bump that site's version in all places, and release each site through its own PR, two audits and a BOSS deploy. Before copying v6 over a site's file, diff the two: home, Bingo, Lucky Draw and the console hand-edited their copies (the Lucky Draw copy is v5 from 2 Dec; the Housie file is a different, much smaller script and needs its page markup checked, because Housie's pages load `gamesbar.js` with no `?v=` and a 4-hour cache).
### B, C, D. A hidden game
- Clone: `gh repo clone FChecklist/<repo>` (default branch `master`). Install: `bun install`.
- Build and deploy (BOSS only, Gate D, after two independent AUDIT: PASS on the exact head; deploying also needs the owner's go for any change in visibility): `bun run pages:build` (writes pages/public and version.json), then from `pages/`: `npx wrangler@3 pages deploy public --project-name <corporate-tic-tac-toe | corporate-snakes-and-ladders | corporate-luck-by-chance> --branch main --commit-dirty=true` (the repo script `bun run pages:deploy` uses `bunx`, which fails on this laptop). Database changes are the numbered files in apps/edge/migrations, run first after a backup. Credentials: user environment variables CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID (never print).
- Write the live deployment id down BEFORE deploying (`node tools/list-deploys.mjs` or the dashboard); after, `curl https://<address>/version.json` must show the new version, the commit and `dirty:false`.
- Roll back: Cloudflare dashboard, Workers and Pages, project, Deployments, choose the recorded id, roll back. Database changes are not rolled back. No rollback id is recorded for the three current live deploys (e6a326c6, c41b23d7, dfd7b7c3): read the previous id from the dashboard before touching them.
- To SHOW a hidden game again (owner decision A10 first): delete the `SITE_HIDDEN = "1"` line in pages/wrangler.toml (the file overrides dashboard variables on every deploy, so the old advice "unset it in Cloudflare Pages, no deploy needed" no longer works), release and deploy; also set home `HIDDEN_GAMES` and console `hiddenGames` accordingly and add the game to the bar. To HIDE it again: put the line back and redeploy.
- Version bump touches together: version.json, apps/edge/src/releases.json (Luck: version.json only), CHANGELOG.md; `apps/web/test/version-stamp.test.ts` checks they agree. Footers of the static pages do not show the version in these three repos.
- Gotchas: never edit apps/edge/src/console-bridge/ (copy from the console repo); open PRs with version numbers above the live line must be renumbered before any merge; Windows short paths.

## 6. Tests
- Bar: no tests in the canonical folder itself (only `checksum.test.ts.example` and the screenshot script). Each site's own tests pin its copy: home tests/gamesbar-checksum.mjs (SHA-256 of js and css, pins home's edited copy); Bingo and Lucky Draw `brand-site.test.ts` (checksum) and `gamesbar.test.ts` (exact link list; Lucky Draw 1.5.6 added the link-list test and a plant check that fails on a broken link: "10 test files 89 pass 0 fail"); console tests/gamesbar.test.ts and tests/hidden-games.test.ts (falsified by hidden3-create-tile-shown, hidden3-switch-ignored-llms, hidden3-bar-not-trimmed, hidden3-starts-hidden-game); Housie `origin.test.ts` pins its bar links. No site checks that its copy equals the canonical folder, which is why the copies drifted.
- Hidden games: `bun test packages apps tools/control-worker` (whole suite, one process; run every test file as its own process on this machine because mock.module leaks); `apps/edge/test/site-hidden.test.ts` (switch off = unchanged, on = coming soon, join/host/API untouched, path-tidy cases); `apps/web/test/version-stamp.test.ts`. Tic Tac Toe has about 110 test files in apps/edge/test and a rules test per rule R01 to R32. There is NO CI workflow (.github) in any of the three repos, so nothing runs automatically. Test counts at the last runs are not recorded in releases.csv for these three: unchecked.
- Gaps: no end-to-end browser journey for any of the three; the games are placeholders live.

## 7. Audit history
| Subject | Head | Verdict | Date | Where |
|---|---|---|---|---|
| Versioning PRs for TTT, Snakes, Luck, Lucky Draw (4 PRs) | TTT 11 a90e919, Snakes 19 5eb675c, Lucky Draw 7 dc1a467 | PASS | 27 Nov | marketing-ledger boss/AUDIT-versioning-x4-2026-11-27.md |
| SITE_HIDDEN switch PRs (TTT 13, Snakes 21, Luck 20; the 1.6.6 / 1.5.7 / 1.5.7 branches) | not recorded | PASS x3 | 27 Nov | boss/AUDIT-sitehidden-x3-2026-11-27.md |
| SITE_HIDDEN on the live code (TTT 14, Snakes 22, Luck 21) | not recorded | PASS with Mediums (the third PR's verdict is in the file); Mediums fixed in the path-tidy follow-up (findings M1, M4, L3) | 27 Nov | boss/AUDIT-sitehidden-live-x3-2026-11-27.md |
| TTT PR9 (1.6.4 pay step) angle 1 | 9bb3119 | PASS | 27 Nov | boss/AUDIT-ttt-9-a1-2026-11-27.md |
| TTT PR12 (1.6.5 pay only through console) | d368075 round 1; 8928039 round 2 | FAIL; PASS | 27 Nov | boss/AUDIT-ttt-12-2026-11-27.md, -round2 (PR still OPEN, not merged) |
| Snakes PR20 (1.5.6 pay only through console) | 942aa5b round 1; 4703850 round 2 | FAIL; PASS | 27 Nov | boss/AUDIT-snakes-20-2026-11-27.md (PR still OPEN) |
| Luck PR19 (1.5.6 pay only through console) | c12b63f | PASS | 27 Nov | boss/AUDIT-luckbychance-19-2026-11-27.md (PR still OPEN) |
| Luck 1.5.1 pay step (PR12) | audits "the same two PASS" as 1.5.1 | PASS + PASS | 20 Nov | CHANGELOG.md |
| Luck 1.5.2 and 1.5.3 | not recorded | FAIL + FAIL each (never deployed) | 21 Nov | CHANGELOG.md |
| Luck 1.5.4 | not recorded | one PASS, one FAIL (1 High, 1 Medium) | 22 Nov | CHANGELOG.md |
| Bar v5 (Lucky Draw PR15), bar links in Housie PR48 and Bingo PR18 | 6042aad (Lucky Draw) | two PASS each | 2 Dec | audits.csv / PR comments |
| Bar v6 and the canonical folder | none | NOT audited (no repo, no PR) | | |
| Hidden-game 1.3.2 / 1.3.1 / 1.5.6 live deploys | | two audits per PR above; deploy records not in releases.csv for these three | | |
Audits for the Dec 2026 "Docs: mark live" PRs (#16, #24, #23): none recorded (docs only).

## 8. Owner rulings that apply
- 27 Nov 2026 (owner decision, BOSS "boss decision 27 Nov"): only Tambola, Bingo and Lucky Draw are shown; the other three are hidden by ONE switch each, nothing deleted ("hide the public pages of this game without deleting anything").
- 1 Dec: all games only through console.corporatetambola.com. 2 Dec: hidden games are listed nowhere (not in the bar, cards, footers); no "Coming soon" word for any game on the other sites; bars name the sister game "Corporate Housie (Tambola)" (X5). Release of the three: owner decision A10 still open.
- 31 Oct game rules (memory game-rules-owner-decisions-2026-10-31): never change a number without the owner; if a number conflicts, the owner's latest typed message wins.
- Common rules that bind these games when they are ever shown: BOSS X1 to X7 (no we/our/us, auto-deleted not erased, invite allowed, rupee sign for India, "Free up to 10 people" only, "participants"), payment only via Moneypenny Credits and IT Services/Razorpay with the PAY switches OFF, no agree boxes, retention v1.2 (participants 24 h, winners and chain 365 d), fairness wording must be true in the code, flowery favour-the-user text.
- Bar-specific design rules: small CORPORATE line at least 12.5 px; never the word "private"; never the old hub address; the current game marked with aria-current; works with a strict CSP.

## 9. Known faults and pending work
- Bar: the canonical v6 is NOT in any site; every site carries a different file (see section 2); no site's test compares its copy with the canonical folder; the canonical folder has no git and no GitHub repo (single copy on one laptop); pending.csv rows "corporate-games-bar" (OPEN, BOSS all-report) and "P6 follow-up" (a copy-over would undo home's console links); checklist-50 row 9 (bars identical on the three live sites, Lucky Draw on all; "In build B2"). Housie's live bar still lists the three hidden games and says "Close group online engagement" (the word "engagement" is banned for player screens, rule W4); Snakes and Luck bars link "Corporate Tambola" to corporatetambola.com (redirects to home) and omit Lucky Draw. The Housie page loads gamesbar.js without `?v=` (4-hour cache): add it in the next Housie release.
- Hidden games: decision A10 open (release or keep hidden); no rollback ids recorded for the live deploys; no CI in the three repos; many old open PRs (as of 2 Dec: Tic Tac Toe 10 open, Snakes 19, Luck 17) with version numbers that would collide with the live line (TTT 1.4.x to 1.6.6, Snakes 1.4.x to 1.5.7); Luck 1.5.2 to 1.5.5 are described in master's CHANGELOG but their code is not in master (open PR14); the three still show the older hand-copied footers without the version; Luck version.json "note" still talks about 1.5.5 as the newest and "Not deployed". STATE-GAMES decision list item F10 ("only three offered, others hidden, no coming soon") reads YES for home but NO for the console, Housie, Bingo and Lucky Draw in COMPARE-GAMES (their bars or lists still show the hidden games or "coming soon"; Bingo and Lucky Draw bars were fixed later on 2 Dec, Housie's still lists them).
- Not built: a shared "check my bar against canonical" test; a git repo for the bar; Moneypenny Chat/Credits on the hidden games; API Hub manifests exist for tictactoe, snakes and luck but not for Lucky Draw (STATE-GAMES).
- Contradictions between records:
  1. pending.csv row "P6 follow-up" says the canonical source "still has Lucky Draw soon:true"; the canonical file on disk (12:37 IST) is already v6 with Lucky Draw a live console link and the three games gone. The pending row is older than the file.
  2. README of the bar says each site's copy is an edit of "v1/v2/v4"; the clones show v2 (home, Bingo), v3 (console, Tic Tac Toe), v5 (Lucky Draw) and two kinds of small old strips (Housie, Snakes, Luck); no v1 or v4 was found.
  3. checklist-50 row 9 says "Bars Live (v5/v2/v1)": Housie's bar is not v1 of the canonical bar but a separate 1.7 KB script.
  4. CHANGELOG 1.3.2 / 1.3.1 / 1.5.6 bodies still say "Nothing is deployed and the switch is OFF by default" under a heading that now says "(live)" and wrangler.toml has the switch ON: the heading was updated on 1 Dec, the body was not.
  5. docs/REPO-KNOWLEDGE.md of Tic Tac Toe says "up to 10,000 players"; the owner's rules (31 Oct) and the game-core rules book say cap 2,000.
  6. STATE-CLOUDFLARE lists the production branch as `main` for all Pages projects while the repos' default branch is `master`: normal, because the deploy is made by hand with `--branch main`.
  7. Luck's own CHANGELOG order: 1.5.2 to 1.5.5 headings sit above 1.5.1 and below 1.5.6 as if they were released; 1.5.6 was built on the live code, not on them.

## 10. Where to find more
Canonical bar: C:\ct\test-sites\corporate-games-bar (README.md). Repos: FChecklist/corporate-tic-tac-toe, corporate-snakes-and-ladders, corporate-luck-by-chance (each: CHANGELOG.md, docs/REPO-KNOWLEDGE.md, docs/DEPLOYS.md, docs/GAME.md or similar, docs/RULES.md in Tic Tac Toe, KNOWLEDGE-MAP.md, version.json, apps/edge/src/releases.json), FChecklist/corporate-game-core (README, VERSION 0.9.11, docs/VERSIONS.md, docs/TICTACTOE_RULES_BOOK.md, SNAKES_RULES_BOOK.md, LUCK_RULES_BOOK.md, JOURNEY_MODEL.md). ops-register: STATE-GAMES s8, MASTER-PLAN-100 row A10, checklist-50 rows 9 and 10, releases.csv, audits.csv, pending.csv, VERSIONS.csv, STATE-CLOUDFLARE (Pages projects, domains, deploy ids). marketing-ledger boss: AUDIT-sitehidden-x3 and -live-x3, AUDIT-versioning-x4, AUDIT-ttt-9-a1, AUDIT-ttt-12 (+round2), AUDIT-snakes-20, AUDIT-luckbychance-19 (all 27 Nov 2026). Memory notes: game-rules-owner-decisions-2026-10-31, games-console-only-gate-2026-12-01, boss-state-2026-10-29 (bar built), fairness-wording-all-products-2026-10-29.

## 11. First 5 steps for a fresh session
1. `cd C:\ct\ops-register; git pull origin master`; run GATE 0; read NOW.md, this file, STATE-GAMES s8, MASTER-PLAN-100 row A10, checklist-50 rows 9 and 10.
2. Do not start work on the bar until you have copied C:\ct\test-sites\corporate-games-bar to a safe place (it has no git), and check whether builder B2 already opened bar PRs in housie, bingo and luckydraw (`gh pr list`).
3. Diff each live site's gamesbar.js against the canonical v6 (SHA-256 prefixes in section 2) and decide the plan: replace with v6 per site, one PR each, updating each checksum test and `?v=`.
4. For the hidden games, do not change visibility: owner decision A10 is open. Read the live `/version.json` of tictactoe., snakes. and luck. (expect 1.3.2, 1.3.1, 1.5.6, "Coming soon") before any edit; record the live deploy id as the rollback id.
5. Keep the three hidden everywhere (no bar entry, no card, no footer); renumber or close old open PRs before any merge so version numbers cannot collide; two audits and the BOSS deploy rules apply as for every other game.
