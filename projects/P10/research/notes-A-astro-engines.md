# Notes A: astrology and astronomy engines (read-only research)

Project: Vastu Draw (research only). Date of research: 2026-12-17.
Method: `gh repo view`, `gh api repos/<repo>/git/trees/HEAD?recursive=1`, `gh api repos/<repo>/contents/...` raw reads. Nothing was cloned, run, installed, or sent to any hosted API (the DivineAPI services were not called; they need paid credentials).
Coverage caveat: full file trees were listed for all four repos. GitHub code search hit its rate limit, so the "no Vastu content" finding rests on file names and tree listings, not on content search for two of the repos.

---

## 1. vedika-io/xalen-ephemeris

### (a) Identity
- URL: https://github.com/vedika-io/xalen-ephemeris
- Language: Rust core (about 8 MB of Rust source). Python (PyO3), Node.js (napi-rs), WebAssembly and C FFI bindings. Also a CLI (`xalen`) and an MCP integration folder (`integrations/ephemeris-mcp`, Node).
- Created 2026-05-26. Last push 2026-12-13 (commit fad8890ce7). Not archived. Stars 834, forks 118, open issues 3.
- Tests: present and extensive. Per-crate `tests/` folders, cross-validation against JPL DE440, Swiss Ephemeris oracle tests, SOFA reference tests, and a `validation/` runner. The validation runner takes a pyswisseph oracle file (`validation/oracle_pyswisseph.py`).
- CI: no GitHub Actions workflow is in the repo (no `.github/workflows` directory). The repo ships `scripts/gate.sh` and `scripts/repo-policy/*.sh`, which must be run locally. The README's claims about gates therefore cannot be checked from GitHub.
- Maintained: yes, active (commits in December 2026). Young project (about seven months old), and the stars figure is high for its age. Worth noting; not proof of anything.

### (b) Licence
- Repo licence: Apache-2.0 (GitHub API says `apache-2.0`). The full Apache 2.0 text is in `LICENSE`. `NOTICE` says "Copyright 2024-2026 XALEN Technology Pvt Ltd".
- Also in NOTICE: the precision and frame-bias code in `crates/xalen-coords/src/precession.rs` is a port of ERFA routines and is additionally BSD-3-Clause.
- `COMMERCIAL_LICENSE.md` describes a dual licence. The Apache 2.0 licence already allows closed-source commercial use. A paid tier removes the attribution/NOTICE duty and adds warranty. Paid "premium modules" exist and are closed: charts pack, interpretation content packs (remedies, meanings, degree symbolism), precision data pack, and a validation programme. The open engine has no interpretation text. Remedy prose is a paid product.
- Bundled or used data and its licence (from NOTICE and code):
  - VSOP87 planetary theory and ELP2000-82 lunar theory (Bureau des Longitudes). Used as analytic code tables.
  - JPL DE440: an optional SPK kernel reader. The `kernel-autodownload` feature downloads `de440s.bsp` from NASA JPL at runtime (`crates/xalen-ephem/src/kernel_cache.rs`). US government data, not copyrighted.
  - Delta-T model (Stephenson, Morrison, Hohenkerk 2016): spline coefficients used under CC BY 4.0. Attribution required.
  - Bright Star Catalogue 5th ed. (CDS V/50): the 9,096-star list is generated from it. Attribution in NOTICE.
  - IAU Catalog of Star Names: CC BY. Attribution required.
  - Western star table (CNS3 and globular cluster data, CDS V/70A and VII/195). Attribution in NOTICE.
  - Hipparcos and Tycho (ESA 1997, CC BY-NC 3.0 IGO): non-commercial. It lives only in `crates/xalen-stars-hip-data`, which is `publish = false` with its own non-commercial LICENSE. NOTICE says it must not be linked into a commercial build. The repo's `commercial-clean` gate checks this.
  - I Ching (Legge 1882): public domain.
  - Swiss Ephemeris (AGPL or commercial): not bundled and not linked. The Rust crates have no Swiss dependency. `pyswisseph` appears only as a test oracle (`validation/`, `publish = false`) and in documentation comparisons. `xalen.swe` (in `crates/xalen-python/src/swe_compat.rs`) is an API-shape shim that mirrors pyswisseph function names and tuple layouts, and it says which flags it does not implement. This is a compatibility layer, not a copy of Swiss code. Flag for legal review if anyone argues the shim copies Swiss expression.
