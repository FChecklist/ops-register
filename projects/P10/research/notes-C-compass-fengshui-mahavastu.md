# Research notes C: compass, feng shui and MahaVastu repositories

Product context: Vastu Draw (mobile web). User draws or uploads a house plan, sets north with the compass, and gets a Vastu report.
Method: read-only. GitHub metadata via `gh repo view` and `gh api`, raw file reads via `raw.githubusercontent.com`, GitHub code and repo search. Nothing was cloned, run or installed. Claims from the list compiled by the other AI were checked against source. Items marked UNVERIFIED were not checked.

Date of research: 2026-12-17.

---

## Summary of claims checked against source

| Claim in the input list | Finding |
|---|---|
| onlinecompass/online-compass is a compass with True North, declination and Vastu tools | Repo exists. The repo has no compass logic. `index.html` embeds `https://online-compass.com/embed` in an iframe. The sensor and declination code is on the external site, not in this repo. |
| YuanZHAO321/FengShuiCalculators is a feng shui calculator | Repo exists. It is a Chinese metaphysics app (Ba Zi, Flying Stars, Tong Shu, Qi Men). No floor-plan analysis. License is conflicting (see below). |
| jc7k/fengshui is a feng shui analyzer | Repo exists. Python library plus Expo room-layout app. Room editor, wall snapping and a draft rule engine are present. **No license file** (GitHub API returns 404 for the license and for LICENSE). |
| uiYzzi/fengshui is an AI floor-plan feng shui tool | Repo exists. Hono server with a vision-LLM pipeline, deterministic Nine Star year chart, and Three.js heatmap. MIT licensed. |
| Public MahaVastu implementations exist | Partly. There are several small or dead repos named MahaVastu, and several "Vastu" floor-plan tools, but **no credible, specified, licensed MahaVastu 16-zone engine** was found. Details in the MahaVastu section. |

---

## 1. onlinecompass/online-compass

### (a) Identity
- URL: https://github.com/onlinecompass/online-compass
- Language: HTML (single static page; no JS build)
- Last commit: 2026-06-05 (commit message: "Update README, add LICENSE and CONTRIBUTING.md"). Total commits: 4.
- Stars 0, forks 0, open issues 0, open PRs 0.
- Tests: none in repo.
- CI: only the default GitHub Pages deployment workflow.
- Status: maintained as a static landing page. Not a software project in the sense Vastu Draw needs. Repo is alive but has no compass code.
- Topics include `vastu`, `qibla`, `compass`, `geolocation`.

### (b) Licence
- `LICENSE`: MIT License, Copyright (c) 2025 Online Compass (online-compass.com). SPDX id: **MIT**. Standard text.
- Bundled data, assets, fonts: the page loads Google Fonts (Inter) from the Google CDN. No bundled images except one 1.5 KB text file. No model weights.
- Verdict: **yes** (MIT permits closed-source commercial use with the copyright notice kept). Nothing of value to reuse, so the licence is moot.

### (c) Logic and method
- The repo does not read the device heading. `index.html` (14 KB) has zero `<script>` tags. Searches for `deviceorientation`, `webkitCompassHeading`, `alpha`, `declination`, `requestPermission` returned no code in the repo.
- The "compass" is an iframe to `online-compass.com/embed`. Anything about sensor reading, magnetic vs true north, smoothing or calibration is on that external site and cannot be checked from this repo.
- The README and page text claim True North correction, a magnetic declination calculator, GPS speedometer and Qibla finder. None of these is implemented in this repo. UNVERIFIED on the external site; I did not visit it.
- Page text tells users to tap the compass to calibrate. That is UI copy only.

### (d) Relevance to Vastu Draw
- Relevant: the idea that a Vastu compass needs an explicit calibration step and a permission prompt, as user-facing copy.
- Not relevant: nothing else. The embed pattern is not usable because the compass code is not here.
- Relevance score: **1/5**.

