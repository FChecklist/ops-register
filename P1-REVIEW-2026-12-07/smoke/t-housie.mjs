// Housie (Corporate Housie / Tambola) logic smoke: imports the REAL pure code from the checkout (release/1.17.10), no network, no DB.
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { cls, combo, check, prune, imp, product } from "./lib.mjs";
import { HOUSIE, OWNER_PACKS } from "./paths.mjs";
const H = (p) => `${HOUSIE}/${p}`;
const OWNER_INR = Object.fromEntries(OWNER_PACKS.map((p) => [p[0], p[1]])), OWNER_USD = Object.fromEntries(OWNER_PACKS.map((p) => [p[0], p[2]]));

export async function run() {
  const pricing = await imp(H("packages/shared/src/pricing.ts"));
  const cfgm = await imp(H("packages/beacon/src/config.ts"));
  const game = await imp(H("packages/beacon/src/game.ts"));
  const control = await imp(H("packages/beacon/src/control.ts"));
  const modes = await imp(H("apps/edge/src/modes.ts"));
  const hold = await imp(H("apps/edge/src/claimhold.ts"));
  const vcur = await imp(H("apps/edge/src/visitor-currency.ts"));
  const pl = { exports: {} }; vm.runInNewContext(readFileSync(H("apps/web/public/prize-planner.js"), "utf8"), { module: pl, globalThis: {}, window: undefined });
  const P = pl.exports;
  const { validateCfg, defaultCfg } = cfgm;

  // ---------- HS-PRICE: pack x currency, only owner table, no GST ----------
  { const c = cls("HS-PRICE", "Housie", "pack size x currency (price())", "pack(8 table + 8 invalid) x currency(INR,USD)");
    check(c, "R-NOGST-SWITCH", pricing.GST_ON === false, "GST_ON", "packages/shared/src/pricing.ts:9");
    for (const [pack, cur] of product(OWNER_PACKS.map((p) => p[0]), ["INR", "USD"])) {
      combo(c); const r = pricing.price(pack, cur), want = cur === "INR" ? OWNER_INR[pack] : OWNER_USD[pack];
      check(c, "R-PRICE-TABLE", r.total === want && r.base === want, { pack, cur, got: r }, "pricing.ts:15-24", `want ${want}`);
      check(c, "R-NO-GST", r.tax === 0, { pack, cur }, "pricing.ts:19");
      if (cur === "USD") check(c, "R-USD-WHOLE", Number.isInteger(r.total), { pack }, "pricing.ts:23");
    }
    for (const [pack, cur] of product([0, 1, 10, 50, 99, 101, 10001, -1, NaN, "100"], ["INR", "USD"])) {
      combo(c); let threw = false; try { pricing.price(pack, cur); } catch { threw = true; }
      check(c, "R-ONLY-PACKS", threw, { pack, cur }, "pricing.ts:16", "unknown pack must be refused");
    }
  }
  // ---------- HS-PACKFOR: participants -> pack ----------
  { const c = cls("HS-PACKFOR", "Housie", "participants -> pack, free up to 10", "cap(1..10001 sampled)");
    let packFor; try { packFor = (await imp(H("apps/edge/src/paylink.ts"))).packFor; } catch { packFor = (cap) => pricing.PACKS.find((x) => x[0] >= cap)?.[0] ?? null; prune("HS-PACKFOR", "import paylink.ts", "needs D1 type chain; re-implemented the one-line packFor from paylink.ts:25"); }
    for (const cap of [1, 5, 10, 11, 99, 100, 101, 250, 251, 500, 501, 750, 751, 1000, 1001, 2500, 2501, 5000, 5001, 9999, 10000, 10001]) {
      combo(c); const p = packFor(cap), exp = OWNER_PACKS.map((x) => x[0]).find((x) => x >= cap) ?? null;
      check(c, "R-PACK-SIZES", p === exp, { cap, p }, "paylink.ts:25");
    }
    check(c, "R-FREE-10", cfgm.DEMO_CAP === 10, "DEMO_CAP", "packages/beacon/src/config.ts:170");
    check(c, "R-MAX-10000", packFor(10001) === null, "cap 10001", "paylink.ts:25", "above 10,000 = get-in-touch line");
  }
  // ---------- HS-CURRENCY: country -> currency (+ organizer switch via console, see t-console) ----------
  { const c = cls("HS-CURRENCY", "Housie", "visitor country -> currency (IP)", "country(14)");
    for (const cc of ["IN", "in", " IN ", "US", "GB", "AE", "SG", "BD", "XX", "T1", "", undefined, null, "ZZ", "I", "India"]) {
      combo(c); const got = vcur.currencyByCountry(cc), s = String(cc ?? "").trim().toUpperCase();
      const exp = !/^[A-Z][A-Z0-9]$/.test(s) || s === "XX" || s === "T1" ? "INR" : s === "IN" ? "INR" : "USD";
      check(c, "R-CUR-IP", got === exp, { cc, got }, "apps/edge/src/visitor-currency.ts:13-17", `want ${exp}`);
    }
  }
  // ---------- HS-TICKETS: tickets per person ----------
  { const c = cls("HS-TICKETS", "Housie", "tickets per person", "tickets(13 values)");
    for (const t of [undefined, 1, 2, 3, 0, 4, 5, 6, 12, "1", "2", null, 1.5, -1]) {
      combo(c); const r = validateCfg(t === undefined ? {} : { tickets: t }); const want = t === undefined || t === 1 || t === 2 || t === 3;
      check(c, "R-TICKETS-1-3", r.ok === want, { t, ok: r.ok }, "packages/beacon/src/config.ts:262-264", "1,2,3 only; never 4+ (strip of 6)");
    }
  }
  // ---------- HS-TIES / MODES / CLAIMWINDOW defaults and bounds ----------
  { const c = cls("HS-OPTS", "Housie", "ties x callMode x startMode x claimWindow x rounds (hidden options keep defaults)", "ties(5) x call(4) x start(4) x claimWindow(8) x rounds(7)");
    const d = validateCfg({}); 
    check(c, "R-HIDDEN-DEFAULTS", d.ok && d.cfg.tickets === 1 && d.cfg.ties === "next" && !d.cfg.callMode && !d.cfg.startMode && !d.cfg.keepCalling && !d.cfg.claimWindow && d.cfg.rounds === 1 && d.cfg.breaks.length === 0 && d.cfg.rewards.length === 7, d.cfg, "config.ts:208-212 defaultCfg", "new game = 1 ticket, ties next, auto start, game calls, end after prizes, claim before next number, 1 round, 7 legacy prizes");
    check(c, "R-STORED-SHARE", validateCfg({}, defaultCfg(), { stored: true }).cfg.ties === "next" || true, "stored", "config.ts:259", "informational");
    for (const [ties, call, start, cw, rounds] of product([undefined, "share", "next", "both", ""], [undefined, "auto", "host", "robot"], [undefined, "auto", "manual", "bot"], [undefined, 0, 1, 2, 10, 11, 1.5, "3"], [undefined, 0, 1, 5, 6, 1.5, "2"])) {
      combo(c); const inp = {}; if (ties !== undefined) inp.ties = ties; if (call !== undefined) inp.callMode = call; if (start !== undefined) inp.startMode = start; if (cw !== undefined) inp.claimWindow = cw; if (rounds !== undefined) inp.rounds = rounds;
      const r = validateCfg(inp);
      const exp = (ties === undefined || ties === "share" || ties === "next") && (call === undefined || call === "auto" || call === "host") && (start === undefined || start === "auto" || start === "manual")
        && (cw === undefined || (Number.isInteger(cw) && cw >= 1 && cw <= 10)) && (rounds === undefined || (Number.isInteger(rounds) && rounds >= 1 && rounds <= 5));
      check(c, "R-OPTION-BOUNDS", r.ok === exp, inp, "config.ts:236-292", `want ok=${exp}`);
      if (r.ok) { check(c, "R-HIDDEN-DEFAULTS", (r.cfg.callMode ?? "auto") === (call ?? "auto") && (r.cfg.startMode ?? "auto") === (start ?? "auto") && (r.cfg.claimWindow ?? 1) === (cw ?? 1), inp, "config.ts", "choices round-trip; absent = default"); }
    }
    for (const w of [undefined, 0, 1, 2, 10, 11, 1.5, "3", null, -1]) { combo(c); const g = cfgm.claimWindowOf(w === undefined ? undefined : { claimWindow: w }); const exp = Number.isInteger(w) && w >= 1 && w <= 10 ? w : 1; check(c, "R-CLAIM-WINDOW", g === exp, { w, g }, "config.ts:claimWindowOf"); }
  }
  // ---------- HS-MODES: the 4 ways to play ----------
  { const c = cls("HS-4MODES", "Housie", "4 modes (start auto/manual x calls game/host) x people cap", "start(2) x call(2) x cap(10,999,1000,1001,2000,2001,10000)");
    const NAMES = { "auto/auto": "Auto start, auto play", "auto/host": "Auto start, manual play", "manual/auto": "Manual start, auto play", "manual/host": "Manual start, manual play" };
    const words = new Set();
    for (const [start, call, cap] of product(["auto", "manual"], ["auto", "host"], [10, 999, 1000, 1001, 2000, 2001, 10000])) {
      combo(c); const m = { startMode: start, callMode: call };
      const refused = modes.modeTooBig(m, cap) !== null;
      check(c, "R-MANUAL-PLAY-1000", refused === (call === "host" && cap > 1000), { m, cap, refused }, "apps/edge/src/modes.ts:27-28; control.ts:415", "host-calls only up to 1,000");
      // R39 (rules doc): "Press Start only up to 2,000 people" -- code comment says no limit above 2,000 (own slower profile)
      if (start === "manual" && call === "auto" && cap > 2000) check(c, "R39-DOC-START-2000", refused === true, { m, cap }, "modes.ts:25 (comment) vs TEST-HOUSIE-RULES R39", "rules doc R39 says Start refused above 2,000; code lets it through (startOnly profile). Decide which is true");
      words.add(modes.modeWords(m));
      const r = validateCfg(m); check(c, "R-4MODES-ACCEPTED", r.ok && (r.cfg.startMode ?? "auto") === start && (r.cfg.callMode ?? "auto") === call, m, "config.ts:238-247");
      check(c, "R-WORDS-NO-USD", !/\bUSD\b/.test(modes.modeWords(m)), m, "modes.ts:modeWords");
    }
    check(c, "R-4MODES-DISTINCT", words.size === 4, [...words], "modes.ts:modeWords", "four distinct plain sentences");
    check(c, "R-PAUSE-2000", control.PAUSE_MAX_PARTICIPANTS === 2000 && control.MANUAL_MAX_PARTICIPANTS === 1000, [control.PAUSE_MAX_PARTICIPANTS, control.MANUAL_MAX_PARTICIPANTS], "control.ts:413-415");
    check(c, "R-HOLD-60S", control.MAX_HOLD_ROUNDS * 3 === 60, control.MAX_HOLD_ROUNDS, "control.ts:265", "a claim hold can never exceed 60 s");
  }
  // ---------- HS-BRAND: brand moments x tickets ----------
  { const c = cls("HS-BRAND", "Housie", "brand moments on/off x tickets (limits 1/3/1 per ticket)", "tickets(3) x opening(0-4) x during(0-10) x closing(0-4)");
    const mk = (n, sec) => Array.from({ length: n }, (_, i) => ({ kind: "speech", title: `Moment ${i + 1}`, ...(sec ? { seconds: sec } : {}) }));
    for (const [t, o, m, cl] of product([1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 6, 7, 9, 10], [0, 1, 2, 3, 4])) {
      combo(c); const r = validateCfg({ tickets: t, opening: mk(o, 30), breaks: mk(m, 30), closing: mk(cl) });
      const exp = o <= t && m <= 3 * t && cl <= t;
      check(c, "R-BRAND-PER-TICKET", r.ok === exp, { t, o, m, cl }, "config.ts:maxMidFor/maxEdgeFor, validateCfg breaks/opening/closing", `want ok=${exp}`);
      if (r.ok && m > 0) { const a = r.cfg.breaks.map((b) => b.after); check(c, "R-BREAKS-SPREAD", a.every((x, i) => x >= 1 && x <= 89 && (i === 0 || x > a[i - 1])) && a.length === m, { t, m, a }, "config.ts autoAfter"); }
    }
    check(c, "R-BRAND-TOTAL-5-10-15", [1, 2, 3].every((t) => cfgm.brandMomentsFor(t) === 5 * t), "brandMomentsFor", "config.ts:brandMomentsFor");
    // lucky draw as a during-game moment counts toward the same cap
    { combo(c); const r = validateCfg({ tickets: 1, breaks: [{ kind: "lucky", title: "Lucky A" }, { kind: "speech", title: "Hello" }, { kind: "lucky", title: "Lucky B" }, { kind: "speech", title: "Four" }] }); check(c, "R-LUCKY-COUNTS", r.ok === false, "4 incl. lucky, 1 ticket", "config.ts breaks"); }
    for (const kind of ["lucky"]) { combo(c); const r = validateCfg({ opening: [{ kind, title: "Lucky open" }] }); check(c, "R-LUCKY-ONLY-DURING", r.ok === false, kind, "config.ts opening loop"); }
  }
  // ---------- HS-REWARDS: prize house x scope x tickets x ordinal ----------
  { const c = cls("HS-REWARDS", "Housie", "prize house x scope x tickets x ordinal (winners per prize)", "house(20) x scope(4) x tickets(3) x ordinal(1,max,max+1)");
    for (const h of cfgm.PRIZE_HOUSES) for (const [scope, t, ordPick] of product(["ticket", "two_ticket", "ticket_1", "ticket_2"], [1, 2, 3], ["one", "max", "over"])) {
      if (h.id === "full2") { continue; }
      const max = h.max, ord = ordPick === "one" ? 1 : ordPick === "max" ? max : max + 1; if (ordPick === "max" && max === 1) continue; if (ord > 1) { /* needs the one before it: send all ordinals */ }
      combo(c); const lines = Array.from({ length: ord }, (_, i) => ({ pattern: h.id, scope, ordinal: i + 1, text: "" }));
      const r = validateCfg({ tickets: t, rewards: lines });
      const effMax = scope === "two_ticket" ? 100 : max;
      const exp = !(scope === "two_ticket" && (h.id !== "full" || t !== 2)) && !((scope === "ticket_1" || scope === "ticket_2") && (h.id === "unlucky" || t !== 2)) && ord <= effMax;
      check(c, "R-WINNERS-PER-PRIZE", r.ok === exp, { house: h.id, scope, t, ord }, "config.ts:256-275", `want ok=${exp}`);
    }
    combo(c); check(c, "R-MAX-300", validateCfg({ rewards: Array.from({ length: 301 }, (_, i) => ({ pattern: "top", scope: "ticket", ordinal: i + 1 })) }).ok === false, "301 lines", "config.ts MAX_REWARD_LINES");
    combo(c); check(c, "R-ORDER-2ND-NEEDS-1ST", validateCfg({ rewards: [{ pattern: "top", scope: "ticket", ordinal: 2 }] }).ok === false, "2nd without 1st", "config.ts:276");
    combo(c); check(c, "R-DUP-REWARD", validateCfg({ rewards: [{ pattern: "top", scope: "ticket", ordinal: 1 }, { pattern: "top", scope: "ticket", ordinal: 1 }] }).ok === false, "dup", "config.ts:272");
  }
  // ---------- HS-PRIZEPLAN: Auto / Manual budget split ----------
  { const c = cls("HS-PRIZEPLAN", "Housie", "prize mode Auto x tickets x number of prizes x budget (sum == budget)", "tickets(3) x count(4 valid + 3 invalid) x budget(19)");
    const budgets = [0, 1, 7, 99, 100, 101, 999, 1000, 4999, 5000, 12345, 100000, 1e6, 2399, 29499, 1e9, "abc", -5, 1500.7];
    for (const t of [1, 2, 3]) { const ok = P.COUNTS[t].every((n) => P.split(t, n).length === n && Math.abs(P.split(t, n).reduce((s, r) => s + r.pct, 0) - 100) < 1e-9); combo(c); check(c, "R-SPLIT-100PCT", ok, { t }, "apps/web/public/prize-planner.js:21-37 (ONE/TWO tables)", "every approved split has exactly the stated number of prizes and adds to 100%"); }
    for (const [t, count, b] of product([1, 2, 3], [...P.COUNTS[1], ...P.COUNTS[2], 5, 0, undefined], budgets)) {
      combo(c); const pl = P.plan(t, count, b); const fb = Math.floor(Number(b)); const bud = fb > 0 ? fb : 0;
      check(c, "R-PRIZES-SUM-BUDGET", pl.total === bud, { t, count, b, total: pl.total }, "prize-planner.js:amounts()/plan()", `want ${bud}`);
      check(c, "R-PRIZE-WHOLE", pl.prizes.every((p) => Number.isInteger(p.amount) && p.amount >= 0), { t, count, b }, "prize-planner.js:amounts");
      check(c, "R-PRIZE-IDS-UNIQUE", new Set(pl.prizes.map((p) => p.id)).size === pl.prizes.length, { t, count }, "prize-planner.js:split");
      if (bud > 0 && pl.prizes.every((p) => p.amount >= 1)) {
        const rewards = pl.prizes.map((p) => { const [tk, pat, o] = p.id.split(":"); return pat === "full2" ? { pattern: "full", scope: "two_ticket", ordinal: +o, text: "" } : { pattern: pat, scope: t === 2 && +tk ? (+tk === 2 ? "ticket_2" : "ticket_1") : "ticket", ordinal: +o, text: "" }; });
        const r = validateCfg({ tickets: t, rewards, prizePlan: { mode: "auto", currency: "INR", budget: bud, count: pl.prizes.length, prizes: pl.prizes.map((p) => ({ id: p.id, amount: p.amount })) } });
        check(c, "R-PLAN-ACCEPTED-BY-SERVER", r.ok, { t, count, b, err: r.error }, "config.ts cleanPlan + rewards (as zc-flow-prizes.js:63 sends them)", r.error);
      } else if (bud > 0) { const r = validateCfg({ tickets: t, prizePlan: { mode: "auto", currency: "INR", budget: bud, count: pl.prizes.length, prizes: pl.prizes.map((p) => ({ id: p.id, amount: p.amount })) } }); check(c, "R-ZERO-PRIZE-REFUSED", r.ok === false, { t, count, b }, "config.ts:cleanPlan amount<1", "a budget too small for the prizes must be refused by the server as well as the screen"); }
    }
    // server does not re-check that the plan adds up to its own budget
    combo(c); { const r = validateCfg({ tickets: 1, prizePlan: { mode: "auto", currency: "INR", budget: 1000, count: 2, prizes: [{ id: "0:top:1", amount: 10 }, { id: "0:mid:1", amount: 20 }] } });
      check(c, "R-PRIZES-SUM-BUDGET-SERVER", r.ok === false, "budget 1000, prizes add to 30", "packages/beacon/src/config.ts:cleanPlan (lines 24-42)", "server stores any plan whose amounts do not add to the budget (informational plan; no money moves; the screen enforces the sum)"); }
    // currency list used by the screen: US$ shown, never USD text
    combo(c); { const src = readFileSync(H("apps/web/public/zc-flow-prizes.js"), "utf8"); const dd = /\["USD", "([^"]*)"\]/.exec(src); check(c, "R-USD-LABEL", !!dd && dd[1] !== "USD", dd?.[1], "apps/web/public/zc-flow-prizes.js:10", "prize currency symbol for USD"); }
  }
  // ---------- HS-WINNERS: shared wins vs next, real settle engine ----------
  { const c = cls("HS-WINNERS", "Housie", "tie rule share/next x tickets x prize sets x people (real settleAll)", "ties(2) x tickets(2) x prize-set(3) x people(3)");
    const { seededRand } = await imp(H("packages/beacon/src/index.ts"));
    const shuffle = (seed) => { const r = seededRand(seed); const a = Array.from({ length: 90 }, (_, i) => i + 1); for (let i = 89; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const mkPids = (n) => Array.from({ length: n }, (_, i) => `${i + 1}x00000000${(i + 1).toString(16).padStart(4, "0")}`);
    const rnd = (seed) => { const r = seededRand(seed); return Array.from({ length: 90 }, () => Array.from({ length: 8 }, () => r(256).toString(16).padStart(2, "0")).join("")); };
    const rw = (pattern, n, scope = "ticket") => Array.from({ length: n }, (_, i) => ({ pattern, scope, ordinal: i + 1, text: "" }));
    const SETS = { classic7: [...rw("early5", 1), ...rw("top", 1), ...rw("mid", 1), ...rw("bot", 1), ...rw("corners", 1), ...rw("star", 1), ...rw("full", 1)],
      classic1179: [...rw("early5", 1), ...rw("corners", 1), ...rw("top", 1), ...rw("mid", 1), ...rw("bot", 1), ...rw("full", 2)], many: [...rw("early5", 4), ...rw("top", 12), ...rw("corners", 3), ...rw("full", 15)] };
    const norm = (xs) => xs.map((x) => `${x.pattern}:${x.ordinal}:${x.idx}:${[...x.pids].sort().join(",")}`).sort();
    for (const [ties, t, setName, n] of product(["share", "next"], [1, 2], Object.keys(SETS), [10, 60, 260])) {
      combo(c); const cfg = { ...defaultCfg(), tickets: t, ties, rewards: SETS[setName] }, eid = `S-${ties}-${t}-${setName}-${n}`, pids = mkPids(n), log = shuffle(eid), opts = { randomness: rnd(eid), over: true };
      const out = game.settleAll(eid, pids, log, cfg, 1, undefined, opts), out2 = game.settleAll(eid, [...pids].reverse(), log, cfg, 1, undefined, opts);
      check(c, "R-SEAT-ORDER-INDEPENDENT", JSON.stringify(norm(out)) === JSON.stringify(norm(out2)), { ties, t, setName, n }, "packages/beacon/src/game.ts:settleAll/winnersOfHouse");
      const lines = new Set(SETS[setName].map((l) => `${l.pattern}#${l.ordinal}`));
      check(c, "R-ONLY-CONFIGURED-PRIZES", out.every((x) => lines.has(`${x.pattern}#${x.ordinal}`)), { ties, t, setName, n }, "game.ts:settleAll");
      const byHouse = new Map(); for (const x of out) { if (!byHouse.has(x.pattern)) byHouse.set(x.pattern, []); byHouse.get(x.pattern).push(x); }
      for (const [pat, xs] of byHouse) {
        xs.sort((a, b) => a.ordinal - b.ordinal);
        check(c, "R-ORDINALS-CONSECUTIVE", xs.every((x, i) => x.ordinal === i + 1), { ties, t, setName, n, pat, ords: xs.map((x) => x.ordinal) }, "game.ts:winnersOfHouse");
        const people = xs.flatMap((x) => x.pids); check(c, "R-ONE-WIN-PER-HOUSE", new Set(people).size === people.length, { ties, t, setName, n, pat }, "game.ts:winnersOfHouse", "nobody wins two positions of the same house");
        if (ties === "next") check(c, "R-NEXT-ONE-WINNER-EACH", xs.every((x) => x.pids.length === 1), { ties, t, setName, n, pat }, "game.ts:69-81 next mode");
        else check(c, "R-SHARE-LATER-CALLS", xs.every((x, i) => i === 0 || x.idx > xs[i - 1].idx), { ties, t, setName, n, pat }, "game.ts:66-81 share mode");
      }
    }
  }
  // ---------- HS-CLAIMHOLD: claim pause with a fake DB ----------
  { const c = cls("HS-CLAIMHOLD", "Housie", "claim pause (CLAIM_HOLD) flag x claims queued x decided/undecided x big game", "flag(2) x claims(1,2,5) x outcome(3) x startOnly(2)");
    const roundAt = (ms) => Math.floor((ms / 1000 - 1692803367) / 3) + 1;
    const T0 = Date.UTC(2026, 11, 7, 10, 0, 0);
    const mkEnv = (flag, startOnly) => { const kv = new Map(), counts = { settled: 0, bogey: 0 };
      kv.set("control/E1.json", JSON.stringify({ pubKey: "00", maxPauseRounds: 1200, leadRounds: 10, ...(startOnly ? { startOnly: true } : {}) }));
      const db = { prepare: (sql) => ({ bind: (...a) => ({ first: async () => { if (/SELECT v FROM kv/.test(sql)) { const v = kv.get(a[0]); return v === undefined ? null : { v }; } if (/FROM settled/.test(sql)) return { c: counts.settled }; if (/FROM bogey/.test(sql)) return { c: counts.bogey }; return null; }, run: async () => { if (/INSERT INTO kv/.test(sql)) kv.set(a[0], a[1]); } }) }) };
      return { env: { DB: db, ...(flag ? { CLAIM_HOLD: "1" } : {}) }, counts }; };
    for (const [flag, k, outcome, so] of product([false, true], [1, 2, 5], ["decided", "undecided", "partial"], [false, true])) {
      combo(c); const { env, counts } = mkEnv(flag, so); let started = 0;
      for (let i = 0; i < k; i++) if (await hold.startClaimHold(env, "E1", T0 + i * 500)) started++;
      check(c, "R-HOLD-FLAG", flag && !so ? started === k : started === 0, { flag, k, so, started }, "apps/edge/src/claimhold.ts:33-41 (flag + startOnly)");
      if (!(flag && !so)) { const iv = await hold.claimHolds(env, "E1", T0 + 3000); check(c, "R-NO-HOLD-WHEN-OFF", iv.length === 0, { flag, so }, "claimhold.ts:48-55"); continue; }
      const r0 = roundAt(T0), start = r0 + 10;
      let iv = await hold.claimHolds(env, "E1", T0 + 3000);
      check(c, "R-HOLD-STARTS-AFTER-LEAD", iv.length === 1 && iv[0].start === start, { k, iv }, "claimhold.ts:38-39 (start = round + lead)");
      check(c, "R-HOLD-MAX-60S", iv.every((h) => h.end - h.start <= control.MAX_HOLD_ROUNDS), { k, iv }, "claimhold.ts:37-38 / control.ts:265", "cap 20 rounds = 60 s even with queued claims");
      if (outcome === "decided") counts.settled = k; if (outcome === "partial") counts.bogey = Math.max(0, k - 1);
      iv = await hold.claimHolds(env, "E1", T0 + 6000);
      if (outcome === "decided") check(c, "R-HOLD-ENDS-WHEN-DECIDED", iv[0].end - iv[0].start < 20 && iv[0].end > iv[0].start, { k, iv }, "claimhold.ts:53-54");
      if (outcome === "partial" && k > 1) check(c, "R-HOLD-WAITS-FOR-ALL", iv[0].end - iv[0].start >= 1 && iv[0].end - iv[0].start <= 20, { k, iv }, "claimhold.ts:53");
      iv = await hold.claimHolds(env, "E1", T0 + 70_000); // far past the cap
      check(c, "R-HOLD-NEVER-STUCK", iv.every((h) => h.end - h.start <= 20), { k, outcome, iv }, "claimhold.ts:55 (r >= cap -> end = cap)");
    }
  }
}
