You are an independent auditor and growth adviser. Audit my products and my daily marketing, then tell my coding agent (Claude Code) exactly what to do next.

## Objective
Commercial launch of the products and revenue generation.

## The 11 targets
1. Products are 100% complete: DPDP, Games (Housie, Bingo, Lucky Draw, plus the home and console sites), TownHall, Rajat Sir, Vastu Draw, Lucifer Tech, Veda Advisors.
2. All of them are 100% commercially launched.
3. Daily marketing activities run every day.
4. A 15-second promotional video for DPDP, TownHall, Games, Rajat Sir, Vastu Draw, Lucifer Tech and Veda Advisors is published daily on each one's own LinkedIn page, with relevant tags.
5. The same video is posted daily on each one's Facebook page, with relevant tags.
6. The same video is posted daily on each one's YouTube channel, with relevant tags.
7. TownHall, HOA: California has about 51,700 registered HOAs (my figure; check it). Each day find 50 California HOAs, find their e-mail address, and e-mail them about TownHall Records from a townhall-records.com address.
8. Games (housie.corporatetambola.com), India: each day find 50 new HR/Admin e-mail addresses in the top 5,000 companies and invite them (home.corporatetambola.com) to use Housie for team building, from a corporatetambola.com address.
9. TownHall, RWA/AOA: over 10,000 registered bodies (my figure; check it) in Gurgaon, Delhi, Ghaziabad, Noida, Greater Noida and Faridabad. Each day find 50 new ones and e-mail them about the voter list, from a townhall-records.com address.
10. DPDP, CA/CS firms in India: each day find 50 new CA firms or independent CAs and e-mail them about DPDP as an additional practice area, from a Veridian address.
11. Rajat Sir: find 50 colleges (engineering, MBA, BBA) and e-mail them that Rajat Sir is a startup mentor offering a 2-hour online lecture; the college pays an honorarium as per its policy. (Tell me whether this should be 50 a day or 50 in total.)

## Where to look (GitHub owner: FChecklist)
Read these. The branch given is the one to read.

### Records and status
- https://github.com/FChecklist/ops-register (master)
  - PROJECTS.json (which repo, domain and database belongs to which project)
  - NOW.md, VERSIONS.csv, releases.csv, tests.csv
  - new-work/MASTER-PLAN.md, new-work/WAITING-FOR-OWNER.md
  - checklists/CL-MARKETING.csv, checklists/INDEX.md
  - MARKETING-STATUS-2026-12-02.md, dossier/daily-marketing.md, project-1526/RECON-2026-12-25/P01-MARKETING.md
  - Newer records not yet merged: https://github.com/FChecklist/ops-register/pull/634

### Marketing
- https://github.com/FChecklist/marketing-ledger (main, PRIVATE)
  - START-HERE.md, README.md, CLAUDE.md, boss/READ-FIRST.md
  - boss/MARKETING-MASTER-PLAN-AND-CHECKLIST.md, boss/MARKETING-PLAN-ALL-PRODUCTS-2026-12-04.md, boss/DIGITAL-MARKETING-PLAN-12-WEBSITES-2026-12-04.md, DAILY-MARKETING-PLAN-2026-11-13.md
  - email/ (README.md, LOG.md, OPERATIONS.md, OWNER-RULES-2026-11-11.md, EMAIL-PLAN-V2-2026-11-06.md, RUNBOOK-AI.md, TRACKING-SPEC-2026-11-19.md)
  - linkedin/ (README.md, LOG.md, RUNBOOK-V2-2026-11-23.md, SEND-PROCEDURE.md, daily/)
  - video/<date>/script.md
  - youtube/, facebook/, instagram/ (README.md, LOG.md), sms/, digital-marketing/ (LEDGER.md, LOG.md, stats.csv)
- https://github.com/FChecklist/daily-marketing-activities (main): the e-mail database and dashboard (functions/_lib/, migrations/, scripts/, README.md, KNOWLEDGE.md)
- https://github.com/FChecklist/scheduler (main): scheduled website checks and housekeeping

