# ROUND 3 SWEEP PROMPT S03-DEEPSEEK for DeepSeek: requirements trace for P13 Sumeet Vastu

PROMPT ID: S03-DEEPSEEK
STORED AT: ai-prompts/SWEEP/prompts/S03-DEEPSEEK.md
YOUR REPLY WILL BE STORED AT: ai-prompts/SWEEP/replies/S03-DEEPSEEK-R.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 05:40 UTC. The GitHub commit time of this file is the official issue time. You cannot see a clock: copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.
STRATEGY: ai-prompts/STRATEGY.md (read it first if you can; if you cannot, this file is enough). In round 3 each AI does ONE type of work across ALL products, by what it is best at.

## THE FIVE QUESTIONS
- WHAT: act as a senior developer and analyst: map the 19 requirements to the code and tests, and say what is missing.
- WHERE: only the files and text listed in this prompt.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of products P05 to P13, then Phase 2 (commercial release). The owner is not a coder: be plain.
- WITH WHOM: alone. The project manager (Claude) confirms each finding; a different AI may be asked to confirm it.
- WHEN: one reply. Order: read, then sweep, then findings, then cleared list.

## RULES
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file, with a line number) or GUESS. Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you saw the output. A desk-check is a paper walk-through, not a test.
- Do not read the replies/ folders and do not read other AIs' answers.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name file and line, never the value.
- No legal wording for products. Say 'draft for the owner and a lawyer'.
- Your suggestions and patches are leads only. Nothing you write is merged or deployed without CI and two independent audits. The project manager checks every claim.

## YOUR TYPE OF WORK: REQUIREMENTS TRACE (requirement to code to test)
You cannot fetch files, so the requirements and the start of each main code file of sumeet-vastu (now public) are copied below. Task: for each of the 19 requirements, write one row: requirement number, one-line plain meaning, what in the code excerpts appears to implement it (file and function, VERIFIED only if you can see it in the text below), which test file name looks relevant (the test files are listed below), and a status: BUILT (seen), PARTLY, MISSING, or CANNOT TELL (the excerpt does not reach it). Then: the five requirements most likely to be wrong when a first-time client uses them on a phone, and why; and only NEW questions for Sumeet (round 2 already asked 12; do not repeat them).
Test files in the repo: app.structure.test.js, area.test.js, build.test.js, core.test.js, detect.test.js, invalidate.test.js, leaks.test.js, messages.test.js, rooms.test.js, zonearea.test.js.
Repo: https://github.com/FChecklist/sumeet-vastu (branch main, commit d3d7d507ac0bdbf12a9fb5fbe42d9538ca6f0047). Raw links exist for every file if you can open them: https://raw.githubusercontent.com/FChecklist/sumeet-vastu/main/<file>.

REQUIREMENTS (projects/P13/REQUIREMENTS.md, cut at 7000 characters):
```
# P13 Sumeet Vastu Project: stage 1 requirements (owner's words, saved verbatim in meaning)

Source: owner, 17 Dec 2026, via the PM session. Project code SUMV. Stage 1 only.

1. Mobile web app; reuse existing Vastu Draw elements and code
2. Mobile phone is the only supported device (not designed for laptop)
3. Opening: user can take a photo, upload an image, or upload a PDF
4. Software converts the photo or PDF automatically into an image
5. Image shows walls, boundaries, rooms, bathrooms, etc.
6. Software reads the image and draws the plan from it
7. User runs a finger along the image line by line and edits lines by moving the finger over them
8. User places and moves every object, line, wall or item by finger
9. User confirms the plan is correct (first inspection image)
10. Mahavastu 16-zone chakra can be laid over the plan (check box on the same screen; click shows it)
11. Sumeet Vastu 12-zone chakra can be laid over the plan (check box on the same screen)
12. Both 16-zone and 12-zone chakras can be shown together (both check boxes on)
13. Bar chart made for the chosen chakra(s): 16-zone, 12-zone, or both
14. Bars above average shown green, below average shown red, for both 16-zone and 12-zone
15. Common area of red and green for 16-zone and 12-zone is shown
16. Above-average formula: (average + highest value) / 2
17. Below-average formula: (average + lowest value) / 2
18. North is pointed up, south below
19. User can rotate all three layers: (1) Map, (2) 16-zone chakra, (3) 12-zone chakra

Ambiguity open: the 12-zone Sumeet Vastu chakra angles and zone definition are NOT in Vastu Draw or the registry. Owner must supply them; not invented.

```

