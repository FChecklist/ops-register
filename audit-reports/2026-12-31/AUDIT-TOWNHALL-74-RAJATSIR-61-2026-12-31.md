# Independent audit: townhall-records PR 74 and rajatsir-site PR 61 (31 Dec 2026)

The auditor did not build these changes. Nothing was changed, merged or deployed in the product repositories. Sensitive detail is kept off this public repository.

| PR | Exact head | Base | Verdict |
|---|---|---|---|
| townhall-records 74 | 2c95342222d57f08d78e0a67fde769bddb972f73 | townhall-items-2026-11-02 | **FAIL** |
| rajatsir-site 61 | 94be207d0266d41c215bf44e70577439ca7f88f5 | master | **PASS** (minor points) |

## TownHall PR 74: FAIL

1. **Major. The voter code guess ceiling is 5 times higher.** Codes have 6 digits and live 12 hours (`apps/api/src/handler.ts:1122`). Lock time is 15 minutes. One code allowed 5 wrong tries per 15 minutes before, and allows 25 now (`packages/engine/src/passcode.ts:102,143`): about 240 then and 1200 now over the code's life (0.024% and 0.12%), taken one at a time.
2. **Major. The stated guessing bound does not hold in all conditions**, and a raised request limit (`apps/api/src/handler.ts:1519`) matters to this. The line in `docs/SECURITY.md:9` that calls 25 the bound should not be relied on. Details are held privately.
3. **Major. The lock-out fix is partial.** It protects a voter from one phone's mistakes, not from a deliberate caller (`apps/api/src/handler.ts:1517-1518`). Details are held privately.
4. **Minor. The signed record can say a code was locked when only one phone was blocked** (`passcode.ts:146`, `handler.ts:1526`; wording at `packages/engine/src/lifecycle.ts:119`). Up to five such entries can now appear per flat in one lock window.
5. **Minor. `docs/SECURITY.md:9`** speaks of phones that send no id; such a request is refused earlier (`handler.ts:1670`).
6. **Minor. Weaker API test.** `apps/api/test/security.test.ts:78-88` now exercises only the per-phone lock, though its name says the code is locked. No API test covers the 25 cap (an engine test does).

Held: the code request in `packages/signin` no longer waits for mail (`codes.ts:66-76`); that package is not wired into the live app. Mail errors were already caught before this change and still reach `onSendError`, which is optional. No test was removed; sign-in tests only gained the required `defer` argument. No secret found in the diff.

CI at the exact head: both `suite` runs succeeded. Local: 264 tests passed, 0 failed (security, passcode and signin files; the whole suite was not rerun here).

To pass: make the try counters safe against overlapping requests, decide the guess budget over the whole life of a code, and correct the security wording.

## Rajat Sir PR 61: PASS

Claims checked:
- Mail counts only when accepted: holds (`functions/_lib/booking.ts:81,90`; `functions/_lib/cf-mail.ts`).
- Daily limit counts saved bookings: holds as written, see point 1.
- Settings declared: holds (`functions/_lib/env.ts`).
- Unused files removed: no import of `_limit.js` or of the removed helpers remains.
- Build job read-only: holds (`.github/workflows/p09-build.yml`).

Findings, none blocking:
1. **Minor. The site-wide limit of 100 a day can no longer be reached** (`booking.ts:175-179`). There is one slot per date (`booking.ts:186-190`) and 31 open dates (`src/shared/booking.ts:5,7`), so at most about 32 bookings can be saved in 24 hours. In effect no site-wide limit remains; the per-address and per-e-mail limits and the one-slot-per-date key still apply. The test (`tests/audit-minor-2026-12-31.test.ts:67-71`) makes rows that cannot exist in production.
2. **Minor. Build workflow:** "Re-run failed jobs" on the publish job would miss the cache, because the key includes the run attempt (`p09-build.yml:41,54`). The publish job has a further hardening point, held privately. This workflow has not been run at this head.

Tests: one assertion moved from `mailed: true` to `false` (`tests/booking.test.ts:257`), which matches the new rule; `mailed: true` is still covered at line 332. No secret found in the diff (only a made-up test token).

CI at the exact head: `ci / test` succeeded; `master-compare` and `mutation` skipped (hand-run only). Local (Windows): typecheck and local build ran; 304 passed, 1 failed (`tests/draft-legal-removed.test.ts:84`, a path separator difference on Windows).

## Not verified

No live site, real Cloudflare D1, real Turnstile or real mail was used. The TownHall full suite, typecheck and mutation script were not rerun locally (CI is relied on). The Rajat Sir browser test and mutation script were not run locally.
