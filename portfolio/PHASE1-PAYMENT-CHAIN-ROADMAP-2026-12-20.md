# Phase 1 payment chain: road to 100% (20 Dec 2026, 1000 IST baseline)

Scope: console, MoneyPenny credits, IT Services by Rajat Agarwal (chain: site, brand console, MoneyPenny credits, IT Services, Razorpay). Design: see `portfolio/PAYMENT-ARCHITECTURE.md`. Wiring audit: `portfolio/PAY-W1-WIRING-AUDIT-2026-12-18.md`.

Status words are PM estimates. Nothing here is formally proven until two independent audits pass on the exact head and the deploy is verified.

## Where it stands (about 60% at 20 Dec 2026, 1000 IST)

| Part | Version | State |
|---|---|---|
| MoneyPenny credits worker | 0.5.7 | Merged (27eeccd), two audits PASS, NOT DEPLOYED |
| IT Services (itservices-site) | 0.3.2 | Merged (a11a5ec), two audits PASS, NOT DEPLOYED |
| Townhall records (apps/api) | 0.3.4 | Merged (d3d3444), two audits PASS, NOT DEPLOYED |
| Games console (corporate-console) PR 35 | 0.4.18 | OPEN. Audit rounds 10 to 14 all FAIL or INCOMPLETE. Round 15 in build |
| Consoles for Veridian, Rajat Sir, Projexa, Townhall | none | Do not exist yet (Townhall console domain serves voter-list) |
| Direct-pay paths (Townhall, voter-list, DPDP) | n/a | Still outside the chain. Phase 2 |
| Real-money test | n/a | Not run. Phase 2 |

## Steps to 100% of Phase 1 (in order)

1. **Console PR 35 passes.** Fix round 15 (status poll must not show the payment-claim words before a finished window; server returns status codes only, client picks words from `windowDone`; PR body corrections). Two independent audits PASS on the same full head SHA, CI green, then merge. Exit: audits PASS rows here.
2. **Keys.** Fresh random `RECONCILE_KEY` set on both the MoneyPenny and IT Services workers (same value), and `ITS_SITE_KEY`. Names only in all records; values never written down. Existing key values cannot be read back and one secret must not serve two purposes.
3. **Read live state before touching anything.** List live MoneyPenny cron triggers and deployed version (do not overwrite the live FX schedule). Read live Townhall `TEST_MODE`; check by name only that `PAY_SERVICE_KEY` and `PAY_SITE` exist. Record results here.
4. **Deploy in order:** IT Services, then MoneyPenny, then console. After each, verify `/version.json` and a health call; record deploy id and rollback id in `releases.csv`.
5. **Register the console endpoint and key bindings** (product binding stays OFF). Check the credit sweep and the 5-minute notice sweep run (one scheduled run visible in logs).
6. **Test-mode end to end** with Razorpay test keys on the Games site: pay, credit, game start, refund. Record in `tests.csv`.
7. **Registry and repos in sync** (triple-sync): `VERSIONS.csv`, `version-history.csv`, `releases.csv`, `tests.csv`, each repo `VERSION` and `CHANGELOG.md`, and the version table in each product database.
8. **Close the Phase 1 gate** in `GATES.md` only when steps 1 to 7 are done and a third-party pass of the full chain finds no Major.

## Owner decisions still open
Shared or per-brand wallet; who creates a second tenant; restore Projexa; authoritative price source; keep "IT Services" name in the Razorpay checkout; Razorpay origin allow-list; lawyer for prepaid credits, export of services and GST wording.

## Not part of Phase 1
Missing brand consoles, direct-pay paths, real-money tests, legal wording approval. These are Phase 2.
