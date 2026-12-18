# REPLY RECORD P07-001 from Grok (Grok Build, xAI; version not shown)

Saved by the project manager at 2026-12-18 05:15 UTC (GitHub UTC). The owner pasted the reply into chat (twice, identical). This is a SUMMARY, not the verbatim text. AI-stated times: issue time copied 2026-12-18 04:58 UTC, reply 05:04 UTC (unverified). A reply is a lead, not a gate.

Result: REAL EVIDENCE. Grok opened live pages and repo files and gave file paths and line numbers.

## My checks on 18 Dec 2026 (PM, by curl on the live site)
- CONFIRMED: live /version.json says 0.2.10, released 2026-12-17.
- CONFIRMED (F03): live /sw.js sends Cache-Control: max-age=14400, not no-cache.
- CONFIRMED (F04): /app/ and /console/ each send two Referrer-Policy values (strict-origin-when-cross-origin and no-referrer); /app/ sends noindex and no-store.
- CONFIRMED: /console/ answers 404.
- NOT YET CHECKED by me: every code claim (F05-F09, F11, F12), line numbers, audit rows (F10), the status file contradictions (F01), the red-since date (F02).

## Findings (Grok's ids; severity as Grok stated)
- F01 Major, registry: projects/P07/CURRENT_STATUS.md leads with 0.2.3 and stops before live 0.2.10; NEXT_ACTIONS says console sign-in not started while code shows it built and off.
- F02 Major: smoke job red on every fetched run from 30 Oct 2026 (older runs not fetched), cause not recorded. Our earlier note said red since 18 Oct.
- F03 Major (live): sw.js cache header mismatch with scripts/live-smoke.mjs line 112 (needs no-cache).
- F04 Major (live): double Referrer-Policy on private pages.
- F05 Major (code): copy-store.ts, page-copy.ts, App.tsx: a refused offline "done" is removed from the queue but the saved copy keeps YES.
- F06 Minor: Mark Yes does not lock while saving (double tap).
- F07 Major: terms, privacy, contact, subprocessors pages talk about card and UPI payment as live while payments are off. Lawyer draft only.
- F08 Major: PaymentDue tells a locked account to pay online while payments are off.
- F09 Major (not live): api.ts treats a dropped connection as "payments off".
- F10 Major: audit B for 0.2.10 recorded FAIL (called environmental); not a pass.
- F11 Major: home offers "Become a partner firm"; organisation door hidden (owner order 24 Nov). Confirm Phase 1 is firms only.
- F12 Major (not live): sign-in rate-limit key is the plain email, not a hash; route is off.

Simplicity: Home FAIL; Sign-in PASS; Job list FAIL; Payment due FAIL; Pricing FAIL; Terms/privacy/contact FAIL; Console consent FAIL; Console sign-in FAIL; Breach/erasure FAIL.
Owner decisions asked: firms only or organisations too; who approves the payment sentences; the personal backup mailbox; meaning of 100 percent if audit B failed.
Not opened by Grok: smoke job logs, tests, build, payments, database function behind Mark Yes, the signed-in app.

## PM next steps
Verify F05, F07, F08 in the repo (builder + two auditors if a fix is made); fix F03/F04 (header file), F01 (status file); put the owner questions on the owner list.