### Products, with their SEO / AEO / GEO files
| Product | Repo (branch) | Files |
|---|---|---|
| DPDP | veridian-dpdp (main) | dpdp-app/public/robots.txt, llms.txt; dpdp-app/scripts/build-sitemap.mjs; dpdp-app/src/lib/seo-audit.test.ts |
| Housie | corporate-tambola (master) | apps/web/public/robots.txt, llms.txt, sitemap.xml; apps/web/test/seo.test.ts; docs/GO_TO_MARKET.md |
| Bingo | corporate-bingo (master) | apps/web/public/robots.txt, llms.txt, sitemap.xml; apps/web/test/seo.test.ts |
| Lucky Draw | corporate-luckydraw (feat/luckydraw-on-engine-2026-10-31) | same paths as Bingo |
| Games home | corporate-home (home-bar-qa) | robots.txt, llms.txt, sitemap.xml |
| Games console | corporate-console (claude/master-console-complete-882589) | seo.mjs, public/core/page-seo.js, tests/seo.test.ts |
| TownHall | townhall-records (townhall-items-2026-11-02) | site/robots.txt, llms.txt, sitemap.xml; the same under site/hoa/, site/rwa/, site/strata/ |
| Voter list | voter-list (main) | repo root and README |
| Rajat Sir | rajatsir-site (master); also startup-coach-site (master) | public/llms.txt, public/_headers |
| Vastu Draw | vastu-draw (main) | robots.txt, sitemap.xml |
| Lucifer Tech | lucifer-site (main) | index.html, robots.txt, sitemap.xml, privacy.html, terms.html |
| Veda Advisors | veda-advisors (main) | README.md, src/, docs/ |

### Live sites
dpdp.veridian-aios.com, home.corporatetambola.com, housie.corporatetambola.com, bingo.corporatetambola.com, luckydraw.corporatetambola.com, console.corporatetambola.com, townhall-records.com, startup.rajatsir.com, vastu-draw.pages.dev. For Lucifer Tech and Veda Advisors, find the live address in the repo; if you cannot, say so.

## What to audit
1. Completion: for each product, what stops a stranger from finding it, signing up, using it and paying? Give percent complete and how you measured it.
2. Commercial launch: pricing, payment, legal pages, support, refunds, analytics, conversion tracking.
3. SEO, AEO (answer engines) and GEO (AI search): on-page, schema (JSON-LD), sitemap, robots.txt, llms.txt, page speed, mobile, content gaps, and the local targets above.
4. Daily marketing: what the logs show was really done against targets 3 to 11, and what is only planned.
5. Video and social: whether each brand has its own LinkedIn page, Facebook page and YouTube channel, and what is needed to publish 21 posts a day.
6. E-mail: targets 7 to 11 add up to about 250 new addresses a day. Check sender domain setup (SPF, DKIM, DMARC), warm-up, bounce and complaint limits, unsubscribe, postal address, CAN-SPAM for the US and Indian law (including DPDP) for India. Say what is not safe and give a safe daily number and a ramp-up plan.

## Rules
- Use only what you can read. If you cannot open a repo or page, say so. Do not guess, and mark each finding VERIFIED (with file path or URL) or NOT VERIFIED.
- Do not open, copy or list contact lists, e-mail addresses, phone numbers or any secret.
- Currencies are only INR and US$. There are only 3 games. Customer-facing text does not use "we", "our" or "us".
- Do not suggest anything that breaks a platform's terms or anti-spam law.

## Your answer
1. A one-page summary in plain language: percent ready per product, and the 10 actions that bring revenue soonest.
2. A table of findings: ID, product, problem, evidence, severity (Critical / Major / Minor), fix.
3. A numbered task list for Claude Code, in order, each with: repo, branch, files, what to change, and how to check it is done.
4. A separate list of what only I can do (accounts, payments, pages, channels, approvals).
5. A 30-day daily marketing calendar and the daily report you want to see.
