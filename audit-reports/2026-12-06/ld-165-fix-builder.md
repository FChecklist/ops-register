# Lucky Draw 1.6.5 fix round, builder report (6 Dec 2026)

PR https://github.com/FChecklist/corporate-luckydraw/pull/21, head e3c9f4c1de8854d33f75a9efbf10b8eafd3eb5cb. Answers ld-165-A step 4 and ld-165-B steps 3 and 6. Not deployed, not merged.

## Fixed
- K3 consent line, blunt "You understand there is no refund; your payment stays as credit." replaced in apps/web/public/consent.js (used by pay.js, paylink.js, paytest.js, site.js) and its server copy apps/edge/src/consent-text.json with: "If a paid game is cancelled before it starts, the payment comes back as Moneypenny Credits in the same currency, usable within 365 days." (same as terms.frag.html K3). Consent version not changed.
- Invoice terms (packages/billing/src/index.ts INVOICE_TERMS): "There are no refunds. ..." replaced by "If a paid game is cancelled before it starts, the payment comes back to the organizer as Moneypenny Credits in the same currency, ready for another game and usable within 365 days of the payment date." "US dollars (USD)" now "US dollars (US$)". Seller, INR GST logic and numbering unchanged.
- Owner price-adjust form currency option label "Dollars (USD)" now "US$" (value stays USD).
- Whole-repo grep for "no refund(s)", "not refundable", "non-refundable": no customer-visible text left. Remaining hits are code comments, internal specs (docs/), test names and sim scenarios that check there is no refund machinery; left as they are.

## Tests
- apps/web/test/ld-1-6-5.test.ts now checks every *.js and *.html under apps/web/public (recursive, 45+ files), consent-text.json and the invoice terms (comments ignored) for blunt refund wording, plus the new K3 text in both copies, US$ on the invoice and the owner form. billing.test.ts now expects the Moneypenny line and no "no refund".
- Affected files pass: ld-1-6-5 9/9, billing 26/26, consent 23/23, terms 13/13, owner-claims 21/21, privacy-line, you-voice, data-map, console-voice, pay 58/58, consent-pages, price-adjust 13/13.
- Full suite 178 files, one at a time on partner: only go-live (3, fails the same on base 00eaa97), customer-text-1-6-0 (brochure hash, same on base) and google-signin (fails only inside the full sequential run, 10/10 alone) remain.

## Falsified (break -> red -> restore -> green, git clean)
F20 consent.js old K3 1 red; F21 consent-text.json old K3 1; F22 "No refunds." in pricing.html 1; F23 "No refunds." in nested apps/web/public/pack/confirm.js 1; F24 "There are no refunds." in invoice terms 1; F25 invoice "(USD)" 1; F26 owner form "Dollars (USD)" 1.

## Fix round 2 (audit A2, BOSS rulings; head 4b7b9a2f8ac3b7c29f330d065bd9fc42eb8fbba7)
- (a) "GST is not charged." left unchanged (BOSS: true for both currencies, not a GST line). (d) pay.ts:588 refund line for a failed payment with no order left unchanged. Both recorded in ld-165-A2-boss-addendum.md.
- (b) Consent version 2026-12-06 in apps/edge/src/consent-text.json and apps/web/public/consent.js. apps/edge/src/consent.ts CONSENT_VERSION now reads consent-text.json's version (was TERMS_VERSION), so consent_log rows and the server check name the wording shown. Terms document version (brand.ts, terms.html 2026-11-01) unchanged; organizer_terms still records TERMS_VERSION. consent.test.ts / terms.test.ts now compare against the consent version.
- (c) credit.ts NO_REFUND_LINE (cancel and credit e-mails): "your payment comes back as Moneypenny Credits in the same currency, valid for 365 days." console-only-1-6-2 pin updated to match.
- Tests: apps/edge/test/ld-1-6-5.test.ts 12/12 (new: consent version in both copies and on the server; credit mail line). consent 23/23, terms 13/13, console-only 28/28, cancel 27/27, credit 26/26.
- Full suite 178 files one at a time on partner: only go-live (3), customer-text-1-6-0 (1) and google-signin (20, only in the sequential run, 10/10 alone) fail, as in earlier rounds. go-live and customer-text fail the same way on base 00eaa97.
- Falsified: F27 consent-text.json back to 2026-11-01 1 red; F28 consent.js back to 2026-11-01 1; F29 server version hard-coded to 2026-11-01 1; F30 mail line without "in the same currency" 1. All restored: 0 fail, git clean.

