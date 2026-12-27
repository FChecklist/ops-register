# Townhall, the other parts: Attendance, Meeting, Election and the hoa.townhall-records.com site (written 2 Dec 2026; update in place after every release)

Plain English. Status words: Built, Audited, Live, Proven. "unchecked" means I did not look at it live today. Voter List has its own file (voter-list.md).

## 1. Identity

Townhall is one product family for American homeowners associations (HOAs). Market focus (owner, 1 Dec): USA HOA only, dollars only. The family has four product lines and one website:

| Part | Repo (FChecklist/...) | Local clone | Live? |
|---|---|---|---|
| Voter List | voter-list | C:\ct\voter-list | Live, 0.27.0 (see voter-list.md) |
| Attendance | attendance | C:\ct\docs3\attendance | NOT deployed. A pure library plus its own database plan, router and two pages. No wrangler.toml. |
| Meetings | meeting | none | Empty stub, README only. The working code lives inside voter-list (dark, behind MEETINGS_ENABLED) |
| Elections | election | none | Empty stub, README only. The working code lives inside voter-list (dark, behind ELECTIONS_ENABLED) |
| Website (hoa) | townhall-records | C:\ct\docs3\townhall-records (also C:\ct\townhall-records-ro, read-only) | Live site 0.4.0 at hoa.townhall-records.com |

- The website sits in the folder site/ of the townhall-records repo. Cloudflare Pages project: townhall-site. Main address: hoa.townhall-records.com. The bare address townhall-records.com and www forward to it (two Cloudflare Page Rules, see section 4).
- The townhall-records repo also holds other things: the combined line-A app under apps/api (called aoa-rwa in Cloudflare Pages, version 0.3.0, never on real Cloudflare as a live product), the signoff package, the signin package, and the rule packs (packs/) with a registry.
- Hosting: Cloudflare only. Vercel is locked.
- Registry codes for each part: unchecked.
- Voter List address: voterlist.townhall-records.com. These addresses do NOT exist (NXDOMAIN, checked in the 2 Dec Cloudflare state note): attendance, meetings, elections, voter-list (with hyphen), meeting, election, voters.

## 2. Now (2 Dec 2026)

- Website 0.4.0: Built, Audited, Live (deploy 55a0a135, rollback bbff5cd6-ea79-4e69-98b3-db5f4ed66dc0, 1 Dec, PR19 merge 91802fb). It says "Not open to the public yet" on the products. Proven by a person: unchecked.
- Attendance 0.19.0 (PR18 merge 7771a9a, 1 Dec): Built and Audited, not deployed, release date blank. Nothing for a customer to open.
- Meeting and election repos: empty. All real meeting and election work is in voter-list 0.5.0 to 0.26.1 and is dark in production.
- Signoff 0.6.1 and signin 0.1.2 packages: Built and Audited, not deployed, not used by any live product.
- Rule packs and registry 0.7.0: Built, 338 packs and 4,137 entries, not deployed. The text says "Research, not legal advice".
- Tests on the site repo: 961 of 962 pass. The one failure is a Windows path test that also fails on the base branch.
- Open owner item G6: a file in this public repo (docs/payments/0013_townhall_site.sql) holds a key hash (not a key itself). It is listed as owner gate G6 (rotate it). Whether it has been rotated: unchecked.

## 3. Version history

Per-version rows (date, commit, what changed, deploy id) are in version-history-part3.csv. Summary here.

Attendance (own numbering, 16 versions, 17 rows because 0.6.0 has a second "fix before audit" entry). Older Attendance work (voter-list 0.2.0 to 0.3.12, 25 and 26 Nov) is still inside voter-list.

| Version | Date | Step |
|---|---|---|
| 0.5.0 | 29 Nov | PR1, first version in this repo |
| 0.6.0 and fix | 29 Nov | PR2 |
| 0.6.1 | 29 Nov | PR3 audit follow-ups of AT-3 |
| 0.7.0 | 29 Nov | A2 skeleton and vendored files (PR6) |
| 0.8.0 | 29 Nov | A3 sheet reader (PR7) |
| 0.9.0 | 29 Nov | A4 own database schema (PR8) |
| 0.10.0 | 29 Nov | A5 snapshot intake (PR9) |
| 0.11.0 | 29 Nov | A6 sign-in, sessions, team, router (PR10) |
| 0.12.0 | 29 Nov | A7 attendance core (PR11) |
| 0.13.0 | 29 Nov | A8 upload lists and blank template (PR12) |
| 0.14.0 | 29 Nov | A9 the pages (PR13) |
| 0.15.0 | 29 Nov | A10 Hindi (PR14) |
| 0.16.0 | 29 Nov | A11 version and docs (PR15) |
| 0.17.0 | 29 Nov | A12 the outbound contract (PR16) |
| 0.18.0 | 30 Nov | AT-4 first slice: stepwise screen and self-mark window (PR17) |
| 0.19.0 | 30 Nov (merged 1 Dec) | The live count rests in a hidden tab and reads counts only (PR18, merge 7771a9a) |