CODE EXCERPTS:
### sumeet-vastu/core.js (1856 characters; first 4500 shown)
```
/* Project SUMV, version 0.2.12. Change ID: SUMV-0.1.1-core. Date 2026-12-17.
   Purpose: the owner's rules, as plain functions (tested in core.test.js).
   AVG = total / count; UPPER = (AVG + MAX) / 2; LOWER = (AVG + MIN) / 2.
   GREEN = area > UPPER; RED = area < LOWER; otherwise NEUTRAL.
   BORDERLINE = within 1 percent of either threshold (still shown with its colour). */
(function (root) {
  function summary(areas) {
    const total = areas.reduce((s, v) => s + v, 0);
    const n = areas.length || 1;
    const avg = total / n;
    const max = Math.max(...areas), min = Math.min(...areas);
    return { total, avg, max, min, upper: (avg + max) / 2, lower: (avg + min) / 2 };
  }
  // Colour of one zone. Strict comparisons. Borderline if within 1% of a threshold.
  function classify(area, s) {
    let colour = "neutral";
    if (area > s.upper) colour = "green";
    else if (area < s.lower) colour = "red";
    const near = t => Math.abs(area - t) <= 0.01 * Math.abs(t);
    const borderline = near(s.upper) || near(s.lower);
    return { colour, borderline };
  }
  function shares(areas, total) {
    return areas.map(a => (total > 0 ? (a / total) * 100 : 0));
  }
  // Common area categories (requirement 15). ASSUMPTION confirmed by owner spec: the three
  // results are green-in-both, red-in-both, and conflict (green in one chakra, red in the other).
  function commonCategory(c16, c12) {
    if (c16 === "green" && c12 === "green") return "green-both";
    if (c16 === "red" && c12 === "red") return "red-both";
    if ((c16 === "green" && c12 === "red") || (c16 === "red" && c12 === "green")) return "conflict";
    return null;
  }
  const api = { summary, classify, shares, commonCategory };
  if (typeof module !== "undefined") module.exports = api;
  root.SUMV_CORE = api;
})(typeof window !== "undefined" ? window : globalThis);

```

