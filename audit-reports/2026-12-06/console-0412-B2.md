# Audit B ROUND 2: corporate-console PR 24 (release/0.4.12), closed YES/NO check

- Repo: FChecklist/corporate-console, branch release/0.4.12
- Head verified: `git rev-parse HEAD` = 46d79d17212acbdc83b88f7244385ac311056848 (matches required sha; `git ls-remote origin release/0.4.12` agrees). Tree clean.
- Fresh clone: C:\ct\aud-console-b0412b (`--no-checkout`, `core.autocrlf false`, then checkout). One clone attempt printed a connection error; the reflog shows the clone completed and the head was re-verified with ls-remote.
- `bun install --frozen-lockfile` ok (14 packages).
- Clock at check: 2026-12-06T07:01Z (12:31 IST).
- No deploy, no payments, no Vercel touched.
- Round 1 (console-0412-B.md, head 54ad95cd) had FAIL 12 and FAIL-adjacent note on "Tick one game" in create.js. Both are fixed at this head; round 2 re-checks everything against 46d79d17.

| Step | Answer | Evidence |
|---|---|---|
| 1 | YES | package.json:3 "0.4.12"; releases.json:3 version 0.4.12 and releases.json:9 0.4.11; CHANGELOG.md:6 "## 0.4.12" with "## 0.4.11" at line 20; docs/KNOWLEDGE.md:3 and :71 cite 0.4.12 |
| 2 | YES | releases.json:4 releasedAt "2026-12-06T05:15:00.000Z": after 04:10:00Z, before now (07:01Z) |
| 3 | YES | public/sw.js:8 `const CACHE = "console-shell-v4"` |
| 4 | YES | public/screens/create.js:78-82 builds one radio per live, non-hidden game in GAME_ORDER (tambola, bingo, luckydraw); names come from config/games.json ("Corporate Housie (Tambola)", "Corporate Bingo", "Corporate Lucky Draw"); each card has a logo (LOGOS, create.js:26, public/icons/game-*.svg present) and a name span; no `checked` attribute on the input (only the read at create.js:48). Hidden games get `hidden` from build.mjs:48 via hiddenIds(cfg). tests/release-0-4-12.test.ts:39 asserts the three names in order |
| 5 | YES | create.js:41 Continue `disabled: true`; create.js:51 `cont.disabled = !g`; "Please choose a game to go on." = public/core/errors.js:13 CHOOSE_GAME, shown at create.js:63 |
| 6 | YES | public/screens/create.js:38 `role: "radiogroup", "aria-required": "true"` on the fieldset |
| 7 | YES | functions/_lib/auth-core.ts:305 `if (!game \|\| !hasOwnProperty(origins, game)) return fail(400, "choose_game", "Please choose a game to go on.")` inside the /auth/begin route (line 297). Client also refuses at public/core/api.js:131 |
| 8 | YES | public/screens/mygames.js:13 FILTERS = All / Next and Current / Completed / Draft |
| 9 | YES | public/screens/mygames.js:110-113: "Your next game" section first, then "Other coming-up games", "Drafts", "Completed" |
| 10 | YES | public/screens/mygames.js:69 mainLabel "Open control room" for every group "next" card (live and upcoming, incl. the "Other coming-up" section); public/screens/nextgame.js:42 same button on the big card |
| 11 | YES | public/screens/home.js:27 "Create a new game" button; home.js:35 `.slice(0, 3)` on To do; home.js:38 next-game card |
| 12 | YES | public/screens/billing.js:64 button text "Copy Payment Link"; `git grep -n "Copy link for finance" -- public/` returns nothing (exit 1), comments included |
| 13 | YES | payLinkText beside Pay: home.js:60 (To do, waiting_payment), mygames.js:78 (shown when the "Pay now" button, status.js:71, is present), billing.js:62, nextgame.js:43. All go through ui.js:75-79 copyPayLink -> `ctx.api.payLink` (POST /pay/link), not handoff |
| 14 | YES | `git grep "Tick one game"` in public/ and tests/ returns nothing (exit 1); create.js:38 reads "Choose one game to go on."; the hint line is the only wording of it |
| 15 | YES | public/screens/nextgame.js:11 OVER = {finished, cancelled} (not_started not in it); nextgame.js:13 groupOf sends not_started to "next" (status.js:24 maps it to overdue, not draft). Test: tests/release-0-4-12.test.ts:167 "G1: a game that did not start (not_started) is NOT grouped as Completed" (passes) |
| 16 | YES | every `USD` hit in public/ is a code value or a comment (api.js:180/184, boot.js:104, currency.js:1/3/5/7/11, pay-link.js:10, billing.js:16/17). Visible labels are "US$" (currency.js:6, billing.js:17, billing.js:42 mk("USD","US$")) |
| 17 | YES | no razorpay host in public/_headers, build.mjs or the CSP; the only public/ hit is the word "Razorpay" in billing.js:11 copy text. `git diff --stat 61187d2 HEAD -- config/games.json` empty; blob md5 ee42c979806990b3e9835738a0be26a9 at both commits |
| 18 | YES | `bun test --isolate tests/release-0-4-12.test.ts`: 24 pass, 0 fail, 189 expect() calls, 24 tests across 1 file |
| 19 | YES | `bun test --isolate tests/release-0-4-11.test.ts`: 10 pass, 0 fail, 74 expect() calls, 10 tests across 1 file |
| 20 | YES | `git diff --name-only 61187d2 HEAD`: 97 paths, all under public/, functions/, tests/, tools/, docs/ or the root CHANGELOG.md, package.json, releases.json. No .env, credential or game-repo path (the only "cred" matches are tools/mutations/c0412-credit-*.json, a filename containing "credit") |

## Notes (not scored)
- Round 1 findings now closed at this head: "Copy link for finance" removed everywhere in public/ (step 12); "Tick one game to go on." reworded (step 14); the not_started grouping now has a named test (step 15).
- Round 2 found no new failure.

CONSOLE0412-B2 PASS (all YES)
