# Notes B: Vastu and floor-plan open-source repos (read-only study)

Status: [Model: Haiku 5.5 | Effort: medium | Project: unregistered (Vastu Draw) | Domain: research | Checklist: none | Version: none]

Scope: four public GitHub repos, studied from source via `gh api` (raw file reads, git trees, repo metadata). Nothing was cloned, run, or installed. Files were fetched into a scratchpad only to grep them. Claims in the list supplied by the other AI were checked one by one. Code is described, not pasted.

Date of study: 2026-12-17. "Days since last push" is measured from that date.

Product context used for relevance: Vastu Draw is a mobile web app. The user draws or uploads a house plan, sets north with a compass, and gets a Vastu report. The key feature gap is therefore: compass north offset to zone mapping, and per-room or per-object zone scoring with an explainable report.

---

## Repo 1: mohammadrampurawala/AstroVastuPro_V2

### (a) Identity
- URL: https://github.com/mohammadrampurawala/AstroVastuPro_V2 (exists; list claim confirmed)
- Language: Python (FastAPI service, Dockerfile, render.yaml)
- Created 2025-10-23; last push and last commit 2025-10-24 ("Add files via upload"). About 14 months with no change at study date. Dormant.
- Stars 0, forks 0, open issues 0. Commits: 31.
- Tests: none. Requirements list pytest, but there is no tests directory.
- CI: none (0 Actions workflows). Deploy config is render.yaml (Docker) only.
- Maintained: no (dormant single-upload repo).

### (b) Licence
- GitHub reports no licence (API `license: null`). No LICENSE file in the tree.
- Verdict: NO. Without a licence, default copyright applies; nothing may be copied or redistributed.
- Bundled data: `.env.example` only. No ephemeris files, fonts, or images in the tree. (Swiss Ephemeris is pulled as a pip package `pyswisseph`, which has its own licence. See pitfalls.)

### (c) Logic and method
- Vastu module `app/vastu_mapper.py` is a flat 8-sector model: N, NE, E, SE, S, SW, W, NW. Each 45 degrees, no angle maths.
- Input: plot facing (parsed but then not used in the analysis), entrance sector given directly as a compass label, and a list of rooms each with a sector label. Sector names are normalised from full names ("NORTHEAST" and similar).
- Element and quality table per sector (for example, N = water/career, NE = earth/spirituality). This table does not match the common Vastu assignment (NE ideally water, SE fire, SW earth, NW air). No source is cited.
- Default "activation" text per sector (for example NE: "keep clutter free"). Stored as strings, not data files.
- Rules: (1) entrance adds one recommendation; (2) any sector with no rooms (except entrance) is a "weak sector"; (3) a kitchen in NE gets a "relocate, or mitigate" note; (4) puja not in NE or E gets a "move" note. Recommendations sorted by a priority integer.
- No scoring. There is no 0-100 number, only lists.
- Rule tables: they are code, not data. Nothing here is zone-weighted, and room size and adjacency are ignored.
- Report: `app/report_generator.py` renders a Jinja2 HTML template (inline CSS) and optionally PDF through WeasyPrint. It shows weak sectors and the top 6 activations, then a GPT text block.
- GPT: `app/gpt_client.py` sends a system prompt (astrologer and Vastu consultant persona, "avoid fatalistic predictions") plus a prompt built by `app/prompt_builder.py`. The prompt includes Vastu summary text, the top 5 activations, and chart longitudes. It is a free-text generation with no grounding beyond that summary.
- Post-processing: `clean_response` strips `**` and `##`, and drops every duplicate line. This can delete legitimate repeated lines.
- Wiring check: `app/astro_service_with_dasha.py` imports `from vastu_mapper import analyze_vastu` inside a try block, and falls back to None on failure. The file lives at `app/vastu_mapper.py`, so unless `app/` is on `sys.path` the import fails silently and Vastu is skipped (likely; not run).
- Ephemeris: `swe.set_ephe_path(".")` with no ephemeris files in the repo, so Swiss Ephemeris will likely fall back to its built-in Moshier model (lower accuracy). Not run.