- Verdict: **YES** for closed-source commercial use, provided that (1) the Apache NOTICE and attribution for CC BY data (Delta-T, IAU-CSN, Bright Star) are kept, and (2) the non-commercial Hipparcos crate is never linked. Do not treat the README's "zero unsafe" wording as a licence point.

### (c) Logic and method
- Layering: `xalen-time` (Julian day, calendar, time scales, Delta-T, leap seconds, timezones) -> `xalen-coords` (IAU 2006 precession, IAU 2000B nutation, aberration, obliquity, sidereal transform) -> `xalen-ephem` (planet positions, Moon, eclipses, rise/set, true node, Chiron, asteroids, Lilith) -> `xalen-ayanamsa` (50 ayanamsa systems), `xalen-houses` (23 house systems, Porphyry fallback at polar latitudes) -> traditions: `xalen-vedic`, `xalen-western`, `xalen-chinese`, `xalen-lalkitab`, `xalen-world`, `xalen-iching`, `xalen-numerology`, `xalen-relationship`, `xalen-maps`, `xalen-chart`.
- Planet positions: VSOP87A for planets, ELP2000-82 for the Moon, or a DE440 kernel when loaded. Output is a six-component position and speed, with a retrograde flag.
- Houses: each system is a separate function in `cusps.rs` / `systems.rs`. Polar fallback is explicit.
- Vedic: `dasha.rs`, `chara_dasha.rs`, `shadbala.rs`, `kp.rs`, `jaimini.rs`, `tajaka.rs`, `ashtakavarga.rs`, `panchang.rs` (with transition times), `muhurta.rs`, `dosha.rs`, `yoga.rs`, `divisional.rs`.
- Feng Shui (`crates/xalen-chinese/src/fengshui.rs`): Flying Star uses the Lo Shu magic square (`LO_SHU_GRID = [[4,9,2],[3,5,7],[8,1,6]]`) with palace-to-direction mapping. Eight Mansions derives a gua number from birth year and gender.
- Lal Kitab (`crates/xalen-lalkitab/`):
  - `houses.rs`: houses are judged by occupation, with natural house rulers.
  - `debts.rs`: five debt types (Rin) encoded as explicit if-chains. Examples as written in code: Sun in houses 2/6/8/12 for Pitri Rin; Moon afflicted in 4/6/8/12 for Matri Rin; Venus in 2/7/8/12 with a malefic conjunction for Stri Rin; Jupiter in 3/6/7/10 for Atma Rin; Saturn afflicted in 1/4/5/6 for Dharma Rin. Malefics are a const array: Saturn, Mars, Rahu, Ketu.
  - `effects.rs`: good / neutral / troubled classification per planet-house.
  - `dormant.rs`: detection of dormant planets (Soya).
  - `remedies.rs`: a 108-entry (planet, house) lookup. **The remedy and item text is deliberately absent.** Every entry returns `None`, and a comment says this is a licensing choice (the text from Pt. Roop Chand Joshi is treated as encumbered).
  - `varshphal.rs`: annual chart.
- Output is `serde`-serialised JSON. Bindings return the same struct shapes.
- Accuracy checks: tests against DE440 (`de440_real_crossval.rs`, `accuracy_vs_de440.rs`), Swiss-oracle tests for houses, ayanamsa, stars and eclipses (`*_swiss_*`), SOFA crossval, Delta-T crossval, and `docs/ACCURACY.md`. I did not run any of these.

### (d) Relevance to Vastu Draw
- Relevant (small):
  - Sun position and rise/set code (`xalen-ephem/src/rise_set.rs`). This could help with solar orientation checks (for example, where the morning sun falls), but the README does not say whether it returns azimuth. Not verified.
  - Rendering: `xalen-chart` has North Indian, South Indian and Western wheel SVG renderers. These are chart renderers, not floor-plan renderers. Only visual inspiration.
  - Feng Shui direction tables (Lo Shu palace to compass direction). Vastu does not use this 3x3 grid. Do not conflate the two.
