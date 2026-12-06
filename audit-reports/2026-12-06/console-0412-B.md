# Audit B: corporate-console PR 24 (release/0.4.12), closed YES/NO check

- Repo: FChecklist/corporate-console, branch release/0.4.12
- Head verified: 21aebdc8fdbc9ef09304e1bea742eaf2d4ff400f (matches required sha; also matches live `git ls-remote`)
- Fresh clone: C:\ct\aud-console-b0412 (`--no-checkout`, `core.autocrlf false`), `bun install --frozen-lockfile` ok
- Clock at check: 2026-12-06T06:07:30Z (11:37 IST)
- No deploy, no payments, no Vercel touched.

| Step | Answer | Evidence |
|---|---|---|
| 1 | YES | package.json:3 "0.4.12"; releases.json:3 version 0.4.12; CHANGELOG.md:6 "## 0.4.12" with "## 0.4.11" at line 20 below it; docs/KNOWLEDGE.md:3 "updated 6 Dec 2026 for version 0.4.12" |
| 2 | YES | releases.json:4 releasedAt 2026-12-06T05:15:00.000Z (after 04:10:00Z; before now 06:07:30Z) |
| 3 | YES | public/sw.js:8 `const CACHE = "console-shell-v4"` |
| 4 | YES | public/screens/create.js builds cards from config (live, non-hidden: tambola, bingo, luckydraw) in GAME_ORDER; names "Corporate Housie (Tambola)", "Corporate Bingo", "Corporate Lucky Draw"; each card has `img` logo (public/icons/game-*.svg) and name; radio created with no `checked` attribute (only read-side check at create.js:48) |
| 5 | YES | create.js: `cont` created `disabled: true`, sync() sets `cont.disabled = !g`; message "Please choose a game to go on." = public/core/errors.js:13 CHOOSE_GAME, shown at create.js start() |
| 6 | YES | public/screens/create.js:38 `role: "radiogroup", "aria-required": "true"` on the fieldset |
| 7 | YES | functions/_lib/auth-core.ts:305 `if (!game || !hasOwnProperty(origins, game)) return fail(400, "choose_game", "Please choose a game to go on.")` (route at line 297); client also refuses at public/core/api.js:131 |
| 8 | YES | public/screens/mygames.js:13 FILTERS = All / Next and Current / Completed / Draft |
| 9 | YES | mygames.js:110-113: "Your next game" section first, then "Other coming-up games", "Drafts", "Completed" in that DOM order |
| 10 | YES | public/screens/mygames.js:68-69 ("Open control room" when group is next and not an invitation); public/screens/nextgame.js:42 same button on the next-game card |
| 11 | YES | public/screens/home.js:27 "Create a new game" button; home.js:35 `attnAll.filter(...).slice(0, 3)` (To do capped at 3); home.js:38 next-game section |
| 12 | NO | "Copy Payment Link" is present (public/screens/billing.js:64), but the old text "Copy link for finance" still appears inside public/ in code comments: public/core/api.js:179, public/screens/billing.js:37, public/screens/ui.js:55. The visible label is gone; the strict "appears nowhere in public/" test fails. |
| 13 | YES | payLinkText ("copy payment link") beside Pay: home.js:60 (waiting_payment), mygames.js:78, billing.js:62; ui.js:79 calls `ctx.api.payLink`, not handoff (handoff only in openGame, ui.js:65) |
| 14 | YES | USD matches are all code or comments: api.js:177/180/184, boot.js:104, currency.js:1,3,5,6,7,11, pay-link.js:10, billing.js:16,17,42. Visible labels are "US$" (currency.js:6, billing.js:17 "US$ ", billing.js:42 mk("USD","US$")) |
| 15 | YES | No Razorpay host in public/ or any CSP: the only public/ hit is the name "Razorpay" in billing.js:11 copy text; no razorpay.* host in public/_headers or build.mjs CSP; `git diff --stat 61187d2 HEAD -- config/games.json` empty, md5 ee42c979806990b3e9835738a0be26a9 at both |
| 16 | YES | `bun test tests/release-0-4-12.test.ts`: 22 pass, 0 fail, 185 expect() calls, 22 tests |
| 17 | YES | `bun test --isolate tests/release-0-4-11.test.ts`: 10 pass, 0 fail, 74 expect() calls, 10 tests |
| 18 | YES | `git diff --name-only 61187d2 HEAD`: 88 paths, all under public/, functions/, tests/, tools/, docs/ or the root CHANGELOG/package/releases files; no .env or credential or game-repo paths |

Observation outside the checklist (not scored): public/screens/create.js:39 hint line reads "Tick one game to go on." while the choices are radio buttons; wording to review.

CONSOLE0412-B FAIL 12
