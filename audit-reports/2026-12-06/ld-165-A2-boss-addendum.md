# Lucky Draw 1.6.5, audit A2: BOSS rulings (6 Dec 2026)

Recorded by the 1.6.5 builder, from BOSS's rulings on ld-165-A2.md.

(a) "GST is not charged." (site footer and invoices) is NOT a GST line next to a price. It is a true statement for both currencies: no GST is charged at all, in INR or US$. Left unchanged.

(b) The K3 consent wording changed (Moneypenny Credits), so the consent version is bumped to 2026-12-06 in consent-text.json and consent.js. The server's CONSENT_VERSION now reads that file's version, so each stored consent record names the wording that was shown. The Terms document version (brand.ts TERMS_VERSION, terms.html data-version 2026-11-01) is separate and unchanged. Effect: consent given under 2026-11-01 is asked again once under 2026-12-06.

(c) The credit e-mail line (credit.ts NO_REFUND_LINE) now says "your payment comes back as Moneypenny Credits in the same currency, valid for 365 days."

(d) pay.ts:588 "If money was taken it will be refunded." concerns a failed or abandoned payment that matched no order. It is correct and is left as it is.
