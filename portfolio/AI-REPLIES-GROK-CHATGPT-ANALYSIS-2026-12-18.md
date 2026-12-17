# Analysis of the Grok (astro) and ChatGPT (DPDP/privacy) replies, 18 Dec 2026

PM session (Sonnet 5.5, low). Public file: no secrets, no personal data. These are AI suggestions, not legal or astrological authority. Gemini's reply is still pending and is not covered here. The replies are summarised claim by claim; they are not stored word for word.
Tags: CHECKED = PM checked against repo or live; ARITH = checked by arithmetic; AI-ONLY = repeated from the reply, not checked; LAWYER = needs the owner's lawyer.

## 1. Grok: X post, 108-pada table, sign directions
| # | Claim | Result |
|---|---|---|
| 1 | X post opened; it is a per-nakshatra list (span, lord, deity, 4 padas with navamsha sign), not one compact table | AI-ONLY. PM got HTTP 402 on the same post earlier |
| 2 | 108 padas of 3 deg 20 min, 27 nakshatras, sidereal from 0 deg Aries; table of 108 rows (sign, degree range, navamsha) | ARITH: the rows follow the standard rule (pada n starts at n x 3.333 deg, navamsha sign = n mod 12). Spot checks (Krittika 1 ends Aries; Mrigashira 3 starts Gemini 0 deg; Punarvasu 4 starts Cancer 0 deg) are consistent. Accepted as the pada geometry reference. The "VERIFIED against the post and DKSCORE" tag is Grok's, not ours |
| 3 | Sign directions in published Astro Vastu sources go by ruling planet (Sun E, Venus SE, Mars S, Rahu SW, Saturn W, Moon NW, Mercury N, Jupiter NE) | AI-ONLY. This is a DIFFERENT scheme from the owner's Drive table (degree/pada based: Cancer = NNE 11.25 to 33.75 deg etc.). The two do not agree (e.g. Cancer: Grok NW vs owner NNE; Aries: South/East vs ESE; Pisces NE vs ESE/SE). Grok lists its own disagreements among web sources too |
| 4 | "345 to 15 deg = Cancer" is not attested in any source; standard Cancer = 90 to 120 deg of the ecliptic | AI-ONLY, but matches PM's own finding: the owner's table does not use that convention either. It stays parked until the owner decides |
| 5 | Element or 16-zone schemes (YouTube course) give other mappings | AI-ONLY, second-hand |

Effect on work: **no change to Vastu Draw 1.2.0**, which follows the owner's own table (audited, 0 mismatches against the owner's CSV). The web planet-based scheme is a different table, so it is NOT adopted. The 108-pada ring (parked) now has a usable geometry reference, but it still needs the owner's decision on which convention to use and how to relate padas to the Vastu compass. Owner question: keep the owner's table as the only source for layer 2? (recommended: yes).

## 2. ChatGPT: DPDP and privacy review of 4 products
Legal basis stated by ChatGPT: DPDP Act 2023, Rules 2025 (13 Nov 2025), a Removal of Difficulties Order 2026, commencement: main duties (notice, consent, rights, breach, children, grievance) from 13 May 2027; consent-manager parts from 13 Nov 2026. AI-ONLY for the order number and dates: LAWYER must confirm. ChatGPT itself says: not a legal opinion; most gaps are readiness gaps, not present violations.

### What the PM checked in our public repos
| Claim | Check |
|---|---|
| Vastu Draw sync is off (`SYNC_ENABLED=false`) | CHECKED true |
| Vastu Draw privacy page does not name the operator business and has no age or children policy | CHECKED: no operator name and no age wording found in privacy.html |
| Townhall privacy page says server locations are "to be confirmed" and talks about flat numbers | CHECKED: both found in the privacy script |
| RajatSir: deletion is manual until the retention job is verified and switched on | CHECKED true (privacy fragment says so) |
| RajatSir has no separate consent checkbox in the booking flow | PARTLY: code search found no checkbox; the privacy fragment wording differs from ChatGPT's quote, so the exact quote is AI-ONLY |
| Townhall publishes flat numbers and participation publicly | AI-ONLY from the notice; real routes need testing (already open P06 work) |
| VERIDIAN: items on lawful basis, breach process, children, DPA contract | AI-ONLY; needs the lawyer and the real screens |

### Mapping to Phase 1 (decision by PM, owner can change)
| ID | Item | Phase 1 blocking? | Action |
|---|---|---|---|
| T-01 | Townhall: public flat numbers and participation | YES (privacy defect already in the P06 plan) | Part of the consolidated P06 privacy release candidate; default to no flat number linked to an attendee in public records |
| T-05, V-02 (VD) | Hosting locations "to be confirmed" | YES for wording (a notice must not say "to be confirmed") | Builder to confirm real locations from the provider docs, owner to confirm |
| R-01 | RajatSir booking consent checkbox | YES (small change, recorded consent time) | Builder; owner approves wording; two audits |
| R-02 | RajatSir retention job live and tested | YES (already a P09 item) | Builder + test of deletion |
| R-03 | RajatSir adult confirmation | YES (small) | With R-01 |
| VD-01 | Vastu Draw: name the operator, age policy, traffic/hosting wording, grievance time | YES (text only) | Docs/privacy change, owner confirms legal name and contact (the grievance name issue D4 stays an owner decision) |
| VD-03 | Sync only after a new notice | YES, as a release gate for the relay | Add to the relay deploy checklist |
| V-01..V-06 (VERIDIAN) | Lawful basis, breach process, DPA, parent consent, log retention | PARTLY: product behaviour items (breach register, parent consent evidence, log retention) are in the P07 console build; legal contract and wording go to the lawyer | P07 builder + lawyer |
| T-02..T-04, T-06 | Fiduciary split, individual notice, children, retention maximum | wording and contracts: LAWYER; product controls (retention maximum, children policy flag): P06 | Lawyer first |
| Section 12 questions (7) | Public records basis, processor vs fiduciary, local storage role, analytics consent, existing data, log retention, children exemptions | LAWYER | Give section 12 of the reply to the lawyer as is |

### Reply wording (English and Hindi) offered by ChatGPT
Useful as DRAFT text only. It must not go live before the owner and the lawyer approve it and the owner confirms the bracket fields (legal name, address, contact). PM does not copy it into products on its own. Hindi text needs a native check (the mark 139 rule for Townhall mail is separate and still open).

### Not checked by ChatGPT (as it says)
Live pages of all four products, production databases, Cloudflare and Supabase settings, parent-consent transactions, deletion job runs.

## 3. Plan changes from these two replies
1. Add R-01, R-03, VD-01, T-05 wording items to the Phase 1 scope baseline (small, testable).
2. Add "no enabling of sync without a new notice" to the relay deploy gate.
3. Owner: send the lawyer the ChatGPT section 12 list and the draft wording; confirm legal operator name for the Vastu Draw notice.
4. Layer 2 stays on the owner's table; the 108-pada ring and the 345 to 15 convention stay parked for an owner decision.
