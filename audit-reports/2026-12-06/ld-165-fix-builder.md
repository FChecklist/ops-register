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
