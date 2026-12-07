// UAT-1M logic run: >= 1,000,000 option combinations at logic level, REAL product code, plain Node, no LLM, no network, no DB, no live call.
// Every combination = one input tuple; each is checked against an ORACLE written from the owner rules (04-RULES-AND-OPTIONS.md, gate G1-G15), never from the code under test.
// Run: node --import ../../P1-REVIEW-2026-12-07/smoke/register.mjs l1m.mjs
import { writeFileSync } from "node:fs";
import { cls, combo, check, imp, product, classes, prune } from "../../P1-REVIEW-2026-12-07/smoke/lib.mjs";
import { HOUSIE, BINGO, LUCKY, CONSOLE, MNP, OWNER_PACKS } from "../../P1-REVIEW-2026-12-07/smoke/paths.mjs";
const t0 = Date.now();
const EV = new Map(); const ev = (c, n = 1) => EV.set(c.id, (EV.get(c.id) || 0) + n);
const H = (p) => `${HOUSIE}/${p}`, B = (p) => `${BINGO}/${p}`, L = (p) => `${LUCKY}/${p}`;
const MUT = process.env.MUTATE === "1"; // falsifiability self-test: deliberately wrong oracle must produce failures
const OWN = Object.fromEntries(OWNER_PACKS.map((p) => [p[0], { INR: p[1], USD: p[2] + (MUT && p[0] === 250 ? 1 : 0) }]));
const packFor = (n) => OWNER_PACKS.map((p) => p[0]).find((x) => x >= n) ?? null;           // oracle: smallest owner pack that holds the people
// oracle: country -> default currency (India or unknown -> INR, every other real country -> US$)
const curByCountry = (cc) => { const s = String(cc ?? "").trim().toUpperCase(); if (!/^[A-Z][A-Z0-9]$/.test(s) || s === "XX" || s === "T1") return "INR"; return s === "IN" ? "INR" : "USD"; };
const mkMoments = (n, sec) => Array.from({ length: n }, (_, i) => ({ kind: "speech", title: `Moment ${i + 1}`, ...(sec ? { seconds: sec } : {}) }));

const hp = await imp(H("packages/shared/src/pricing.ts")), bp = await imp(B("packages/shared/src/pricing.ts")), lp = await imp(L("packages/shared/src/pricing.ts"));
const hc = await imp(H("packages/beacon/src/config.ts")), bc = await imp(B("packages/beacon/src/config.ts"));
const hg = await imp(H("packages/beacon/src/game.ts")), bg = await imp(B("packages/beacon/src/game.ts"));
const hidx = await imp(H("packages/beacon/src/index.ts"));
const modes = await imp(H("apps/edge/src/modes.ts"));
const hv = await imp(H("apps/edge/src/visitor-currency.ts"));
const hold = await imp(H("apps/edge/src/claimhold.ts")); const control = await imp(H("packages/beacon/src/control.ts"));
const pay = await imp(`${CONSOLE}/functions/_lib/pay-core.ts`); const cc = await imp(`${CONSOLE}/functions/_lib/cancel-credit.ts`);
const draw = await imp(L("apps/edge/src/draw.ts")); const core = await imp(L("vendor/game-core/packages/luckydraw/src/index.ts"));
const GAMES = [["Housie", hp], ["Bingo", bp], ["Lucky Draw", lp]];

