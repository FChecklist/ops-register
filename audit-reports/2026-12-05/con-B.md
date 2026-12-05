AUDIT: PASS
Head audited: 8a8f551ac462b3d89b0f4cbf13b0dda6eaf4c80f (independent session, auditor B)

Scope: BRIEF.md items 1-7 and rules, checked against the files in git (diff vs 0328e97 and f5c9854), plus a fresh `bun build.mjs` output (dist/). No tracked file was edited; `git status` ends with only the untracked bun.lock. No commit, no push.

## Tests
- `bun test --isolate tests`: **1539 pass, 0 fail**, 85 files (matches REPORT).
- Build: `bun build.mjs` ok; dist/version.json = 0.4.6, commit 8a8f551ac462.

## Planted breaks (all reverted with git checkout; each guard went red)
1. public/core/status.js: "Published, nothing to pay" -> "Published, free game": customer-text-guard 1 fail (item 2 guard).
2. functions/_lib/retention.ts: "kept 365 days" -> "kept 90 days": legal-line + rules-410 retention test, 2 fail (item 4 guard).
3. public/gamesbar.js: appended a byte: gamesbar.test 1 fail (item 6 guard).
4. wrangler.toml PAY_VIA_MONEYPENNY "1" -> "0": release-0-4-6 1 fail (flag guard).
5. package.json version 0.4.6 -> 0.4.5: 6 fail across suite (release, version agreement).
6. functions/_lib/pay-core.ts: kind busy message -> "Credits are refreshing": 8 fail (pay-chain-its, customer-text-guard, release) (item 5/7 guard).
7. public/core/steps.js: step 6 sentence -> "Then pay (step 6).": publish-step-no-payment 1 fail (item 3 guard).

## Requirement checks
- Item 1: guard widened (labels, server replies, packages); first-person words removed from shared screens. Met.
- Item 2: no "free" in dist html/txt/xml/json except "Free up to 10 people" (and the old 0.4.4 note, which now reads "Free up to 10 people"). Remaining "free" in code is internal identifiers/comments only. Met.
- Item 3: draft caption/next line no longer mention paying; step 6 sentence is conditional on more than 10 people. Met (see LOW-1).
- Item 4: the legal line is identical in public/index.html:23, public/pay-link.html:24, dist/games/index.html:41, dist/llms.txt:5, seo.mjs:10, functions/_lib/retention.ts:7, packages/game-pack/zc-flow.js:10,221,268,381, account.js:12. No old-wording variants found. Met.
- Item 5: message plain, kind, says what to do (pay-core.ts:29). Met.
- Item 6: vendor/gamesbar/ copy + CANONICAL.json; sha256 of vendor and public copies match recorded hashes (d2e437bf..., 6b0311de...); CHANGELOG says where canonical lives. Met.
- Item 7: test with real credit-order.js copy + real Moneypenny rail copy (SOURCES.json hashes), 12 tests, refusals covered. Report states plainly that live Moneypenny rail.ok:false means no credit order can open today. I could not re-read the live services; I accept the source-based reasoning. Flags reported: wrangler.toml MNP_URL, PAY_VIA_MONEYPENNY="1". Met.
- Version: package.json, releases.json (0.4.6 userNote), CHANGELOG, KNOWLEDGE.md and dist/version.json/changes.html all 0.4.6.
- Rules: no postal address/city words in deployed files (only "web address" meaning URL, unchanged); rupee sign used; no tick box added; Devanagari 139 mark present (public/index.html, 404, owner-funnel); no price number, refund wording or seller identity change found in the diff of public/functions/config/packages.
- HTML: all 6 built pages have title, description, html lang; no <img> without alt; only mailto is hello@corporatetambola.com (same everywhere).

## Findings
- LOW-1 public/core/steps.js:10 and the six-step list: "Step 6: Pay" is still listed for every game (only its sentence is conditional); and a draft's banner still lists 6 steps. Builder disclosed it. Not a rule break.
- LOW-2 CHANGELOG/REPORT: 13 older mutation files in tools/mutations no longer match their target (pre-existing, disclosed).
- LOW-3 tests/accessibility and stamp-release failures at the builder's start were not explained (they pass for me, 1539/0); likely timing.
- I did not run a browser contrast check; the diff changes no colours or CSS other than the vendored (byte-identical) bar.

## OWNER items (do not fail the audit)
1. Live Moneypenny cannot open a credit order (rail not merged/configured); deploy console now (Buy shows kind message) or wait.
2. Secrets/pairing: MNP_KEY, MNP_SECRET, MNP_WEBHOOK_SECRET; Moneypenny ITS_* settings; IT Services MNP_* settings; Moneypenny inr_packs = IT Services price list. Unverifiable here.
3. Games bar v3 vs newer v6: owner decision.
4. Games must re-vendor shared screens to show new words; each game's PAY_VIA_CONSOLE is theirs (unknown).
5. Games' own tick boxes (terms, "Tick the prizes") are outside this repo.
6. Rollback target: the live 0.4.5 deployment.