### sumeet-vastu/area.js (4392 characters; first 4500 shown)
```
/* Project SUMV, version 0.2.12. Change ID: SUMV-0.2.1-area. Date 2026-12-17.
   Purpose: the shared rules for WHAT COUNTS in the zone area and WHERE THE CENTRE IS.
   Used by this app (app.js) and meant to be reused by the P10 Vastu Draw session.

   SOURCE (ported, not reinvented): Vastu Draw (repo FChecklist/vastu-draw), commit 3b91503, engine.js:
     - gravity(faces, skip)  = centre of gravity of the faces, each weighted by its area and by
       weight(f, skip): 1 counted, 0 left out.  (engine.js lines 156-163 at 3b91503)
     - centreMoved(a, b, tol) = true when the centre moved more than tol, or only one side is missing.
                                (engine.js lines 262-265 at 3b91503)
     - leaveOut defaults = app.js fresh(): Balcony, Terrace, Open area, Garage, Verandah are NOT counted.
     - COUNTABLE list = vastu-draw app.js line 9 (commit 3b91503 / working tree at 17 Dec 2026).
   Rooms and bathrooms always count. Left-out types are skipped from the centre and the zone area.

   Units: plan units (the 400 x 400 editing square). No scale is set in this build, so areas are not
   in square feet yet. */
(function (root) {
  const EPS = 1e-6;

  // Types that can be counted in the zone area (Vastu Draw COUNTABLE).
  const COUNTABLE = ["Balcony", "Verandah", "Terrace", "Courtyard", "Stairs", "Shaft", "Lift", "Garage", "Open area"];

  // Vastu Draw defaults: leaveOut true = NOT counted. Anything not listed here is counted.
  const DEFAULT_LEAVE_OUT = { Balcony: true, Terrace: true, "Open area": true, Garage: true, Verandah: true };

  // Is a face left out (not counted)? leaveOut is an object of { typeName: true }.
  function leftOut(name, leaveOut) {
    if (name === "Hole") return true;          // a closed loop the user marked as a hole is never counted (audit A2 M3)
    return !!(leaveOut || DEFAULT_LEAVE_OUT)[name];
  }
  // Weight of one face: 0 when left out, otherwise 1. (Vastu Draw's -1 for a space left out
  // inside a counted room is kept for the nested case: f.within is set by the caller when used.)
  function weight(f, skip) {
    const around = f.within && !skip(f.within);
    return skip(f) ? (around ? -1 : 0) : around ? 0 : 1;
  }

  // Centre of gravity of faces. Each face: { area, centre:{x,y}, name, within? }.
  // skip(face) returns true when the face is left out. Returns null when nothing counts.
  function gravity(faces, skip) {
    skip = skip || (() => false);
    let A = 0, x = 0, y = 0;
    for (const f of faces) {
      const a = f.area * weight(f, skip);
      A += a; x += f.centre.x * a; y += f.centre.y * a;
    }
    return A > EPS ? { x: x / A, y: y / A, area: A } : null;
  }

  // Did the centre move? Same rule as Vastu Draw (tolerance default 0.05 of a unit, scaled by the caller).
  function centreMoved(a, b, tol) {
    tol = tol === undefined ? 0.05 : tol;
    if (!a || !b) return !!a !== !!b;
    return Math.hypot(a.x - b.x, a.y - b.y) > tol;
  }

  // Centre tolerance in plan units. With the scale set: Vastu Draw's perFt * 0.05 (0.05 ft).
  // Without the scale: 0.25 percent of the plan's diagonal.
  function centreTolerance(perFt, diagonal) {
    if (perFt) return perFt * 0.05;
    return 0.0025 * diagonal;
  }

  // A real length typed by the user (audit A2): 15, 15.5, 15'2, 15'2 1/2, 15 ft, 6 in, 6", 15 1/2.
  // Anything else is NaN, so the caller shows a message instead of guessing.
  function parseFeet(t) {
    const s = String(t).trim().toLowerCase().replace(/\s+/g, " ");
    let m = s.match(/^(\d+(?:\.\d+)?)\s*(?:'|ft|feet)\s*(?:(\d+(?:\.\d+)?)(?:\s(\d+)\/(\d+))?\s*(?:"|in|inch|inches)?)?$/);
    if (m) {
      const inch = m[2] ? +m[2] : 0;
      const frac = m[3] ? (+m[4] ? +m[3] / +m[4] : NaN) : 0;
      if (inch >= 12 || frac >= 12) return NaN;           // 15'14 is not a length: refuse (audit A3)
      return +m[1] + (inch + frac) / 12;
    }
    m = s.match(/^(\d+(?:\.\d+)?)\s*(?:in|inch|inches|")$/);
    if (m) return +m[1] / 12;
    m = s.match(/^(\d+) (\d+)\/(\d+)$/);
    if (m) return +m[2] && +m[3] ? +m[1] + +m[2] / +m[3] : NaN;
    if (/^\d+(\.\d+)?$/.test(s)) return +s;
    return NaN;
  }

  const api = { COUNTABLE, DEFAULT_LEAVE_OUT, leftOut, weight, gravity, centreMoved, centreTolerance, parseFeet };
  if (typeof module !== "undefined") module.exports = api;
  root.SUMV_AREA = api;
})(typeof window !== "undefined" ? window : globalThis);

```

