# Corporate Bingo 1.8.4, closed audit B (6 Dec 2026)

Repo FChecklist/corporate-bingo, PR #23. Head audited: 9c6206ad96a02aaea54aeed42d4c8ec762037084.
Clone: C:\ct\aud-bingo184-b (checked out at the head, no code changed). PR base for the diff: e6037d3 (live 1.8.3 merge, PR #22). No 1.8.3 tag exists in the repo, and there is no local `main` ref.

## Step table

| # | Check | Verdict | Proof (file:line, short quote) |
|---|---|---|---|
| 1 | Server reads request.cf.country / CF-IPCountry; IN->INR, others->USD, unknown->INR | YES | `apps/edge/src/payfirst.ts:33-34` `visitorCountry`: `req.cf?.country || req.headers.get("cf-ipcountry")`; `payfirst.ts:38` `currencyForCountry = (country) => (country === "IN" ? "INR" : "USD")`; `apps/edge/src/ip-currency.ts:13` `return c ? currencyForCountry(c) : "INR";` |
| 2 | INR/US$ switch is remembered | YES | `apps/web/public/common.js:98` `TB.currency = ... localStorage.getItem("cb-cur") ...`; `common.js:99` `TB.setCurrency = (c) => { ... localStorage.setItem("cb-cur", c) ...}` |
| 3 | 8-size table equals Housie TB.PACKS (2,399/34 to 29,499/421) | YES (caveat) | `apps/web/public/common.js:93` `TB.PACKS = [[100, 2399, 34], [250, 3499, 51], [500, 4699, 67], [750, 5899, 84], [1000, 7099, 101], [2500, 11799, 169], [5000, 17699, 253], [10000, 29499, 421]]`. Endpoints match the brief. Same table at `packages/shared/src/pricing.ts:7` and `apps/web/test/bingo-1-8-4.test.ts:13`. Caveat: the Housie repo was not read directly. The middle-size equality rests on the builder record's claim, which does not list the figures. |
| 4 | `git grep -w USD` over public HTML/JS: none is customer-visible text | **NO** | `apps/web/public/pack/zc-flow.js:535` `for (const c of CURRENCIES) cs.append(el("option", {value: c[0]...}, c[1].trim() + " " + c[0]))`, with `zc-flow.js:122` `CURRENCIES = [["INR", "₹", ...], ["USD", "$", "en-US"], ...]`. This renders the visible option text "$ USD" in the organizer's prize step ("Currency for 'Worth up to'"). See the hit list below. |
| 5 | No GST line shown with US$ | YES | `apps/web/public/site.js:17-18` USD branch shows "No tax added · billed in US dollars" and no GST row; `apps/web/public/paykit.js:117` GST row only when `cur === "INR"`; `paykit.js:121` `Charged in US$. No Indian GST is added.` |
| 6 | Pay button links only to the console origin, with currency param | YES | `apps/web/public/site.js:121` `CONSOLE_PAY = "https://console.corporatetambola.com/?from=bingo"`; `site.js:123` `href="${TB.consolePayUrl(CONSOLE_PAY, S.cur)}"`; `common.js:101` consolePayUrl appends `"currency=" + ...`; `apps/web/public/zc.js:394` origin `https://console.corporatetambola.com/`; `zc.js:397` `payHref` appends `"&currency=" + payCur()`; `pay.js:36` uses `TB.consolePayUrl(...)`. |
| 7 | Own-order routes answer 410 when flag on; one shared reader | YES | `apps/edge/src/pay-flag.ts:6-15` one reader `payFlag`/`ownPayAllowed`; `apps/edge/src/pay.ts:436` `if (!ownPayAllowed(env) && req.method === "POST" && OWN_ORDER.test(p)) return json({ error: PAY_IN_CONSOLE, code: "pay-in-console" }, 410);`; `pay.ts:71` `if (!ownPayAllowed(env)) throw new Error(PAY_IN_CONSOLE);`. |
| 8 | CSP has no "razorpay" and no 'unsafe-inline' in script-src | YES | `pages/build.mjs:22` `CSP = "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; ..."`; `pages/build.mjs:23` mentions razorpay only in a code comment; `apps/web/public/_headers:7` `script-src 'self'`. |
| 9 | Moneypenny Credits 365-day refund sentence present | YES | `apps/edge/src/console-words.ts:6` `MONEYPENNY_CREDIT_LINE = "... your payment comes back as Moneypenny Credits, valid for 365 days. ..."`; public copy at `apps/web/public/index.html:107` carries the same sentence. |
| 10 | 1.8.4 in package.json, MANIFEST, CHANGELOG top, visible version | YES | `package.json:3` `"version": "1.8.4"`; `apps/edge/package.json:1` `"version": "1.8.4"`; `version.json:3` `"version": "1.8.4"`; `apps/edge/src/releases.json:3` `"version": "1.8.4"`; `CHANGELOG.md:5` `## 1.8.4 (6 Dec 2026) ...`; visible `apps/web/public/index.html:118` `Version 1.8.4, released 6 Dec 2026`; `apps/web/public/pack/MANIFEST.json:3` localChanges "Bingo 1.8.4" (the MANIFEST has no version field, so this is a textual check). |
| 11 | `git diff --stat e6037d3..9c6206a` has no stray or unrelated files | YES | 50 files, 337 insertions, 74 deletions. All are 1.8.4 files: CHANGELOG, version and release files, `ip-currency.ts`, `lifecycle.ts`, `worker.ts`, `pages/functions/_middleware.ts`, `pages/build.mjs` family, the public pages and JS, the two 1.8.4 test files, and `storage-registry.json`. No stray or unrelated file. |

## Step 4 hit list (`git grep -n -w "USD"` over apps/web/public, excluding vendor)

| Location | What it is | Customer-visible? |
|---|---|---|
| `common.js:99`, `:101`, `:102` | Code: storage value, consolePayUrl test, guessCurrency return | No |
| `common.js:208` | `data-cup-c="USD"` attribute; label text is "US$" | No (label is "US$") |
| `site.js:17` | `TB.money(x.total, "USD")` argument; output is "US$" | No |
| `site.js:21`, `:82` | `data-c` attribute and state value; label is "US$" | No |
| `zc-flow.js:91-92` | Code: sizeCur returns the value | No |
| `zc-flow.js:122` | CURRENCIES data array | Via line 535 |
| `zc-flow.js:535` | `<option>` text `c[1].trim() + " " + c[0]` = "$ USD" | **YES, visible: FAIL** |
| `zc.js:396` | Code: payCur returns the value | No |
| `paykit.js:50` | Code: PK.cur returns "USD" | No |
| `paylink.js:72` | Code: query param `?currency=USD` | No |
| `v.js:115` | Code: regex to read the shown price | No |

Customer-visible USD text outside the public HTML/JS scope of this step (not counted in the step-4 verdict; for the owner to decide before PASS in any later round):
- `packages/billing/src/index.ts:126`: server-rendered invoice text "payments from outside India are in US dollars (USD)". Customer-facing.
- `apps/edge/src/ai-link.ts:123`: AI-facing reply text "USD".
- `apps/edge/src/price-adjust.ts:124`: owner/admin screen "Dollars (USD)". Internal.

Note: `zc-flow.js:532` at base e6037d3 has the same CURRENCIES option line, so the "$ USD" option predates 1.8.4. It still breaks the 1.8.4 rule "US$ is written US$, never USD" on a visible page, and the step-4 check fails on it.

## Verdict

FAIL on step 4 only. Steps 1-3 and 5-11 are YES.

Fix needed before any PASS: render the currency option label as "US$" for USD (for example, a label map in `zc-flow.js` instead of `c[1] + " " + c[0]`), then re-audit. Nothing was changed in code here.

AUDIT: FAIL 4 Head audited: 9c6206ad96a02aaea54aeed42d4c8ec762037084
