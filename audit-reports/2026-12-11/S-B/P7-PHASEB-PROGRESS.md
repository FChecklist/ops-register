# P7 phase B progress (DPDP app functions), 11 Dec 2026, S-B
Evidence: compliance-tracker dpdp-app/functions (main d6c05ae), read-only. DPDP is a separate product; this is the code as it sits in the repo.

## Route authorisation
- functions/api: 9 files.
- mode.ts: GET public mode information. Public by design.
- status/health.ts: public health. By design.
- telemetry.ts: POST public ingest (monitoring); GET report requires REPORT_KEY, compared in constant time (_telemetry.ts line ~170, ~180). PASS.
- visit.ts: public visit ingest; relay adds the proxy key upstream and does not gate callers. Public by design. Abuse risk (anonymous posting) noted, not a bypass.
- functions/ai (AI link proxy): token in the path (16 to 256 characters, token shape check), validated upstream by the edge function; a bad token gets one neutral message. PASS (token-gated).
- Result: no unguarded administrative route found in functions/. Protected data routes live in the data layer (src/lib/api.ts, RPC); not reviewed in this pass.

## Not done
- The RPC and data layer (src/lib, rpc-types) authorisation review: next step.
- Live tests: none.
