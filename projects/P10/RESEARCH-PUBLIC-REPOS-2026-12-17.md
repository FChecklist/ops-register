# Vastu Draw (P10, VDRW): study of 12 public repositories, with logic, method and decisions (17 Dec 2026)
Scope: Vastu Draw only (not Sumeet Vastu P13, although the zone engine is meant to be shared). The 12 repositories came from a ChatGPT search list; every claim in that list was treated as UNVERIFIED and re-checked against the source by reading only (no cloning, no running, no installing). Full per-repo notes: projects/P10/research/notes-A-astro-engines.md, notes-B-vastu-and-plan-tools.md, notes-C-compass-fengshui-mahavastu.md. This file is the synthesis: what we learned, the method we will use, and what we will never copy.

## 0. Owner rule (17 Dec 2026, typed in the PM chat): CORE = OUR OWN 16-ZONE AND 12-ZONE CHAKRAS
The 16-zone chakra (22.5 degrees per zone, each centred on its direction, order NE, ENE, E, ESE, SE, SSE, S, SSW, SW, WSW, W, WNW, NW, NNW, N, NNE, with the 32 entrance divisions N1..W8) and the 12-zone chakra (30 degrees per zone, boundaries 15 degrees either side of each label, centred on N, N-NE, E-NE, E, E-SE, S-SE, S, S-SW, W-SW, W, W-NW, N-NW) defined by the owner (Bar graph.xlsx and the owner's two layout images, confirmed 17 Dec) are the ONLY zone definitions Vastu Draw uses. Nothing about zones, rules, remedies or MahaVastu is taken from any studied repository: their 16-direction or 16-sector models are UNVERIFIED and are NOT used. From the repositories we keep only generic engineering logic that serves our own core (angle arithmetic and tests, compass pipeline, exact area clipping, plan validator, scoring method, report generation, licence discipline). Everything below is read with this rule.

## 1. Result in one table
| Repo | Licence for closed-source commercial use | Relevance 0-5 | Use it for |
|---|---|---|---|
| vedika-io/xalen-ephemeris | Yes, Apache-2.0 (attribution; exclude the non-commercial Hipparcos crate) | 1 | Only if sun path or rise/set is ever needed; study its NOTICE practice |
| DivineAPI/mcp-indian-astrology | Code MIT; hosted service only with permission (paid) | 1 | Nothing |
| DivineAPI/lal-kitab-api | Samples MIT; API content not without permission | 0 | Nothing |
| qilaidev/metaphysics-engine | MIT (check lunar-javascript and text constants) | 2 | Design patterns: rules file with a lock test, precision flags, structure-only engine |
| mohammadrampurawala/AstroVastuPro_V2 | No (no licence file, dormant) | 1 | Nothing |
| kentang2017/kinvastu | Unclear (MIT claimed, no LICENSE file) | 2 | Warning: a 16-direction ordering bug (a warning for our own tests) and fixed-point scoring |
| itsrajaniket/aihouseplanner | No (README says proprietary) | 2 | Concept of a pure plan validator |
| nitin-rachabathuni/property-design-cad | Own code MIT; dependencies unclear | 3 | Schema idea: 16-direction table, four-level status, report schema |
| onlinecompass/online-compass | MIT, but no compass code (iframe to a vendor site) | 1 | Calibration wording only |
| YuanZHAO321/FengShuiCalculators | Unclear (Apache-2.0 vs MIT; README says it reproduces a third-party site) | 2 | Cross-check Nine Star arithmetic only |
| jc7k/fengshui | No (no licence file) | 2 | Ideas: wall-offset opening placement, boundary refusal, draft flag on rules |
| uiYzzi/fengshui | Code MIT; its kb.md text unclear | 3 | Architecture: AI extracts the plan, deterministic code scores it |
MahaVastu and other 16-zone claims in public repos: none is specified, licensed and verified, so NONE is used. Our own owner-defined 16-zone and 12-zone chakras are the core (section 0).
## 2. What the public code teaches (logic, not code)
1. Zone from bearing is the core, and the zone tables are OURS (section 0); none of the 12 repos does the arithmetic properly. The needed logic: bearing of a point from the centre, minus the north offset, normalised to 0-360, divided by the zone width, with the zone CENTRED on its direction (so the first zone spans minus half-width to plus half-width, not 0 to width). One repo shows the classic failure: a mis-ordered 16-direction list. Our rule: zones are DATA (name, start, end), proven by unit tests on every edge and on the wrap at 360.
2. Area per zone must come from exact geometry: clip the plan polygon against each wedge, not by counting pixels. Results then do not change between runs.
3. Rules as data, with provenance (the method only; the rule CONTENT is ours and comes from our own sources, never from these repos). One record per rule: room or object, direction, verdict level (e.g. recommended, acceptable, avoid, not allowed), source citation, and a practitioner review status (draft / reviewed). A lock test fails if the data changes without a version bump (pattern from metaphysics-engine, re-implemented).
4. Scoring: count only items actually assessed; show the breakdown; no fixed bonus points and no 'unknown = 50' default (both seen in the repos distort the result).
5. Report text is generated from the rule hits with our own authored templates. An LLM may only narrate grounded hits; it must never invent remedies. Never show canned or demo output as a real analysis (one repo silently falls back to demo data when its AI fails).
6. Plan recognition: AI for EXTRACTION only (walls, doors, rooms as a JSON contract), deterministic code for everything after. Our own spike measured wall recall 0.72-0.94, but doors and windows only 5 of 25; the extracted plan must always be shown for the user to correct (already our rule). No 95 percent accuracy claim without an independent benchmark.
7. Plan validator: a pure function (overlaps, bounds, minimum sizes, door exists) with unit tests, using our own numbers.
8. Entrance: derive it from the door opening on the plot boundary in the drawing where possible, with a manual override.
## 3. Compass method for Vastu Draw (re-implement; the one source we looked at is unlicensed and has defects)
- Android: use the absolute orientation event; the plain device-orientation alpha is relative to the start pose and drifts. iOS: use the compass heading value (magnetic, clockwise from north).
- Ask for permission only after a user tap (iOS rule). Show accuracy; ask for calibration when poor.
- Magnetic declination: needed to get true north; none of the 12 repos covers it. Source a geomagnetic model with a licence check (the World Magnetic Model is public) or let the user set north manually; always show which one is in use. Several degrees can move a zone boundary.
- Smooth on unit vectors (average the sine and cosine, not raw degrees) to avoid the 359-to-0 jump. Convention for the product contract: 0 = north, clockwise.
## 4. The proposed five-engine architecture: our verdict
The AI list proposed five engines (Indian Vastu, Astro Vastu, Lal Kitab, MahaVastu, Chinese Feng Shui). Decision, following the owner rule in section 0:
- Vastu Draw has ONE core: geometry, exact zone areas, entrance, north, and the owner's 16-zone and 12-zone chakras with their bar-chart rule (average, upper threshold, lower threshold). The core is shared with P13 Sumeet Vastu as data tables plus code.
- No other zone system from the studied repos (their 8, 16 or 'MahaVastu' sectors) is built or shown. Astro Vastu, Lal Kitab and Chinese Feng Shui are out of scope for 1.x: no repository supplies verified rules, Lal Kitab remedy content is vendor-owned or paid, and Feng Shui grids must not be mixed with our zones. If ever added, each is a separate optional module with its own licence and expert review.

## 5. Never copy
Code, prompts or text from any of the 12; dosha or planet-to-zone tables; element tables; rule values and remedy text; ephemeris files; kb.md; demo data; the third-party calculator's data tables. Ideas only, re-implemented and tested.
## 6. Backlog for Vastu Draw that comes from this study
1. Zone engine tests: every zone edge, the 360 wrap, centred zones, 8/16/12 tables. (share with P13)
2. Compass pipeline: absolute orientation on Android, declination from a licensed model, circular smoothing, manual north, tested on real phones.
3. Rule base schema with provenance and review status; start with a small reviewed set from a domain expert, not scraped.
4. Scoring that counts only assessed items and shows its breakdown.
5. Deterministic report templates; LLM narration only on grounded hits, behind a switch, never required.
6. Component licence register (code, model weights, datasets, fonts, images, ephemeris) before any third-party reuse, as the ChatGPT audit required.
7. Independent benchmark for plan recognition (wall, opening, room-label, dimension metrics) before any accuracy claim.
## 7. Not verified (carry into any later use)
External compass embed; the feng shui validation values; vision accuracy of the AI plan analyser; device behaviour of the compass code; repos marked 'not inspected' in the notes; Swiss Ephemeris and Poly Haven licence terms; GitHub code search was rate limited in group A so 'no Vastu content' rests on file listings.
## 8. Owner questions raised by the study
Who is the domain expert who reviews the rule base (which room or object is good or avoid in which of OUR zones); whether the report should show Vastu verdicts at all in 1.x or only the chakra bar charts and red/green zones.