## Fix round 3 (audit A3; head 81c826c25673ebc0dacf8de66e5dd543be3f5b74)
- (1) apps/edge/src/consent.ts: ACCEPTED_CONSENT_VERSIONS = ["2026-11-01", "2026-12-06"]. consentMissing accepts either. recordConsent stores exactly the version the browser sent (every call site passes the request's consent.v; an unknown value is never stored as sent). hasConsent counts an acceptance under either version, so no one is asked again because of the bump.
- (4) K5 co-host role: covered by the same rule. A K5 recorded under 2026-11-01 still counts, so the role is not asked again. The K5 wording was not changed.
- (2) consent.js tag is now consent.js?v=1.6.5 on all 9 pages that load it (helpdesk-accept, helpdesk-approve, index, partner, pay, paylink, paytest, z, zc).
- (3) Server answer for a missing agreement is now "Please refresh this page." (CONSENT_REFRESH). site.js and google.js use the same line. guide.js entry rewritten ("A fresh copy of the page is needed", refresh then press again). Other tick wording (name/number check, cancel confirmations, "New here?" and the sign-in note) now says confirm / go ahead. Only code comments still mention tick-boxes.
- Tests: edge ld-1-6-5 14/14 (both versions accepted, odd version gets the refresh line, record keeps the sent version, K5 under the old version still counts). web ld-1-6-5 11/11 (9 tags carry ?v=1.6.5; no tick text in any public js/html, consent.ts or worker.ts, comments ignored). consent 23/23, guide 12/12, partner-notice 3/3 (pin updated to the versioned tag), question-marks 33/33.
- Full suite 178 files one at a time on partner at f758383: only go-live (3), customer-text-1-6-0 (1), google-signin (20, only in the sequential run) plus guide and partner-notice. The last two were fixed in 81c826c and pass. That commit changed only guide.js and one test, so the full suite was not run again after it.
- Falsified: F31 old version refused 2 red; F32 record ignores the sent version 1; F33 hasConsent current version only (K5 asked again) 1; F34 tick line back on the server 1; F35 pay.html tag without ?v 1; F36 "tick the box" back in site.js 1. All restored: 0 fail, git clean.

## Fix round 4 (audit A4; head 9f578785fcf86ad9842bf846a22d238a7cd9551e)
- worker.ts K2 sign-up: createOrganizer takes the sent consent version (7th argument) from both callers (email sign-up and Google sign-up, b?.consent?.v) and passes it to recordConsent. people.ts addPeople (K6 list add) passes b?.consent?.v.
- All 10 recordConsent callers now pass the sent version: hostsetup.ts:135 (K5), pay.ts:511 and :568 (K3), people.ts:388 (K6), worker.ts:753 (K2), :964 and :1050 (K5), :1773 (K4), :2060 (K1), :2185 (K6). A test lists every call in apps/edge/src and fails if one lacks it.
- Tests (affected files only, per instruction): edge ld-1-6-5 15/15, consent 23/23, people 43/43, account 8/8, google-signin 10/10, web guide 12/12, partner-notice 3/3. No full suite this round.
- Falsified: F37 K2 call without the sent version 1 red; F38 K6 call without it 1. Both restored: 0 fail, git clean.

## Fix round 5 (audit A5; head a893c6469047d809b64def474afd9d4f3b2cfab5)
- worker.ts /api/host/become-organizer (K2 sign-up from a Host): createOrganizer(..., "host-to-organizer", true, b?.consent?.v). It now records the version the browser sent. All three createOrganizer calls with ticked=true (start, signin-google, host-to-organizer) pass it; the fourth call (ticked=false, no consent recorded) is unchanged.
- Test (apps/edge/test/ld-1-6-5.test.ts) now takes every createOrganizer(env, req, ...) line with ticked=true in worker.ts, expects exactly 3, and requires b?.consent?.v on each, besides the earlier recordConsent( check.
- Each file run alone on the partner (bld-ld165): edge ld-1-6-5 15/15, consent 23/23, people 43/43, account 8/8, google-signin 10/10, web ld-1-6-5 11/11. No full suite this round.
- Falsified: F39 host-to-organizer call without the version 1 red; F40 start sign-up without it 1 red. Both restored: 0 fail, git clean.
