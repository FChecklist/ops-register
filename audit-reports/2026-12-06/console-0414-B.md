# Audit B: corporate-console PR 26 (release/0.4.14), closed YES/NO check

- Head audited: `a6548da43c6c44ae70620f4439e8e5227c5c6912` (verified with `git rev-parse HEAD` in a fresh clone at `C:\ct\aud-console-b0414`, `core.autocrlf false`)
- Base: `origin/release/0.4.13` = `d8cf75be21fe15d88aed1785c4e1b03a8ce57e3c` (matches the stated PR 25 head)
- Install: `bun install --frozen-lockfile` exit 0 (14 packages)
- Patch used for content checks: `git --no-pager diff -p origin/release/0.4.13 HEAD` (38 files, 267 insertions, 92 deletions)
- Deploy, payments, Vercel: not touched

## Results

1. **YES.** `package.json` line 3 `"version": "0.4.14"`; `releases.json` first entry `"version": "0.4.14"`; `CHANGELOG.md` line 6 `## 0.4.14 - 6 Dec 2026` with `## 0.4.13` still at line 18; `docs/KNOWLEDGE.md` line 76 `## 2r. What 0.4.14 changed`.
2. **YES.** `releases.json` 0.4.14 `"releasedAt": "2026-12-06T08:40:00.000Z"`; 0.4.13 is `"2026-12-06T08:10:00.000Z"`.
3. **YES.** `public/sw.js` line 8: `const CACHE = "console-shell-v6", GRANT = "console-shell-grant";`.
4. **NO.** The wording is present and the load path is correct: `public/pay-link.js` line 48 `if (r.j.covered && r.j.paid === true) { ... "Paid" ... }` and line 49 carries the exact text "Nothing is due on this link yet. Please ask the organizer to press Pay in their console." for covered-but-not-paid. However, two paths still call `paidNow()` (which sets the title to "Paid" and says "The game is paid and ready.") on `covered` alone, without checking `paid`:
   - line 20 (`watch()` poll): `if (r.j && r.j.ok && r.j.covered) paidNow();`
   - line 64 (`start()`): `if (s.j.ok && s.j.covered) return paidNow();`

   The server (`functions/_lib/pay-core.ts`) returns `{ covered: true, paid: L.status === "paid" }` for `nothing_due` too, so these two paths can show "Paid" for a covered-but-not-paid answer. The 0.4.14 diff touches only 3 lines of `pay-link.js` and does not change lines 20 or 64, so this is pre-existing. It is the same bug class the hotfix targets, and it remains open.
5. **YES.** `functions/_lib/cancel-credit.ts` line 264 `const bc = b.body?.by_currency;` builds `byCurrency`. The US$ display is in `public/screens/billing.js` line 20: `if (usd > 0 && inr <= 0) return money(usd, "USD");`, with no rupee figure. The creditView function itself does not print text; the print happens in `creditShown` in billing.js.
6. **YES.** `public/screens/billing.js` line 14: "A US$ credit is shown in US$ and a rupee credit in rupees. Credit is valid for 365 days, only in the currency it was paid in."
7. **YES.** `public/screens/billing.js` line 34 `PAID_WITH_CREDITS = "Paid with Moneypenny Credits"`; line 35 `paidAmountText` returns it when `amountMinor === 0`, and line 87 renders it in the paid rows. CSV line 40: amount cell is `Number(r.amountMinor) === 0 ? "" : ...` and currency cell is `... ? "Credits" : r.currency`.
8. **YES.** The patch touches 38 files, all console files: CHANGELOG.md, docs/KNOWLEDGE.md, package.json, releases.json, public/pay-link.js, public/screens/billing.js, public/sw.js, functions/_lib/cancel-credit.ts, tests/*, tools/mutations/*. Nothing under `config/` and no `_headers`. The only file under `functions/` is `cancel-credit.ts`, and its hunk is creditView only (by_currency plus the credit type). The older test edits (release-0-2-2 through release-0-4-13 and sitemap-content) are `releases[n]` index shifts from inserting the 0.4.14 entry at the top, not assertion changes.
9. **YES.** Every hit for `gst|price|₹[0-9]` in the + or context lines is text or a test, and none changes a price, GST or refund percentage. Hits: CHANGELOG.md (a "no change to ... prices" sentence); billing.js line 95 (CREDIT_WORDS text "takes it off the price"); releases.json 0.4.14 note (prose); tests/release-0-4-12.test.ts line 436 (`₹3,499 (US$ 51)` expectation); tests/release-0-4-14.test.ts lines 582 and 601 (`₹2,399`, `₹3,499` expectations); tests/release-0-4-9.test.ts line 908 (asserts that `GST` is absent from userNote).
10. **YES.** Every USD match in `public/` is a code value or a comment (`currency === "USD"`, `c === "USD"`, `SYMBOL`, the `mk("USD", ...)` argument, the `currencyLabel` mapping, and comments). The visible labels are "US$" (`currency.js` line 6, `billing.js` lines 26 and 54, `pay-link.js` line 10 money formatter).
11. **YES.** No Razorpay host (`razorpay.com`, `razorpay.in`, `checkout.js`) appears in `public/`, `config/`, `build.mjs` or `functions/`. `billing.js` line 11 names "Razorpay" as a word only. The CSP origins come from `config/games.json` (unchanged, blob `fb5d27843c9f151bd297802754b76f09425e4364` on both sides). `config/games.json` is unchanged.
12. **YES.** `tests/release-0-4-14.test.ts` exists (9291 bytes). `bun test --isolate tests/release-0-4-14.test.ts`: 8 pass, 0 fail (`Ran 8 tests across 1 file`).
13. **YES.** Six files exist: `tools/mutations/c0414-billing-zero-rupee.json`, `c0414-credit-usd-as-rupees.json`, `c0414-creditview-no-bycurrency.json`, `c0414-csv-zero-amount.json`, `c0414-paylink-covered-means-paid.json`, `c0414-sw-cache-old.json`.
14. **YES.** `bun test --isolate` results: `release-0-4-13.test.ts` 6 pass, 0 fail; `release-0-4-12.test.ts` 24 pass, 0 fail; `release-0-4-11.test.ts` 10 pass, 0 fail.
15. **YES.** All 38 changed paths are console files. None is `.env`, a credential file or a game-repo file.

## Verdict

**CONSOLE0414-B FAIL 4**

Step 4 fails: `pay-link.js` lines 20 and 64 call `paidNow()` on `covered` without checking `paid`, so a covered-but-not-paid answer can show "Paid". This path is pre-existing and not changed by 0.4.14. Steps 1-3 and 5-15 pass with the evidence above.

## Notes

- The first clone attempt reported a GitHub connect failure. The clone directory was nonetheless complete on inspection: `git fsck --connectivity-only` passed, the status was clean, HEAD equals the pinned sha, and both release refs resolve.
- Plain `git diff` output in this shell came back as a stat summary on some calls, so all patch checks were run with `git --no-pager diff -p` written to a file.
- Not run: a live deploy or any Vercel/payment step (out of scope).