- Not relevant: planetary positions, dashas, horoscopes, Lal Kitab, BaZi, Zi Wei, I Ching, numerology, relationship charts, eclipses.
- Gap that none of these repos fills: magnetic declination. Vastu Draw needs true north from a compass. Ephemeris code gives no geomagnetic model. Any World Magnetic Model data would need its own check.
- None of the four repos contains Vastu-specific content (no vastu/vaastu-named files in the tree listing).

### (e) Pitfalls
- Non-commercial Hipparcos data and its crate. Must be excluded from any build.
- CC BY attribution duties for Delta-T, IAU-CSN and star data.
- Pre-1.0 (`0.7.0`) with fast churn. Pin versions.
- `unsafe`: outside tests, the only `unsafe` is in the FFI crate (C ABI, about 51 mentions). The two `unsafe` blocks in `kernel_cache.rs` are in a test that sets an env var. The "zero unsafe in core" claim holds for production core code, apart from the expected FFI boundary.
- No CI in the repo. Quality gates run only locally.
- Interpretive content (remedies) is a paid add-on. Do not expect text.
- Claims "validated against Swiss Ephemeris" depend on a pyswisseph oracle that is not shipped. Reproducibility is for the maintainers to show.

### (f) Ideas to adopt (re-implemented independently) and never copy
- Adopt as ideas:
  - Layered crate design (time -> coords -> ephemeris -> traditions).
  - "Honesty contract" for missing content: return `None` (not `Some(empty)`) for data that is not bundled.
  - Structured results: each position includes speed and a retrograde flag.
  - Provenance section (NOTICE) that lists every data source and its licence.
  - Separate validation harness that compares against a reference.
- Never copy: source code, the NOTICE-listed star catalogues without attribution, the Hipparcos data, or any Swiss Ephemeris code.

### Relevance score: 1 / 5 (Vastu Draw). Licence verdict: YES (with attribution, excluding Hipparcos).

---

## 2. DivineAPI/mcp-indian-astrology

### (a) Identity
- URL: https://github.com/DivineAPI/mcp-indian-astrology
- Language: Python (`server.py`, about 3,567 lines, plus an identical copy at `divineapi_indian_astrology_mcp/server.py`), Dockerfile, shell scripts.
- Created 2026-03-23. Last push 2026-11-20 (merge of `sync/upstream-2.17.0`). Not archived. Stars 0, forks 0, open issues 0. Version 2.17.0 in `pyproject.toml`.
- Tests: none in the repo (no test directory in the tree). CI: none (no workflows).
- Maintained: the owner (DivineAPI) is active. The MCP server is a thin client.
- Claimed features verified in source: Panchang, Kundli, dasha, dosha, matchmaking, Lal Kitab, Jaimini, Varshphal, KP, festivals, location lookup. Each is a wrapper that calls a remote endpoint. Tools are marked `readOnlyHint: True` (line 396). The "about 270+ tools" count from grep is approximate.

### (b) Licence
- Repo licence: MIT ("Copyright (c) 2025 Divine API" in LICENSE; `pyproject.toml` says MIT).
- The code is a client wrapper. Its value (calculations, Lal Kitab text, remedies, matching) sits on DivineAPI's servers under its own terms (divineapi.com/terms-service, not read in this pass). Access needs a paid Vedic plan with credentials.
- Upstream engine note from the sibling repo (lal-kitab-api README): "astronomical positions come from Swiss Ephemeris, used under a commercial licence". That is the vendor's claim, not verified.
- Verdict for the code: **YES** (MIT). Verdict for the hosted service and its outputs: **only with permission** (paid API, vendor terms, proprietary content). Do not wrap or resell it without a commercial agreement.

### (c) Logic and method
- No astronomy is computed locally. `server.py` imports `httpx`, `jwt`, `mcp` and `pydantic`. There is no ephemeris or trigonometry import.
- Flow: each MCP tool builds a form payload and POSTs it to one of four hosts (`astroapi-1`, `-2`, `-3`, `-8`) or to a geolocation host. Auth is the `api_key` field plus a bearer token, both from env vars or per-request headers.
- Input conventions (from the code and README): separate day/month/year/hour/min/sec fields, lowercase `place`, decimal `lat`/`lon`, decimal `tzone` (5.5 for India), and a `lan` code from 8 Indian languages.
- Error handling: maps HTTP status codes and legacy `success` codes (1 = OK, 2 = validation, 3 = auth) to actionable messages. Notes that one host returns HTTP 200 on errors.
- HTTP transport has an OAuth layer (`mcp.server.auth`) with JWT session tokens (`MCP_JWT_SECRET`) and redirect allow-lists for Claude hosts.
- Output: JSON passthrough from the remote service (SVG for charts).