Website (townhall-site), 9 deployed or built versions plus one unreleased:

| Version | Date | What | Deploy id |
|---|---|---|---|
| 0.1.0 | 24 Oct | Engine and rules, first recorded state | unchecked |
| 0.2.0 | 27 Oct | First screens | unchecked |
| 0.2.1, 0.2.2 | 25 Nov | Small mark added; home page text rewritten | unchecked |
| 0.3.0 | 28 Nov | New hero (owner order) | 82701076-d79c-47f2-ad97-4adfd0003cae, rollback 860075a4-d40f-4e61-ba36-84120d749f06 |
| 0.3.1 | 30 Nov | Honest 404 and a health page | 8276ca6b, rollback 82701076 |
| 0.3.2 | 30 Nov | llms.txt and honest availability wording | 7ec81b81, rollback 8276ca6b |
| 0.3.3 | 1 Dec | version.json carries a release date | bbff5cd6, rollback 7ec81b81 |
| 0.3.4 | 1 Dec | Built, not deployed, superseded by 0.4.0 | none |
| 0.4.0 | 1 Dec | Twelve-page site for US HOAs, prices in dollars, four product logos | 55a0a135, rollback bbff5cd6 |

Other tracks in the same repo, none deployed: signoff 0.6.0 (29 Nov, PR7) and 0.6.1 (30 Nov, PR9); rule packs and registry 0.7.0 (29 Nov, PR8); signin 0.1.0 (30 Nov, PR10), 0.1.1 (PR15) and 0.1.2 (PR17). Tag engine-A-final-0.2.0 marks the end of the old line-A engine.

## 4. How it works