### (e) Pitfalls and correctness doubts
- The README overstates what the repo contains. A reader could assume the compass code is here. It is not.
- Relying on an external iframe for a core product feature creates a third-party dependency with no SLA and no version pin.

### (f) Ideas
- Adopt (as product copy only): explain calibration and the need for a sensor permission in plain language.
- Never copy: the iframe embed as a dependency.

---

## 2. YuanZHAO321/FengShuiCalculators

### (a) Identity
- URL: https://github.com/YuanZHAO321/FengShuiCalculators
- Languages: JavaScript (browser ES modules), packaged with Electron.
- Description: four-in-one Chinese metaphysics calculator (Ba Zi, Xuan Kong Flying Stars, Tong Shu almanac, Qi Men Dun Jia) with AI chart analysis through any OpenAI-compatible API.
- Last push: 2026-07-07 (commit). Stars 5, forks 3, open PRs 1, open issues 0.
- Tests: `docs/test/check.js` (node, regression against "validated reference values" listed in the README). Electron e2e capture scripts in `docs/test/`. I did not run them.
- CI: only the GitHub Pages build workflow. No test CI.
- Maintained: yes, recently active (July 2026).
- Note: the README says it reproduces functionality of a third-party reference site (chinesemetasoft.com). That is a copying concern (see Licence).

### (b) Licence
- `LICENSE`: **Apache License 2.0** (full text, standard).
- `package.json`: `"license": "MIT"`.
- **Conflict.** The repo declares two different licences. Under the usual rule that the LICENSE file governs, Apache-2.0 applies, but the metadata says MIT. The author needs to resolve this.
- Bundled data: `docs/js/data.js` holds classical constant tables (stems, branches, mansions, Luo Shu flight table, mountain tables). These are public traditional knowledge, but the specific tables and wording in this file may be copied from the third-party reference site. Licence of that content: UNVERIFIED.
- Bundled assets: icons and CSS theme in `docs/`. Licence per the repo's LICENSE only.
- Verdict: **unclear**. Apache-2.0 and MIT are both permissive, so a closed-source commercial product could use the code with notices. The conflict and the copied-functionality concern mean the safe route is: do not copy any file. Re-implement from public formulas, and ask the author in writing if code reuse is needed.

### (c) Logic and method
- **Compass / heading:** none. This repo does not read a device compass. It has no declination, no calibration.
- **Flying stars (`docs/js/flyingstars.js`, about 170 lines):**
  - Nine-palace grid, North up. Palace-to-grid map is a fixed table.
  - Base (earth) chart: the period number (1-9) goes in the centre and flies forward through the Luo Shu path (centre, NW, W, NE, S, N, SW, E, SE).
  - Facing (water) chart: take the base star in the facing palace, put it in the centre, fly forward if that star's mountain is yang, reverse if yin. Star 5 has no home trigram, so it borrows the facing mountain's yin/yang.
  - Mountain (sitting) chart: same method, using the base star in the opposite (sitting) palace.
  - Mountain lookup: 24-mountain table, `sanyuanOrd = index % 3` picks the sub-mountain. Sitting mountain = index + 12 (opposite side).
  - Annual chart: centre number decreases by 1 each year, anchored at 2024 = 3 (verified by reading: the formula gives 2024 = 3, 2025 = 2, 2026 = 1).
  - Per-palace rating: pairs of stars looked up in classic combinations (二五交加, 斗牛煞, etc.), plus a "timeliness" weight (旺 / 生 / 退) relative to period. Weights are hand-set constants (`STAR_BASE`).
- **Ba Zi and Tong Shu:** astronomy engine (Meeus-style solar longitude, moon phase), with regression tests against stated values. Not relevant to Vastu.
- **Floor plans:** none. There is no room, wall or door input. Facing direction is user-entered only.
- **Disagreement between schools:** not handled. It shows one school per tab.
- **AI:** the AI takes the computed chart as text context and writes an interpretation. It is explicitly told not to recalculate.

