# HOUSIE-1178-B audit (Auditor B)

- Repo: FChecklist/corporate-tambola, PR #56 (`release/1.17.8` into `master`)
- PR head checked: `69b5a29897d35f6fd2568e0ffba086c8c123b5e8`
- Clone used: `C:\Users\Dell\AppData\Local\Temp\claude\aud-housie1178-B` (PR head fetched via `refs/pull/56/head`; the first `gh pr checkout` hit a network reset and was retried)
- Scope: YES/NO per step only, as ordered by the auditor brief.

## Steps

1. PR head sha starts with 69b5a29: **YES** (`69b5a29897d35f6fd2568e0ffba086c8c123b5e8`)
2. Version files say 1.17.8: **YES** (`package.json` = 1.17.8; `apps/edge/src/releases.json` top entry = 1.17.8; `CHANGELOG.md` and `docs/KNOWLEDGE/24-RELEASE-1.17.8.md` added)
3. `apps/web/public/keep.js` tab-only list includes ctz-email and ctz-phone: **YES** (`var TAB = { "ctz-org": 1, "ctz-alt": 1, "ctz-email": 1, "ctz-phone": 1 }`)
4. `zc.js` header e-mail code (near `S.email =`) has no fallback to ctz-login-email or ctz-email in a console tab: **YES** (`S.email = conTab ? (wh.email || "") : (wh.email || ss.get("ctz-login-email") || ss.get("ctz-email") || "")`; the fallback applies only when `conTab` is false)
5. New game's contact e-mail not prefilled from a stored device key in `zc.js` (~line 59) and `pack/zc-flow.js` (~line 710): **YES** in a console tab. `zc.js` line 59 reads `ss.get("ctz-email")`, which goes through `CTK.get`, which returns sessionStorage only for a tab-only key in a console tab; signin.js clears that key at hand-off. `zc-flow.js` line 710 uses the same `CTK.get`, and its server fallback (`/api/whoami`) is server-verified. Outside a console tab the device key still prefills, which is the intended behaviour for a normal sign-in and not part of this check.
6. `apps/edge/src/worker.ts` orgEmail/whoami has no fallback to a game's contact e-mail: **YES** (`orgEmail(env, org, sealedOnly=true)` returns null before the `contact/%` query; whoami passes `true`)
7. PR diff avoids prices (TB.PACKS), pay routes, pay-flag.ts, CSP headers: **YES** (the 10 code/test files changed are releases.json, worker.ts, release-1-11-2.test.ts, whoami-email-1-17-8.test.ts, keep.js, zc-flow.js, signin.js, zc.js, console-handoff.test.ts, package.json; none of these is pay-flag.ts, a pay route, a price table, or a CSP header)
8. `bun install`, then `apps/web/test/console-handoff.test.ts` and the new edge test, one at a time: **YES**
   - `bun install`: 32 packages installed
   - `bun test apps/web/test/console-handoff.test.ts`: 4 pass, 0 fail
   - `bun test apps/edge/test/whoami-email-1-17-8.test.ts`: 1 pass, 0 fail

## Result

HOUSIE-1178-B PASS (steps 1-8 all YES)

Auditor: Auditor B. Read-only audit of the PR head; no changes made to the PR.