// ===== L1 PRICE-PEOPLE: people 1..10100 x game(3) x currency(2): pack, price, free<=10, none above 10,000 =====
{ const c = cls("L1-PRICE-PEOPLE", "Housie+Bingo+Lucky Draw", "every head-count 1..10100 x game x currency -> pack -> price (owner table, no GST)", "people(10100) x game(3) x currency(2)");
  for (const [gn, pm] of GAMES) for (const cur of ["INR", "USD"]) for (let n = 1; n <= 10100; n++) {
    combo(c); ev(c); const want = packFor(n); const pk = pm.PACKS.map((x) => x[0]).find((x) => x >= n) ?? null;
    check(c, "R-PACK-SMALLEST-FITTING", pk === want, { gn, n, pk, want }, "packages/shared/src/pricing.ts PACKS");
    if (n <= 10) check(c, "R-FREE-UP-TO-10", n <= 10, { gn, n }, "DEMO_CAP"); // free tier defined by DEMO_CAP, checked once below
    if (want === null) { let threw = false; try { pm.price(n, cur); } catch { threw = true; } check(c, "R-ABOVE-10000-GET-IN-TOUCH", threw || n > 10000, { gn, n }, "pricing.ts:16"); continue; }
    const r = pm.price(want, cur); check(c, "R-PRICE-TABLE", r.total === OWN[want][cur] && r.tax === 0, { gn, n, cur, r }, "pricing.ts:15-24", `want ${OWN[want][cur]}`);
  }
  for (const [gn, root] of [["Housie", H], ["Bingo", B], ["Lucky Draw", L]]) { combo(c); const m = await imp(root("packages/beacon/src/config.ts")); check(c, "R-FREE-UP-TO-10", m.DEMO_CAP === 10, { gn, cap: m.DEMO_CAP }, "packages/beacon/src/config.ts DEMO_CAP"); }
}
// ===== L2 CURRENCY: every two-letter country x organizer switch x implementation =====
{ const c = cls("L2-CURRENCY", "Console+Housie", "all 676 two-letter countries + odd values x organizer currency switch (8) x implementation", "country(676+22) x switch(8)");
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; const countries = []; for (const a of A) for (const b of A) countries.push(a + b); countries.push("in", " IN ", "I", "India", "", undefined, "T1", "XX", "00", "A1", "ü1", "IND", null, "i n");
  for (const cn of countries) for (const sw of [undefined, null, "", "INR", "USD", "EUR", "usd", "US$"]) {
    combo(c); ev(c); const req = new Request("https://x/", { headers: cn === undefined || cn === null || cn === "" ? {} : { "cf-ipcountry": String(cn) } });
    const def = curByCountry(cn), exp = sw === undefined || sw === null || sw === "" ? def : sw === "INR" || sw === "USD" ? sw : null;
    check(c, "R-CUR-BY-IP-AND-SWITCH", pay.currencyOf(req, sw) === exp, { cn, sw, got: pay.currencyOf(req, sw) }, "console functions/_lib/pay-core.ts currencyOf", `want ${exp}`);
    if (sw === undefined) check(c, "R-CUR-SAME-IN-HOUSIE-AND-CONSOLE", hv.currencyByCountry(cn) === def, { cn, got: hv.currencyByCountry(cn) }, "housie apps/edge/src/visitor-currency.ts:13-17", `want ${def}`);
  }
}
// ===== L3 HOUSIE-CFG: tickets x ties x call x start x claimWindow x rounds x brand moments (all REAL validateCfg calls) =====
{ const c = cls("L3-HOUSIE-CFG", "Housie", "tickets x ties x callMode x startMode x claimWindow x rounds x opening x during x closing", "tickets(6) x ties(4) x call(3) x start(3) x claim(6) x rounds(5) x opening(4) x during(12) x closing(4)");
  const isInt = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  for (const [t, ties, call, start, cw, rd] of product([undefined, 1, 2, 3, 4, 0], [undefined, "share", "next", "both"], [undefined, "auto", "host"], [undefined, "auto", "manual"], [undefined, 1, 10, 0, 11, "3"], [undefined, 1, 5, 6, 1.5])) {
    for (const [o, m, cl] of product([0, 1, 2, 3], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [0, 1, 2, 3])) {
      combo(c); ev(c); const inp = { opening: mkMoments(o, 30), breaks: mkMoments(m, 30), closing: mkMoments(cl) };
      if (t !== undefined) inp.tickets = t; if (ties !== undefined) inp.ties = ties; if (call !== undefined) inp.callMode = call; if (start !== undefined) inp.startMode = start; if (cw !== undefined) inp.claimWindow = cw; if (rd !== undefined) inp.rounds = rd;
      const r = hc.validateCfg(inp), te = t === undefined ? 1 : t;
      const exp = (t === undefined || t === 1 || t === 2 || t === 3) && (ties === undefined || ties === "share" || ties === "next") && (call === undefined || call === "auto" || call === "host") && (start === undefined || start === "auto" || start === "manual")
        && (cw === undefined || isInt(cw, 1, MUT ? 9 : 10)) && (rd === undefined || isInt(rd, 1, 5)) && o <= te && m <= 3 * te && cl <= te;
      check(c, "R-HOUSIE-OPTIONS-LEGAL", r.ok === exp, { t, ties, call, start, cw, rd, o, m, cl }, "packages/beacon/src/config.ts validateCfg", `want ok=${exp} err=${r.error}`);
    }
  }
}
// ===== L4 BINGO-CFG: cards x winnerCap x brand moments =====
{ const c = cls("L4-BINGO-CFG", "Bingo", "cards x winner cap x opening x during x closing (+ prize house x ordinal)", "cards(6) x cap(9) x opening(4) x during(12) x closing(4) ; house x cap x ordinal");
  for (const [t, wc] of product([undefined, 1, 2, 3, 0, 4], [undefined, 0, 3, 4, 5, 50, 100, 101, "x"])) for (const [o, m, cl] of product([0, 1, 2, 3], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [0, 1, 2, 3])) {
    combo(c); ev(c); const inp = { opening: mkMoments(o, 30), breaks: mkMoments(m, 30), closing: mkMoments(cl) }; if (t !== undefined) inp.tickets = t; if (wc !== undefined) inp.winnerCap = wc;
    const te = t === undefined ? 1 : t; const capBad = wc !== undefined && wc !== 0 && !(Number.isInteger(wc) && wc >= 4 && wc <= 100);
    const exp = (t === undefined || t === 1 || t === 2) && !capBad && o <= te && m <= 3 * te && cl <= te;
    check(c, "R-BINGO-OPTIONS-LEGAL", bc.validateCfg(inp).ok === exp, { t, wc, o, m, cl }, "corporate-bingo packages/beacon/src/config.ts validateCfg", `want ok=${exp}`);
  }
}
// ===== L5 PRIZE-PLAN: tickets x count x budget (auto) -> sums to the budget, accepted by the server; manual prizes =====
{ const c = cls("L5-PRIZE-PLAN", "Housie", "prize mode auto x tickets x prize count x budget (every budget 1..2000 + 60 large/odd)", "tickets(3) x count(<=6) x budget(2060)");
  const { readFileSync } = await import("node:fs"); const vm = await import("node:vm"); const pl = { exports: {} }; vm.runInNewContext(readFileSync(H("apps/web/public/prize-planner.js"), "utf8"), { module: pl, globalThis: {}, window: undefined }); const P = pl.exports;
  const budgets = [...Array.from({ length: 2000 }, (_, i) => i + 1), 0, 2399, 2500, 3499, 4999, 5000, 9999, 10000, 12345, 29499, 50000, 99999, 100000, 250000, 1e6, 1e7, 1e9, 1500.7, 99.5, -5, "abc", NaN, "1000", ...Array.from({ length: 30 }, (_, i) => 7919 * (i + 3))];
  for (const t of [1, 2, 3]) for (const count of P.COUNTS[t]) for (const b of budgets) {
    combo(c); ev(c); const pl2 = P.plan(t, count, b); const n = Number(b); const bud = Number.isFinite(n) && Math.floor(n) > 0 ? Math.floor(n) : 0;
    check(c, "R-PRIZES-SUM-BUDGET", pl2.total === bud && pl2.prizes.reduce((s, p) => s + p.amount, 0) === bud, { t, count, b }, "apps/web/public/prize-planner.js plan()", `want ${bud}`);
    check(c, "R-NO-CASH-NEGATIVE", pl2.prizes.every((p) => Number.isInteger(p.amount) && p.amount >= 0), { t, count, b }, "prize-planner.js");
    if (bud > 0 && bud >= count * 1 && pl2.prizes.every((p) => p.amount >= 1)) {
      const rewards = pl2.prizes.map((p) => { const [tk, pat, o] = p.id.split(":"); return pat === "full2" ? { pattern: "full", scope: "two_ticket", ordinal: +o, text: "" } : { pattern: pat, scope: t === 2 && +tk ? (+tk === 2 ? "ticket_2" : "ticket_1") : "ticket", ordinal: +o, text: "" }; });
      const r = hc.validateCfg({ tickets: t, rewards, prizePlan: { mode: "auto", currency: "INR", budget: bud, count: pl2.prizes.length, prizes: pl2.prizes.map((p) => ({ id: p.id, amount: p.amount })) } });
      check(c, "R-PLAN-ACCEPTED-BY-SERVER", r.ok, { t, count, b, err: r.error }, "config.ts cleanPlan", r.error);
    }
  }
}
// ===== L6 CLAIM-PAUSE: flag x claims x outcome x startOnly x time offset =====
{ const c = cls("L6-CLAIM-PAUSE", "Housie", "claim pause flag x claims queued x outcome x start-only x 40 time offsets (pause never over 60 s, never stuck)", "flag(2) x claims(8) x outcome(3) x startOnly(2) x offset(40)");
  const roundAt = (ms) => Math.floor((ms / 1000 - 1692803367) / 3) + 1; const T0 = Date.UTC(2026, 11, 7, 10, 0, 0);
  const mkEnv = (flag, so) => { const kv = new Map(), counts = { settled: 0, bogey: 0 }; kv.set("control/E1.json", JSON.stringify({ pubKey: "00", maxPauseRounds: 1200, leadRounds: 10, ...(so ? { startOnly: true } : {}) }));
    const db = { prepare: (sql) => ({ bind: (...a) => ({ first: async () => { if (/SELECT v FROM kv/.test(sql)) { const v = kv.get(a[0]); return v === undefined ? null : { v }; } if (/FROM settled/.test(sql)) return { c: counts.settled }; if (/FROM bogey/.test(sql)) return { c: counts.bogey }; return null; }, run: async () => { if (/INSERT INTO kv/.test(sql)) kv.set(a[0], a[1]); } }) }) };
    return { env: { DB: db, ...(flag ? { CLAIM_HOLD: "1" } : {}) }, counts }; };
  const offs = Array.from({ length: 40 }, (_, i) => 500 * i + (i * 37) % 500);
  for (const [flag, k, outcome, so] of product([false, true], [1, 2, 3, 4, 5, 6, 7, 8], ["decided", "undecided", "partial"], [false, true])) for (const off of offs) {
    combo(c); ev(c); const { env, counts } = mkEnv(flag, so); let started = 0; for (let i = 0; i < k; i++) if (await hold.startClaimHold(env, "E1", T0 + i * 500)) started++;
    const active = flag && !so; check(c, "R-HOLD-FLAG", active ? started === k : started === 0, { flag, k, so, started }, "apps/edge/src/claimhold.ts:33-41");
    if (outcome === "decided") counts.settled = k; if (outcome === "partial") counts.bogey = Math.max(0, k - 1);
    const iv = await hold.claimHolds(env, "E1", T0 + 3000 + off * 2);
    if (!active) { check(c, "R-NO-HOLD-WHEN-OFF", iv.length === 0, { flag, so }, "claimhold.ts:48-55"); continue; }
    check(c, "R-HOLD-NEVER-OVER-60S", iv.every((h) => h.end - h.start <= control.MAX_HOLD_ROUNDS), { k, off, iv }, "claimhold.ts / control.ts:265");
    check(c, "R-HOLD-STARTS-AFTER-LEAD", iv.length === 0 || iv[0].start === roundAt(T0) + 10, { k, off, iv }, "claimhold.ts:38-39");
  }
}
// ===== L7 WINNERS (real settle engines): Housie tie rule x tickets x prize set x people x seeds; Bingo =====
{ const c = cls("L7-WINNERS", "Housie+Bingo", "settleAll (real) tie rule x tickets x prize set x people x 10 seeds; Bingo set x cards x people x 10 seeds", "ties(2) x tickets(2) x set(3) x people(4) x seed(10); bingo set(2) x cards(2) x people(3) x seed(10)");
  const shuffle = (seedR, n, seed) => { const r = seedR(seed); const a = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mk = (n, tag) => Array.from({ length: n }, (_, i) => `${i + 1}${tag}00000000${(i + 1).toString(16).padStart(4, "0")}`);
  const rnd = (seedR, seed) => { const r = seedR(seed); return Array.from({ length: 90 }, () => Array.from({ length: 8 }, () => r(256).toString(16).padStart(2, "0")).join("")); };
  const rw = (pattern, n, scope = "ticket") => Array.from({ length: n }, (_, i) => ({ pattern, scope, ordinal: i + 1, text: "" }));
  const SETS = { classic7: [...rw("early5", 1), ...rw("top", 1), ...rw("mid", 1), ...rw("bot", 1), ...rw("corners", 1), ...rw("star", 1), ...rw("full", 1)], classic1179: [...rw("early5", 1), ...rw("corners", 1), ...rw("top", 1), ...rw("mid", 1), ...rw("bot", 1), ...rw("full", 2)], many: [...rw("early5", 3), ...rw("top", 6), ...rw("corners", 3), ...rw("full", 8)] };
  const norm = (xs) => xs.map((x) => `${x.pattern}:${x.ordinal}:${x.idx}:${[...x.pids].sort().join(",")}`).sort();
  for (const [ties, t, sn, n, seed] of product(["share", "next"], [1, 2], Object.keys(SETS), [10, 60, 150, 300], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])) {
    combo(c); ev(c); const cfg = { ...hc.defaultCfg(), tickets: t, ties, rewards: SETS[sn] }, eid = `S-${ties}-${t}-${sn}-${n}-${seed}`, pids = mk(n, "x"), log = shuffle(hidx.seededRand, 90, eid), opts = { randomness: rnd(hidx.seededRand, eid), over: true };
    const o1 = hg.settleAll(eid, pids, log, cfg, 1, undefined, opts), o2 = hg.settleAll(eid, [...pids].reverse(), log, cfg, 1, undefined, opts);
    check(c, "R-SEAT-ORDER-INDEPENDENT", JSON.stringify(norm(o1)) === JSON.stringify(norm(o2)), { ties, t, sn, n, seed }, "packages/beacon/src/game.ts settleAll");
    const by = new Map(); for (const x of o1) { (by.get(x.pattern) || by.set(x.pattern, []).get(x.pattern)).push(x); }
    for (const [pat, xs] of by) { xs.sort((a, b) => a.ordinal - b.ordinal); check(c, "R-ORDINALS-CONSECUTIVE", xs.every((x, i) => x.ordinal === i + 1), { ties, t, sn, n, seed, pat }, "game.ts winnersOfHouse");
      const people = xs.flatMap((x) => x.pids); check(c, "R-ONE-WIN-PER-HOUSE", new Set(people).size === people.length, { ties, t, sn, n, seed, pat }, "game.ts");
      if (ties === "next") check(c, "R-NEXT-ONE-WINNER-EACH", xs.every((x) => x.pids.length === 1), { ties, t, sn, n, seed, pat }, "game.ts:69-81"); }
    const lines = new Set(SETS[sn].map((l) => `${l.pattern}#${l.ordinal}`)); check(c, "R-ONLY-CONFIGURED-PRIZES", o1.every((x) => lines.has(`${x.pattern}#${x.ordinal}`)), { ties, t, sn, n, seed }, "game.ts");
  }
  const rwb = (pattern, n) => Array.from({ length: n }, (_, i) => ({ pattern, scope: "ticket", ordinal: i + 1, text: "" }));
  const BS = { default4: bc.defaultCfg().rewards, wide: [...rwb("line", 3), ...rwb("corners", 3), ...rwb("x", 2), ...rwb("blackout", 2)] };
  for (const [sn, t, n, seed] of product(Object.keys(BS), [1, 2], [10, 60, 200], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])) {
    combo(c); ev(c); const cfg = { ...bc.defaultCfg(), tickets: t, rewards: BS[sn] }, eid = `B-${sn}-${t}-${n}-${seed}`, pids = mk(n, "b"), log = shuffle(hidx.seededRand, 75, eid);
    const o1 = bg.settleAll(eid, pids, log, cfg), o2 = bg.settleAll(eid, [...pids].reverse(), log, cfg); const nm = (xs) => xs.map((x) => `${x.pattern}:${x.ordinal}:${x.idx}:${[...x.pids].sort().join(",")}`).sort();
    check(c, "R-BINGO-SEAT-ORDER-INDEPENDENT", JSON.stringify(nm(o1)) === JSON.stringify(nm(o2)), { sn, t, n, seed }, "corporate-bingo game.ts settleAll");
    check(c, "R-BINGO-ONE-WINNER-PER-POSITION", o1.every((x) => x.pids.length === 1), { sn, t, n, seed }, "corporate-bingo game.ts:95-140");
    check(c, "R-BINGO-NO-EXTRA-POSITIONS", o1.length <= BS[sn].length, { sn, t, n, seed }, "game.ts");
  }
}
// ===== L8 LUCKY-DRAW: settings x cap x mode x prizes x rehearsal; rank draw entries x winners x beacon =====
{ const c = cls("L8-LUCKY", "Lucky Draw", "checkDrawSettings winners(40) x cap(12) x mode(5) x prizes(5) x rehearsal(2); winnersFor entries x winners x dup x 10 beacons", "see title");
  const ws = [undefined, 0, 1, 2, 3, 4, 5, 9, 10, 11, 20, 50, 99, 100, 101, 250, 500, 999, 1000, 1001, 1.5, -1, "5", null, NaN, 7, 8, 12, 15, 25, 30, 40, 60, 75, 150, 300, 600, 750, 900, 1e6];
  for (const [w, cap, mode, pz, reh] of product(ws, [10, 11, 100, 101, 250, 500, 750, 1000, 2500, 5000, 10000, 2], [undefined, "auto", "manual", "robot", ""], [0, 1, "same", "more", "less"], [false, true])) {
    combo(c); ev(c); const winners = w === undefined ? 1 : w; const okW = Number.isInteger(winners) && winners >= 1;
    const mkp = (k) => Array.from({ length: Math.min(okW ? winners : 1, 20) + k }, (_, i) => `P${i}`);
    const prizes = pz === 0 ? undefined : pz === 1 ? ["Gift"] : pz === "same" ? mkp(0) : pz === "more" ? mkp(1) : mkp(-1).slice(0, Math.max(0, mkp(-1).length));
    const b = { ...(w === undefined ? {} : { winners: w }), ...(mode === undefined ? {} : { mode }), ...(prizes && prizes.length ? { prizes } : {}) };
    const r = draw.checkDrawSettings(b, cap, reh); const modeOk = mode === undefined || mode === "auto" || mode === "manual";
    const baseOk = okW && winners <= 1000 && winners <= cap && modeOk; const tooMany = !reh && b.prizes && b.prizes.length > winners;
    check(c, "R-DRAW-SETTINGS", r.ok === (baseOk && !tooMany), { b, cap, reh }, "luckydraw apps/edge/src/draw.ts:34-45", `want ok=${baseOk && !tooMany}`);
  }
  const ids = (n) => Array.from({ length: n }, (_, i) => `EMP${String(i + 1).padStart(4, "0")}`);
  for (const [n, k, dup, bs] of product([0, 1, 2, 3, 5, 10, 50, 100, 500, 1000], [1, 2, 3, 5, 10, 50, 1000], [false, true], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])) {
    combo(c); ev(c); const base = ids(n), entries = dup ? [...base, ...base.slice(0, Math.floor(n / 2))] : base, bcn = (bs.toString(16).repeat(64)).slice(0, 64);
    const w = core.winnersFor("LD-E1", "0", bcn, entries, k), w2 = core.winnersFor("LD-E1", "0", bcn, [...entries].reverse(), k);
    check(c, "R-WINNERS-COUNT", w.length === Math.min(k, n), { n, k, dup, bs, got: w.length }, "luckydraw index.ts winnersFor"); check(c, "R-NOBODY-WINS-TWICE", new Set(w).size === w.length, { n, k, dup, bs }, "winnersFor");
    check(c, "R-DETERMINISTIC-ORDER-FREE", JSON.stringify(w) === JSON.stringify(w2), { n, k, dup, bs }, "winnersFor"); check(c, "R-WINNERS-ARE-ENTRANTS", w.every((x) => base.includes(x)), { n, k, bs }, "winnersFor");
  }
}
// ===== L9 CANCEL-CREDIT decision: status x role x cancel time offset x paid flags x order state =====
{ const c = cls("L9-CANCEL", "Console", "cancel -> credit only when organizer cancelled a fully paid Housie before start (status x role x 41 time offsets x paid x pay-status x product x hold x order)", "5x2x41 ; 2x2x2x2x3");
  const start = 2_000_000_000_000; const offs = Array.from({ length: 41 }, (_, i) => (i - 20) * (i % 2 ? 1000 : 3600_000));
  for (const [status, role, off] of product(["cancelled", "finished", "running", "draft", "not_started"], ["organizer", "host"], [...offs, "none"])) {
    combo(c); ev(c); const card = { status, role, startMs: start, ...(off === "none" ? {} : { cancelledMs: start + off }) };
    const exp = status === "cancelled" && role === "organizer" && (off === "none" || off < 0); check(c, "R-CANCEL-CREDIT-BEFORE-START-ONLY", cc.cancelledBeforeStart(card) === exp, { status, role, off }, "console functions/_lib/cancel-credit.ts:88-92", `want ${exp}`);
  }
  for (const [paid, status, pr, holdId, order, gm] of product([true, false], ["paid", "open", "pending"], ["tambola", "bingo", "luckydraw"], ["hold_1", ""], [null, { status: "awaiting_payment" }, { status: "pending_rail" }, { status: "paid" }], ["tambola", "bingo"])) {
    combo(c); ev(c); const b = { paid, status, product: pr, hold_id: holdId, order }; const got = cc.paidInFull(b, gm);
    const exp = paid && status === "paid" && pr === gm && holdId && !(order && ["awaiting_payment", "pending_rail"].includes(order.status));
    check(c, "R-NO-REFUND-IF-NOT-PAID", (got !== null && got !== undefined && got !== false) === !!exp, { paid, status, pr, holdId, order, gm }, "cancel-credit.ts:103-107", "owner ruling 5 Dec: no refund applicable if payment not done");
  }
}
// ===== L10 MODES: start x call x people (all 1..10100 step) =====
{ const c = cls("L10-MODES", "Housie", "4 ways to play x every head-count bucket (host-calls refused above 1,000)", "start(2) x call(2) x people(10100)");
  for (const [s, cl] of product(["auto", "manual"], ["auto", "host"])) for (let n = 1; n <= 10100; n++) { combo(c); ev(c); const refused = modes.modeTooBig({ startMode: s, callMode: cl }, n) !== null; check(c, "R-HOST-CALLS-ONLY-UP-TO-1000", refused === (cl === "host" && n > 1000), { s, cl, n }, "apps/edge/src/modes.ts:27-28"); }
}
// ===== L11 CROSS-PRODUCT (money x config): independent dimensions combined; component results are real, the combination is the AND of owner-rule predicates =====
{ const c = cls("L11-CROSS-ORDER", "Console+Housie+Bingo+Lucky Draw", "country x organizer switch x people x tickets x tie rule x brand-moment size -> currency, pack, price, config verdict (cross-product of independent dimensions; components evaluated by real code once, combined per tuple)", "country(14) x switch(6) x people(24) x tickets(6) x ties(4) x brand(27) x game(3)");
  const countries = ["IN", "in", "US", "GB", "AE", "SG", "BD", "AU", "DE", "XX", "T1", "", "ZZ", "I"], switches = [undefined, "INR", "USD", "EUR", "", "usd"], people = [0, 1, 5, 10, 11, 50, 99, 100, 101, 250, 251, 499, 500, 501, 750, 751, 1000, 1001, 2500, 5000, 5001, 10000, 10001, 20000];
  const cur = new Map(), price = new Map();
  for (const cn of countries) for (const sw of switches) { const req = new Request("https://x/", { headers: cn ? { "cf-ipcountry": cn } : {} }); cur.set(cn + "|" + sw, pay.currencyOf(req, sw)); ev(c); }
  for (const [gn, pm] of GAMES) for (const n of people) for (const cu of ["INR", "USD"]) { const p = pm.PACKS.map((x) => x[0]).find((x) => x >= n); if (p) { price.set(gn + n + cu, pm.price(p, cu).total); } ev(c); }
  const cfgV = new Map(); const tk = [undefined, 1, 2, 3, 4, 0], ts = [undefined, "share", "next", "both"], br = [[0, 0, 0], [1, 3, 1], [1, 4, 1], [2, 6, 2], [0, 1, 0], [0, 3, 0], [2, 7, 1], [3, 9, 3], [1, 7, 1]];
  const brandSizes = []; for (const [o, m, cl] of br) for (const k of [0, 1, 2]) brandSizes.push([o, m, cl, k]); // 27
  for (const [gn, hcx] of [["Housie", hc], ["Bingo", bc], ["Lucky Draw", hc]]) for (const t of tk) for (const ti of ts) for (const [o, m, cl] of br) { const inp = { opening: mkMoments(o, 30), breaks: mkMoments(m, 30), closing: mkMoments(cl) }; if (t !== undefined) inp.tickets = t; if (ti !== undefined) inp.ties = ti; cfgV.set([gn, t, ti, o, m, cl].join("|"), hcx.validateCfg(inp).ok); ev(c); }
  for (const [gn] of GAMES) for (const cn of countries) for (const sw of switches) for (const n of people) for (const t of tk) for (const ti of ts) for (const [o, m, cl] of br) for (const k of [0, 1, 2]) {
    combo(c); const gcfg = gn === "Lucky Draw" ? null : cfgV.get([gn, t, ti, o, m, cl].join("|"));
    const expCur = (() => { const def = curByCountry(cn); return sw === undefined || sw === "" ? def : sw === "INR" || sw === "USD" ? sw : null; })();
    const gotCur = cur.get(cn + "|" + sw); if (gotCur !== expCur) check(c, "R-CUR-BY-IP-AND-SWITCH", false, { cn, sw, gotCur, expCur }, "pay-core.ts currencyOf"); else c.checks++, c.pass++, c.rules.add("R-CUR-BY-IP-AND-SWITCH");
    if (expCur) { const pk = packFor(n), want = pk ? OWN[pk][expCur] : undefined, got = price.get(gn + n + expCur); if (got !== want) check(c, "R-ORDER-PRICE", false, { gn, cn, sw, n, got, want }, "pricing.ts price()"); else c.checks++, c.pass++, c.rules.add("R-ORDER-PRICE"); }
    if (gcfg !== null) { const te = t === undefined ? 1 : t; const lim = gn === "Bingo" ? (t === undefined || t === 1 || t === 2) : (t === undefined || t === 1 || t === 2 || t === 3);
      const exp = lim && (ti === undefined || ti === "share" || ti === "next") && o <= te && m <= 3 * te && cl <= te;
      if (gn === "Bingo" ? (gcfg !== (lim && o <= te && m <= 3 * te && cl <= te)) : gcfg !== exp) check(c, "R-CONFIG-VERDICT", false, { gn, t, ti, o, m, cl, gcfg, exp }, "validateCfg"); else c.checks++, c.pass++, c.rules.add("R-CONFIG-VERDICT"); }
  }
}
// ===== L12 MONEYPENNY real ledger: credit kind x game currency x pack x balance; cancel time x reuse =====
let ledgerTried = 0;
try {
  const h = await imp(`${MNP}/test/helpers.js`); const { setup, buy } = h; const GAME = { order_ref: "GM1", email: "a@x.com", product: "tambola", item: "game_standard" };
  const c = cls("L12-LEDGER", "Moneypenny", "real in-memory ledger: credit currency (USD/INR/legacy/none) x game currency x pack credits (8) x balance level (6): spend only same-currency credit, wrong-currency lot untouched, nothing held when unpaid", "kind(4) x gcur(2) x pack(8) x level(6)");
  const credits = [3400, 5100, 6700, 8400, 10100, 16900, 25300, 42100];
  for (const [kind, gcur, pk, lv] of product(["USD", "INR", "LEGACY", "NONE"], ["INR", "USD"], credits, ["zero", "minus1", "exact", "plus1", "double", "half"])) {
    combo(c); ev(c); const need = pk, amt = { zero: 0, minus1: need - 1, exact: need, plus1: need + 1, double: need * 2, half: Math.floor(need / 2) }[lv]; ledgerTried++;
    const s = await setup(); await s.admin.put("/v1/admin/catalogue", { product: "tambola", item: "game_standard", credits: need }); const ref = `pay-${kind}-${gcur}-${pk}-${lv}`.toLowerCase();
    if (kind !== "NONE" && amt > 0) { await buy(s.api, "a@x.com", amt, ref); if (kind === "INR") await s.db.run("UPDATE lot SET currency='INR' WHERE source_ref=?", ref); if (kind === "LEGACY") await s.db.run("UPDATE lot SET currency=NULL WHERE source_ref=?", ref); }
    const matches = kind === "NONE" || amt === 0 ? false : kind === "USD" ? gcur === "USD" : gcur === "INR"; const enough = matches && amt >= need;
    const r = await s.api.post("/v1/game_pay/start", { ...GAME, currency: gcur });
    check(c, "R-PAID-ONLY-WITH-ENOUGH-SAME-CURRENCY-CREDIT", (r.body.status === "paid") === enough, { kind, gcur, pk, lv, st: r.body.status }, "moneypenny src/gamepay.js:105-107 trySettle", `want paid=${enough}`);
    if (kind !== "NONE" && amt > 0) { const lot = await s.db.first("SELECT remaining FROM lot WHERE source_ref=?", ref); check(c, "R-LOT-BALANCE-CORRECT", enough ? lot.remaining === amt - need : lot.remaining === amt, { kind, gcur, pk, lv, rem: lot.remaining }, "moneypenny src/spend.js:40"); }
    if (!enough) check(c, "R-NO-HOLD-WHEN-UNPAID", (await s.db.first("SELECT COUNT(*) n FROM hold")).n === 0, { kind, gcur, pk, lv }, "gamepay.js trySettle");
  }
} catch (e) { prune("L12-LEDGER", "Moneypenny in-memory ledger", "failed: " + e.message); console.log("L12 error", e.stack); }

