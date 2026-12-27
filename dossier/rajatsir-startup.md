# Rajat Sir startup dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv RS-1..RS-10, checklist-50.csv rows 26-30 and 44, BOSS-PROMPT section 12, STATE-RAJATSIR, COMPARE-RAJATSIR, STATE-PLATFORM, STATE-CLOUDFLARE), repo FChecklist/rajatsir-site (CHANGELOG.md, docs/CHANGELOG.md, docs/KNOWLEDGE.md, docs/DEPLOY-RUNBOOK.md, docs/DECISIONS.md, package.json, git log of 44 commits; fresh blobless clone at C:\ct\docs2\rajatsir-site), gh (open PR 10), memory notes (rajatsir-*, startup-coach-*, market-focus). Live facts are what STATE-RAJATSIR recorded on 2 Dec 2026 ("STATE"); nothing was re-checked live for this dossier. Unconfirmed = "unchecked".

## 1. Identity
- **What it is.** One page for startup founders and college students: the owner's own story, a short programme ("Focussed work on Start-up Success"), and a booking calendar for a "1st discussion": a 30-minute call, Rs 1972 (written with the rupee sign after BOSS ruling X4), 11:00 to 11:30 IST. Fees after that "as per project". No payment is taken on the page; no e-mail is sent for a booking (until PR10 ships and the switch is turned on).
- **Who it is for.** Owner ruling 1 Dec 2026: West Bengal, Odisha (Orissa), Assam and Bangladesh. Founders and college students. Language: simple English.
- **Addresses.** https://startup.rajatsir.com (the one real origin). https://rajatsir.com and https://www.rajatsir.com answer 301 to it (STATE). Old address https://rajat-agarwal-startup-coach.pages.dev still answers 200 (same Pages project). https://proof-forge.pages.dev is a separate project (Proof Forge, the 12-step tool; planned address app.rajatsir.com does not resolve).
- **Repo.** FChecklist/rajatsir-site (**PRIVATE**), default branch `master`. React 19, pre-rendered (Vite + a prerender script), Cloudflare Pages Functions. Older repos: FChecklist/startup-coach-site (October coach site, superseded, archive), FChecklist/proof-forge (levels tool, own project).
- **Hosting.** Cloudflare Pages project `rajat-agarwal-startup-coach` (domains rajat-agarwal-startup-coach.pages.dev, startup.rajatsir.com, www.rajatsir.com; production branch label `main`). Functions in `functions/`. D1 database `rajat-startup-coach-ledger` (binding `DB`; tables created on first use by `functions/_lib/schema.ts` because the deploy token has no D1 rights). DNS for rajatsir.com is in the Cloudflare account (STATE-CLOUDFLARE lists the zone and the CNAMEs).
- **Local clone.** `%TEMP%\rs-full` at master a5c2ca7 (used by STATE-RAJATSIR; may be gone). C:\ct\rajatsir-site is OLD (branch `copy/grammar-hero-2026-11-26`, 26 Nov, do not build from it). Fresh doc clone: C:\ct\docs2\rajatsir-site (partial checkout, read only). Wrangler 3 for deploys: C:\ct\tools\wrangler3.

