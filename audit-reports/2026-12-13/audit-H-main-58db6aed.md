# Audit H: vastu-draw main 58db6aedeeb86f8141852bc966280d49f013f600 (relay deploy)

Audited head: main 58db6aedeeb86f8141852bc966280d49f013f600.
Verdict: app files PASS (identical to live 1.0.7). Deploying the relay with this head: FAIL.
Source: the verdict was relayed by the coordinator session (Multi-session work audit and coordination) on 13 Dec 2026. The auditor's own full report is not in this repository; this file records what was returned. Auditor agent id: not recorded.
Findings returned for the relay deploy:
- Content-Length precheck before the body is read (worker.js).
- A length cap on the device-tag query value c (serializeAttachment can throw).
- The 8-socket limit: cap or document the lockout.
- Upload layout: the function sits at sync-relay/pages/functions/r/[[path]].js and .assetsignore excludes sync-relay/, so the script must copy it to a root functions/ folder.
- sync-relay/pages/wrangler.toml points at pages_build_output_dir ./out, which does not exist: fix the file or state the binding is set in the dashboard only.