### sumeet-vastu/geometry.js (4229 characters; first 4500 shown)
```
/* Project SUMV, version 0.2.12. Change ID: SUMV-0.1.1-geometry. Date 2026-12-17.
   Purpose: exact polygon maths. Area per zone = plan polygon clipped by the zone's wedge
   (Sutherland-Hodgman, convex clip). No pixel counting. Angles: degrees clockwise from north. */
(function (root) {
  function area(poly) {
    let s = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      s += a.x * b.y - b.x * a.y;
    }
    return Math.abs(s) / 2;
  }
  function centroid(poly) {
    let a = 0, cx = 0, cy = 0;
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length];
      const f = p.x * q.y - q.x * p.y;
      a += f; cx += (p.x + q.x) * f; cy += (p.y + q.y) * f;
    }
    if (Math.abs(a) < 1e-12) { // degenerate: average of points
      return { x: poly.reduce((s, p) => s + p.x, 0) / poly.length, y: poly.reduce((s, p) => s + p.y, 0) / poly.length };
    }
    return { x: cx / (3 * a), y: cy / (3 * a) };
  }
  // Keep the part of polygon `subject` on the inside of the directed edge a->b (left side).
  function clipHalfPlane(subject, a, b) {
    const out = [];
    const side = p => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
    for (let i = 0; i < subject.length; i++) {
      const cur = subject[i], prev = subject[(i + subject.length - 1) % subject.length];
      const sc = side(cur), sp = side(prev);
      if (sc >= 0) {
        if (sp < 0) out.push(intersect(prev, cur, a, b));
        out.push(cur);
      } else if (sp >= 0) {
        out.push(intersect(prev, cur, a, b));
      }
    }
    return out;
  }
  function intersect(p, q, a, b) {
    const d1 = { x: q.x - p.x, y: q.y - p.y }, d2 = { x: b.x - a.x, y: b.y - a.y };
    const den = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(den) < 1e-12) return p;
    const t = ((a.x - p.x) * d2.y - (a.y - p.y) * d2.x) / den;
    return { x: p.x + t * d1.x, y: p.y + t * d1.y };
  }
  // Wedge = convex polygon: centre, then points on the two bounding rays far away.
  // Angles in degrees clockwise from north. `from` to `to` must span less than 180 degrees.
  function wedge(centre, fromDeg, toDeg, R) {
    const pt = a => {
      const r = a * Math.PI / 180;
      return { x: centre.x + R * Math.sin(r), y: centre.y - R * Math.cos(r) };
    };
    // Add a middle point so the far edge is a clean polygon edge
    return [centre, pt(fromDeg), pt((fromDeg + toDeg) / 2), pt(toDeg)];
  }
  // Clip a polygon by a CONVEX polygon (counter-clockwise or clockwise, handled by orientation).
  function clipByConvex(subject, clip) {
    let out = subject;
    const sign = signedArea(clip) >= 0 ? 1 : -1;
    for (let i = 0; i < clip.length && out.length; i++) {
      const a = clip[i], b = clip[(i + 1) % clip.length];
      // keep the side that is inside: for CCW (sign=+1) inside is left; for CW invert
      out = sign > 0 ? clipHalfPlane(out, a, b) : clipHalfPlane(out, b, a);
    }
    return out;
  }
  function signedArea(poly) {
    let s = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      s += a.x * b.y - b.x * a.y;
    }
    return s / 2;
  }
  // Area and polygon of the plan inside each zone. `rot` = layer rotation in degrees (added to bearings).
  function zoneRegions(plan, centre, zones, rot, R) {
    R = R || 1e6;
    return zones.map(z => {
      const half = z.width / 2;
      const w = wedge(centre, z.centre + rot - half, z.centre + rot + half, R);
      const poly = clipByConvex(plan, w);
      return { name: z.name, area: area(poly), poly };
    });
  }
  // Intersection of two regions (both polygons): plan ∩ wedge16 ∩ wedge12 kept as polygons.
  function intersectPolys(polyA, polyB) {
    // Both are polygons; intersection via clipping A by convex-ish B is only exact if B is convex.
    // Callers pass B as a wedge (convex) or as a region clipped from the plan (may be concave).
    return clipByConvex(polyA, polyB);
  }
  const api = { area, centroid, clipByConvex, wedge, zoneRegions, intersectPolys, signedArea };
  if (typeof module !== "undefined") module.exports = api;
  root.SUMV_GEO = api;
})(typeof window !== "undefined" ? window : globalThis);

```

