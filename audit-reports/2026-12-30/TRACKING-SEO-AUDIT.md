# Visitor analytics, audit logging and SEO/AEO/GEO audit, 30 Dec 2026

Independent audit and drafts. Nothing was deployed, migrated, switched on or changed in any product repo. Drafts: `tracking-seo/` beside this file. Private findings exist and are kept outside this repository.

**Sources:** public GET requests to the live sites on 30 Dec; shallow clones of the product repos (default branch, 28-29 Dec heads); Cloudflare API reads. No database was queried, nobody signed in, no page speed was measured.

## 0. The one thing to know first
The brief assumes "zero tracking". That is not so. A first-party visitor collector already exists (shared D1 database, private dashboard; canonical source is a local project, `test-sites/site-analytics`) and is bound in production for Bingo, Housie, Lucky Draw and DPDP. It already records page views, sections with dwell time, scroll depth, clicks, entry and exit, source and campaign, country and city, device, a shortened and hashed address, a bot flag, and rolls rows into daily totals after 365 days; it stores no visitor id or address when the browser sends Global Privacy Control or Do Not Track. Building a second pipeline would double the writes and split the numbers. **Recommended: extend it.**

## 1. Gap matrix
"Source" = seen in code or configuration, not proven by a recorded test visit. Legal sync is not rated here (private).

| Product | Analytics tag | Section tracking | Funnel events | Server/DB log | Audit log | Legal sync | Cloudflare access | SEO / schema / llms.txt |
|---|---|---|---|---|---|---|---|---|
| DPDP | DONE (source) | DONE, public pages | PARTIAL: visit, pricing; signed-in steps not in the collector | DONE (source) | DONE (source) | private | PARTIAL | PARTIAL: title 70, description 199, no FAQ/Breadcrumb/HowTo data |
| TownHall | MISSING | MISSING | MISSING | PARTIAL: product records only, no visit log | PARTIAL (source) | private | PARTIAL | PARTIAL: title 78, description 350, no og:image; app hosts are noindex |
| Games: Housie, Bingo, Lucky Draw | DONE (source) | DONE, public pages | PARTIAL: visit steps; Bingo's server funnel is switched off in source | DONE (source) | DONE (source): append-only chained log | private | PARTIAL | PARTIAL: title/description lengths, no Breadcrumb/HowTo; see note on AI crawlers |
| Games: home and console | MISSING (console has a server counter) | MISSING | PARTIAL (console) | PARTIAL | not checked | private | PARTIAL | PARTIAL: home description 116, no FAQ/SoftwareApplication data |
| Rajat Sir | MISSING | MISSING | MISSING | PARTIAL: sign-in and payment logs | PARTIAL | private | PARTIAL | PARTIAL: description 250, no FAQ data |
| Vastu Draw | MISSING | MISSING | MISSING | none | not applicable (drawings stay on the device) | private | Pages only | MISSING mostly: title 10, description 90, no canonical, Open Graph, JSON-LD or llms.txt |
| PROJEXA (extra) | MISSING | MISSING | MISSING | not checked | PARTIAL (security log seen in repo evidence) | private | PARTIAL (zone shows "pending") | PARTIAL: llms.txt yes; no canonical, Open Graph or JSON-LD; sitemap has 2 addresses |
| Lal Kitab (registered group) | site refused the connection on 30 Dec; not audited | | | | | | | |

Other observations (server HTML of each home page): every page has a viewport tag; no image lacks an alt attribute; one H1 on the content sites; no hreflang anywhere; app screens (voter list, attendance) are correctly noindex, but the voter-list host answers robots.txt, sitemap.xml and llms.txt with the app page.

**AI crawlers:** home, Housie and Bingo under corporatetambola.com answered 403 to GPTBot and ClaudeBot user agents (200 to Googlebot and PerplexityBot) although robots.txt invites them. Per the owner's decision, unblock only once Phase 1 is complete. The other hosts answered 200 to all four.

## 2. Architecture and free-tier cost
```
browser: a.js / v.js / visit.js / tracker.js  (async; sendBeacon, fetch keepalive)
   |  same-site POST  (/api/t ; games /api/v/b ; DPDP /api/visit)
   v
Pages Function: host allow-list, size and rate limits, GPC/DNT, bot flag, country/city/network, shortened + hashed address
   |
   v
D1 site-analytics: a_session, a_event -> (365 days) a_agg
   |                                  views visitor_sessions / visitor_events (draft SQL 001)
   +--> private dashboard, queries (draft SQL 002), daily retention worker (draft)
Cloudflare Web Analytics (owner step, separate, cookie-free)
```
Cost: nil expected at current scale. Published free-plan limits to re-check before rollout: Workers 100,000 requests a day; D1 100,000 rows written and 5 million read a day, 5 GB. Estimate (not measured): one visit costs some tens of row writes including indexes, so roughly 1,000 to 2,000 visits a day fit, shared with the products' own D1 use. Size `ANALYTICS_DAILY_WRITES` to the plan in use.