### (d) Relevance to Vastu Draw
- Relevant, as a cross-check only: the Luo Shu flight arithmetic and the annual-chart anchor. These can be checked against a published chart when Vastu Draw adds a Nine Star layer.
- Relevant idea: separating deterministic calculation (code) from narrative (AI). Also a model for a "run all checks" test file.
- Not relevant: Ba Zi, Tong Shu, Qi Men, the Electron shell, and the AI provider code.
- Relevance score: **2/5**.

### (e) Pitfalls and correctness doubts
- Licence conflict (MIT vs Apache-2.0).
- The product appears to reproduce a third-party site's functionality and tables. Copying those is a legal and attribution risk.
- Flying stars: the README says values were validated, but the validation values are inside `check.js` and I did not check them against an independent published chart. UNVERIFIED.
- Star-5 handling and the timeliness weights are the author's choice, not a standard. Any output built from them is opinion.
- The "for study and reference only" disclaimer is in the README; a commercial product would need its own disclaimer.

### (f) Ideas
- Adopt by re-implementing from public references: the Nine Star annual-centre formula and the flight arithmetic. Verify against a printed chart before use.
- Never copy: `data.js` tables, the prompt text, UI assets or the chinesemetasoft-derived functionality.

---

## 3. jc7k/fengshui

### (a) Identity
- URL: https://github.com/jc7k/fengshui
- Languages: TypeScript (Expo / React Native web app, Skia canvas), Python (library, notebooks).
- Description: empty in repo metadata. README calls it a "Feng Shui Home Analyzer" tutorial project; CLAUDE.md describes two parts: a Python library (`src/`) and an Expo room-layout analyzer app (`app/`, `components/`, `core/`).
- Last push: 2026-07-29 (commit). Total commits: 17. Stars 0, forks 0, open issues 0, open PRs 0.
- Tests: Vitest unit tests across `core/` (many `*.test.ts`), component tests, a core-purity check (`tools/check-core-purity.mjs`), and Python `scripts/checks.py` as the "accuracy gate".
- CI: **none** (0 workflows).
- Maintained: yes, active July 2026. README is tutorial-style ("Message Jeff") and notebooks are in Google Colab. Treat it as a learning project plus a working app.

### (b) Licence
- **No licence file.** GitHub API `repos/jc7k/fengshui/license` returns 404, and `contents/LICENSE` returns 404.
- Under default copyright law, all rights are reserved. Copying, modifying or distributing the code is not permitted without the author's permission.
- Bundled data: `data/reference/*.json` (bagua, flying star charts, kua table, 24 mountains, wu xing) and `data/homes/*.json` (sample homes). Licence: none stated. `flying_star_charts.json` cites "fengshuied.com" for chart #1 and says chart #2 was computed by the author, not taken from a published source.
- Verdict: **no**. Do not copy any code, data or assets. Ask the author for permission if reuse is wanted.