### sumeet-vastu/rooms.js (11166 characters; first 4500 shown)
```
/* Project SUMV, version 0.2.12. Change ID: SUMV-0.2.11-rooms. Date 2026-12-17.
   Purpose: EXACT room polygons from the walls. Walls are a planar graph: segments are split where
   they cross or touch, then every bounded face of the graph is a room. Areas are exact polygon areas
   (shoelace), not grid cells (audit A1 M3). Pure logic, tested in node (rooms.test.js).
   Limit: a wall island inside a room is its own loop; the room keeps its outer outline (gross area),
   and the Vastu Draw "inside a room" rule is applied by area.js weights. */
(function (root) {
  const EPS = 1e-7, SNAP = 1e-3;

  const key = p => Math.round(p.x / SNAP) + "," + Math.round(p.y / SNAP);

  // Split every wall where another wall touches or crosses it.
  function splitSegments(walls) {
    const segs = walls.map(w => [{ x: w.a.x, y: w.a.y }, { x: w.b.x, y: w.b.y }]).filter(s => Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y) > EPS);
    const out = [];
    segs.forEach((s, i) => {
      const ts = [0, 1];
      const [a, b] = s, dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy;
      segs.forEach((o, j) => {
        if (i === j) return;
        const [c, d] = o;
        // endpoints of the other wall lying on this wall
        [c, d].forEach(q => {
          const t = ((q.x - a.x) * dx + (q.y - a.y) * dy) / L2;
          const px = a.x + t * dx, py = a.y + t * dy;
          if (t > EPS && t < 1 - EPS && Math.hypot(q.x - px, q.y - py) < SNAP) ts.push(t);
        });
        // proper crossing of the two segments
        const ex = d.x - c.x, ey = d.y - c.y, den = dx * ey - dy * ex;
        if (Math.abs(den) > EPS) {
          const t = ((c.x - a.x) * ey - (c.y - a.y) * ex) / den;
          const u = ((c.x - a.x) * dy - (c.y - a.y) * dx) / den;
          if (t > EPS && t < 1 - EPS && u > EPS && u < 1 - EPS) ts.push(t);
        }
      });
      ts.sort((p, q) => p - q);
      for (let k = 0; k + 1 < ts.length; k++) {
        if (ts[k + 1] - ts[k] < EPS) continue;
        out.push([{ x: a.x + ts[k] * dx, y: a.y + ts[k] * dy }, { x: a.x + ts[k + 1] * dx, y: a.y + ts[k + 1] * dy }]);
      }
    });
    return out;
  }

  // Planar graph: nodes merged by key, edges unique. Returns { pts, nbr } with neighbours sorted by angle.
  function graph(segs) {
    const pts = [];
    // a point joins an existing node when it is within SNAP by distance (grid-independent, audit A3)
    const id = p => {
      for (let i = 0; i < pts.length; i++) if (Math.hypot(pts[i].x - p.x, pts[i].y - p.y) <= SNAP) return i;
      pts.push({ x: p.x, y: p.y }); return pts.length - 1;
    };
    const nbr = [];
    const edge = new Set();
    segs.forEach(([p, q]) => {
      const u = id(p), v = id(q);
      if (u === v) return;
      const k1 = u + ">" + v, k2 = v + ">" + u;
      if (edge.has(k1) || edge.has(k2)) return;
      edge.add(k1);
      (nbr[u] = nbr[u] || []).push(v);
      (nbr[v] = nbr[v] || []).push(u);
    });
    for (let i = 0; i < pts.length; i++) {
      nbr[i] = (nbr[i] || []).sort((a, b) => Math.atan2(pts[a].y - pts[i].y, pts[a].x - pts[i].x) - Math.atan2(pts[b].y - pts[i].y, pts[b].x - pts[i].x));
    }
    return { pts, nbr };
  }

  // Area centroid of a polygon (Vastu Draw engine.js centroid: signed-area formula), not the vertex mean (audit A2 M1).
  function centroid(poly) {
    let a = 0, cx = 0, cy = 0;
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], f = p.x * q.y - q.x * p.y;
      a += f; cx += (p.x + q.x) * f; cy += (p.y + q.y) * f;
    }
    if (Math.abs(a) < 1e-12) return { x: poly.reduce((s, p) => s + p.x, 0) / poly.length, y: poly.reduce((s, p) => s + p.y, 0) / poly.length };
    return { x: cx / (3 * a), y: cy / (3 * a) };
  }
  // Pull wall ends that lie within tol of each other onto one point. Used for walls read from a picture
  // (pixel precision), so that a closed room in the picture is a closed room here. Hand-drawn walls are not snapped
  // by this (their gaps are real gaps, audit A2 M2).
  function snapEnds(walls, tol) {
    const ends = [];
    walls.forEach((w, i) => ["a", "b"].forEach(k => ends.push({ i, k, p: w[k] })));
    const done = new Set(), joined = new Set();
    const out = walls.map(w => ({ ...w, a: { ...w.a }, b: { ...w.b } }));
    ends.forEach((e, n) => {
      if (done.has(n)) return;
      const cluster = [e];
      ends.forEach((f, m) => { if (m !== n && !done.has(m) && Math.hypot(f.p.x - e.p.x, f.p.y - e.p.y) <= tol) cluster.push(f); });
      cons
```

