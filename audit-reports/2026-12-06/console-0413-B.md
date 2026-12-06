# Audit B: corporate-console PR 25 (release/0.4.13), closed YES/NO check

Audited head: **d8cf75be21fe15d88aed1785c4e1b03a8ce57e3c** (`d8cf75b console 0.4.13: c0411-sw-cache-old points at cache v5`), which is the coordinator's moved head. Previous head 03999f171e6099df00386631d4c185d37fa7272c is one commit behind it.
Base: origin/release/0.4.12 (deployed commit e8bd4dd5bd1a).
Clone: C:\ct\aud-console-b0413 (fresh `git clone --no-checkout`, `core.autocrlf false`, branch release/0.4.13, `git rev-parse HEAD` = d8cf75be21fe15d88aed1785c4e1b03a8ce57e3c). `bun install --frozen-lockfile` exit 0 (14 packages).

## Steps

1. **YES.** `package.json` line 3 `"version": "0.4.13"`; `releases.json` line 3 `"version": "0.4.13"`; `CHANGELOG.md` line 6 `## 0.4.13 - 6 Dec 2026` with the 0.4.12 entry still at line 16; `docs/KNOWLEDGE.md` line 76 `## 2q. What 0.4.13 changed`.
2. **YES.** `releases.json` 0.4.13 `releasedAt` = `2026-12-06T08:10:00.000Z`, which is after `2026-12-06T07:25:18Z`.
3. **YES.** `public/sw.js` line 8: `const CACHE = "console-shell-v5"`.
4. **YES.** `public/screens/mygames.js` lines 109-113: `body.append(...[ ... section("Completed", ...)].filter(Boolean));`. The `.filter(Boolean)` is on line 113, so null parts are never appended.
5. **YES (all hits safe).** `git grep -n "append(.*null"` has one hit, mygames.js:109, which is a comment. Ternary-null hits in public/ are all safe:
   - `public/core/dom.js` `el()` skips `null`/`undefined`/`false` children, so mygames.js:78, 83-85, 97, 70, control.js:51, billing.js:76 are safe.
   - mygames.js:110-113 are inside the `.filter(Boolean)` list.
   - control.js:59/65 `group()` is guarded by `if (s) body.append(s)`.
   - gamesbar.js:54 passes null only as an argument to `name()`, which always returns an element. `badge()` returns an svg element.
   - Other hits (api.js, consent.js, currency.js, forms.js, offline.js, prices.js) are non-DOM values.
6. **YES.** `git diff --stat origin/release/0.4.12..HEAD` covers 32 files: CHANGELOG.md, docs/KNOWLEDGE.md, package.json, releases.json, public/screens/mygames.js, public/sw.js, tests/release-0-*.test.ts and tests/sitemap-content.test.ts, tools/mutations/c0411/c0412/c0413-*.json. Nothing under `functions/`, `config/`, `_headers`, `pay-core`, or `pay-link.js`.
7. **YES (scope: public/ and the full name-list check).** `git diff origin/release/0.4.12..HEAD -- public/` has only the mygames.js 2-line change (the `.filter(Boolean)` addition) and the sw.js 1-line cache-name change. A fixed-string grep of that public/ diff for `US$`, `USD`, `₹`, `INR`, `refund`, `seller`, `price`, `amount` returns nothing. Pricing, currency, refund and seller text are unchanged.
8. **YES.** `bun test --isolate tests/release-0-4-13.test.ts`: 6 pass, 0 fail (109 expect calls).
9. **YES.** `tests/release-0-4-13.test.ts` renders `renderMyGames`, `renderHome` and `renderBilling` for five shapes (only completed, no games, only drafts, only a live game, only a not_started game) and fails on `/null|undefined|NaN/`.
10. **YES.** Five files exist: `tools/mutations/c0413-billing-undefined-word.json`, `c0413-home-nan-word.json`, `c0413-mygames-null-append-next.json`, `c0413-mygames-null-append.json`, `c0413-sw-cache-old.json`. Also, `tools/mutations/c0411-sw-cache-old.json` line 1 has `find` = `const CACHE = "console-shell-v5"`, so it references console-shell-v5.
11. **YES.** `bun test --isolate tests/release-0-4-12.test.ts`: 24 pass, 0 fail (189 expect calls). `bun test --isolate tests/release-0-4-11.test.ts`: 10 pass, 0 fail (74 expect calls).
12. **YES.** Every changed path is a console file (CHANGELOG, docs/KNOWLEDGE, package.json, releases.json, public/screens/mygames.js, public/sw.js, tests/, tools/mutations/). No `.env`, credential, secret, or game-repo paths.

## Result

All 12 steps YES.

CONSOLE0413-B PASS (all YES) for head d8cf75be21fe15d88aed1785c4e1b03a8ce57e3c