### (c) Logic and method
- **Compass / heading:** no device compass. The Python `src/compass.py` (76 lines) maps a bearing in degrees to 8 direction sectors (45 degrees each, centred on N/NE/E...) and to the 24 mountains (15 degrees each). It has a boundary check: if the bearing is within a small epsilon of a mountain boundary, it refuses to chart and raises an error. No magnetic declination. No calibration. No smoothing.
- **Floor plan:** grid-based room editor. Layout stored as a room with width and length in cm; walls are named north, east, south, west. Openings (doors and windows) are placed on a wall by offset, not by free x,y. Snapping logic (`components/`, `core/walls.ts`) computes nearest wall, projects the point onto the wall, and keeps the opening inside the wall. The walls file has tests.
- **Grid:** `core/grid.ts` and `core/scale.ts` implement grid and unit scaling. I did not read these in full. UNVERIFIED beyond the file names and tests.
- **Rule engine:** `core/mvp-rules.json` defines 7 rules (command position, coffin position and others) as data: id, predicate name, severity, room types, target furniture, numeric params (for example `angleToleranceDeg: 20`), explanation and fix. Every explanation and fix is marked `"draft": true`, meaning the text is a developer draft awaiting review.
- **Flying stars (Python, `src/flying_stars.py`):** three layers, same method as FengShuiCalculators (base layer forward, facing layer and mountain layer by yin/yang of the star's mountain). Period from construction year with a `PERIODS` table. Refuses charts near mountain boundaries. Reference charts in `data/reference/flying_star_charts.json`.
- **Eight schools:** not a multi-school comparison in code. README planned "Week 6: BTB vs compass bagua, side by side" to show where schools agree or disagree. I did not confirm that comparison is implemented. UNVERIFIED.
- **Heatmap:** none seen in the files I read.
- **Wall recognition by AI:** none. Walls are user-drawn.

### (d) Relevance to Vastu Draw
- Relevant ideas (re-implement): snapping openings to walls by offset (the same placement problem Vastu Draw has for doors); refusing to chart when a facing is within an epsilon of a sector boundary (protects against a wrong zone on a near-boundary compass reading); separating the rule text from the rule logic as data, with a "draft" flag until reviewed.
- Relevant as a tutorial and for the flying-star reference charts, once the licence question is resolved.
- Not relevant: Colab notebooks, Obsidian vault, Expo/Skia rendering, Supabase.
- Relevance score: **2/5** (licence blocks direct use; the ideas are useful).

### (e) Pitfalls and correctness doubts
- No licence. Biggest risk.
- The "accuracy gate" validates against published tables, but chart #2 of the flying-star reference is self-computed by the author ("computed by the same Lo Shu rules and corroborated by the documented Period-9 signature"). A check against its own method is not independent validation.
- Boundary-refusal uses one epsilon (`BOUNDARY_EPSILON`) for all readings. On a phone compass with several degrees of error, the refusal rate could be high. Needs testing on a device.
- Rule texts are explicitly drafts. Any output built on them is unreviewed.
- The README says "Ask Jeff" for support. Not a maintenance commitment.

### (f) Ideas
- Adopt by independent re-implementation: opening placement by wall, offset projection, nearest-wall tie-break in fixed order; boundary refusal with a clear user message; rule definitions as data with a draft flag.
- Never copy: any code, JSON tables, sample homes, notebooks or the draft rule text.

---

## 4. uiYzzi/fengshui

### (a) Identity
- URL: https://github.com/uiYzzi/fengshui
- Languages: TypeScript (Hono server on Node, SolidJS web, Three.js scene).
- Description (Chinese): upload a floor plan, AI feng shui analysis with Nine Star chart, 3D energy heatmap and feng shui report.
- Last commit: 2026-07-23. Total commits: 2. Stars 1, forks 0, open issues 0, open PRs 0.
- Tests: `server/test/analyze.test.ts` (Vitest, per README `npm test -w server`). I did not run them.
- CI: **none** (0 workflows).
- Maintained: young repo, two commits, low activity. Treat as a proof of concept.

### (b) Licence
- `LICENSE`: MIT License, Copyright (c) 2026 uiYzzi. SPDX id: **MIT**. Standard text.
- Bundled content: `server/src/fengshui/kb.md` (about 26 KB knowledge base: 八宅明镜, 九宫飞星, 五行, common forms and cures, wealth and literary positions). Its README says it is "cross-checked against several sources". No licence on that text file. Treat it as unclear, not as MIT. The repo LICENSE probably covers it, but the text is third-party traditional-knowledge content and may be copied from books or websites. UNVERIFIED.
- Demo data (`server/src/demo.ts`, `web/src/demo.ts`): authored in repo, MIT.
- Verdict: **yes** for the code (MIT: closed-source commercial use allowed with the copyright notice kept). Do **not** copy `kb.md` or the prompt text until its source is checked.

### (c) Logic and method
- **Compass / heading:** none from device sensors. The facing direction is an input: `facing` (0-360, 0 = North, clockwise), from the user. There is no compass in the code, so the north problem is pushed to the user.
- **Deterministic calculations (`server/src/fengshui/calc.ts`):**
  - Shichen (two-hour periods) from hour: straightforward, with 23:00 starting Zi.
  - Moon phase: mean synodic month (29.53058867 days) from a reference new moon 2000-01-06 18:14 UTC; eight phases from the age. Approximate, not astronomical.
  - Nine Star annual chart: centre = `wrap9(7 - (year - 1984))`, so 1984 = 7 (Seven Red). Each palace = its Luo Shu base number + (centre - 5), wrapped to 1-9. The Luo Shu base table is standard. Verified by hand: 2024 gives 3, 2025 gives 2, 2026 gives 1.
  - **Known simplification in the code comment:** it switches the year on the calendar year, not at 立春 (Lichun, about 4 February). Births and charts in early February are wrong by one year for the Nine Star centre. The comment states this openly.
  - Eight Mansions (命卦): palace tables for each gua, with 四吉 (Sheng Qi, Yan Nian, Tian Yi, Fu Wei) and 四凶 (Jue Ming, Wu Gui, Liu Sha, Huo Hai). Uses a 2000 cut-off for the formula change.
  - House type (宅命): derived from the facing angle.
- **Floor-plan analysis (AI, `server/src/analyze.ts`, `llm.ts`, `prompts.ts`):**
  - Stage 1: vision LLM reads the uploaded image and returns structured JSON: walls as line segments `[x1,y1,x2,y2]` in metres, rooms as polygons with types, doors and windows as points with an angle, and an entrance. The origin is the top-left of the bounding box, and the image top is treated as North unless `facing` is given.
  - Stage 2: text LLM receives the structure JSON, the computed Nine Star and Eight Mansions data, and the knowledge base, and returns a palace score grid, energy parameters and nine report sections.
  - Walls and doors are recognised **by the vision LLM**, not by image processing. No deterministic wall detection.
- **Heatmap (`web/src/scene/HeatmapScene.ts`, about 27 KB):**
  - Builds a 2D grid over the plan (GRID cells), rasterises walls, rooms and openings into masks. Energy exists only inside room masks.
  - Energy is injected at doors (radius about 0.6 m) and windows (about 0.8 m), then spread to 4-neighbours (diffusion coefficient `min(0.35, dt*12)`), decayed per second (`0.6^dt`), with a base feed term. Colour map red (high) to green (low), drawn on the 3D floor, with the nine-palace grid overlay.
  - Result is a visual metaphor. The numbers (diffusion, decay, injection radii) are tuning constants with no physical or school basis.
- **Disagreement between schools:** not handled. One combined prompt tells the model to combine Eight Mansions, Nine Star and environmental psychology. No separate outputs, no conflict display.
- **Failure handling:** if the AI step fails or no API key is set, the server returns **demo data** with `demo: true`, and the UI marks it as demo. The failure is logged. The user gets a complete-looking report from canned content.

### (d) Relevance to Vastu Draw
- Relevant and worth copying in spirit (re-implement):
  - Two-stage split: AI extracts a structured floor plan, deterministic code does the calendar and chart maths, and the AI writes the narrative only. Vastu Draw should do the same, with the zone scores computed in code.
  - The JSON contract for the plan (walls, rooms, openings, entrance, bounding box, north convention) as a shared schema. Matches what Vastu Draw needs to store.
  - Heatmap rasterisation approach (wall and room masks, neighbour spread, injection at openings) as an idea for a zone-score map. Use it as a visual, not as a score.
- Relevant as a warning: a result that looks complete must say whether it is demo data.
- Not relevant: Three.js 3D scene, Hono server, Nine Star and Eight Mansions for a Vastu product.
- Relevance score: **3/5** (the best of the four for architecture; weak on correctness).

### (e) Pitfalls and correctness doubts
- Calendar-year switch for the Nine Star centre (disclosed in a code comment). Fix: use 立春 boundary, or document the rule.
- Silent fallback to demo data on AI failure. Dangerous if a user sees a plausible report built on canned data. Vastu Draw must never fall back silently.
- Wall and door recognition is only as good as the vision LLM. No measured accuracy on sample plans. Wall coordinates are in metres with an assumed scale. Scale is not measured from the image.
- Compass north is assumed to be the top of the image unless the user supplies facing. Vastu Draw's compass step is exactly the missing piece here.
- Energy heatmap: numbers are arbitrary. Do not present it as a measured or school-based value.
- The knowledge base claims cross-validation against several sources; the sources are not cited in the file I read. UNVERIFIED.
- Only two commits and no CI: low confidence in maintenance.

### (f) Ideas
- Adopt by re-implementation: two-stage AI plus deterministic-code split; a plan JSON contract; a visible "demo / not analysed" flag; the heatmap rasterisation idea as a 2D zone map.
- Never copy: `kb.md`, prompt text, the demo dataset, or the 3D scene code.

---

## MahaVastu: what exists publicly

Search method: `gh search repos "mahavastu"` (12 results), `gh search repos "maha vastu 16 zones"` (0 results), `gh search repos "vastu"` (30 results, filtered to relevant), `gh search code "16 zone"`, `gh search code "vastu chakra"`, `gh search code "mahavastu"`, `gh search code "maha vastu"`. Each candidate was checked with `gh repo view` for last push, stars and licence, and for the README where one exists.

**Bottom line:** there is no credible, specified, licensed open-source MahaVastu 16-zone engine. The public code that exists is either tiny, unlicensed, dead, or a different thing with the same name. The 16-zone concept in the repos below is a radial sector model, not a documented MahaVastu specification. The definition of the canonical MahaVastu 16 zones was not verified from any source in these repos, and needs domain-expert input before Vastu Draw relies on it.

| Repo | What it is | Last push | Stars | Licence | Checked | Verdict |
|---|---|---|---|---|---|---|
| Nirmit-Angane/Vastuflow | TypeScript web app: 16 radial "Shakti Chakra" sectors from polygon centroid, Marma points, PDF report, Groq LLM remedy route | 2026-12-03 | 1 | none | `core/geometry/sectors.ts`, `vastu-rules.ts`, README | Closest to a 16-zone engine. Unlicensed. Sector method is angular from centroid with a rotation offset; the README says rotated to True North. Only an idea source. |
| arsudhir-debug/mahavastu-compass | Cordova Android APK: 16-direction compass overlay, image upload with centre point | 2026-09-16 | 0 | none | `www/js/app.js` | Compass heading code is a sketch (see compass section below). Unlicensed. Do not reuse. |
| Prashantramappa/Anvi_mahavastu_git | Python FastAPI + static frontend, "Vastu View", plot geometry, KP astrology mention | 2026-12-16 | 1 | none | README only | Not inspected beyond README. Unlicensed. Mentions KP astrology, which is outside Vastu Draw scope. |
| Blacksujit/AntarAalay.AI | AI interior design with Vastu integration | 2026-11-19 | 5 | none | description only | Not inspected. Unlicensed. |
| HmbleCreator/Vastu-Netra-AI | LLM-based Vastu-aware floor plan generator, runs locally | 2026-04-28 | 5 | none | README search hits | Not inspected beyond search. Unlicensed. |
| nuthananusuri/vastuleap | Python Streamlit Vastu floor plan generator, energy-flow simulation | 2025-10-26 | 2 | none | description only | Not inspected. Unlicensed. |
| naitikpanchal7/vastu-home | Vastu PRD and floor-plan tool; `src/lib/vastu/zone-detect.ts` in another repo | 2026-05-29 | - | none | search hits | Not inspected. Unlicensed. |
| parthbanga/vastu-map-chakra-render-66 | "vastu map chakra render" | 2025-07-12 | - | none | search hit | Not inspected. Unlicensed. |
| GarimaGupta40/MahaVastu | TypeScript, `index.html` mentions mahavastu | 2026-04-26 | 0 | none | search hit | Not inspected. Unlicensed. |
| mahagov0018/MahaVastu | CSS, name only | 2024-02-05 | 0 | none | repo view | Dead or stub. Unlicensed. |
| AbhinavTilwar/MahaVastu | Create React App template, no MahaVastu logic seen | 2024-11-01 | 0 | none | README | Template only. |
| Madhusmita1234/MahaVastu-Bengaluru | name only | 2016-08-10 | 0 | none | repo view | Dead. |
| AbhishekTilwar/MahaVastu-Santulan | name only | 2024-11-04 | 0 | none | repo view | Not inspected. |
| abhijeetpagare21-cpu/Nashik-UDCPR-Calculator | "UDCPR + Mahavastu Plan Approval Calculator" (HTML) | 2026-01-07 | 0 | none | README | Municipal planning calculator with a Mahavastu label. Not inspected in code. Unlicensed. |
| knkprojectz-droid/mahavastu-blog | name only | 2026-10-01 | 0 | none | repo view | Not inspected. |
| Abhijayshah/mahavastu-yug-nirmaata-dev | audio fiction series, Mahavastu as a title | 2026-09-12 | 0 | none | description | Not relevant (fiction). |
| meobtis/mahavastu | **Sanskrit text of the Buddhist Mahavastu**, a different thing | 2026-12-02 | 0 | none | README | **False positive.** Not related to Vastu. |

Searches with no useful result: `gh search repos "maha vastu 16 zones"` returned 0. `gh search code "16 zone"` returned unrelated code. `gh search code "vastu chakra"` returned two unrelated Vastu repos (kentang2017/kinvastu and gulablohani9-ui/Gulab-vastu) that I did not inspect.

Assessment:
- No public repo credibly implements the MahaVastu 16-zone method. Several claim it. None has a licence, a spec, or tests I could confirm.
- The strongest public 16-zone code is Vastuflow (radial sectors, Marma points, geometry tests). It is unlicensed and has 1 star. It is an idea source only.
- For a credible MahaVastu zone model, Vastu Draw needs a written spec from a domain expert (zone grid, Vastu Purusha Mandala convention, and how zones are weighted). Public repos cannot supply that.
- "Mahavastu" also appears as a name of a Buddhist text and of a fiction series. Search results need filtering.

---

## Compass: how each source reads heading (for Vastu Draw's north step)

| Source | Heading method | Magnetic or true | Declination | Calibration | Smoothing | Permission (iOS) | Verdict for reuse |
|---|---|---|---|---|---|---|---|
| onlinecompass (repo) | none in repo (external iframe) | unknown | claimed, not in repo | UI copy only | none in repo | not in repo | n/a |
| mahavastu-compass | `deviceorientation` event; iOS: `webkitCompassHeading`; else `alpha` inverted as `(360 - alpha) % 360` | iOS value is magnetic heading; Android path is not guaranteed to be compass north (see below) | none | none (only "point north" copy) | none | calls `DeviceOrientationEvent.requestPermission()` from a button tap on iOS 13+ | Do not copy. Shows the right API family but with gaps. |
| jc7k/fengshui (Python) | none (bearing is an input) | n/a | none | none | none | n/a | Use the sector and boundary-refusal logic idea. |
| uiYzzi/fengshui | none (facing is a user input, 0-360 clockwise from North) | n/a | none | none | none | n/a | Use the convention (0 = North, clockwise) as the product's contract. |
| Vastuflow | user-set rotation offset to True North | n/a | none | none | none | n/a | Idea only. |

Specific points from the mahavastu-compass code:
- It reads `event.alpha` through plain `deviceorientation`. On Android Chrome, `alpha` from that event is relative to the device's start orientation, not to north, unless the `deviceorientationabsolute` event is used. The code does not use the absolute event. So on Android the "north" shown can drift with the start pose. Needs a device test; treat as a likely defect.
- The `(360 - alpha) % 360` conversion makes alpha clockwise, which is a reasonable conversion from the spec's counter-clockwise convention. Whether the rotation sign is right on a real device is UNVERIFIED without a device.
- On iOS it uses `webkitCompassHeading`, which is degrees clockwise from magnetic north. The code uses it directly. That is the right value, but magnetic, not true.
- Permission: it calls `requestPermission()` only after a visible permission box is shown (iOS 13+). Good pattern: the call must follow a user gesture. Vastu Draw should do the same.
- No smoothing: raw heading jitters. A circular low-pass filter (average unit vectors, not raw degrees, to handle the 359 to 0 wrap) is needed.

Recommendation for Vastu Draw's compass step (re-implement; do not copy this code):
- Android: prefer `deviceorientationabsolute`. iOS: use `webkitCompassHeading`.
- Show magnetic heading and accuracy. Ask for calibration when accuracy is poor.
- Apply magnetic declination for the user's location with a model (WMM), or let the user set north manually. Declination matters: several degrees in some regions can move a zone boundary.
- Circular smoothing on unit vectors. Allow a manual north override and show which one is in use.
- Require a user gesture before asking for permission on iOS.

---

## Comparison and recommendation

| Repo | Licence (SPDX / verdict) | Reusable in closed-source commercial product? | Relevance (0-5) | Use it for | Do not |
|---|---|---|---|---|---|
| onlinecompass/online-compass | MIT / yes | Yes, but nothing to reuse | 1 | Calibration copy only | Rely on the external iframe |
| YuanZHAO321/FengShuiCalculators | Apache-2.0 (LICENSE) vs MIT (package.json) / **unclear** | Unclear until author resolves; re-implement only | 2 | Cross-check Nine Star arithmetic against a printed chart | Copy `data.js` tables, prompts or UI |
| jc7k/fengshui | none / **no** | No (all rights reserved) | 2 | Ideas: wall-offset placement, boundary refusal, rule data with draft flag | Copy any code, JSON or draft text. Ask permission first. |
| uiYzzi/fengshui | MIT / **yes** (code, with notice) | Yes for code; `kb.md` text unclear | 3 | Two-stage AI + deterministic code; plan JSON contract; visible demo flag | Copy `kb.md`, prompts, demo data; ship silent demo fallback |
| arsudhir-debug/mahavastu-compass | none / **no** | No | 2 | Compass pitfalls to test on device | Copy heading code |
| Nirmit-Angane/Vastuflow | none / **no** | No | 2 | 16-sector geometry idea; Marma as a later idea | Copy geometry or rules |
| Other MahaVastu-named repos | none / **no** | No | 0-1 | Nothing credible found | Use as a MahaVastu spec |

Recommendation:
1. Build the zone engine from a written spec, not from these repos. Get the MahaVastu 16-zone convention from a domain expert and record it.
2. Re-implement, do not copy. Only uiYzzi (MIT) is clearly reusable, and only its architecture, not its knowledge base.
3. Compass: implement the heading pipeline yourself, using absolute orientation on Android, `webkitCompassHeading` on iOS, declination, circular smoothing and a manual north fallback. Test on real devices.
4. Floor plan: keep AI for extraction only, with deterministic code for all scores. Add an accuracy check on sample plans before trusting wall detection.
5. Never show canned or demo output as a real analysis.
6. Open questions for the owner: licence confirmation (not needed if re-implementing); which school the Vastu Draw report follows; whether MahaVastu is a requirement or a label.

---

## Limits of this research
- No clones, no code run, no install. All checks were by reading raw files and API metadata.
- Items marked UNVERIFIED were not checked: the external online-compass.com embed; the flying-star validation values in FengShuiCalculators' `check.js`; the jc7k `grid.ts`, `scale.ts` and notebooks; the uiYzzi `kb.md` sources and its vision accuracy; the mahavastu-compass behaviour on a real device; repos listed as "not inspected".
- No personal details are recorded here. Repo owner handles are public identifiers only.
