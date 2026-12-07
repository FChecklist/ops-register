# Version drift check run 1

Run at: 2026-12-07T12:17:28.354Z (UTC). Source: `C:\ct\ops-register\VERSIONS.csv`. Read-only: nothing fetched was changed, nothing was fixed.

Note: some products are mid-release, so MISMATCH rows are expected while a deploy is in flight or a CSV row is ahead of or behind the live file. Each MISMATCH needs a look, not an automatic fix.

| product | URL | live version | recorded version | status | detail |
|---|---|---|---|---|---|
| attendance.townhall-records.com | https://attendance.townhall-records.com | 0.20.1 | 0.20.1 | MISMATCH | hash live 8024c0c vs recorded c7e79f6 |
| bingo.corporatetambola.com | https://bingo.corporatetambola.com | 1.8.4 | 1.8.4 | MATCH | hash 9d2d2414a21b |
| console.corporatetambola.com | https://console.corporatetambola.com | 0.4.15 | 0.4.15 | NO-HASH | live hash 9e6bc18b6566, none recorded |
| console.townhall-records.com | https://console.townhall-records.com | 0.27.2 | 0.27.0 | MISMATCH | version differs |
| dpdp.veridian-aios.com | https://dpdp.veridian-aios.com | 0.2.3 | 0.2.3 | NO-HASH | live file shows no hash |
| home.corporatetambola.com | https://home.corporatetambola.com | 2.6.5 | 2.6.5 | MATCH | hash 896ba8853cee |
| housie.corporatetambola.com | https://housie.corporatetambola.com | 1.17.10 | 1.17.10 | MATCH | hash 69d457b986bc |
| lucifertech.com | https://lucifertech.com | 1.0.1 | 1.0.1 | NO-HASH | live file shows no hash |
| luckydraw.corporatetambola.com | https://luckydraw.corporatetambola.com | 1.6.5 | 1.6.5 | MATCH | hash a893c6469047 |
| projects.projexa-ai.com | https://projects.projexa-ai.com | 0.2.2 | 0.2.2 | NO-HASH | live hash see git hist, none recorded |
| startup.rajatsir.com | https://startup.rajatsir.com | 1.4.0 | 1.4.0 | NO-HASH | live file shows no hash |
| voterlist.townhall-records.com | https://voterlist.townhall-records.com | - | 0.27.2 | UNREACHABLE | not JSON |

Summary: 12 products checked. MATCH 4, MISMATCH 2, NO-HASH 5, UNREACHABLE 1. Rows skipped (no live URL or no version-file path): 11 products.
Exit code: 1