### sumeet-vastu/detect.js (3252 characters; first 4500 shown)
```
/* Project SUMV, version 0.2.12. Change ID: SUMV-0.1.3-detect. Date 2026-12-17.
   Purpose: find WALLS in a plan image. A wall is a long run of dark pixels, horizontal or vertical.
   Runs on the same row/column are merged into one segment. Pure function on pixel data, so it can be
   unit-tested in node. Coordinates returned are in IMAGE pixels. Own implementation (no code copied). */
(function (root) {
  // gray: Uint8Array of length w*h, 1 = dark (a line pixel), 0 = light.
  function darkMask(rgba, w, h, threshold) {
    const m = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const g = (rgba[i * 4] + rgba[i * 4 + 1] + rgba[i * 4 + 2]) / 3;
      m[i] = g < (threshold || 110) ? 1 : 0;
    }
    return m;
  }
  // Runs of 1s along lines. minRun = shortest run that counts as a wall (pixels).
  function runs(mask, w, h, minRun, horizontal) {
    const out = [];
    const lines = horizontal ? h : w, len = horizontal ? w : h;
    for (let l = 0; l < lines; l++) {
      let start = -1;
      for (let p = 0; p <= len; p++) {
        const on = p < len && (horizontal ? mask[l * w + p] : mask[p * w + l]) === 1;
        if (on && start < 0) start = p;
        if (!on && start >= 0) {
          if (p - start >= minRun) out.push({ line: l, a: start, b: p - 1 });
          start = -1;
        }
      }
    }
    return out;
  }
  // Merge runs on adjacent lines (within 2 pixels) that overlap in position into one segment.
  function merge(rs, horizontal) {
    rs.sort((x, y) => x.line - y.line || x.a - y.a);
    const segs = [];
    const open = [];
    let lastLine = -10;
    for (const r of rs) {
      if (r.line - lastLine > 2) { open.length = 0; }
      const hit = open.find(s => r.a <= s.b + 2 && r.b >= s.a - 2 && r.line - s.endLine <= 2);
      if (hit) { hit.a = Math.min(hit.a, r.a); hit.b = Math.max(hit.b, r.b); hit.endLine = r.line; hit.sumLine += r.line; hit.n++; }
      else { const s = { a: r.a, b: r.b, start: r.line, endLine: r.line, sumLine: r.line, n: 1 }; segs.push(s); open.push(s); }
      lastLine = r.line;
    }
    return segs.map(s => {
      const c = Math.round(s.sumLine / s.n);
      return horizontal ? { x1: s.a, y1: c, x2: s.b, y2: c } : { x1: c, y1: s.a, x2: c, y2: s.b };
    });
  }
  // Main entry. Returns walls in image pixels and the bounding box of all walls.
  function detectWalls(rgba, w, h, opts) {
    const minFrac = (opts && opts.minFrac) || 0.12;
    const mask = darkMask(rgba, w, h, opts && opts.threshold);
    const minH = Math.max(8, Math.round(w * minFrac)), minV = Math.max(8, Math.round(h * minFrac));
    const hs = merge(runs(mask, w, h, minH, true), true);
    const vs = merge(runs(mask, w, h, minV, false), false);
    const walls = hs.concat(vs);
    if (!walls.length) return { walls: [], box: null };
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    walls.forEach(s => { x0 = Math.min(x0, s.x1); y0 = Math.min(y0, s.y1); x1 = Math.max(x1, s.x2); y1 = Math.max(y1, s.y2); });
    return { walls, box: { x0, y0, x1, y1 } };
  }
  const api = { darkMask, runs, merge, detectWalls };
  if (typeof module !== "undefined") module.exports = api;
  root.SUMV_DETECT = api;
})(typeof window !== "undefined" ? window : globalThis);

```