## 3. Drafts in `tracking-seo/`
| File | Use |
|---|---|
| sql/001_views_and_audit_log.sql | brief's `visitor_events`, `visitor_sessions` as views (with UTC and IST), `audit_logs` for a site that has none; append-only |
| sql/002_dashboard_readonly.sql | unique humans and bots, pages and sections, funnel, city, device, latest audit rows |
| code/tracker.js | for pages with no tracker; same message format; 2.1 KB gzipped; optional consent gate |
| code/functions-api-t.js | the brief's `/api/track` as a Pages Function on the existing collector, 4 KB limit |
| code/collector-changes.txt | hosts, funnel steps and team exclusion to add in the canonical source |
| code/retention-worker.mjs | daily purge/roll-up |
| code/check-cloudflare.sh | token and GraphQL check |
| seo/<product>/ | head.html, faq.html (visible text plus JSON-LD), robots.txt, sitemap.xml, llms.txt; seo/projexa/head.html |

Checked: tracker.js passes a syntax check and a stubbed run whose messages the existing parser accepts, with and without the privacy signal; SQL 001 and 002 run on an in-memory SQLite copy of the schema and the three forbidden writes are refused. Not checked: any browser, any live endpoint, any validator for JSON-LD.

Limits of the drafts: tracker.js does not follow in-page route changes (use the canonical a.js for single-page apps); `data-choice` names must be lower case; og:image files for TownHall, Vastu and PROJEXA do not exist yet; sitemaps are today's live ones (PROJEXA's needs its own list of public pages, which I did not make); no sameAs links because no official profiles are on record; hreflang only where the page is for India; faq.html must be matched with the visible page and seen by the owner first. The TownHall drafts leave out prices and the products not offered today. Visit query strings are deliberately not stored beyond the campaign tags.

## 4. Access list (ACCESS BLOCKED)
| What | Seen | Owner step |
|---|---|---|
| Cloudflare Web Analytics site list | 403 | add Account Analytics Read and Account Settings Read to a read-only token |
| Bot / AI-crawler settings, zone settings | 403 | add Zone Settings Read and Bot Management Read |
| Web Analytics figures | GraphQL answered with 0 rows for 23-30 Dec; no beacon tag seen in fetched pages | enable Web Analytics per site (dashboard: Analytics & Logs, Web Analytics); not done here |
| Zone traffic figures | not queried | Zone Analytics Read, Zone Read |
| Search Console, Bing Webmaster | no access | see below |
| Supabase (DPDP, PROJEXA) rows | not queried | a read-only role, if wanted |
| Deploying | out of scope | Pages and Workers Edit only on a separate deploy token |

Note: one of my checks was the GraphQL analytics query, which the API takes as POST; it only reads.

**Search Console / Bing:** add a property per host (Domain property by DNS TXT for the four zones, which is a DNS change for the owner; URL-prefix with an HTML tag for vastu-draw.pages.dev); submit each sitemap.xml; request indexing for the home pages; in Bing Webmaster Tools use "Import from Google Search Console"; check Coverage, Enhancements (FAQ, breadcrumbs) after a week.

## 5. Five-minute verification (after an approved release)
1. Desktop, privacy signal off: open `https://<host>/?utm_source=verify&utm_medium=manual&utm_campaign=<CODE>_check`, wait 10 s on one section, scroll to the end, open pricing, close the tab.
2. Phone on mobile data: repeat.
3. Query: `SELECT * FROM visitor_sessions WHERE utm_source='verify' ORDER BY first_ms DESC LIMIT 5;` then `SELECT at_utc, at_ist, event, path, name, dwell_ms, scroll_pct, city, device, ipshort, ip_hash, is_bot FROM visitor_events WHERE session_id=?;`
4. Expect: two sessions, devices desktop and mobile, sections with dwell, step `pricing`, country and city, shortened address and hash (no full address), UTC and IST, is_bot 0.
5. Repeat once with Global Privacy Control on: no new session row; only `a_agg` rows with `gpc_` dimensions rise.
6. `curl -A Googlebot https://<host>/` then confirm it is not counted as human; open `/llms.txt`, `/robots.txt`, `/sitemap.xml`; paste the page into validator.schema.org and the Rich Results test.

## 6. Owner decisions (A recommended)
1. Pipeline: **A** extend the existing collector. B build a new `/api/track` with Supabase.
2. Sites without tracking: **A** add it to TownHall, Vastu (page and section names only), Rajat Sir, home, console and PROJEXA only after the owner has seen each site's wording change. B add code first.
3. Anonymous visitors: **A** keep shortened plus hashed address and a random id, no device fingerprint, no full address. B store full address.
4. Cloudflare Web Analytics: **A** owner enables it per site after the wording is agreed. B leave off.
5. AI crawlers on corporatetambola.com: **A** unblock when Phase 1 is complete (as already decided). B now.
6. Records and release of any of this: a separate build order, with independent audit and the usual approval.
