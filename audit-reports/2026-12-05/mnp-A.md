AUDIT: FAIL
Head audited: fac93b8fe54b1fa7abc01350461d17c78168f621 (independent session, auditor A)

Scope note: this is the Moneypenny repo (no website pages, so no HTML, alt text, version.json or footer to check). The version check is package.json 0.4.0 against the CHANGELOG 0.4.0 entry; they agree. `git status` was clean before and after. My planted breaks were each reverted with `git checkout -- src`.

## Result
One MEDIUM defect remains (the rupee-sign rule), so the audit fails. The code itself is sound. Fixing the MEDIUM is a one-line change plus the test and doc edits listed below.

## Tests
- `bun test`: 391 pass, 0 fail (25 files, 89.6 s). The "internal error ... no such table" lines come from tests that break storage on purpose.
- `npm run scan` (word scan): clean.
- I did not re-run the suite with `MNP_DB=do`. The builder's claim of 391/391 there is unverified.

## Findings

### MEDIUM
1. Rupee-sign rule broken in text a payer sees. `src/gamepay.js:49` formats INR amounts as `Rs 239,900` (`amount_text` in the quote answer, line 340). The brief says "rupee sign", and the invoice code already uses ₹ (`src/invoice/render.js`). The builder knew and left it. Fix: use ₹ in `fmtMoney` and in the tests that assert it. Also change the user-facing wording in `docs/GO-LIVE-PAID-PATH.md` ("Rs 1", lines 25, 36 and others), `STATE.md`, `CHANGELOG.md`, and `src/settings.js:152` (a comment).

### LOW
2. `wrangler.toml:1` says "free plan". This is old text, not changed in this PR, but it ships in a deployed file and the rule is "no free". Reword it. The builder offered to.
3. `scripts/call.js:3` shows `inr_packs {"100":100}` as an example, but `src/settings.js:152-153` refuses that pack (it costs 1 paise per credit; the limit is 40 to 160). The go-live doc correctly uses `{"2":100}`. Fix the example.
4. Health ping check is not guarded. With the ping check removed (planted break B4), all 61 contract, game-pay and guard tests still passed. The second layer (key probe returning 400) holds, so there is no safety loss, but the "reachable" step has no test of its own.
5. Contract only checked against the builder's local copy of IT Services (`C:\work\g3\b-its\repo`, head ca4fbac), not the live head a3c1464. I had no access to either. The builder says the live head adds only test fixes; I could not verify that.
6. Layered double-confirm guards: removing the invoice lookup alone fails no test. This is a limit the builder reported. Acceptable, because the unique index and the other layers still hold.

### Checked and fine
- Brief item 1 (merge): all 9 conflict files resolved keeping both sides, each choice explained in REPORT.md. The migration list test expects all six names. Two files start with `0005`; the runner tracks names, so this is safe, and the builder explained it.
- Item 2 (contract): `src/itservices-rail.js` sends `x-site-key` and `{site, payment_ref, mp_order_ref, credits, amount_minor, currency INR, payer_email, game_id}`. It refuses USD, checks the amount IT Services answers with, and treats 400, 401, 403, 404, 409 and 422 as permanent. The fake IT Services refuses an unknown site or wrong key (401) and a pack not on the list (400).
- Item 3 (/health): `src/gate.js:267-276`, `src/api.js:296-301`. `rail.ok` is true only when the rail's own health is true. A deployed service (`requireRate`) never reports `stub` or `not_configured` as working. `railFromEnv` needs all three `ITS_*` settings. The public answer shows only `{ok}`.
- Item 4 (invoice): issued inside `creditPurchase` via `railConfirm`, once per payment, with the unique index as the last layer.
- Item 5 (go-live doc): secret names only, no values, no address, no 40-or-more-character token strings. The doc has the deploy order, rollback and the Rs 1 test. The `{"100":100}` deviation is correctly justified. `{"2":100}` passes the 40 to 160 paise guard, and I confirmed `{"100":100}` fails it. OWNER: accept the 2-credit pack for the Rs 1 test, or ask for the guard to be lifted.
- Item 6: version 0.4.0 and the CHANGELOG entry present.
- No `free`, address or city words in added lines (only the old `wrangler.toml` comment and old code comments).

## Planted breaks (each reverted, tree clean afterwards)
| # | Break | Result |
|---|---|---|
| B1 | rail stops comparing the amount IT Services answered with | FAIL: IC8 (1 fail of 61) |
| B2 | rail drops `site` from the request body | FAIL: IC1, IC5, IC7, IC8, IC9, IC10, IC11, IC12 and more |
| B3 | `railFromEnv` needs only `ITS_BASE_URL` | FAIL: IC20 |
| B4 | health ignores the ping result | survived (0 fails), see LOW 4 |
| B5 | `src/gate.js:236` underpayment accepted | FAIL: B2, F1-6, GB8, buy credits, IC12 (5 fails) |
| B6 | `src/gate.js:227` already-paid short-circuit removed (double confirm) | FAIL: B3, GB5, invoice-once test, IC9, IC23, buy credits (6 fails) |

## OWNER items (do not by themselves fail the audit)
- Issue the site key and purchase key, set the secrets, set `inr_packs`, catalogue and rate, schedule the sweeps.
- Decide the Rs 1 test pack (2 credits for Rs 1) and whether IT Services should add `paid_at` to its call-back.
- Remove `MNP_STATUS_OPTIONAL` before connecting the rail.
- Confirm the live IT Services head matches the contract that was tested.