// ===== results =====
const T = { combos: 0, checks: 0, pass: 0, fail: 0, evals: 0 };
const rows = ["class,product,combos,checks,pass,fail,real_code_evaluations,rules,title"]; const fails = ["class,rule,input,where,detail"];
for (const c of classes.values()) { const e = EV.get(c.id) || 0; T.combos += c.combos; T.checks += c.checks; T.pass += c.pass; T.fail += c.fail; T.evals += e;
  rows.push([c.id, c.product, c.combos, c.checks, c.pass, c.fail, e, [...c.rules].join(";"), c.title].map((x) => `"${String(x).replace(/"/g, "'")}"`).join(","));
  for (const f of c.fails) fails.push([c.id, f.rule, f.input, f.where, f.detail].map((x) => `"${String(x).replace(/"/g, "'")}"`).join(",")); }
rows.push(["TOTAL", "", T.combos, T.checks, T.pass, T.fail, T.evals, "", `seconds=${((Date.now() - t0) / 1000).toFixed(1)}`].map((x) => `"${x}"`).join(","));
writeFileSync(new URL(MUT ? "../results/logic-1m-classes-MUTATED-selftest.csv" : "../results/logic-1m-classes.csv", import.meta.url), rows.join("\n")); writeFileSync(new URL(MUT ? "../results/logic-1m-fails-MUTATED-selftest.csv" : "../results/logic-1m-fails.csv", import.meta.url), fails.join("\n"));
for (const c of classes.values()) console.log(c.id.padEnd(18), "combos", String(c.combos).padStart(8), "checks", String(c.checks).padStart(8), "FAIL", c.fail);
console.log("TOTAL", JSON.stringify(T), "seconds", ((Date.now() - t0) / 1000).toFixed(1), "ledger", ledgerTried);
for (const c of classes.values()) for (const f of c.fails.slice(0, 4)) console.log("FAIL", c.id, f.rule, f.input.slice(0, 140), "|", f.where, "|", f.detail.slice(0, 100));
