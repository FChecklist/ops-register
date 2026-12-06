# PAYLOOP-A2: independent audit A (with falsification) of corporate-console 0.4.11 (PR 23, release/0.4.11)

Auditor: Claude (Sonnet 5.5), 6 Dec 2026. Fresh clone `C:\ct\aud-console-a0411b`, core.autocrlf=false, `git rev-parse HEAD` = `61187d2598f473ae00cdec5fd08a2142149201ff` = PR 23 head (gh pr view). Merge base = `d19c1914ff1f` (tip of base branch claude/master-console-complete-882589). Nothing deployed, no payment made, no Vercel.

## 1. Diff read in full (45 files, +381/-107)
Code: public/core/api.js, currency.js, errors.js, index.html, signin.html, pay-link.html, pay-link.js, screens/billing.js, screens/ui.js, sw.js. Plus CHANGELOG, KNOWLEDGE, releases.json, package.json, 20-odd test files re-pinned, new tests/release-0-4-11.test.ts (10 tests), tests/support/run-pay-link.mjs, 7 mutation files. No change under functions/ (the console's /pay/link route already existed; it needs x-console:1 + cookie, which api.js `own()` sends for POST).

## 2. Every Pay entry point
Grep of public/ for handoff / "pay" / openGame / payLink / paylink / to=pay:
- Billing Pay -> openGame(ctx,g,"pay"); Home "Waiting for payment" Pay -> openGame(..."pay"); My games Pay (rowActions target "pay") -> openGame(..., a.target); all reach `payGame` -> `api.payLink` -> `POST /pay/link`. `openGameOnce`/`api.handoff` only for open/publish/new/copy. No call of handoff(...,"pay") remains in public/.
- Copy link for finance (Billing) -> `api.payLink`. The old game route `/api/z/<id>/paylink` is no longer referenced in public/.
- payLink only accepts a result URL of form `<consoleOrigin>/pay/<20-80 url-safe chars>`; a game address is rejected as wrong-address.
PASS.

## 3. Gap hunt
- Double click: `openGame` has a WeakSet guard (`opening`), released in finally. PAY4 proves release after failure. The guard itself is NOT pinned by any test (see mutation M1 below: removing it passes the whole suite). Server side the pay page protects against double spend (smoke-pay double-click tests; pay-link.js `go.disabled`). Also: the guard is released right after `location.assign`, so a third tap during navigation could mint a second link and stop the first (/pay/link "a new link each time, the old one stops"); the page then shows the existing "ask for a new one / Try again" text. Low risk, not a regression (the guard predates 0.4.11), but untested. Non-blocking.
- Stale token: pay-link.js: info not ok -> server message + "Press Try again, or ask the person who sent you this link for a new one"; covered -> "already paid". OK.
- 401: api.payLink maps 401 -> "no-key" -> payError -> "Please sign in again."; 5xx/unreachable -> `message` from the route if present else PAY_FAILED ("nothing was taken ... try again"). Tested in PAY4/PAY6. Billing Copy link uses the same. OK.
- Cap not a pack size: client only checks /^\d{1,6}$/ and sends nothing when empty ("no-size", tested). A cap that is not a pack size is rejected server side (`mine()` -> ownGame checks the game's own size, "size_changed"/"no_item" paths; Moneypenny quote 404). Client then shows route message or generic line. Acceptable; no client test with a non-pack number, server logic unchanged.
- INR vs US$: switch labels "INR" / "US$"; no user-visible "USD" (grep: only code identifiers/internal enum). pay-link.js money(): "US$ 12.34" or rupees. No "GST" string anywhere in public/ or functions/ (so none on US$). Nothing chosen = country decides (route rule). OK.
- Refund wording: NO_REFUND = "...payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." Unchanged by 0.4.11. The words "same currency" are not in any customer text; and the Moneypenny credit line on Billing shows `money(mc.inrMinor,"INR")` (rupees only). Now that Billing lets a host pay in US$, a US$ payer's returned credit is displayed in rupees only, with no "same currency" sentence. Pre-existing and out of this PR's stated scope; recorded as follow-up, not a fail of this release.
- CSP/config: built a test dist (`node build.mjs --env test`): CSP frame-src carries only the IT Services payframe origin from config/games.json (payframeOrigins), no razorpay host anywhere in CSP/config/functions. The only "Razorpay" in public/ is the unchanged PAYEE sentence ("Payment is taken by IT Services by Rajat Agarwal through Razorpay") in billing.js. Pay code (PAY8) contains no razorpay/handoff/game origin.
- Secrets: grep of the added lines for secret/key/token/rzp_/sk_live/BEGIN: only the CHANGELOG/releases sentence "No ... MNP_MASTER_SECRET" (a name, no value). Tracked files with "secret" in the name are the pre-existing SECRETS_NAMES.md and deploy helpers. Email kept in sessionStorage ("cg-pay-email", this tab only, removed on read, never in a URL; tested PAY1/PAY7). A kept email stays if the page never loads; session scope only. OK.

## 4. Tests and falsification
- Full suite, one file at a time (`bun test --isolate <file>`, local RAM was enough, partner laptop not used): 88 test files, 88 with 0 fail, 1518 pass in total; tests/release-0-4-11.test.ts 10 pass 0 fail.
- Repo's own mutations: `node tools/falsify-run.mjs --store tools/mutations --id ...` for all SEVEN c0411-* files (the six plus c0411-sw-cache-old): baseline green, each mutation RED: c0411-pay-goes-to-game, c0411-paylink-asks-game, c0411-paylink-no-currency, c0411-pay-error-silent, c0411-pay-email-not-filled, c0411-currency-not-saved, c0411-sw-cache-old -> "7 of 7 mutations caught". (Needs bun.exe on the Windows PATH: a first attempt with a shim only gave exit 127 = baseline red, a setup artefact, not a repo fault.)
- My own mutations (applied to the working tree, run against release-0-4-11 + kept-games-flow + wp08-handover, restored with git checkout after each):
  - M2 payGame sends item "" instead of the row's cap: CAUGHT (3 fail)
  - M3 token length regexp {20,80} -> {1,80}: CAUGHT (1 fail)
  - M4 Billing Copy link drops the chosen currency: CAUGHT
  - M5 organizer e-mail no longer kept for the payment page: CAUGHT
  - M6 no-key no longer says "Please sign in again.": CAUGHT
  - M7 signin.html Games bar back to ?v=3: CAUGHT (SW1)
  - M8 double-tap guard never released: CAUGHT (PAY4)
  - M9 401 treated as a plain refusal: CAUGHT
  - M10 switch label "US$" -> "USD": CAUGHT
  - M1 remove `if (opening.has(g)) return false;` (the double-tap guard): NOT CAUGHT, not by the three files and not by running all 88 files. Finding: the double-click guard on Pay is untested. Recommend a test (two quick openGame calls on the same row -> one payLink call) in the next release.
- Working tree restored after every mutation: `git status --short` empty at the end (and `git diff` empty); the dist I built for checking was removed.

## 5. sw.js / ?v= bump
- sw.js CACHE = console-shell-v3. `activate` deletes every cache that is not CACHE or the grant marker, so the v2 copies (old Pay code) are dropped when the new worker activates (skipWaiting in install). Fetch is network-first, so online browsers never get the kept copy anyway; the kept copy is only the offline fallback. Stale comment lines in sw.js still say "v2" (cosmetic).
- Claim about ?v=<commit> VERIFIED by reading tools/cache-bust.mjs and by building: dist index.html/signin.html/pay-link.html carry `...js?v=61187d2598f4`; billing.js, ui.js import "./ui.js?v=...", "../core/errors.js?v=...", currency.js, api.js likewise; pay-link.js imports "/core/version.js?v=...". versionRefs replaces any existing v= param, so the source `gamesbar ?v=4` is turned into ?v=<commit> in a real build (the ?v=4 bump matters for unbuilt/preview-from-source use and is harmless). /sw.js itself is excluded from versioning (correct; it keeps one address and is no-cache in _headers).
- Nothing cached points at the old Pay code once v2 is deleted and files are fetched by their new commit address. PASS.

## Observations (non-blocking)
1. Double-tap guard on Pay untested (M1 survives); guard is released right after navigation starts.
2. Returned Moneypenny credit shown in rupees only and no "same currency" sentence; matters more now that US$ can be chosen on Billing.
3. sw.js header comment still mentions v2.

## Verdict
All claims in the release verified: every Pay entry point goes through payLink, Copy link uses the console route, error/401/stale paths are plain, no razorpay host or secrets added, cache bump correct, 88/88 test files green, 7/7 repo mutations and 9/10 own mutations caught (the one survivor is a pre-existing guard, listed above).

PAYLOOP-A PASS