### (d) Relevance to Vastu Draw
- Relevant only as a reference for MCP packaging: tool descriptions, `readOnlyHint` annotations, error mapping, and the convention of separate date fields.
- Not relevant: no direction, zone, Vastu, or compass logic.

### (e) Pitfalls
- Vendor lock-in: nothing works without the paid API.
- Trial requires a credit card (per README).
- Two identical copies of `server.py` (root and package). Drift risk.
- No tests and no CI.
- Legacy hosts return HTTP 200 on errors. Must check the body.
- Lal Kitab output and remedy text belong to the vendor. Do not copy responses.

### (f) Ideas to adopt and never copy
- Adopt as ideas: keep the MCP layer thin; annotate tools as read-only; map vendor error codes to plain messages.
- Never copy: API keys, vendor response content, or the vendor's text.

### Relevance score: 1 / 5. Licence verdict: code YES (MIT); hosted service ONLY WITH PERMISSION.

---

## 3. DivineAPI/lal-kitab-api

### (a) Identity
- URL: https://github.com/DivineAPI/lal-kitab-api
- Not a code engine. The repo holds a README, `examples/` (curl, Python, Node, PHP, and a `.env.example`), and a social preview image. No source code, no tests, no CI, no package manifest.
- Created 2026-04-21. Last push 2026-10-03 (README edit). Not archived. Stars 0, forks 0, issues 0.
- Claims checked: "16 Lal Kitab endpoints" and "8 Indian languages" appear in the README and are consistent with the MCP server's tool list. The README's "verified live on 2 October 2026" cannot be checked from the repo. I did not call the API.

### (b) Licence
- Repo licence: MIT ("Copyright (c) 2026 DivineAPI"), applies to code samples only.
- README: "The DivineAPI name and logo belong to DivineAPI." Terms of the API service are at divineapi.com/terms-service (not read in this pass).
- Verdict: sample code **YES** (MIT). API output and remedy content **NO** without permission (vendor-owned, paid, terms-governed).

### (c) Logic and method (as documented; the logic is server-side)
- Every endpoint is a `POST` with multipart form fields and a bearer token. Sixteen endpoints cover planetary positions, chart SVG, house table, conjunctions, teva, planet types, planet analysis, house signification, debts with remedies, dasha, and varshphal (year, positions, muntha, chart).
- Response conventions:
  - `sign_no` equals the house number, because Aries is fixed as house 1 in Lal Kitab. Houses are sign-fixed.
  - Flags: "soya" (sleeping planet), "kismat_jaganewala" (fortune-awakening planet), "retro", and a `benefic_malefic` tag.
  - Debts: each debt has `is_valid`, the afflicted planet, `matched_conditions` as plain-English condition strings, a karmic meaning, and a `remedies` list.
- Note on house method: xalen-lalkitab says Lal Kitab judges by house occupation. DivineAPI's sign-fixed houses are consistent with that, since a sign number equals a house number. Both repos agree on the Lal Kitab house concept.
- Accuracy: unverified in this pass.

### (d) Relevance to Vastu Draw
- Not relevant to Vastu directions or zones.
- Pattern worth a look: returning `matched_conditions` as human-readable strings next to a verdict. This is a good model for Vastu Draw's explanation text, provided the text is written in house.