### (d) Relevance to Vastu Draw
- Relevant: the idea of a small, deterministic, explainable sector-to-recommendation mapping, and the report layout (weak zones plus top actions).
- Not relevant: astrology, numerology, Dasha, Panchang, transits, GPT narration, FastAPI service, PDF.

### (e) Pitfalls
- `gpt_client.py` catches `openai.error.*` classes. These were removed in openai v1, and `requirements.txt` pins `openai==1.40.0`. The error path would itself raise AttributeError (static reading; not run). Yet another reason not to copy the file.
- Bare imports (`from prompt_builder import ...`, `from vastu_mapper import ...`) depend on the working directory. This is fragile.
- The Vastu element table is not classical and has no source.
- Duplicate-line stripping corrupts text.
- GPT output is not grounded: it can invent remedies and claims.
- Astrology is presented as predictive ("remedies"), which is outside what Vastu Draw should claim.

### (f) Ideas
- Adopt (re-implement): the separation of "deterministic rule output" from "narrative". Report the rule hits first, and only then optionally narrate them.
- Adopt (re-implement): reporting weak zones as "zones with no functional room".
- Never copy: the GPT system and user prompts, the element table, the activation strings, the duplicate-line cleanup.

---

## Repo 2: kentang2017/kinvastu

### (a) Identity
- URL: https://github.com/kentang2017/kinvastu (exists; list claim confirmed)
- Language: Python 3.10+. Streamlit UI (`streamlit_app.py`, `astro_vastu_pro.py`), package `astro_vastu/`. Optional `pyswisseph` for Lahiri sidereal positions. `pandas`, `tabulate`.
- Created 2026-04-07; last push 2026-04-08 (merge of PR #8, written partly by a Copilot agent run). The repo `updated_at` of 2026-11-09 is metadata only, not a code change. About 8 months without a code change at study date. Effectively a stalled project.
- Stars 1, forks 5, open issues 0, 26 commits (first page).
- Tests: none (no test directory).
- CI: none. The only "workflow" is the Copilot cloud agent, not a test pipeline.
- Maintained: no (stalled since April 2026).

### (b) Licence
- README badge and text say MIT. `pyproject.toml` says `license = {text = "MIT"}`.
- There is no LICENSE file in the repo. GitHub API `license: null`. Contents API for `LICENSE` returns 404.
- Verdict: UNCLEAR. The MIT claim is only a statement. Treat as not licensed until the author confirms in writing.
- Bundled data: `astro_vastu/data/vastu_directions.json` (author's text, no licence). Mandala and Brahmasthan text (author's text). No ephemeris files, fonts, or images bundled. README has placeholder screenshots (via.placeholder.com).

### (c) Logic and method
- Direction model: 8 main directions (E, SE, S, SW, W, NW, N, NE) in `directions_8`, each a record with Sanskrit deity name, element, planet, colours (hex too), materials, suitable rooms, things to avoid, significance text, remedies, and room suggestions (rated "最佳", "佳", "禁忌" = best, good, forbidden). Plus 8 sub-directions (`directions_sub8`), such as "East-NorthEast", "South-SouthEast", etc.
- 16 directions: `get_directions_16()` interleaves main[i] and sub[i] (one main, then one sub, repeated). Pitfall: the resulting cyclic order is wrong. The docstring says E, ENE, ESE, SE, SSE, S, ... but the code emits E, ENE, SE, ESE, S, SSE, SW, SSW, ... The sub-directions are placed in the wrong gaps (for example ENE lands between E and SE). Tests would catch this, but there are none. Verified by reproducing the merge order from the JSON labels; I did not run their code.
- Angles: none. There is no bearing, azimuth, or north-offset maths anywhere in the code. Directions are fixed labels (grep for azimuth, bearing, rotation, compass found only UI text and CSS).
- Mandala (`core/vastu_chart.py`): HTML 9x9 grid with 32 outer "pada" cells (deity names from the 32-deity ring) and an inner 3x3 zone set. It highlights the zone of the lagna ruler. Zone-planet table: Sun E, Moon NW, Mars S, Mercury N, Jupiter NE, Venus SE, Saturn W, Rahu and Ketu SW. This table differs from the mappings table (Ketu is "SSW" in `mappings.py`), so the two disagree internally.
- Astro (`astro/calculator.py`): if pyswisseph is available, computes positions with Lahiri ayanamsa and derives the lagna sign. Fallback (`_fallback_lagna`): a 2-hour bucket counted from 06:00 with no date, place, or latitude. This fallback is a crude guess, and the code labels it as such.
- Personalised output (`personalized.py`): a print-only function. Lagna to recommended facing (`LAGNA_FACING`), lagna to ruler (`LAGNA_RULER`), ruler to direction (`PLANET_DIRECTION`), plus per-lagna detail tables and a moon-element tip. Returns nothing; no structured report object. `result.used_vedastro` is a leftover name from another library.
- Compliance score (`streamlit_app.py`, `_compute_vastu_score`): 0-100. Components: facing match 40 (if the Chinese compass word is a substring of the recommended facing text), 25 (if the recommendation says "通用" or "次佳"), or 10 otherwise; element conflict 30 (no conflict) or 10 (one of four listed conflicts); plus 15 and 15 "fixed, assumed good" for Brahmasthan and NE. The floor is therefore 50, not 0, and 30 points are assumed rather than measured. The score does not use the house layout at all, only one facing code and the lagna.
- Dosha (`_ELEMENT_CONFLICTS`): four element-pair conflicts with invented-looking names ("Jala-Agni Dosha", "Pṛthvī-Vāyu Dosha"). The code gives no source. Do not present them as classical terms without a source.
- Room placement (`room_placement_recommendations`): a per-lagna table of rooms and placements (`_ROOM_PLACEMENT`).
- Data formats: JSON direction data (fields in Chinese labels), console text output, one HTML string for the mandala.

### (d) Relevance to Vastu Draw
- Relevant: the direction data structure (8 and 16 with deity, element, colour, avoid list) as an authoring model for our own rule base. The mandala 9-zone idea for visualising zone results. The idea of an explicit element-conflict check.
- Not relevant: astrology (lagna, Dasha, Panchang), Streamlit UI, the print-based report, the fixed-point score.
- Gap: nothing here handles a plan. It has no room geometry, no compass angle, no house boundary.

### (e) Pitfalls
- 16-direction order bug (above). Any ordering test would show it.
- Compliance score has assumed fixed points, so it cannot express "bad". Its substring match ("東" matches both 東北 and 東南) is brittle.
- Fallback lagna is a time-of-day guess. Unsafe to show as astrology.
- Dosha names unsourced; Mayamata cited for a specific claim (Brahmasthan "disturbance causes ill health") with no verse reference.
- Brahmasthan "about 1/9 of the floor area" is an assertion, not a classical figure.
- Two parallel copies of the logic (`personalized.py` and `astro_vastu_pro.py`, which is 45 KB and duplicates it), plus `streamlit_app.py` holding its own tables. Divergence risk.
- Privacy: the print routine shows the name and birth date. Time is masked, which is good.
- Licence unclear (above).

### (f) Ideas
- Adopt (re-implement): a direction data model with a source-citation field per rule, and a unit test for the 8 and 16 order.
- Adopt (re-implement): scoring that counts only assessed items and shows a breakdown, not fixed bonuses.
- Never copy: the JSON text, the Mandala deity names and Chinese copy (author's text), the dosha names, the planet-to-zone table (not classical, and internally inconsistent).

---

## Repo 3: itsrajaniket/aihouseplanner

Note: the list named it "aihouseplanner". The repo's own docs call the product "VastuPlan AI" / "AI house map planner".

### (a) Identity
- URL: https://github.com/itsrajaniket/aihouseplanner (exists; list claim confirmed)
- Language: TypeScript. Next.js 16.2.9 with React 19, Tailwind v4, `@google/generative-ai` 0.24.1 (Gemini). `package.json` is marked `"private": true`. Scripts: dev, build, start, lint (no test script).
- Created 2026-06-13; last push 2026-07-09. About 5 months at study date, so recent. 16 commits, single contributor. Stars 4, forks 0, open issues 0.
- Tests: none (no test files, no test script).
- CI: none (0 Actions workflows).
- Maintained: early-stage; last change about 5 months ago.

### (b) Licence
- README badge says "License: Private"; the licence section says the project is "private and proprietary". Users may run and modify locally for personal planning only. Distribution, hosting, or sale of the layout code is prohibited.
- No LICENSE file. GitHub API `license: null`.
- Verdict: NO. The author has reserved rights and prohibits the uses Vastu Draw needs. Do not copy code. Reading it for ideas only.
- Bundled data: `public/aihouseplan.png` (screenshot), SVG icons (default Next.js assets). No ephemeris or fonts.

### (c) Logic and method
- Inputs (`lib/types.ts`): plot length and breadth in feet, orientation (8 compass options, a dropdown), road-facing side (N, S, E, W), bedrooms 1-5, bathrooms 1-4, parking, garden, pooja, Vastu toggle, floors 1-3, style, family type, kitchen type, servant quarters, engine (ai or procedural).
- Two engines.
  - Procedural (`lib/generator.ts`, `generateLocalLayout`): a fixed template. Living room top-left, master bedroom top-right, kitchen bottom-left with a bathroom below it, then others. Sizes are fractions of the usable area snapped to a grid. Rooms are dropped in a set priority order when the minimum area exceeds 90% of usable area (README). The Vastu flag is used only to add text to the explanation and to pass into the door and window generator. It does not move rooms to Vastu-preferred corners. Road facing flips the layout vertically (for N, NE, NW) or horizontally (for E and W). The Vastu 3x3 overlay in the canvas uses fixed labels (NE Pooja, SE Agni/Kitchen, SW Master Bed, and so on) that do not depend on the plan.
  - AI (`app/api/generate/route.ts`): Gemini `gemini-2.5-flash`, JSON response MIME type plus a response schema. The model returns a binary slicing tree (`layoutTree`: split nodes with a direction and a ratio between 0.1 and 0.9, and room leaves), not coordinates. A split is therefore an orientation (vertical or horizontal) plus a fraction. The server then calls the validator, and on failure falls back to the procedural engine.
- Solver (`lib/solver.ts`): recursive binary space partition. Each split divides the rectangle by its ratio. Rooms cannot overlap by construction. `adjustTreeForFixedNode` tweaks ratios so a fixed room (for example the staircase) lands where required.
- Validator (`lib/validator.ts`): overlap test; in-bounds test; minimum dimensions by room type (master 11x12, other bedroom 9x10, guest bedroom 7x9, kitchen 7x9, bathroom 4x6 normally or 3.5 on narrow plots, living 10x12, staircase 3.5x8); door-existence test per room; bathroom door checks. A plot whose shorter side is 22 ft or less ("narrow") relaxes the bathroom minimum to 3.5 ft.
- Doors and windows (`generateDoorsAndWindows` in `solver.ts`): the main door goes on the road-facing wall, centred within a third; internal doors on shared walls with a 2 ft margin; windows on external walls.
- Staircase: a fixed-height strip (8 to 9 ft) in the front zone of the template, and a column width in the procedural engine; `generateLocalUpperFloorLayout` exists for floors 2 and 3.
- Vastu rules, as written in the AI prompt (`route.ts`): pooja NE, kitchen SE, master SW, main entrance N, E or NE, staircase S or W avoiding centre. Also structural rules (kitchen not NE, bathroom not NE, pooja not sharing a wall with a bathroom, room aspect ratio under 3:1, room share under 35%).
- Prompt conflict: rule 1 says the main door must be on the road-facing side. The Vastu rule says entrance N, E or NE. When the road faces S or W these conflict. The prompt does not resolve it.
- Report text: the AI returns an explanation string; the procedural engine uses a template string ("Vastu aligned layout" when the flag is on).
- Version inconsistency: README says Gemini 2.5, the UI shows "Gemini 1.5 Flash" in `app/page.tsx` in several strings, but the route uses `gemini-2.5-flash`.
- Privacy: README discloses that AI mode sends plot and style inputs to Google. The docs also contain a developer's local absolute file path, which leaks a machine path (not repeated here).

### (d) Relevance to Vastu Draw
- Relevant: the validator concept (overlap, in-bounds, minimum room sizes, every habitable room has a door, bathroom door rule) as a plan-quality check for uploaded or drawn plans. The idea of "AI proposes topology, deterministic code places geometry" as an architecture pattern, which we can re-implement with our own rules.
- Not relevant: the procedural template itself (fixed layout, not Vastu-driven), the canvas code (66 KB of SVG rendering we would not reuse), the Gemini prompt (copyrighted-by-author text, and the rules are conflicting).

### (e) Pitfalls
- Vastu toggle does not change room positions in the procedural engine. The Vastu overlay labels are static. The README overstates the Vastu alignment.
- Entrance rule contradicts the road-facing rule.
- Gemini version mismatch between UI and code.
- Silent fallback to procedural output means users may get a non-Vastu layout while the UI says "Vastu".
- User plot data sent to a third-party AI in AI mode.
- No tests despite a validator that is effectively a test oracle.

### (f) Ideas
- Adopt (re-implement): plan-validation checks as a separate pure function with unit tests (overlap, bounds, min sizes, door existence).
- Adopt (re-implement): the separation of "AI proposes" and "deterministic code verifies, then falls back".
- Never copy: any code or prompt text (licence prohibits it), the procedural template, the canvas rendering code.

---

## Repo 4: nitin-rachabathuni/property-design-cad

### (a) Identity
- URL: https://github.com/nitin-rachabathuni/property-design-cad (exists; list claim confirmed)
- Language: Python 3.12 (`scripts/*.py`), Bash (`install.sh`, `scripts/serve_demo.sh`, `verify_tools.sh`), JavaScript/Three.js for viewers, SVG output, JSON data.
- Created 2026-06-27. One commit, "Initial public release", 2026-06-27. No commits since (about 5.5 months). It is a one-shot release, not an active project.
- Stars 0, forks 1, open issues 0.
- Tests: none (no tests directory). Demo outputs are committed.
- CI: none.
- Maintained: no, dormant since release.

### (b) Licence
- Top-level `LICENSE`: MIT, "Copyright (c) 2026 nitin-rachabathuni and contributors". GitHub API `license: "MIT"`. Own code is MIT.
- The README also says: "Bundled third-party tools (Kinvastu, VastuFlow, Jyotish) retain their own licenses."
- Dependencies cloned at install time (`install.sh`, not in the repo):
  - `kentang2017/kinvastu`: MIT claim only (see Repo 2). No LICENSE file, so UNCLEAR.
  - `Nirmit-Angane/Vastuflow`: GitHub licence null. UNCLEAR, and treat as not licensed.
  - `Aerofarmer/jyotish-dashboard`: GitHub licence null. UNCLEAR.
- Installed by the user (not in the repo): Sweet Home 3D, FreeCAD, Blender, Inkscape, Krita. Their own licences (GPL/LGPL family). Not redistributed here.
- Ephemeris: `install.sh` downloads `seas_18.se1`, `semo_18.se1`, `sepl_18.se1` from astro.com (Swiss Ephemeris data). Swiss Ephemeris is offered under AGPL or a paid commercial licence from its vendor. This is a real blocker for a closed-source commercial product that uses these files or pyswisseph, unless licensed. Verify on the vendor site before any use. Not verified here.
- Textures: `scripts/download_polyhaven_textures.py` pulls PBR sets from the Poly Haven API. Poly Haven states its assets are CC0; verify the current terms on the site before shipping. Not verified here. The texture files themselves are not in the repo (manifest only).
- Verdict: YES for this repo's own MIT code (keep the notice). UNCLEAR for the bundled-at-install astro and VastuFlow tools, and an encumbrance for the ephemeris files. Do not ship the install-time dependencies without separate clearance.

### (c) Logic and method
- Vastu analyzer (`scripts/vastu_analyzer.py`): the rule table is keyed by Vastu item (pooja, kitchen, master bedroom, kids bedroom, locker, water pump, toilets, study table, dining table, office desk, family photo, overhead and underground watertank, entrance, fridge, inverter, dustbin). Each item maps a 16-point compass label (N, NNE, NE, ENE, E, ESE, SE, SSE, S, SSW, SW, WSW, W, WNW, NW, NNW) to a status: best, good, bad, worst. Missing directions are "unknown".
- Scores: best 100, good 80, bad 40, worst 0, unknown 50. Room score is the status score. Property compliance score is the arithmetic mean of room scores (rounded). Grades: 85+ Excellent, 70+ Good, 50+ Needs improvement, else Poor. Issues are rooms with bad or worst.
- Checked: the three demo reports in `demo/output/*/vastu-report.json` have compliance scores 71, 44, and 89, which are exactly the mean of their room scores. I checked this from the JSON data, not by running the analyser.
- Input: each room is given a direction label directly. The property "facing" in `property.json` is not used by `analyze_property`. No bearing angle is used, and no north offset is applied.
- Floor plans (`scripts/generate_floor_plan.py`, `generate_hierarchical_plans.py`): these render SVG from hand-authored `interior_layout.json` (room boxes, furniture positions in metres, doors, camera). They do not generate layouts and do not recognise plans. The hierarchy JSON links rooms to furniture and short Vastu tips (for example "NE corner is sacred", from a static map).
- Astro and Panchang: not in this repo. `scripts/run_demo.py` inserts `tools/kinvastu` on `sys.path` and calls `AstroCalculator` and `is_swe_available` from kinvastu. Panchang comes from the jyotish dashboard tool. So the astro output (`astro-vastu.json`, which records `used_precise_astro: true`) depends on tools cloned at install time.
- Viewer: Three.js PBR dollhouse, with doors, paths and fans. Not relevant to Vastu Draw.
- Data formats: `property.json` (owner, property, rooms with `name`, `vastu_item`, `direction`, floor), `interior_layout.json` (rooms, furniture, doors, camera), `vastu-report.json` (compliance score, grade, rooms, issues), `hierarchy.json`, `summary.json`, `astro-vastu.json`, `panchang-today.json`.

### (d) Relevance to Vastu Draw
- Relevant: the item-by-direction rule table as data (16 compass labels, four-level status) and the report schema (score, grade, per-room status, issues list). This is close to the report shape Vastu Draw needs. The per-room notes and the issue list are directly reusable as ideas.
- Not relevant: the Blender, FreeCAD, and Three.js pipeline; the macOS Homebrew install; the astro and Panchang tooling; the SVG furniture renderer.
- Gap: no compass bearing or north offset, no plan geometry, no zone calculation from a drawn plan. The direction is typed in by the user per room.

### (e) Pitfalls
- Scoring weights are arbitrary and unweighted. "Unknown" counts as 50, which drags scores toward the middle when rules are missing. Every room counts equally regardless of size or importance. A room spanning two zones gets one direction label.
- Rule tables are presented as "per classical Vastu" in comments, with no citation.
- Reproducibility: `install.sh` clones the default branch of three third-party repos with `--depth 1` (no commit pin). It silences errors (`2>/dev/null || true`, `--silent`), so failures are hidden. Ephemeris files are fetched from a live URL.
- Licence encumbrance (above).
- Platform: macOS-only installer.

### (f) Ideas
- Adopt (re-implement): the rule table as an editable data file, keyed by item with 16 compass labels and a four-level status. Each row carries a citation field.
- Adopt (re-implement): "unknown" rows are excluded from the average and shown as "not assessed", rather than scored 50.
- Adopt (re-implement): the report schema (score, grade, per-room status, issues list).
- Never copy: the rule values as shipped, without our own sourcing and review by a Vastu practitioner. Never ship the ephemeris files or the install-time dependencies without clearance.

---

## Comparison and recommendation

| Repo | Language | Last push | Stars | Licence (verified) | Licence verdict for closed-source commercial | Vastu logic depth | Plan geometry | Relevance (0-5) |
|---|---|---|---|---|---|---|---|---|
| mohammadrampurawala/AstroVastuPro_V2 | Python (FastAPI) | 2025-10-24 (dormant) | 0 | none (no LICENSE) | NO | Shallow: 8-sector mapper, lists only | None | 1 |
| kentang2017/kinvastu | Python (Streamlit) | 2026-04-08 (stalled) | 1 | MIT claimed in README and pyproject, no LICENSE file | UNCLEAR (treat as not licensed until confirmed) | Medium data (8/16 directions, mandala, dosha, score) but flawed 16-direction order, fixed-point score | None | 2 |
| itsrajaniket/aihouseplanner | TypeScript (Next.js, Gemini) | 2026-07-09 (early) | 4 | Private/proprietary (README), no LICENSE file | NO | Shallow: Vastu overlay is static, procedural Vastu flag only | Yes (slicing tree, validator) | 2 |
| nitin-rachabathuni/property-design-cad | Python + Bash + Three.js | 2026-06-27 (one release) | 0 | MIT (own code); dependencies unclear or encumbered | YES for own code; dependencies need separate clearance | Medium: 16-direction item table, 4-level status, report schema | Hand-authored SVG only | 3 |

Recommendation for Vastu Draw:
1. Do not copy code, prompts, or text from any of the four. Only Repo 4's own code is MIT. Repos 1 and 3 are non-permissive. Repo 2's MIT claim is unverified.
2. Build the core ourselves. None of the four implements compass bearing to zone (north offset). Use angle maths: zone = floor((bearing minus north offset) / bin width), with 8 bins of 45 degrees or 16 bins of 22.5 degrees. Cover boundary handling and unit tests for each zone edge. The 16-direction ordering bug in Repo 2 is a warning to test this carefully.
3. Rule base as data: one JSON file per item, with 16 compass labels and a status, each row with a source citation and a practitioner review status. Use Repo 4's shape as the schema idea, but write our own values.
4. Scoring: count only assessed items, weight by room size or importance, and show the breakdown. Avoid fixed bonus points (Repo 2) and an "unknown = 50" default (Repo 4).
5. Report: deterministic text from rule hits (template strings we author), and only optional narration with an LLM that is grounded on those hits. Do not let the model invent remedies.
6. Plan checks: implement a pure validator (overlap, bounds, minimum sizes, door existence) with unit tests, inspired by Repo 3's concept but using our own numbers.
7. Entrance: derive it from the door opening on the plot boundary in the drawing, not from a dropdown (where possible).
8. Astro features (lagna, Dasha, Panchang): out of scope. If ever added, the Swiss Ephemeris licence must be cleared first, and the Repo 2 fallback must never be shown as astrology.

Never copy from these repos: any code block; any prompt text; the Chinese or English copy in Repo 2; the dosha names and planet-to-zone tables (Repo 2); the element table (Repo 1); the Repo 4 rule values without our own review; the Repo 3 template layouts; the Repo 4 ephemeris files.

Items not verified (state in any downstream use):
- Whether Repo 1's Vastu import actually fails at runtime (static reading only).
- Whether Repo 1's Swiss Ephemeris falls back to Moshier (static reading only).
- Whether Repo 2's 16-direction ordering is shown to users as wrong (reproduced from data labels, not by running).
- Poly Haven and Swiss Ephemeris licence terms (must be checked on vendor sites).
- Repo 2's live Streamlit demo URL (not checked).
