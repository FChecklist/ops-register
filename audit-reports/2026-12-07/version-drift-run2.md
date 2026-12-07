# Version drift check run 2

Run at: 2026-12-07T13:06:42.5477913Z (UTC). Source: `C:\ct\ops-register\VERSIONS.csv`. Read-only: nothing fetched was changed. Raw script output below (run 1 for comparison: version-drift-run1.md, 12:17 UTC, before the 7 Dec bug-fix batch).

(script prints 'run 1' as its own heading; this is run 2)

Run at: 2026-12-07T13:06:35.573Z (UTC). Source: `C:\ct\ops-register\VERSIONS.csv`. Read-only: nothing fetched was changed, nothing was fixed.

Note: some products are mid-release, so MISMATCH rows are expected while a deploy is in flight or a CSV row is ahead of or behind the live file. Each MISMATCH needs a look, not an automatic fix.

| product | URL | live version | recorded version | status | detail |
|---|---|---|---|---|---|
| attendance.townhall-records.com | https://attendance.townhall-records.com | 0.20.1 | 0.20.1 | MISMATCH | hash live 8024c0c vs recorded c7e79f6 |
| bingo.corporatetambola.com | https://bingo.corporatetambola.com | 1.8.5 | 1.8.5 | MATCH | hash c110135e8993 |
| console.corporatetambola.com | https://console.corporatetambola.com | 0.4.15 | 0.4.15 | NO-HASH | live hash 9e6bc18b6566, none recorded |
| console.townhall-records.com | https://console.townhall-records.com | 0.27.2 | 0.27.0 | MISMATCH | version differs |
| dpdp.veridian-aios.com | https://dpdp.veridian-aios.com | 0.2.3 | 0.2.3 | NO-HASH | live file shows no hash |
| home.corporatetambola.com | https://home.corporatetambola.com | 2.6.5 | 2.6.5 | MATCH | hash 896ba8853cee |
| housie.corporatetambola.com | https://housie.corporatetambola.com | 1.17.11 | 1.17.11 | MATCH | hash efa4eb1535ad |
| lucifertech.com | https://lucifertech.com | 1.0.1 | 1.0.1 | NO-HASH | live file shows no hash |
| luckydraw.corporatetambola.com | https://luckydraw.corporatetambola.com | 1.6.6 | 1.6.6 | MATCH | hash 7a37b0395374 |
| projects.projexa-ai.com | https://projects.projexa-ai.com | 0.2.2 | 0.2.2 | NO-HASH | live hash see git hist, none recorded |
| startup.rajatsir.com | https://startup.rajatsir.com | 1.4.0 | 1.4.0 | NO-HASH | live file shows no hash |
| voterlist.townhall-records.com | https://voterlist.townhall-records.com | - | 0.27.2 | UNREACHABLE | not JSON |

Summary: 12 products checked. MATCH 4, MISMATCH 2, NO-HASH 5, UNREACHABLE 1. Rows skipped (no live URL or no version-file path): 11 products.
Exit code: 1




## Re-run after the 7 Dec reconcile rows were appended (read-only)

Run at: 2026-12-07T13:13:07.4580038Z (UTC). Only the recorded side changed (CORRECTION rows in VERSIONS.csv); nothing live was touched. Two CSV-side fixes took effect: console now carries its commit (NO-HASH -> MATCH), console.townhall-records.com and voterlist.townhall-records.com now record 0.27.2 with a clean version source (MISMATCH / UNREACHABLE -> MATCH). A first re-run showed home as MISMATCH (recorded hash read as the older audit head 056f714 by the script's heuristic); a second home row fixed it.

# Version drift check run 1

Run at: 2026-12-07T13:13:07.429Z (UTC). Source: `C:\ct\ops-register\VERSIONS.csv`. Read-only: nothing fetched was changed, nothing was fixed.

Note: some products are mid-release, so MISMATCH rows are expected while a deploy is in flight or a CSV row is ahead of or behind the live file. Each MISMATCH needs a look, not an automatic fix.

| product | URL | live version | recorded version | status | detail |
|---|---|---|---|---|---|
| attendance.townhall-records.com | https://attendance.townhall-records.com | 0.20.1 | 0.20.1 | MISMATCH | hash live 8024c0c vs recorded c7e79f6 |
| bingo.corporatetambola.com | https://bingo.corporatetambola.com | 1.8.5 | 1.8.5 | MATCH | hash c110135e8993 |
| console.corporatetambola.com | https://console.corporatetambola.com | 0.4.15 | 0.4.15 | MATCH | hash 9e6bc18b6566 |
| console.townhall-records.com | https://console.townhall-records.com | 0.27.2 | 0.27.2 | MATCH | hash b41a4a9 |
| dpdp.veridian-aios.com | https://dpdp.veridian-aios.com | 0.2.3 | 0.2.3 | NO-HASH | live file shows no hash |
| home.corporatetambola.com | https://home.corporatetambola.com | 2.6.5 | 2.6.5 | MATCH | hash 896ba8853cee |
| housie.corporatetambola.com | https://housie.corporatetambola.com | 1.17.11 | 1.17.11 | MATCH | hash efa4eb1535ad |
| lucifertech.com | https://lucifertech.com | 1.0.1 | 1.0.1 | NO-HASH | live file shows no hash |
| luckydraw.corporatetambola.com | https://luckydraw.corporatetambola.com | 1.6.6 | 1.6.6 | MATCH | hash 7a37b0395374 |
| projects.projexa-ai.com | https://projects.projexa-ai.com | 0.2.2 | 0.2.2 | NO-HASH | live hash see git hist, none recorded |
| startup.rajatsir.com | https://startup.rajatsir.com | 1.4.0 | 1.4.0 | NO-HASH | live file shows no hash |
| voterlist.townhall-records.com | https://voterlist.townhall-records.com | 0.27.2 | 0.27.2 | MATCH | hash b41a4a9 |

Summary: 12 products checked. MATCH 7, MISMATCH 1, NO-HASH 4, UNREACHABLE 0. Rows skipped (no live URL or no version-file path): 11 products.
Exit code: 1

## What the script could NOT verify (honest list)
- Moneypenny 0.5.3: live /health has no version or commit; Worker id 643d82f3 is from the deploy report only.
- IT Services 0.3.0: live version.json has no commit; no live URL row for the script.
- attendance.townhall-records.com: live commit 8024c0c (the 0.20.0 merge) vs recorded c7e79f6 (PR20 audited head; merge d469417); live file may carry a stale commit field. Unresolved, left as MISMATCH.
- dpdp, lucifertech, projects.projexa-ai.com, startup.rajatsir.com: live file shows no hash (NO-HASH, unchanged, not touched today).
- Deploy ids and rollback ids: not re-read from Cloudflare today (no Cloudflare API call made); taken from the deploy reports.
- Signed-in screens, real payments: not checked.