## 2. Now
| Item | Value |
|---|---|
| Live version | **1.4.0** (12 Dec 2026: deployment ca7eb05f from commit e9a0fa1; earlier 4ec6c6f2 dropped Functions and was replaced). Live version.json text still names b7ce5d11 (fix in patch 1.4.1). |
| Deploy id | ca7eb05f (12 Dec 2026, from repo root, CI dist of e9a0fa1). Older: 73b301de (2 Dec), 4ec6c6f2 (12 Dec, no Functions) |
| Rollback id | b7ce5d11-a11d-4841-832c-acd3f3427ca5 (the 067ecc4 deployment live before 12 Dec) |
| Commit | a5c2ca7 (merge of PR #9; content commit 14c4950) |
| Branch that deploys | None automatically. BOSS deploys by hand: a build from a FRESH worktree of `master`, then `wrangler pages deploy` (direct upload). A merge does not deploy. |
| Switches and flags | `LEGACY_HOME = false` in `src/content/site.ts` hides the old long site, the e-mail sign-in gate and the payment code (`/api/checkout`, `/api/verify`); setting it true brings them back. No Moneypenny credits flag. Payment of Rs 1972 is not collected anywhere (OFF by design; owner yes needed). PR10 adds `BOOKING_MAIL_LIVE=1` (confirmation e-mails stay OFF unless that secret is set). Build guard: a production build stops if `VITE_TURNSTILE_SITEKEY` is empty or a Cloudflare test key. Footer link "Test a payment (Rs 1)" to the IT Services pay-test page is LIVE. |
| Honest status | Built + Audited (two PASS) + Live. NOT Proven: no real booking, no real e-mail sign-in code, no real payment walked. Release about 85 percent, commercial about 35 percent. The calendar has no real booking in it (STATE). |
| In flight | **PR #10 "1.4.0: one price, no tick boxes, credit wording, booking e-mails behind a switch"**, head a3f344f6f0fb53a2d394f942e7708b9ebf2f2aba, built only (builder B3), NOT deployed, waits for two audits. 249 pass, 4 skip, 0 fail per its body. Also itservices-site PR #5 (RS-8 pay-frame allow-list). |

## 3. Version history
Numbers: 1.0.0 is the October merged site; the CHANGELOG starts numbering at 1.1.0. One version of the 1.0.x line (the 23-24 Oct site) and unnumbered 2 Nov polish are recorded as dated entries. No gap in 1.1.0 to 1.3.1.

| Version | Date | What changed | Why | PR / commit | Deploy (rollback) |
|---|---|---|---|---|---|
| 1.4.0 (NOT released) | built 2 Dec | Applies BOSS rulings RS-1..RS-8, RS-10: one price on every page (1st 30-minute discussion Rs 1972, fees as per project), tick-box text removed, refund replaced by "credit for 365 days", retention 365 days, we/our removed, rupee sign, direct Razorpay fallback removed from checkout, footer 44 px links and version line, booking confirmation and owner alert e-mails behind `BOOKING_MAIL_LIVE`. NOT done: RS-9 chat, 139 mark. | BOSS rulings of 2 Dec. | PR #10, head a3f344f6 | none yet (rollback target would be c2464dde) |
| 1.4.0 | 2026-12-02 | 1.4.0: one price (first 30-minute discussion Rs 1,972, then as per project), no tick boxes, credit wording, India-only seller line in terms/privacy/footer (X8), booking e-mails behind a switch BOOKING_MAIL_LIVE (off), old payment entry /api/checkout answers 410 unless PAYMENT_LIVE=1 (unset), bank and UPI literals removed from tests and docs, 139 mark | Owner rulings of 1-2 Dec; X8 address rule; four audit rounds (bank/UPI literals removed from tests and docs) | PR10 merge 78fbf0a | 73b301de-69d2-425d-bc92-53cf855d4ff2 (rollback c2464dde-344e-470f-82b7-553b83b584f2) |
| 1.3.1 | 2026-12-01 | Booking form accepts Bangladesh mobile numbers (+880, 880, 01 forms) as well as Indian; stored with +880; page, quick answer and llms.txt say so. | Market includes Bangladesh. | PR #9, merge a5c2ca7 (14c4950) | c2464dde (rb 199eed0b) |
| 1.3.0 | 2026-12-01 | Page speaks to founders and students of West Bengal, Odisha (Orissa), Assam, Bangladesh; "India time (IST)" plus Bangladesh-time note; says the form takes Indian numbers; areaServed structured data; build stops without the real Turnstile site key (`scripts/sitekey-guard.mjs`, `bun run build:local` for local). Audit FAIL then PASS. | Owner order 1 Dec: eastern markets. | PR #8, merge 062421c (10d528b, 3bcbe98) | 199eed0b (rb 4c2d03b4) |
| 1.2.0 | 2026-12-01 | Redesign for founders and students: first screen "Your 1st discussion", "1st 30 minutes call - Rs 1972", "Fees: as per project", no payment on page, programme renamed, owner photo unaltered; unavailable slots say "For Existing Clients". Free-call and wait-list lines removed. | Owner order 1 Dec. | PR #7, merge 526edb4 (33d1102, 16d4ff3) | 4c2d03b4 (rb 92863d81) |
| 1.1.3 | 2026-12-01 | One site origin https://startup.rajatsir.com in canonical, og tags, JSON-LD, sitemap, robots, llms.txt (was www). | Canonical named an address that redirects away. | PR #4, merge 9b3f53f (89cfeaa) | 92863d81 (rb 1d3e1a8f) |
| 1.1.2 | 2026-12-01 | /version.json says the truth (live, release date, booking window 31 dates from +31 to +61 days). | File said "not deployed" and "32 days". | PR #3, merge a697b48 (049c59f) | 1d3e1a8f (rb 57f28318) |
| 1.1.1 | 2026-11-30 | /llms.txt added (text/plain header rule, tests). | Address answered 404 for AI tools. | PR #2, merge 8ceb963 (180c1de) | 57f28318 (rb c5f57a30; never roll back to 237a3afa, which lacks the server functions) |
| 1.1.0 | 2026-11-29 | One-page rebuild: owner story, 30-minute call booking with a 31-day calendar starting today+31 IST, only the 11:00 slot bookable; `/version.json`; old long site hidden not deleted. | Owner order 28 Nov: simple one-page site. | PR #1, merge 790620a (612fa60, 3a4a29c corrected window) | c5f57a30 (rb f53bac43-e7a7-43dc-8651-22539997b1af) |
| 1.0.0 (not numbered in the repo) | 2026-10-23/24 | One-page merge of rajatsir.com and the Startup Coach site: coaching + booking + Razorpay path, e-mail 6-digit sign-in, enquiry form, legal pages; live on the pages.dev address. 2 Nov: polish (manifest linked once, grammar fixes), not deployed. | Owner brief 24 Oct. | commits 3b16c19 and others, 5bd49f2 first (the docs call the live line "1.0.0") | ec5f990a (rb 5efe8d96-f85a-4cd1-bb92-5a5178b26f06, the old Coach site) |
Test-only releases (no version change): PR #5 (7fe2077, ledger month-boundary test pinned), PR #6 (f7d13c8, suite passes on a clean checkout).

## 4. How it works
- **Pages.** Home (one page), `/pricing`, `/terms`, `/privacy`, `/legal-position`, `/thank-you`; `/version.json /llms.txt /robots.txt /sitemap.xml /manifest.webmanifest`. Sitemap lists 5 URLs. Old PHP URLs 301 via `public/_redirects`.
- **Booking.** `GET /api/booking` returns 31 days x 4 slots; only 11:00 to 11:30 IST can be booked; window = today+31 to today+61, rolling at Indian midnight. `POST /api/booking` (date, slot, name, mobile, e-mail, purpose) checks everything again on the server: 409 slot_taken, 422 validation, 429 rate_limited (counts per IP per day only; honeypot; IP stored salted). Saved in D1 table `call_bookings`. The owner reads them in the Cloudflare dashboard D1 console (`SELECT slot_date, name, mobile, email, purpose FROM call_bookings ORDER BY slot_date`); to free a day, delete the row. No confirmation to the booker; no alert to the owner (fault until PR10 is live with its switch).
- **Hidden (not deleted) legacy.** E-mail sign-in (`/api/auth/*`), enquiry form (`/api/enquiry`), payment (`/api/checkout`, `/api/verify`, `/api/webhook`), owner ledger (`/api/owner/ledger`, hidden by design), Founders and Colleges pages.
- **Money.** When switched back on, an order goes through the central pay service of IT Services (site code `COA`, secret `PAY_SERVICE_KEY`), Razorpay window inside the IT Services pay frame. Today `checkout.js` falls back to a direct Razorpay order if the central call fails: against the owner's 26 Nov rule; PR10 removes it. The IT Services pay-frame allow-list does NOT yet name startup.rajatsir.com (itservices-site PR #5 adds it). Not wired to Moneypenny credits.
- **Roles.** Visitor/booker only on the live page; owner (D1 console, ledger key). No logins on the live page.
- **Bot protection.** Cloudflare Turnstile (public site key baked into the build as `VITE_TURNSTILE_SITEKEY`; secret `TURNSTILE_SECRET` in Pages).
- **Integrations.** IT Services + Razorpay (hidden, see above); Moneypenny Chat: none (live CSP would also block it; PR10 does not add it, RS-9 open); API Hub: not registered; Resend for the hidden sign-in mail and for PR10's booking e-mails (`sendMail`).

## 5. How to build, test, deploy, roll back
- **Clone.** `gh repo clone FChecklist/rajatsir-site C:\ct\rs-new` (short path; private repo, uses the owner's gh login). `bun install`. Sibling `../proof-forge` optional (4 tests skip without it).
- **Build.** Production: set `VITE_TURNSTILE_SITEKEY` to the REAL public site key (read from where earlier builds took it: the partner-laptop build env / ops notes; do not print secrets), then `bun run build` (= client + SSR + prerender). Local: `bun run build:local` (sets `ALLOW_TEST_SITEKEY=1`; a real key refuses localhost). Plain `bun run build` without the key now fails on purpose.
- **Test.** `bun test test tests` (= `bun run test`; `--isolate` is safe too). `tests/dist.test.ts` and `tests/llms.test.ts` read the real `dist/`; `bunfig.toml` preloads `scripts/ensure-dist.ts` which builds only if `dist/index.html` is missing, so run `bun run build` after changes. `bun run typecheck` = `tsc --noEmit`. Playwright: `bun run e2e` (not run by bun; needs RAM). Local site: `bun run build:local`, D1 migrations apply via wrangler 3 `--local`, then `wrangler pages dev dist --port 8788 --local` (see DEPLOY-RUNBOOK "Local run").
- **Deploy (BOSS only, after two independent AUDIT: PASS on the exact head; Gate D).** From a NEW worktree containing `wrangler.toml`, `functions/` and the freshly built `dist`: `node C:\ct\tools\wrangler3\node_modules\wrangler\bin\wrangler.js pages deploy dist --project-name rajat-agarwal-startup-coach --branch main`. Credentials come from user environment variables (never print). First read the current production deployment id from the Cloudflare Pages API and write it down (rollback id). Check `curl https://startup.rajatsir.com/version.json` shows the new version; GET /, /pricing, /terms, /privacy, /legal-position, /thank-you, /llms.txt, /sitemap.xml, /api/booking (200 JSON), POST /api/auth/start empty (422), POST /api/checkout empty (400 too-fast). No real booking, no real payment during checks. Then Gate R.
- **Rollback.** Cloudflare dashboard, Pages, `rajat-agarwal-startup-coach`, Deployments, the recorded id, "Rollback to this deployment" (secrets and database are unaffected). Current target: 199eed0b-fd67-43e8-ac6d-4e3b07c75f84.
- **Release rule.** Every release bumps `package.json`, `public/version.json` and both CHANGELOGs (root and `docs/CHANGELOG.md`), plus the version line in `docs/KNOWLEDGE.md`.
- **Gotchas.** (1) RAM: heavy builds and tests on the partner laptop, one at a time. (2) Windows: use a short path; the `build:local` script uses the `ALLOW_TEST_SITEKEY=1 bun ...` env-prefix form, which probably does not work in plain PowerShell (unchecked here; use a bash shell or set the env var first). (3) Content-visibility on sections breaks `#anchor` links (do not add). (4) The deploy token has no D1 rights: tables are auto-created on first use. (5) Never roll back to 237a3afa. (6) Stale clone: C:\ct\rajatsir-site. (7) Any change to the IT Services pay frame touches a live money site: owner yes first. (8) Vercel is not used.

## 6. Tests
- **Run:** see section 5. Files: `tests/booking.test.ts` (19 tests of the window and edges, mutation-checked 17/17), `tests/dist.test.ts`, `tests/llms.test.ts`, `tests/sitekey-guard.test.ts`, `test/*.test.js` (payment, ledger, sign-in, retention), `tests/schema.test.ts`.
- **Counts on file (from releases.csv and PR bodies).** 1.1.0: 190 pass, 3 old failures also on base; 1.1.1: 196 pass, 2 skip, 3 fail (same 3 on base); 1.1.2: 195 pass, 4 fail (same on base); 1.1.3: 200 pass, 2 skip, 4 fail, 1 error (same on parent); 1.2.0: 204 pass, 4 skip; 1.3.0: 211 pass, 4 skip, 0 fail; 1.3.1: 215 pass, 4 skip, 0 fail; PR10 (1.4.0): 249 pass, 4 skip, 0 fail, `tsc` clean. Not re-run for this dossier.
- **Known pre-existing issues.** The 3-4 "same failures on base" in 1.1.x were fixed by PR #6 (test-only: clean checkout now builds dist and pins the clock). The skips come from tests that need the sibling proof-forge repo (the two access-link tests) and similar sibling-repo cases (exact list unchecked). Playwright e2e is not run in CI and no `.github` folder was found in the local clone (unchecked on GitHub). tests.csv has no startup row.

## 7. Audit history
| Date | Item | Verdict |
|---|---|---|
| 2026-11-29 | PR1 head 1af017ec (1.1.0) | PASS (independent headless session on partner laptop; file marketing-ledger boss/AUDIT-rajatsir-pr1-2026-11-29.md) |
| 2026-11-30 | PR2 180c1de (1.1.1) | PASS (boss/AUDIT-rajatsir-site-pr2-2026-11-30.md) |
| 2026-12-01 | PR3 049c59f (1.1.2), PR4 89cfeaa (1.1.3), PR5 7fe2077, PR6 f7d13c8 | PASS each (boss/AUDIT-rajatsir-site-pr3..pr6-2026-12-01.md) |
| 2026-12-01 | PR7 head 16d4ff3ee2b25aa11973edb721dea2cbe28ce86b (1.2.0) | PASS (PR comment only) |
| 2026-12-01 | PR8 (1.3.0) | FAIL then PASS (PR comments) |
| 2026-12-01 | PR9 (1.3.1) | PASS x2 (two agents, PR comments) |
| 2026-12-02 | COMPARE vs Tambola Standard | 16 yes / 40 no / 37 not applicable / 6 unchecked (+7 extra flow checks: 3 yes, 2 no, 2 unchecked); the one big finding: two prices on one site |
| 2026-12-11 | M1 and M2 on e9a0fa1 (1.4.0 release commit) | PASS both (side-session notes audit-M1/M2-e9a0fa1.md) |
| 2026-12-12 | CI build 48936239505 / typecheck run 48941967787 (build/p09-e9a0fa1-ci) | all steps success |
| 2026-12-12 | PR #10 (1.4.0) | merged earlier; released 12 Dec from e9a0fa1 |
Audit files for PR7, PR8, PR9 live only as PR comments (not in marketing-ledger boss/).

## 8. Owner rulings that apply
| Date | Ruling |
|---|---|
| 2026-10-24 | Merge brief: one page; no SMS; no WhatsApp; e-mail verify by 6-digit code or link; payments only via IT Services + Razorpay; keep simple; local first. |
| 2026-10-29 | All payments for every product through IT Services by Rajat Agarwal / Razorpay only. |
| 2026-11-07 | Owner-approved lines about confidence, selling and trust (use verbatim). |
| 2026-11-23 | No tick boxes or "I agree" buttons anywhere; gentle wording. |
| 2026-11-26 | No product may call Razorpay itself (the checkout fallback breaks this; PR10 removes it). |
| 2026-12-01 | Redesign order: "Book your 1st discussion", "focussed work on Start-up Success", "Fees - as per project", "review your project, deck, and where are you stuck - 1st 30 minutes call - Rs 1972", photo as is, no place may say "free", slots say "For Existing Clients". Market: Bengal, Orissa, Assam, Bangladesh. |
| 2026-12-02 (BOSS section 12; owner may overrule) | Rs 1,972 first discussion then "as per project"; old Rs 19,999 programme removed everywhere; rupee sign not "Rs"; no we/our/us except three approved sentences; refund = an unused amount stays as credit for 365 days; booking data kept 365 days after the call then deleted; payment switch OFF until the owner says yes; SEO/AEO/GEO already built (do not redo). |

## 9. Known faults and pending work
| Id | Item |
|---|---|
| RS-1 / checklist 26 | Price mismatch: /pricing, /terms, /legal-position, /llms.txt still say Rs 19,999 (live). Fixed in PR10, not live. |
| RS-2 / checklist 28 | No payment path for Rs 1972; pay-frame allow-list lacks startup.rajatsir.com (itservices-site PR #5 open). Payment stays OFF; needs owner yes. |
| RS-3 / checklist 27 | No booking confirmation to booker or alert to owner (PR10 behind `BOOKING_MAIL_LIVE`). |
| RS-4, RS-5, RS-6 / checklist 29 | Tick-box text; retention line + deletion job; refund promise vs IT Services page (PR10; owner picks days/wording: ruled 365 days / credit). Needs a grievance@ mailbox (owner). |
| RS-7 | Home wording: rupee sign, we/us, "focused", WhatsApp prefilled text still says "startup fund raising". |
| RS-8 | Remove direct Razorpay fallback (PR10); allow-list (IT Services PR #5); no USD price for Bangladesh. |
| RS-9 / checklist 30, 36 | Moneypenny chat not on the site; owner/BOSS picks the chat build; CSP must allow it. |
| RS-10 | Footer 44 px links, version line, 139 mark, grievance mailbox, full address on every page. |
| checklist 44 | IT Services pay frame and refund wording. |
| STATE F5-F10 | Bangladesh: no payment route / BDT or US$ / local-language text; booking abuse limits per phone; first live sign-in and payment never run (owner); llms.txt gives no contact and /thank-you not in sitemap; skipped tests; none recorded as fixed. |
| pending.csv "startup form and docs" | Some Indian landlines with leading 0 accepted as Bangladesh; "+880 plus 0" rejected; DEPLOY-RUNBOOK line 8 has an old rollback id. |
| Owner questions | G3 final price statement; G4 collect Rs 1972 on the page via credits + IT Services or invoice after the call; Bangladesh payment; the old pages.dev address and app.rajatsir.com (redirect or keep); photo confirmation; grievance mailbox. |
In flight: **builder B3 (Rajat Sir RS-1..10)** produced PR #10 (rajatsir-site) and PR #5 (itservices-site); both wait for two independent audits and BOSS Gate D. Nothing else is claimed on this product.

## 10. Where to find more
- ops-register: state/STATE-RAJATSIR-2026-12-02.md, state/COMPARE-RAJATSIR-2026-12-02.md (section 9 fix list A-G, top 10 fixes), pending.csv RS-1..RS-10, checklist-50.csv 26-30 and 44, releases.csv, audits.csv.
- Repo: docs/KNOWLEDGE.md (title still says "(v1.1.0)"; body is current to 1.3.1), docs/DEPLOY-RUNBOOK.md (status text is from 24 Oct; the DNS-at-BigRock section is out of date), docs/DECISIONS.md (M-01..M-13), docs/CHECKLIST.md, docs/SECURITY.md, docs/PRIVACY.md, docs/PERF.md, docs/PARITY.md.
- Memory: rajatsir-redesign-order-2026-12-01, rajatsir-one-page-merge-2026-10-24, startup-coach-approved-lines-2026-11-07, startup-coach-is-proof-forge-levels-2026-11-02, rajat-startup-coach-site-2026-10-11, cloudflare-plan-and-rajatsir-dns-facts-2026-11-03, market-focus-per-product-2026-12-01.
- marketing-ledger boss/AUDIT-rajatsir-*.md and plans/VERSION-MAP.md.
- Contradictions found: websites.csv says 1.1.3 / rollback 92863d81; products.csv says "no /version.json (404), repo unverified" (live is 1.3.1, repo is rajatsir-site); websites.csv rajatsir.com row says "unverified, 1.1.0"; the DEPLOY-RUNBOOK says rajatsir.com DNS is at BigRock while STATE-CLOUDFLARE lists the zone in Cloudflare with working CNAMEs; docs/KNOWLEDGE.md title "v1.1.0" vs body 1.3.1; memory note says local repo C:\ct\rajatsir-site but that clone is old; the first discussion price appears as Rs 1972 on home and Rs 19,999 on pricing/terms/legal-position (live); pending.csv "startup form and docs" says the DEPLOY-RUNBOOK rollback id is old.

## 11. First 5 steps for a fresh session working on this product
1. `cd C:\ct\ops-register; git pull origin master`; answer GATE 0; read NOW.md, this file, state/STATE-RAJATSIR-2026-12-02.md and COMPARE-RAJATSIR section 9. Check whether PR #10 or itservices-site PR #5 has been audited or merged since 2 Dec (`gh pr view 10 -R FChecklist/rajatsir-site`): do NOT duplicate builder B3.
2. `curl https://startup.rajatsir.com/version.json` today; expect 1.3.1 (or 1.4.0 if deployed after this note).
3. Fresh short-path clone of the private repo; `bun install`; read docs/KNOWLEDGE.md and the top CHANGELOG entries.
4. For an audit of PR #10: be a DIFFERENT session from the builder; check out the exact head a3f344f6 (full sha in your verdict), run `bun run build:local`, `bun test test tests`, judge every changed assertion, compare live pages against each sentence changed; verdict first line "AUDIT: PASS" or "AUDIT: FAIL", then "Head audited: <sha> (independent session)".
5. Deploy only as BOSS after two PASS on the same head: record the current Cloudflare deployment id, build in a new worktree with the real Turnstile site key, deploy with wrangler 3, set `BOOKING_MAIL_LIVE` only if the owner agrees to e-mails, run the live GET checks, do Gate R. Never switch on payment and never type a sign-in code for the owner.

## 12. State after 1.4.0 (2 Dec)
Checked live by GET: version 1.4.0; GET /api/checkout 404, POST 410 (payment gate closed, PAYMENT_LIVE unset); no Ghaziabad/Shipra/Sector 14/Gurugram/HDFC words on /, /legal-position, /terms, /privacy, /thank-you, llms.txt; no Rs-number, erase words or checkboxes; 139 mark first block in body; www redirects 301 to startup. Not Proven: no real booking made. Booking e-mail is OFF (BOOKING_MAIL_LIVE unset) until the owner onboards rajatsir.com for Cloudflare Email Sending. Open: retention job for the 365-day promise (owner calls POST /api/owner/retention?apply=1 with RETENTION_LIVE=1, not scheduled), ip_hash line in privacy table, drop legacy payment endpoints and island, owner confirms reply-to address ([contact removed] vs [contact removed]) and the IT Services footer links. Pay frame: IT Services allow-list now includes this origin (itservices PR5, deploy 51fa2067, rollback b533b4c2).

## 28 Dec 2026 records note: PR 27 (1.4.5.1)
- rajatsir-site PR 27 (head 6e8c54e7, merge 8cedd79e, 24 Dec) is recorded in releases.csv; audits.csv now holds the 21 Dec independent area audit (FAIL, not PR-scoped) and the A9/B9 FAIL recorded in the PR text. No PASS pair report was found.