### sumeet-vastu/app.js (67681 characters; first 4500 shown)
```
/* Project SUMV, version 0.2.12. Change ID: SUMV-0.2.0-app. Date 2026-12-17.
   Purpose: ONE SCREEN, five steps in a bottom sheet, map always pinned.
   1 Add plan (image, photo or PDF page) with remove/replace and start over.
   2 Trace walls with a finger (Trace / Move end / Erase, Undo), suggested walls, confirm.
   3 Rooms (cells from the walls, types), bathrooms, stairs.
   4 Balcony and verandah (optional; count in zone area is OFF by default).
   5 Chakras and results: 16-zone, 12-zone, common area, element ring, bar charts.
   Everything auto-saves to localStorage. North is fixed UP. Objects are a later release. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const KEY = "sumv.state.v020";
  const R_BIG = 1e5;
  const ROOM_TYPES = ["Living", "Bedroom", "Kitchen", "Dining", "Study", "Pooja", "Store", "Other"];
  const $ = id => document.getElementById(id);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const blank = () => ({
    step: 1, done: { 1: false, 2: false, 3: false, 4: false, 5: false },
    img: null, imgNote: "", walls: [], wallsOk: false,
    rooms: {}, roomsOk: false, bathsOk: false, stairs: [], stairsOk: false,
    outdoor: [], outdoorOk: false,
    leaveOut: Object.assign({}, SUMV_AREA.DEFAULT_LEAVE_OUT), centreOk: false, centreSig: "", lastCentre: null, centreNote: "",
    perFt: null, measured: false, imgVisitOnly: false, selArea: null, openIntended: false, holes: {}, rotDeg: 0, scaleMode: false, scalePts: [], manualCentre: null,
    sel: null, sub: "3a", rot: { map: 0, c16: 0, c12: 0 }, layer: "map", centre: null,
    show: { c16: false, c12: false, common: false, padas: false }
  });
  let S = blank();
  let history = [];          // undo stack of JSON snapshots (per session, not saved: it is lost on reload, F3)
  let reloadedUndo = false;  // true after a reload that had saved work: the undo said to be gone is then shown (F3)
  // The selection is kept only within the step and sub-step it was made in (B8: cleared on a step change).
  const selCtxNow = () => S.step + "/" + (S.sub || "");
  function setSel(v) { S.selArea = v; S.selCtx = selCtxNow(); }
  let pdfDoc = null, pdfLib = null, pdfFile = null;

  // ---------- persistence ----------
  // ---------- persistence: the ONLY place that calls localStorage.setItem (see the structural test) ----------
  // Returns true when the work is stored; false when the browser refused (storage full, private mode...).
  // A visit-only image is kept in memory and left out of storage on purpose; that still counts as saved.
  const SAVE_FAIL = "Could not save on this phone: storage is full, so your work is only in this tab. Finish, or start over later with less storage in use.";
  let saveOk = true;
  let saveTimer = null;
  function save() {
    // The picture is kept out of the payload: only its size and name go in (audit A2 M5).
    const { img, ...rest } = S;
    const copy = JSON.parse(JSON.stringify(rest));
    copy.img = img && !S.imgVisitOnly ? { w: img.w, h: img.h, name: img.name, f: img.f, id: img.id } : null;
    copy.imgVisitLost = img && S.imgVisitOnly ? { name: img.name } : null;   // said again on the next visit
    let ok = true;
    try { localStorage.setItem(KEY, JSON.stringify(copy)); }
    catch (e) { ok = false; }
    saveOk = ok;
    const banner = document.getElementById("save-banner");
    if (banner) { banner.textContent = ok ? "" : SAVE_FAIL; banner.hidden = ok; }
    return ok;
  }
  // Every success message after a state change goes through here: it shows the text only when the save worked.
  function sayAfterSave(el, okText) {
    const ok = save();
    if (el) el.textContent = ok ? okText : SAVE_FAIL;
    return ok;
  }
  function load() {
    try {
      const t = localStorage.getItem(KEY);
      if (t) { S = Object.assign(blank(), JSON.parse(t)); reloadedUndo = SUMV_INVALIDATE.describeTrigger(S, "start-over").asks; }   // undo is not saved (F3)
    } catch (e) { S = blank(); }
  }
  // IndexedDB keeps the picture (a 3 to 8 MB photo does not fit in localStorage). Walls and progress stay in localStorage.
  const IDB_NAME = "sumv", IDB_STORE = "kv", IMG_KEY = "plan-image";
  function idbOpen() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(IDB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(IDB_STORE);
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function idbPut(value) {
    const db = await idbOpen()
```


## HOW TO REPLY (exactly this format, one reply)
Line 1: PROMPT ID: S03-DEEPSEEK
Line 2: AI: DeepSeek | Model/version you are | Issue time copied: 2026-12-18 05:40 UTC | Your time: <UTC, AI-stated, unverified>
A. VERDICT: ten lines at most.
B. FINDINGS table. Columns: Finding ID (S03-DEEPSEEK-F01, F02, ...), UTC time, Product, File path (and raw link), Line, VERIFIED or GUESS, Severity (Critical / Major / Minor), What is wrong in plain words, Suggested fix (one line; a patch as text is welcome).
C. CLEARED: the calls or files you checked and found safe, with the reason (so we do not re-check them).
D. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. The rest is Minor.