Website
- 12 pages: index, voter-list, attendance, meetings, elections, how-it-works, for-hoa-boards, pricing, contact, privacy, terms, 404. Sticky header, a "Choose a product" card per product, light and dark. Four logos (blue, green, amber, plum). A small Devanagari mark 139 is hidden in the page (owner's private mark; do not explain it to customers).
- Prices shown (US dollars, per use, no subscription, up to 300 homes): Voter List 19 per list; Attendance and Quorum 19 per meeting; Meetings 39 per meeting; Elections 59 per election; all four for one annual meeting with election 99. For 301 to 1,000 homes the price doubles. Over 1,000 homes: contact us. These are the prices for when it opens; nothing can be bought yet.
- Forwarding: townhall-records.com and www forward to hoa. The Page Rules are 0c0ed38feb39c1fc176cb190cef81438 and 0f7e7e298fff54755361410212f1557f; the DNS record is 5c7b6d2155e538fe95b3c97603c47153. They live in the Cloudflare dashboard, not in the repo. The state note of 2 Dec says 301 (permanent); the CHANGELOG says 302 (temporary). Unchecked which is true.
- DNS (from the 2 Dec Cloudflare note): CNAME hoa, the bare name and www all point to townhall-site.pages.dev; voterlist points to voter-list.pages.dev. Email: MX route1/2/3.mx.cloudflare.net, DMARC p=reject, cf-bounce records.

Attendance (library)
- Counts who is present (quorum) and checks in people and proxies. Own database plan (migrations 0001 to 0003), router, sign-in and two pages (a stepwise check-in screen, and a hidden-tab live count that reads counts only). Hindi screens exist. Docs: KNOWLEDGE.md, MIGRATION-MAP.md, TEST-MAP.md, SECURITY.md, docs/OPEN-FINDINGS.md, OUTBOUND.md. Check scripts: check:vendor, check:imports, check:emails.

Meeting and election
- The two repos contain only a README and one "Initial commit" (28 Nov, ids 9ed094e1 and 85de0987), public. The code is in voter-list 0.5.0 (Meetings), 0.6.0 (Elections) and the later steps listed in voter-list.md, behind MEETINGS_ENABLED and ELECTIONS_ENABLED. A second, older copy is the line-A app apps/api in townhall-records (824 tests, AOA/RWA wording, prices INR 499/1499 and USD 5/15), which is superseded by the US-only decision.

## 5. How to build, test, deploy, roll back

Website
- Test: bun test (961 of 962 pass on Windows; the one failure also fails on base).
- Deploy: from the repo root, "wrangler pages deploy site --project-name townhall-site --branch main". First deploy a preview with a branch name that is not main; write down the current deployment id first; rollback in the Cloudflare dashboard, Pages project townhall-site, Deployments, roll back to that id.
- A merge does not deploy (no Git link). Deploys need the owner's go for any new address, price or claim.
- The app project aoa-rwa has its own script (scripts/deploy-pages.ps1). Do not use it for the site.
- Cloudflare token: location: C:\ct\ct\.env.local variable CLOUDFLARE_API_TOKEN.

Attendance: "bun run test" (own test command). Nothing to deploy; no wrangler.toml exists on purpose.

## 6. Tests

- Website: 961 of 962 pass. Unreleased note in CHANGELOG: a ledger webhook test now stamps events from the test clock; it had started to fail on 1 Dec.
- Attendance: tests exist (run with bun run test; see TEST-MAP.md); exact current count: unchecked.
- Browser tests on live pages: unchecked.

## 7. Audit history

- Rule: every merge needs two AUDIT: PASS comments on the exact head. The per-PR rows for the website (PR14, PR19), Attendance (PR1 to PR18), signoff (PR7, PR9), signin (PR10, PR15, PR17) and registry (PR8) are in audits.csv; I did not re-count them for this note, so the exact pass and fail counts are unchecked.
- Attendance: docs/OPEN-FINDINGS.md lists what is left open after the audits.

## 8. Owner rulings that apply

- USA HOA only, dollars only for Townhall (1 Dec). hoa.townhall-records.com is the main address.
- No tick-box or "I agree"; link to terms only. Gentle wording.
- Wording tone: say only what is true in code. The site says "Not open to the public yet" until the owner opens it.
- Payments only via IT Services and Moneypenny; the site does not collect money.
- The IT Services site codes do not include Townhall (TAM BNG TTT SNL LBC LDR DPD COA ITS), so no payment can be taken for Townhall yet.

## 9. Known faults and pending work

- 301 versus 302 on the forwarding rules (see section 4).
- Website CHANGELOG says 0.4.0 "not deployed" while the register shows it deployed on 1 Dec (deploy 55a0a135). The 0.3.3 header says release date 1 Dec while git shows its commit on 30 Nov.
- Key hash in a public file (G6, rotate).
- Meeting and election repos are empty stubs; decide whether to fill them or archive them (owner decision, pending).
- Attendance has no deploy plan or address; the ledger of open points is pending.csv lines 96, 106, 109, 112, 170, 171, 203 and 204.
- The site 0.4.0 is not marked Proven: nobody has walked every page on live and recorded it (unchecked).

## 10. Where to find more

- ops-register: state/STATE-TOWNHALL-2026-12-02.md, state/STATE-CLOUDFLARE-2026-12-02.md, releases.csv, audits.csv, pending.csv.
- townhall-records repo: CHANGELOG.md, KNOWLEDGE-MAP.md, README.md, docs/, packs/ (COVERAGE.md, SHA256SUMS).
- Attendance repo: KNOWLEDGE.md, MIGRATION-MAP.md, TEST-MAP.md.
- Memory notes: market-focus-per-product-2026-12-01, domain-product-map-owner-2026-11-02.
- Other dossier files: voter-list.md, platform-cloudflare-domains.md.

## 11. First 5 steps for a fresh session

1. Read GATES.md, NOW.md and STATE-TOWNHALL in ops-register.
2. Open hoa.townhall-records.com/version.json (or /health) and confirm 0.4.0.
3. Before any site change: record the current Pages deployment id; work on a branch; bump version.json and CHANGELOG together.
4. For anything about Meetings or Elections, work in voter-list, not in the empty stubs.
5. For a deploy: preview first, two AUDIT: PASS on the exact head, owner go for new claims or prices, then write the release row and update this file.

## 28 Dec 2026 records note: PR 38 (app 0.3.4)
- townhall-records PR 38 (merge d3d3444, apps/api): release row in releases.csv and audit rounds in audits.csv. The row records it as not deployed.