### (e) Pitfalls
- Remedy content is derived from a copyrighted Lal Kitab book (per xalen-lalkitab's own note). Do not reuse the text.
- Keys are sent in the form body as well as the header. Do not log request bodies.
- Legacy hosts return HTTP 200 on errors.
- Sample names and data are illustrative.

### (f) Ideas to adopt and never copy
- Adopt as ideas: plain-English `matched_conditions` next to each rule verdict; the "check `success`, not HTTP status" lesson.
- Never copy: remedy text, sample responses, or the vendor's text.

### Relevance score: 0 / 5 (Vastu Draw). Licence verdict: samples YES (MIT); API content NO without permission.

---

## 4. qilaidev/metaphysics-engine

### (a) Identity
- URL: https://github.com/qilaidev/metaphysics-engine
- Language: JavaScript (Node 20+, Express 4), Dockerfile, shell scripts, and a CLI (`./bazi`). Repo README is bilingual (Chinese and English).
- Created 2026-11-13. Last push 2026-11-13 (commit 0536f4e12e). Not archived. Stars 1, forks 0, issues 0. CHANGELOG has an audit entry dated 2026-09-08. Version 0.3.0 per README.
- Tests: 75 backend test files (Node test runner): algorithm cross-checks, golden charts, true-solar-time tests, route and contract tests, coverage tests, Redis-degradation tests.
- CI: yes. `.github/workflows/ci.yml` runs: repo-artifact check, docs check, lint and format, env-template check, OpenAPI snapshot check, production dependency audit, backend tests with coverage thresholds, CLI contract tests, a capability contract against a live engine, and a Docker production smoke test (endpoint probes and graceful shutdown).
- Maintained: active (single maintainer probably; not verified). Young.
- Claims not verified in this pass: "31 OpenAPI paths" and "14 MCP tools" (README). Not counted.

### (b) Licence
- Repo licence: MIT ("Copyright (c) 2024-2026 qilaidev").
- Direct dependency: `lunar-javascript` ^1.7.7 (solar terms, calendar). Its licence was not checked in this pass. Check before shipping.
- Other runtime dependencies (Express, helmet, pino, redis, swagger-ui-express, Sentry SDK) are common MIT/Apache packages. Not checked in this pass.
- Classical text: I Ching sutra (Zhouyi) is fetched from Wikisource by `backend/scripts/fetch-zhouyi.mjs` and committed as `data/zhouyiText.js`. Ancient text is public domain; the Wikisource conversion is a derivative. Acceptable for the classical text, but the modern annotations in other constants (`rulings.js`, `shensha.js`, `geju.js`, `bazhai.js`) were not checked for source or copyright.
- Tarot: `backend/data/tarotData.js` (about 20 KB). Card meaning text may have a copyright question depending on wording. Check if reused.
- AI interpretation (`ai.service.js`) calls OpenAI or Anthropic with the user's keys. The engine ships no model weights.
- Verdict: **YES** for the MIT code, pending the `lunar-javascript` licence check and a review of the modern text constants and tarot text.

### (c) Logic and method
- Architecture: stateless pure calculation. No database. Optional Redis as a cache only.
- Eight Mansions (`backend/services/fengshui.service.js` and `backend/constants/bazhai.js`):
  - Life trigram: the birth year's digits are summed down to one digit N. Male: 11 minus N. Female: N plus 4. Values above nine are reduced by nine. A result of 5 is placed in the male-2 or female-8 trigram (the central palace has no trigram).
  - Eight directional stars are computed by flipping lines in a fixed 8-step sequence from the life trigram (flips at line 3, 2, 1, 2, 3, 2, 1, 2 from the bottom). Eight steps return to the base trigram, and this is tested. No 64-cell table is used.
  - Trigram numbers map to compass directions and to two groups (East 1/3/4/9 and West 2/6/7/8).
  - Boundary: the birth year changes at Lichun (solar term). If the birth time is missing near the boundary, the output is flagged `precision: 'day'`, not guessed.
- Almanac, BaZi, Zi Wei, Liu Yao, Liu Ren, Qi Men, Tarot, I Ching, Zodiac, Synastry, Name grids are separate services and constants files.
- `backend/constants/rulings.js` is the single machine-readable list of chosen school rules. Each entry says what was chosen and what the other school would do. Tests lock these choices (`rulings_lock.test.js`). Responses carry a `school` field.
- "Structure-only" boundary: the engine returns structure (stems, branches, star positions, relations), and the caller makes the verdicts. This is stated as a design rule.
- Solar terms come from `lunar-javascript` (`Solar.fromYmd(...).getLunar().getJieQiTable()`), compared to the second.

### (d) Relevance to Vastu Draw
- Relevant as design patterns:
  - One rules file with a lock test, and a `school`/variant tag in every response.
  - Explicit `precision` flags when input is incomplete near a boundary.
  - Structure-only engine versus verdict layer. This suits Vastu Draw: compute zone facts from the plan, and keep the scoring and text in a separate, reviewable layer.
  - CI contract tests, OpenAPI snapshot check, and Docker smoke test.
- Relevant as content (weak): the 8-direction Lo Shu and Ba Zhai structure. Feng Shui directions are not Vastu zones (Vastu uses a Vastu Purusha Mandala grid with its own deity and zone rules). Do not conflate.
- Not relevant: BaZi, Zi Wei, Liu Yao, Liu Ren, Qi Men, Tarot, I Ching readings, Synastry.

### (e) Pitfalls
- Chinese schools disagree. The repo records its chosen school. Output is not universal.
- AI interpretation sends birth and chart data to a third-party model when enabled. Privacy and data-processing review needed before any use.
- Optional Redis caches birth-chart results. Personal data in a cache needs a retention policy.
- Young project (1 star, five weeks since last push), single maintainer probably.
- `lunar-javascript` licence and version pin need checking.
- Modern annotations and tarot text: copyright and source not verified.
- Disclaimer in the README: outputs are for entertainment, cultural, algorithmic research, or prototyping only.

### (f) Ideas to adopt and never copy
- Adopt as ideas (independently re-implemented):
  - One rules-config file with a lock test and a school/variant field.
  - The precision flag for boundary inputs.
  - The structure-only versus verdict separation.
  - Line-flip sequences in place of large lookup tables, with a test that the cycle closes.
  - CI contract and smoke tests.
- Never copy: the modern annotation text, tarot descriptions, or any non-public-domain text without checking the source.

### Relevance score: 2 / 5 (Vastu Draw). Licence verdict: YES (MIT; check `lunar-javascript` and text constants first).

---

## Comparison and recommendation

| Repo | Language | Licence (SPDX) | Closed-source commercial reuse | Logic in repo? | Tests | CI | Maintained (last push, age) | Vastu relevance (0-5) | Recommendation |
|---|---|---|---|---|---|---|---|---|---|
| vedika-io/xalen-ephemeris | Rust (+Py/JS/WASM/C) | Apache-2.0 (+BSD-3 for ERFA port) | YES, with attribution; exclude Hipparcos crate | Yes (astronomy, houses, traditions) | Extensive | None in repo | 2026-12-13, young (May 2026) | 1 | Use only if astronomy (sun path, rise/set) is needed; study for layering and NOTICE practice |
| DivineAPI/mcp-indian-astrology | Python (MCP client) | MIT | Code YES; hosted service ONLY WITH PERMISSION | No (thin client over paid API) | None | None | 2026-11-20 (Mar 2026) | 1 | Do not depend on it; reference for MCP tool annotations and error mapping only |
| DivineAPI/lal-kitab-api | Docs and samples only | MIT (samples) | Samples YES; API content NO without permission | No | None | None | 2026-10-03 (Apr 2026) | 0 | Ignore for engine work; API shape only as a reference |
| qilaidev/metaphysics-engine | JavaScript (Node 20+) | MIT (check lunar-javascript and text constants) | YES, pending checks | Yes (BaZi, Ba Zhai, Almanac, etc.) | 75 test files | Yes (full pipeline) | 2026-11-13 (Nov 2026) | 2 | Best source of design patterns (rules lock, precision flag, structure-only engine); no Vastu content |

Summary for Vastu Draw:
- None of the four repos contains Vastu rules, zone tables, scoring, or remedy text. Vastu content will have to be written in-house from public-domain classical sources, with a clear provenance log.
- The one real gap these repos do not fill is magnetic declination for the compass north setting. A geomagnetic model needs separate sourcing and a licence check.
- Lowest-risk, highest-value takeaways: the rules-file-with-lock pattern, precision flags, the structure-versus-verdict split, and the explanation-as-matched-conditions style. All are patterns to re-implement, not code to copy.
- Do not use: the DivineAPI services (paid, vendor-owned content), the Hipparcos data, or any remedy text from the Lal Kitab sources.
