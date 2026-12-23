AUDIT: PASS 147421e1c3c60f79448b1201caf3d362cbba017f
Head audited: 147421e1c3c60f79448b1201caf3d362cbba017f (independent session)

Repository FChecklist/moneypenny, pull request 23, base master 3d83c556536b0be261b2a2c17ce7571bd404780d, work order WO-16 (MONEY-CODE), version 0.5.9, not deployed.
Head confirmed with `gh pr view 23` (the six PR commits end at 147421e) and in a fresh clone. No force-push event on the PR (events list is empty).
Counts: Critical 0, Major 0, Medium 1, Minor 8.

PASS means: the code does what the work order asks, the tests prove it, and nothing forbidden was touched. It does NOT mean "safe to deploy as is": see Medium 1 (a deploy gate) and the deploy order note.

## Critical
None.

## Major
None.

## Medium

M1. A tenant that still stores the old currency name prints the product word on every new receipt, and the word is then frozen for ever (deploy gate, not a merge blocker).
- Where: src/invoice/engine.js:118-119 (snapshot `words` and line `description` take `s.currency_name` / `s.unit_label` as stored), src/invoice/render.js:21-26 (`wordsOf`).
- What I ran: a tenant with currency_name "Moneypenny" and unit_label "moneypenny" (the PUT is accepted, status 200). A new receipt then reads "Moneypenny (prepaid game credits) - Pack of 3,400 moneypenny", "Credit statement - Moneypenny", "received 3,400 moneypenny", "1 moneypenny = US$ 0.0100".
- Why it matters: the 0.5.8 CHANGELOG (lines 15-22) says existing tenants were created with every default written as a row, the old default name was the product word, and live rows were never checked. On base, receipts print the fixed word "Credits" whatever the tenant stores, so this PR removes that protection for receipts. Invoice rows can never be edited (triggers), so a wrong word issued once stays in the stored snapshot.
- The builder disclosed this (CHANGELOG 0.5.9, PR body, owner question 1). The default tenant is not affected.
- Needed before DEPLOY (not before merge): read the live tenants' `currency_name` and `unit_label` and set them to the approved words first. Recorded as NEEDS OWNER.

## Minor

m1. A payer who presses Pay repeatedly uses up the retry budget at once. src/gamepay.js:166 calls `processRail` with the order id, and that query (src/gate.js:156) ignores `next_at`, so each press is one more call to IT Services. My test: 8 presses during "in_progress" = 8 calls, order failed and dead-lettered, press 9 opens a second Moneypenny order with a new payment_ref. Not introduced here (the same already happens for a 503), and it is still better than base, where the first "in_progress" failed the order at once. No charge is possible in this state (no payment window is handed out).

m2. Weak spots in the new tests (the code is right; I checked each by hand):
- The place of the GST line is asserted only in the plain text (test/invoice.test.js:86). The page and e-mail HTML are only counted. I checked the HTML order myself (Balance due, then the line, then Credit statement): correct on page and e-mail, INR and US$.
- IC8c's stand-in answers 409 without opening the order, so "one Razorpay order, never two" (test/itservices-contract.test.js:190) is not really stressed. My test A1 (first call opens the order at IT Services but Moneypenny hears 409) passes: same order on retry.
- A loose match survives: changing `data?.error === 'in_progress'` to "contains progress" passes all tests. IC8b has no near-miss body.
- The S0294 guard is a text scan of src/ and migrations/ only (not scripts/, tools/, packages/) and would not see a `DROP TRIGGER`. The existing behaviour test (invoice.test.js:149) and my direct UPDATE and DELETE (both refused) cover that.

m3. docs/INVOICE-SPEC.md section 5 (line 60) was not updated: the layout chain goes from "Balance due" straight to "Credit statement · Credits" with no GST line, and still says "Credits" as a fixed word. Its line references to src/invoice/render.js (105, 112, 133, 137, 176, 191) are stale after this PR moved the file down by about 15 lines. Section 4 is correct.

