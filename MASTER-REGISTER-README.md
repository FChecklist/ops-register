> 2 Dec 2026: newer entry point is checklists/INDEX.md (small numbered checklists + registers of repos, pages, .md files, work log, pending, versions). This file is kept as the 28 Nov description of the CSV registers.

# Master register (created 28 Nov 2026) — ONE place for version, audit, test, pending, per item

Rule: before any work, grep this folder for the item. After any work, update its row the same hour. A session may not start work on an item whose row says IN PROGRESS by another session.

Files (CSV, one row per item; plain text so any session can read it):
- products.csv      one row per product (21 listed by owner 28 Nov + API/SEO/AEO/GEO as columns)
- websites.csv      one row per site/domain/sub-domain
- pages.csv         one row per web page and sub-page (url, version, last change, SEO/AEO/GEO ok?)
- releases.csv      append-only log: item, version, release date, number, what/why/where/how, tests, audit file, deploy id, rollback id
- tests.csv         append-only: item, kind (smoke/real/unit), count, date, commit sha, result, report file
- audits.csv        append-only: item, version, auditor session, PASS/FAIL, date, report file
- pending.csv       open work: item, what, owner session, status, blocker, date
Columns repeated in products/websites/pages: repo(s), api, seo, aeo, geo, live version, live date, rollback id, status, claimed_by.
Never delete rows; correct by adding a new dated row. Evidence = a file path or PR link, never "done" alone.
