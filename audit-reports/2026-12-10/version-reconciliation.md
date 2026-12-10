# Version reconciliation, 10 Dec 2026 (read-only)
Method: latest row per item in VERSIONS.csv, compared with each product's default branch (version.json where present, else top CHANGELOG entry). No file changed by this audit. Feature-branch checkouts were not used.

| product | VERSIONS.csv | repo default-branch version | match | note |
|---|---|---|---|---|
| home | 2.6.5 | 2.6.4 | NO | live 2.6.5 is on branch home-2.6.5-open-console, not the default branch |
| console | 0.4.15 | 0.4.16 unreleased | ahead | confirm not live before recording |
| luckydraw | 1.6.6 | 1.6.7 | ahead | confirm not live before recording |
| moneypenny | 0.5.4 | 0.5.5 unreleased | ahead | confirm not live before recording |
| itservices-site | 0.3.0 | 0.3.1 | ahead | registry source path static/version.json missing on default branch |
| housie | 1.17.11 | 1.17.11 | yes | |
| bingo | 1.8.5 | 1.8.5 | yes | live releasedAtIST placeholder already noted |
| townhall-records | 0.8.0 | 0.8.0 | yes | CHANGELOG status text says not deployed (stale) |
| voter-list | 0.27.2 | 0.27.2 | yes | CHANGELOG status text stale |
| rajatsir-site | 1.4.0 | 1.4.0 | yes | CHANGELOG status text stale |
| lucifer-site | 1.0.1 | 1.0.1 | yes | |
| projexa | 0.2.2 | 0.2.2 | yes | |
| attendance | 0.20.1 | not checked | MISSING | repo not on disk |
| compliance-tracker | 0.2.3 | not checked | MISSING | repo not on disk |
| daily-marketing-activities | none | 0.4.0 | GAP | tracked in PROJECTS.json, no VERSIONS.csv row |

Open items: (1) confirm home 2.6.5 live state and merge or record the branch; (2) confirm console 0.4.16, luckydraw 1.6.7, moneypenny 0.5.5, itservices 0.3.1 are not live before recording them; (3) add a VERSIONS.csv row for daily-marketing-activities; (4) state the latest-row-wins rule in VERSIONS.csv's header or README.