m4. src/itservices-rail.js:11-16 says the contract is "the LIVE IT Services 0.2.2" and then describes the 0.3.3 "in_progress" answer. That answer exists only in itservices-site PR 14 (head a873d3c, OPEN); it is not on itservices master (dea7fed) or in the PR 19 head. The comment and KNOWLEDGE.md should say "not merged yet".

m5. Naive singular: `wordsOf` drops a final "s" (render.js:25). "glass" becomes "1 glas"; a unit that is not a plural stays as is. Also "Credit statement", "(prepaid game credits)" (the product row's credit_word) and "Credit transaction ID" stay fixed, so a renamed tenant's receipt mixes both words ("Points (prepaid game credits)"). Acceptable, not mentioned.

m6. Old receipts change on screen when viewed again (stored rows do not change). Measured by rendering the same stored receipt with the base and the head renderer: an old INR receipt gains exactly one line ("GST is not applicable"); an old US$ receipt gains that line and every "$ 34.00" becomes "US$ 34.00", "Currency: USD ($)" becomes "Currency: US$", "1 USD =" becomes "1 US$ =". The credits words do not change. The CHANGELOG states the GST part; the US$ part on old receipts is not stated. E-mails already sent keep the old text.

m7. Not mentioned by the builder, harmless: (a) a CSS change at render.js:96 (the round icon becomes a pill so "US$" fits in the "Payment received" heading); (b) a 409 "in_progress" from credit-verify is also marked not permanent (same `fail` helper), but nothing reads that flag on the verify path.

m8. "USD" still shown outside receipts (out of this work order's scope): API error text "Payment is in INR or USD only." (8 places: src/gate.js:113, src/gamepay.js:152,189,220,322,336, src/spend.js:164, src/wallet.js:144) and "Currency must be INR or USD." (src/settings.js:208). A product that shows these messages to a person shows "USD". Receipts also keep "Receipt type: Indian (INR)", "Currency: INR (₹)" and "INR equivalent" (a code plus the rupee sign, never "Rs").

Commit trailer: 6 of 6 commits end with "Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>". Other model names: 0. No finding.

## The ten checks asked for

(a) Money safety of the "in_progress" 409: no double charge, double credit, lost credit or stuck order found.
- Path: `fail()` (src/itservices-rail.js:27-35) sets `permanent = false` only for status 409 with `error` exactly "in_progress". `processRail` (src/gate.js:153-189) then keeps the order `pending_rail`, counts the try, and sets the next try at 2, 4, 8, 16, 32, 60, 60 minutes. At try 8 (`MAX_ATTEMPTS`, gate.js:17) the outbox row goes to the dead letters and the order is `failed`. So the longest wait is about 3 hours, never for ever.
- Idempotency key: `payment_ref` = Moneypenny's own order id, the same on every retry (itservices-rail.js:58). IT Services returns the recorded order for the same payment_ref.
- While the order waits, no payment window (`payframe`) is given out, so nobody can pay: nothing to charge twice and nothing to lose.
- After the last retry: order `failed`, dead letter listed for a person; the payer's next start opens a fresh order with a new reference. If money ever arrives for a failed order, `railConfirm` still credits it once (gate.js:224-267; unchanged).
- My tests (run locally on the head, file moneypenny-23-notes/audit-rail.test.mjs, 5 of 5 pass): A1 first call opens the order but Moneypenny hears 409, retry gets the SAME order, pay, confirm, then the IT Services call-back: 1 purchase order, 1 credit lot, 1 invoice, balances verify. A2 "in_progress" for ever: exactly 8 calls, then failed and one dead letter, 0 orders at IT Services, 0 credits. A3: see m1. A4 two waits then success: one order, no dead letter. A5 exact match: "In_Progress", "in_progress " (trailing space), an array, a `message` field, a plain-text body and a 400 with the word all stay permanent.
- Mutations on a copy of the head: "every 409 is a wait" is caught by IC8b. "loose match" is not caught (m2).
- IT Services side (read from PR 14 head a873d3c, credit-order.js header lines 17-20): 409 while the first call still runs; a claim older than 2 minutes is taken over. Moneypenny's first retry is 2 minutes later, which fits.

(b) Receipt text: "GST is not applicable" appears exactly once on the page, the e-mail HTML and the plain text, for INR and US$, after "Balance due" and before "Credit statement" (measured: count 1, any "GST" 1, the word "tax" 0, on all six outputs). No other GST or tax line remains in src/invoice/. The only other "GST"/"tax" text in src is ledger and conversion field names (gst_minor, gst_rate_bps, tds), not printed on receipts. docs/INVOICE-SPEC.md IS in this PR: section 4 "Tax lines: none ... needs a new owner decision" is replaced by the one-line rule (line 57); docs/INVOICE-API.md line 95 "no GST line" is replaced too. Nothing is left to the registry for this. Section 5 was missed (m3).

(c) "US$": receipts show "Currency: US$", "US$ 34.00", "1 US$ = ₹ ...". Measured on the US$ receipt: "USD" 0 times, bare "$" 0 times, on page, e-mail and text. Elsewhere: src/gamepay.js:49 and src/settings.js:245 and src/wallet.js:78 already print "US$"; the admin page prints raw setting values only; API codes stay "USD" by design. What remains: m8.

(d) Tenant credits name: chosen from the tenant's settings `currency_name` and `unit_label` at the moment `issueInvoice` runs, written into the stored snapshot as `words` (engine.js:118). Rendering reads only the snapshot. A later rename does not change an issued receipt (builder's test plus mine: stored snapshot byte-identical after a rename and a view). No name: the settings API refuses an empty name (400), and a missing or empty `words` falls back to "Credits"/"credits". A receipt issued before 0.5.9 has no `words` and keeps "Credits". Default tenant: text and e-mail HTML with `words` are byte-identical to the same receipt without `words`; against the base renderer the page differs only by the GST line and US$. Old stored name: M1. What changes on old receipts: m6.

(e) Invoices are never deleted or changed: confirmed. migrations/0006_invoices.sql:45-46 triggers refuse UPDATE and DELETE (I ran both: refused). No `DELETE FROM invoice`, `UPDATE invoice` or `DROP TABLE invoice` in src/, migrations/, scripts/ or tools/ (the only deletes are idempotency, nonce, rate_limit and invoice_pending rows). No later migration drops the triggers. src/scheduled.js (the two crons in wrangler.toml) does not touch the table. A planted cron delete is caught by the new guard test.

(f) Nothing forbidden touched. Non-test files changed (11): CHANGELOG.md, KNOWLEDGE.md, OWNER-DECISIONS.md, RULES.md, docs/INVOICE-API.md, docs/INVOICE-SPEC.md, package.json (version only), src/invoice/engine.js, src/invoice/render.js, src/itservices-rail.js, src/settings.js (two doc strings and the header only). Test files (3): test/invoice.test.js, test/itservices-contract.test.js, test/payer-wording.test.js. No change to wrangler.toml, the workflow, migrations, prices (USD_PACKS, inr_packs), payment flow, webhook code, kill switch, TEST_MODE or any other switch or default. Seller name and footer unchanged.

(g) Tests. Really run by me (node v26.3.1 already on this machine, nothing installed, fresh clone, `npm --prefix <absolute path> test`):
- Head 147421e: 508 of 508 pass.
- Commit 2999dc0 (new tests on unchanged code): 499 pass, 9 fail, the same nine the builder lists (D-18 A, AUD-MNP-01, default words, IC8b, IC8c, the 7-product test, money symbols, the foreign-invoice rate line, the payer-wording scan).
- My own 8 audit tests and 10 mutations (8 mutations caught by the PR's tests, 1 survived (m2), 1 was a repeat of another).
Read from CI only: run 51387665616 on the exact head, job "test" success (npm test, MNP_DB=do npm test, word scan); run 51384627449 on 2999dc0 failed. Jobs "base-proof" and "mutation" are manual and were skipped. I did not run MNP_DB=do or the word scan locally.
Existing assertions changed: the old "no GST at all" check became "the one sentence exactly once and no other GST"; the payer-wording scan removes only that exact sentence before scanning (GSTIN, a rate or other GST wording is still caught: mutation with a GSTIN line fails 3 tests). "$ 34.00" and "1 USD" expectations became "US$". None weakened beyond what the owner's answer requires.

(h) Version 0.5.9: package.json 0.5.9; CHANGELOG "0.5.9 - 2026-12-23 ... NOT deployed" with all 8 point ids; KNOWLEDGE.md entry dated 23 Dec 2026, v0.5.9, NOT deployed; file headers of the four changed src files and two of the three test files say 0.5.9, 2026-12-23, CHG-MNP-20261223-WO16 (test/itservices-contract.test.js has no header line, as before). The repo has no separate version file (no VERSION, no version.json, no lock file); package.json is the version file. README.md and STATE.md carry no current-version line and were not changed.

(i) Added lines (227): secrets 0, e-mail addresses 0, phone numbers 0 (the only digit runs are the date 2026-12-23).

(j) Trailer: 6 of 6 correct, 0 with another model name.

## Point table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-MNP-01 | FIX | CONFIRMED (NEEDS OWNER before deploy) | Words frozen at issue and printed; fails on base, passes on head; removing the freeze is caught. Live tenant names must be checked first (M1). Original 21 Dec finding text not available to me. |
| AUD-XCH-01 | FIX (Moneypenny side) | CONFIRMED | Exact 409 "in_progress" waits, bounded at 8 tries; every other 409 permanent; no double order or credit in my tests. IT Services side is WO-20 / PR 14, not merged. |
| REG-S0236 | FIX | CONFIRMED | One GST line on page, e-mail, text; spec updated. |
| REG-S0500 | FIX (invoice part) | CONFIRMED | Same line; live payee check needs a real payment (not done). |
| REG-S0533 | FIX (invoice text part) | CONFIRMED | Same line; the Devanagari mark and its test kept. |
| REG-S1215 | FIX | CONFIRMED | Spec section 4 states the line; section 5 not updated (m3). |
| REG-S1725 | FIX | CONFIRMED | OWNER-DECISIONS.md:40 records answer A on D-18. |
| REG-S0294 | ALREADY-OK | CONFIRMED | Triggers refuse change and delete; no code or cron deletes; guard is a text scan (m2). |

## Owner questions (not defects)
1. Live tenant names before deploy: the MERGE does not depend on it; the DEPLOY does (M1). Fix the live settings before the first receipt is issued on 0.5.9.
2. Keep 409 "in_progress" or move to 503: neither merge nor deploy of this PR depends on it. Moneypenny already treats 503 as a wait, so either answer works with this code. It decides what WO-20 / itservices PR 14 must keep.
Deploy order note: this PR is safe to merge and deploy before the IT Services side (it handles an answer IT Services does not send yet). The reverse order (IT Services 0.3.3 live with Moneypenny on base) fails an order at the first busy answer.

## Not verified
- The original 21 Dec audit text for AUD-MNP-01 and AUD-XCH-01 ("private audit"): only the tracker's place list was available, so I judged the fix against the work order, not the first auditor's evidence.
- Live tenant settings, the live database, live IT Services behaviour, a real payment, a real e-mail, a real browser or print render of the receipt (HTML was read as text only).
- `MNP_DB=do npm test` and the word scan: read from CI on the exact head, not run by me. The manual "base-proof" and "mutation" CI jobs did not run.
- Which checks are required by branch protection (the API call timed out); the one job that ran, "test", is green on the exact head.
- RULES.md against its generator (scripts/gen-rules.js) was not regenerated by me; the suite that covers it passed.
- The IT Services claim logic beyond the header comments of credit-order.js at PR 14 head a873d3c (that pull request is a separate audit).

Auditor working files (outside the repository, nothing pushed or edited in it): C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\moneypenny-23-notes\ (head-npm-test.log, base-tests-first-npm-test.log, audit-rail.test.mjs, audit-receipt.test.mjs).
