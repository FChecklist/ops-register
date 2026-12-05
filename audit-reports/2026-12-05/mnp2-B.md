AUDIT: PASS
Head audited: 7936165ed2a6efea3891fb4913cc60629dd48950 (independent session, auditor B)

## Result
No HIGH or MEDIUM defect found. Three LOW items and some OWNER items below.

## Tests
- `bun test` at 7936165: 398 pass, 0 fail, 26 files (my own run). Tree clean afterwards (`git status` empty; no tracked file edited, nothing committed).
- Diff fac93b8..7936165: 23 files, only the round-2 changes.

## Round-1 findings re-checked
- MEDIUM rupee sign: fixed. `fmtInr` (src/settings.js, new, near the `fmtUsd` block) gives ₹ with Indian grouping; used at src/gamepay.js:49 and src/gate.js:98-100. My grep of every shipped file outside test/ for "Rs"/"INR" followed by a number returned nothing. test/rupee.test.js RS3 scans shipped files.
- LOW "free plan": gone from wrangler.toml (header now "Phase 0 deploy: SQLite Durable Object..."). The only "free" left are the rule statements ("No free" in docs/INVOICE-SPEC.md:62 and docs/INVOICE-API.md:95) and the phrase "free text" (below).
- LOW Rs 1 test pack: `inr_test_pack` (src/settings.js, `testpack` case) is null by default. It accepts exactly one pack of 1 to 9999 credits at exactly 100 paise. `livePacks` puts it under the real list, and a real pack of the same size wins. `inr_packs` and the real price table are unchanged, and `inr_packs` still refuses {"100":100} (the 40 to 160 paise a credit band). The doc (GO-LIVE-PAID-PATH.md, section 7) says to set it back to null.
- LOW health ping guard: IC25 covers it. Planted break B5 proves the guard works.
- LOW invoice lookup guard: IC26 covers it. Planted break B6 proves it.

## BRIEF requirements (spot-checked in the deployed files)
- Rail contract (src/itservices-rail.js:29,55): header `x-site-key`, body {site, payment_ref, mp_order_ref, credits, amount_minor, currency INR, payer_email, game_id}. A returned amount or currency that differs is refused. The call-back is signed with the purchase key and carries paid_at. IT Services refusals (401, 400) are modelled in test/fake-itservices.js.
- /health: `rail.ok` is true only when the ping answers and the key probe passes. It is false for the stub, an unreachable IT Services, a wrong key, or a bad ping, and it is cached for 30 s. `railFromEnv` picks the real rail only when all three ITS_* are set.
- Invoice: issued inside creditPurchase from railConfirm (src/gate.js:257). A repeat confirmation returns the same invoice and adds no credit or invoice (gate.js:229-232).
- Version: package.json 0.4.1, CHANGELOG 0.4.1, and docs/GO-LIVE-PAID-PATH.md and STATE.md all say 0.4.1.
- Go-live doc: it lists secret NAMES only. I found no secret values and no key-like strings in the repo (only rzp_test_* fixture ids inside test/). Site code, key table and deploy order are covered. Rollback and the ₹1 test steps are in the doc.
- No postal address or city name in shipped files (the word "address" appears only for web or webhook URLs). Payee is "IT Services by Rajat Agarwal" and the rail is Razorpay only.
- No HTML pages or links in this repo's deploy set beyond the generated invoice template. That template's text was checked for "free" by test/invoice.test.js:283.

## Planted breaks (my own; each applied to src, targeted tests run, then `git checkout -- src`)
| # | Break | Result |
|---|---|---|
| B1 | fmtInr writes "Rs " instead of ₹ | FAIL: 6 (GL1, default currency name and unit, IC24, RS1, RS2, RS3) |
| B2 | rail sends a wrong x-site-key | FAIL: 8+ (GA1, IC1, IC5, IC7, IC8, IC9, IC10, IC11, ...) |
| B3 | rail ignores an amount/currency mismatch from IT Services | FAIL: 1 (IC8) |
| B4 | test pack accepts any price | FAIL: 1 (IC24) |
| B5 | health probe forced to true | FAIL: 4 (IC16, IC17, IC18, IC25) |
| B6 | double-confirm early return disabled in railConfirm | FAIL: 5 (GB5, "invoice once per verified payment", IC9, IC23, IC26) |

All six reverted; `git status` was empty at the end.

## Findings
- LOW: migrations/0002_gate_fx.sql:4 (and the generated src/migrations.gen.js:9) contain the comment "kind is free text". It is only a comment and is not a user-visible claim. Reword it if the no-"free" rule is meant to be literal for generated files. Changing the migration comment would change the generated file, so leave it unless the owner wants it.
- LOW: the IC24 recipe depends on the owner switching `inr_test_pack` back to null after the test. While it is set, anyone can buy 100 credits for ₹1. This is documented, but there is no automatic expiry.
- LOW: docs/GO-LIVE-PAID-PATH.md:28,32 use "address" for a URL. This is not a postal address, but a strict word scan would flag it. "URL" would be cleaner.

## OWNER (does not affect the verdict)
- I could not read the live IT Services head (a3c1464). The copy under C:\work is not in this checkout, so the match between the fake and the live code is unverified by me, as the builder also says. IT Services must accept CREDIT_PACKS {"100":100} for the test.
- Everything in the go-live doc that needs the owner: site key, purchase key, secrets, `inr_packs`, catalogue, rate, removing MNP_STATUS_OPTIONAL, the ₹1 test.
- The Moneypenny deploy still needs the second PASS and the owner's go.
