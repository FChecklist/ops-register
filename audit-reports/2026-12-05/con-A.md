AUDIT: PASS
Head audited: 8a8f551ac462b3d89b0f4cbf13b0dda6eaf4c80f (independent session, auditor A)

## Scope
Read BRIEF.md and REPORT.md, then checked the files at 8a8f551 (git diff against f5c9854 is 83 files). Built the site with `node build.mjs --env live` and scanned the built output. Nothing tracked was edited or committed. `bun.lock` was already untracked.

## Tests
- `bun test --isolate tests`: **1539 pass, 0 fail**, 85 files (150 s). This matches REPORT.

## Planted breaks (each reverted with `git checkout -- .`, tree clean afterwards)
| # | Break | Test run | Result |
|---|---|---|---|
| 1 | `public/core/status.js`: "Published, nothing to pay" changed to "Published, free game" | customer-text-guard | 1 fail (caught) |
| 2 | `functions/_lib/retention.ts`: "kept 365 days" changed to "kept 30 days" | legal-line | 1 fail (caught) |
| 3 | `functions/_lib/pay-core.ts`: busy message reverted to "Credits are refreshing" | release-0-4-6 and pay-chain-its | 8 fail (caught) |
| 4 | `vendor/gamesbar/gamesbar.js`: one byte appended | gamesbar | 2 fail (caught) |
| 5 | `wrangler.toml`: PAY_VIA_MONEYPENNY changed to "0" | release-0-4-6 | 1 fail (caught) |
| 6 | Vendored IT Services `credit-order.js`: INR changed to USD | pay-chain-its | 1 fail (caught) |
| 7 | Vendored Moneypenny `itservices-rail.js`: `amount_minor` renamed in the request | pay-chain-its | 8 fail (caught) |

All seven guards fail when broken.

## Requirement check (BRIEF items 1 to 7)
1. **Guard reads one-word labels and server replies: met.** The guard is widened and the "We could not..." sentences it found are fixed. The built text has no first-person words in what I scanned.
2. **Only "Free up to 10 people": met.** In the built pages, `llms.txt`, `version.json` and the `functions` code, the only customer-facing "free" is "Free up to 10 people". The remaining "free" hits are code identifiers (`state === "free"`, `s-free`, `opts.free`) and code comments. Status text now reads "Nothing to pay". Plant 1 proves the guard.
3. **Publish step does not mention payment: met, with one LOW note.** `tests/publish-step-no-payment.test.ts` exists and passes. The six-step list still shows "Step 6: Pay" for every game, and only its sentence is conditional. The builder disclosed this.
4. **Legal line: met.** The exact owner wording appears on the pages, `llms.txt`, `retention.ts` and in the What's new text. I found no other retention figure (no 7, 30 or 90 days) in the built text.
5. **Pay-unavailable message: met.** The new message is plain and kind, with no first-person words. Plant 3 proves its guard.
6. **Games bar: met.** The bar is vendored in `vendor/gamesbar/` with hashes in `CANONICAL.json`, and the test reads nothing outside git. The CHANGELOG says where the canonical bar lives. Plant 4 proves it.
7. **Paid path: met.** `tests/pay-chain-its.test.ts` has 12 tests. It runs byte-copies of the real `credit-order.js` and the real Moneypenny rail, with the copies hash-pinned in `SOURCES.json`. Plants 6 and 7 show it fails when either side drifts. The REPORT states plainly what live Moneypenny `rail.ok:false` means: nobody can buy credits yet.

## Rule check on the built output
- Version: `package.json`, `releases.json[0]` and the built `version.json` all say 0.4.6. The footer reads `version.json` at runtime. `changes.html` lists 0.4.6. `docs/KNOWLEDGE.md` and CHANGELOG were updated.
- Pages: index, changes, signin, pay-link, games and 404 each have one `<title>`, one meta description and `<html lang>`. No `<img>` lacks alt. There are no `undefined` links and no `Rs` before a number. The only mailto is hello@corporatetambola.com.
- The Devanagari 139 mark is present (`index.html:34`). No tick boxes are added.
- No postal address, street or city word in customer text. The only "address" words are "e-mail address" and "the address may have a typo" (a web address). `changes.html` repeats the 0.4.5 note "the address words stay off every page". It is an old note, not a postal address.
- No price number, refund wording or seller identity was changed. I checked this through a diff grep of the changes.

## Findings
- **LOW**: the "Step 6: Pay" label still shows on the six-step list for every game, including games up to 10 people. This is disclosed. See `public/core/steps.js`.
- **LOW**: the live 0.4.5 `changes.html` text uses "address words" (old note, unchanged this release).
- **LOW**: `wrangler.toml` comments contain the word "free" ("free database"). They are not customer-facing.
- No HIGH or MEDIUM defects found.

## OWNER (does not fail the audit)
- Moneypenny's rail is not merged or deployed, so Buy shows the kind message and no money can move. Decide whether to deploy now or after the Moneypenny rail.
- The secrets and cross-system pairing cannot be checked from this clone: MNP_KEY, MNP_SECRET, MNP_WEBHOOK_SECRET, Moneypenny `inr_packs` equal to IT Services' list, and the IT Services site key.
- Games bar v6 versus v3.
- The unchanged games' own screens (tick boxes, shared-screen re-vendor via `tools/vendor-pack.mjs`).
- Each game's `PAY_VIA_CONSOLE` value is unknown from here.
