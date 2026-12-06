# Audit A, ROUND 2: corporate-console 0.4.12 (PR 24, release/0.4.12)
- Head verified: 46d79d17212acbdc83b88f7244385ac311056848. Fresh clone C:\ct\aud-console-a0412b (autocrlf false before checkout), `bun install --frozen-lockfile` ok. GitHub was unreachable for about 10 minutes; retried every minute until it answered.
- Fix-round diff 21aebdc..46d79d1 read in full (22 files; 12 under public/tests/CHANGELOG; no change under functions/, _headers, sw.js, build.mjs). No deploy, no payments, no Vercel.

## Claims checked against the REAL server (functions/), not the mock
1. Credit shape. `creditView` (functions/_lib/cancel-credit.ts:255-270) builds `credit = { credits, usd: String(q.body.usd), inrMinor }` from Moneypenny balance + quote; no currency field; `pay_refund` (migrations/0005) stores none. api.js now passes `r.json.credit` through unchanged; `creditShown(mc)` = rupees plus "(US$ 51)". The test mock `{ credits: 5, usd: "51.00", inrMinor: 349900 }` is exactly the real shape. M1 of round 1 is FIXED. PASS.
2. Same-currency sentence: replaced by "The amount is shown in rupees and in US$." which is true of what is drawn. CHANGELOG now says the server holds no currency word and claims none. CHANGELOG claim TRUE. PASS.
3. "Copy link for finance": `git grep` on HEAD finds it nowhere in public/, docs/, CHANGELOG (only the find-text inside tools/mutations/c0412-paylink-button-text.json, which has to hold it; the test builds it as "Copy link for " + "finance"). The three comments B named (api.js:179, billing.js:37, ui.js:55) are reworded. B's step 12 is FIXED. PASS.
4. Create hint: create.js now "Choose one game to go on." (nothing else in create.js changed). PASS (but see L1).
5. c0412-home-next-no-pay: find text now has the `{`; ran, CAUGHT. PASS.
6. not_started: nextgame.js OVER = finished, cancelled; new test G1 + mutation c0412-notstarted-completed; screens.test updated. Server/status.js unchanged: rowStatus maps not_started to "overdue" (banner "Payment is pending and the start time has passed ... Pay now, change the date, or cancel it", Pay now offered to the organizer), so a did-not-start game is a thing to deal with and "Other coming-up" is the coherent place. PASS.
7. New functional change in the fix round: only (a) groupOf no longer treats not_started as completed (intended, tested) and (b) payCredits returns the credit object whole instead of rebuilding it with a currency word (display only). No Pay/handoff/Create/server code touched. No regression found in Pay, handoff, mandatory game choice, My games, Home, Billing, copy payment link (all their tests green, mutations caught).
8. Other checks: sw.js `console-shell-v4`; no razorpay host in public/_headers or build.mjs CSP; no GST text in public/; prices/config untouched since 61187d2 (diff empty); person-visible money word is "US$" (USD appears only as the internal code, test asserts no "USD" in the credit text).

## Tests, one file at a time (`bun test --isolate <file>`, local machine, RAM was enough)
89 test files, 89 with a result line, 0 failures in all 89 (518+ passing tests summed from files whose lines were not trimmed). release-0-4-12: 0 fail; release-0-4-11: 0 fail. No timeouts needed a rerun.

## Falsification
- tools/falsify-run.mjs (bun.exe on PATH; first attempt without it gave exit 127 "baseline red" for everything, discarded and rerun): all 7 c0411-* and all 40 c0412-* = **47 of 47 CAUGHT** (c0412-pay-double-tap went red by timing out, still counted as red by the tool; the double-tap test is green on the clean copy). Includes the fixed c0412-home-next-no-pay and the new c0412-notstarted-completed, c0412-credit-always-inr (now removes the rupee amount), c0412-credit-sentence-missing.
- My own 7 new mutations (script /c/ct/a0412b-mymut.sh, run on the working tree against release-0-4-12, then screens, wording-g, customer-text-guard, forms-idiot-proof; tree restored by `git checkout -- .` after each, `git status --porcelain` empty each time and at the end):
  - y1 credit loses its US$ part: CAUGHT (release-0-4-12)
  - y2 credit shown in "USD" first instead of rupees: CAUGHT
  - y3 not_started put back into Completed: CAUGHT
  - y6 CREDIT_CURRENCY back to the old "same currency you paid in" claim: CAUGHT
  - y4 Create hint reverted to "Tick one game to go on.": NOT CAUGHT by any test (grep of tests/ and tools/ finds no test that mentions either hint wording)
  - y5 the old words "Copy link for finance" put back in a public/ code comment: NOT CAUGHT (the only test looks at rendered text, not source)
  - y7 api.js invents `currency: "USD"` on the credit: not caught, and it is an equivalent mutation (creditShown ignores any currency word on purpose; test asserts that with a currency: "INR" input)

## Findings
- L1 (low): the Create hint wording "Choose one game to go on." has no test; neither does "the old words are gone from public/" as a source check. Both claims are true today (verified by reading and git grep), but a later edit could undo them silently. A one-line expect on `#gamepick-note` and a source grep would close it. Not a blocker for a UI-only release.
- L2 (low, observation): since not_started now counts as "coming up", a game that did not start long ago, if the person never cancels or deletes it, can stay as "Your next game" on Home with Pay when nothing later exists (same behaviour a late unpaid game already had in round 1). Consistent with the console's own banner; not a function change.
- Round-1 items L3, L4 unchanged and accepted (Home "To do" max 3, completed games one line; CHANGELOG now states both known limits).

## Verdict
M1 fixed against real server shape, step 12 fixed, stale mutation fixed, not_started fixed with test and mutation, no new functional change beyond those, all suites green, 47 of 47 stored mutations caught, 4 of my 7 new mutations caught (the other 3: 2 are untested wording, 1 is equivalent). Nothing blocks release.
CONSOLE0412-A2 PASS
