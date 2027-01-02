# Independent audit of five small pull requests, 31 Dec 2026

Read-only audit by an agent that did not write the changes. Nothing was merged, deployed, or written to a live system; no e-mail or payment was made. Each verdict applies to the exact head listed. All five heads equalled the open PR head at the end of the audit, each branch sat directly on its default branch, and the required CI checks of that head were green.

| Pull request | Head | Verdict |
|---|---|---|
| vastu-draw #88 | 47a9873bae73154ca4f6ad905089aca681084bc0 | PASS |
| corporate-game-core #8 | 9fa293dd9a2ed8c289f1dd99fff5ece5d6c5295f | PASS |
| moneypenny #43 | b64a5b4a4b9494a0356d70db300064ae592ddc66 | PASS |
| itservices-site #37 | c9e5e6009921ceb8e2ab9c9285ab4eb37ed53034 | PASS |
| sumeet-vastu #25 | 0d3ca0e44c5f2a33f2e384c59eb77a9f436da300 | PASS |

No existing test was weakened or removed (one test helper gained an optional parameter). No secret was seen in the diffs (pattern scan and reading).

## vastu-draw #88: PASS
- Own run in headless Edge, local server sending the PR's `_headers` policy, service worker active: picture upload through the full import flow including the text reader, PDF upload through the import flow up to the check step, offline caches filled, privacy, terms, sample and 404 pages. No policy violation was logged, except from a deliberate inline script used as a positive control (refused, as expected).
- The camera buttons use the file box (`capture`, photos.js:67, import.js:147); no code asks for camera or location permission.
- The live site HTML carried no injected third-party script at audit time.
- CI: test and e2e green; e2e log 310 passed, 7 skipped. e2e/csp.spec.js is in the suite.
- No drawing step, screen or wording changed in the diff. Sync stays off (sync.js SYNC_ENABLED false); the new test drives the sync code against the repository's relay code.

Notes, none blocking:
1. sw.js VERSION stays 1.6.0. Release this with a version bump, otherwise the offline copy keeps the older files and headers until the next one.
2. reader.js:277-293: when the new read limit is reached the drawing is cut short without a message. The limit is far above a house plan.
3. _headers:17: if sync is switched on from another address, connect-src needs that address (the file says so).

## corporate-game-core #8: PASS
- packages/luck/src/index.ts:24-27: a numeric fate number is used exactly as before, so ranking with supplied numbers is unchanged. Only a missing or non-finite value moves to last.
- tests/core-owner 6 pass, tests/luckydraw-owner 14 pass. tests/luck-owner (not in CI) has 31 pass, 1 fail, the same result on the default branch.
- packages/core/src/index.ts:2: the only importer of the removed export found in this repository is tools/journey/model.ts, which was repointed and loads.

Notes: a fate number sent as text now counts as missing (the declared type is number); "given order" does not hold for player ids that look like whole numbers; other game modules still default a missing fate number to 0 (outside this PR).

## moneypenny #43: PASS
- The change only adds a field to two order answers (src/gate.js:157-160, src/gamepay.js:67). No money movement, status value, price or time limit changed.
- A failed order with a payment-side order id comes only from expiry (src/gate.js:209); a refused order has none (src/gate.js:194). Late payments are handled by railConfirm as before.
- Local: 535 tests, 534 pass, 1 skipped. The base-proof and mutation jobs are manual-only and were skipped.

Note: for a game order whose item was meanwhile paid another way, a late payment is recorded as money due back, not as credits (src/gate.js:276-286). API.md says "credited"; the wording could say "accepted".

## itservices-site #37: PASS
- No double credit: a closed row stays `dead`, delivery takes only `pending` rows (functions/_mnp.js:77), and the sweep does not file a payment that already has a row.
- Lost credit and authorisation: closing needs the same secret key and POST as the existing run route (functions/api/pay/credit-outbox-run.js:31); it acts on one named dead row only; pending and sent rows are not touched.
- Requeue no longer touches refunded or disputed rows (functions/_mnp.js:104); before, they went dead again, so credit behaviour is the same.
- Local: 301 pass, 0 fail.

Notes, not blocking:
1. functions/_mnp.js:102: closing overwrites the recorded failure reason and stores no date. A later change could keep both.
2. There is no way to reopen a closed row (documented in docs/REFUNDS.md), so the payment id should be checked before closing.

## sumeet-vastu #25: PASS
- scripts/build.js:15 adds the licence file, which exists at vendor/PDFJS-LICENSE.txt. build.test.js:52 checks it.
- package.json and package-lock.json agree; `npm ci` worked; 172 tests pass locally; browser tests green in CI.

## Not verified
- Nothing was checked after a deploy; Cloudflare features added at deploy time could change what the vastu-draw policy sees.
- No real phone or Safari or Firefox run of the policy; no DWG or DXF upload under the policy (neither loads extra files); the report and compare screens were not driven in the browser run (their code adds no new resource type).
- The local full `node --test` run of vastu-draw was not waited for; CI's run of the same head was green.
- Live databases, payment provider behaviour and the scheduler were not touched.
