# Housie 1.17.10 deploy record (6 Dec 2026)
Owner order: keep new 5-step flow as is; hide only the 3-ticket pill. Head 69d457b986bca7812b0f292c66420e2b185e2c2a, PR FChecklist/corporate-tambola#58, from master 315b3b0.
Numbering check: next after 1.17.9 is correct. No 1.17.1 anywhere (CHANGELOG and version-history jump 1.17.0 -> 1.17.2). Duplicates: version-history.csv has two 1.17.8 rows; VERSIONS.csv has separate rows for 1.17.8 and 1.17.9 for the same address (not updated in place). releases.json/CHANGELOG clean.
Rollback id recorded BEFORE deploy: 6554c7ee (1.17.9). Before that 9fdfcbda (1.17.8).
Audits: A (Sonnet, falsified) PASS; B (Haiku YES/NO) PASS, both on 69d457b.
Deploy: two PREVIEW deploys by mistake first (3fada88d, 9bc40df4: branch not main; harmless), then production with --branch main: 68a39cdd. Live version.json 1.17.10 69d457b986bc; / /pricing /terms 200; POST /api/checkout 410; whoami 403; no razorpay header; served zc-flow-prizes.js has the hide (minified build strips the code comment; source has it). No game created, nothing deleted.
Not done: full bun test completed (laptop RAM; killed); merge of PR #58 and replica sync pending GitHub reachability.
