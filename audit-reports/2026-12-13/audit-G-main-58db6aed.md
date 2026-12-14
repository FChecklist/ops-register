# Audit G: vastu-draw main 58db6aedeeb86f8141852bc966280d49f013f600 (app-only deploy and relay deploy)

Audited head: main 58db6aedeeb86f8141852bc966280d49f013f600.
Verdict: app-only deploy PASS (no shipped file changed versus 4a92930). Deploying WITH the relay function: FAIL.
Source: the verdict was relayed by the coordinator session (Multi-session work audit and coordination) on 13 Dec 2026. The auditor's own full report is not in this repository; this file records what was returned. Auditor agent id: not recorded.
Findings returned for the relay deploy (all must be fixed before the relay is deployed):
1. Open write storage: any 32-hex room id can PUT up to 150 MB; no room quota and no rate limit.
2. Lost-update race: the index is read before an awaited body read.
3. The RELAY binding must be verified in the Pages dashboard (the repo wrangler.toml [[services]] block is not applied by direct upload).
4. e2e/, package.json and playwright.config.js are not in .assetsignore and direct upload ignores it; the upload prune must remove them, and /e2e/, /package.json, /functions/ must return 404.
5. A missing binding gives an uncaught 500; it should return a clean 503.
Minors 6 to 10: full-body read before the 6 MB check; alarm set before the method check; no no-store header on worker responses; 31-character pairing alphabet; WebSocket does not reset the alarm.
