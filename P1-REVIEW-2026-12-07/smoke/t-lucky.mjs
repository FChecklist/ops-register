// Lucky Draw logic smoke: real pure code from corporate-luckydraw release/1.6.5 (head a893c64): draw settings + the sha256 rank draw. No network, no DB.
import { cls, combo, check, imp, product } from "./lib.mjs";
import { LUCKY, OWNER_PACKS } from "./paths.mjs";
const L = (p) => `${LUCKY}/${p}`;
export async function run() {
  const pricing = await imp(L("packages/shared/src/pricing.ts"));
  const cfgm = await imp(L("packages/beacon/src/config.ts"));
  { const c = cls("LD-PRICE", "Lucky Draw", "pack x currency (price())", "pack(8) x currency(2)");
    check(c, "R-NOGST-SWITCH", pricing.GST_ON === false, "GST_ON", "packages/shared/src/pricing.ts:9");
    for (const [[pack, inr, usd], cur] of product(OWNER_PACKS, ["INR", "USD"])) { combo(c); const r = pricing.price(pack, cur); check(c, "R-PRICE-TABLE", r.total === (cur === "INR" ? inr : usd) && r.tax === 0, { pack, cur, r }, "pricing.ts:15-24"); }
    check(c, "R-FREE-10", cfgm.DEMO_CAP === 10, cfgm.DEMO_CAP, "packages/beacon/src/config.ts:116");
  }
  const draw = await imp(L("apps/edge/src/draw.ts"));
  const core = await imp(L("vendor/game-core/packages/luckydraw/src/index.ts"));
  { const c = cls("LD-SETTINGS", "Lucky Draw", "winners x people allowed x mode x prizes (checkDrawSettings)", "winners(10) x cap(4) x mode(4) x prizes(4) x rehearsal(2)");
    for (const [w, cap, mode, pz, reh] of product([undefined, 0, 1, 3, 10, 1000, 1001, 1.5, -1, "5"], [10, 100, 2, 5000], [undefined, "auto", "manual", "robot"], [0, 1, "same", "more"], [false, true])) {
      combo(c); const winners = w === undefined ? 1 : w;
      const prizes = pz === 0 ? undefined : pz === 1 ? ["Gift"] : pz === "same" ? Array.from({ length: Math.min(Number.isInteger(winners) && winners > 0 ? winners : 1, 20) }, (_, i) => `P${i}`) : Array.from({ length: Math.min(Number.isInteger(winners) && winners > 0 ? winners : 1, 20) + 1 }, (_, i) => `P${i}`);
      const b = { ...(w === undefined ? {} : { winners: w }), ...(mode === undefined ? {} : { mode }), ...(prizes ? { prizes } : {}) };
      const r = draw.checkDrawSettings(b, cap, reh);
      const modeOk = mode === undefined || mode === "auto" || mode === "manual";
      const baseOk = Number.isInteger(winners) && winners >= 1 && winners <= 1000 && winners <= cap && modeOk;
      const tooMany = !reh && prizes && prizes.length > winners;
      const exp = baseOk && !tooMany;
      check(c, "R-DRAW-SETTINGS", r.ok === exp, b, "apps/edge/src/draw.ts:34-45", `cap=${cap} rehearsal=${reh} want ok=${exp}`);
      if (r.ok) check(c, "R-PRIZES-NOT-MORE-THAN-WINNERS", r.prizes.length <= r.winners, { b, r }, "draw.ts:43");
    }
  }
  { const c = cls("LD-DRAW", "Lucky Draw", "entries x winners x order x duplicates (winnersFor rank draw)", "entries(6) x winners(5) x dup(2) x order(2)");
    const ids = (n) => Array.from({ length: n }, (_, i) => `EMP${String(i + 1).padStart(4, "0")}`);
    for (const [n, k, dup] of product([0, 1, 5, 10, 100, 1000], [1, 3, 5, 10, 1000], [false, true])) {
      combo(c); const base = ids(n), entries = dup ? [...base, ...base.slice(0, Math.floor(n / 2))] : base, bc = "ab".repeat(32);
      const w = core.winnersFor("LD-E1", "0", bc, entries, k), w2 = core.winnersFor("LD-E1", "0", bc, [...entries].reverse(), k), w3 = core.winnersFor("LD-E1", "0", "cd".repeat(32), entries, k);
      check(c, "R-WINNERS-COUNT", w.length === Math.min(k, n), { n, k, dup, got: w.length }, "vendor/game-core/packages/luckydraw/src/index.ts:winnersFor");
      check(c, "R-NOBODY-WINS-TWICE", new Set(w).size === w.length, { n, k, dup }, "luckydraw/src/index.ts:winnersFor", "one entry cannot win twice");
      check(c, "R-DETERMINISTIC-ORDER-FREE", JSON.stringify(w) === JSON.stringify(w2), { n, k, dup }, "luckydraw/src/index.ts:winnersFor");
      check(c, "R-WINNERS-ARE-ENTRANTS", w.every((x) => base.includes(x)), { n, k }, "luckydraw/src/index.ts");
      if (n >= 100 && k >= 5) check(c, "R-BEACON-CHANGES-RESULT", JSON.stringify(w) !== JSON.stringify(w3), { n, k }, "luckydraw/src/index.ts:rankOf");
    }
    for (const n of [1, 2, 3, 4, 11, 12, 13, 21, 22, 23, 101, 111, 112, 113]) { combo(c); const o = core.ordinalOf(n); check(c, "R-ORDINAL-WORDS", /^\d+(st|nd|rd|th)$/.test(o) && (n % 100 >= 11 && n % 100 <= 13 ? o.endsWith("th") : true), { n, o }, "luckydraw/src/index.ts:ordinalOf"); }
  }
  { const c = cls("LD-REG", "Lucky Draw", "registration: cap, closed, duplicate id (rules step())", "cap(3) x state(4)");
    const rules = core.luckyDrawRules, NOW = 1_000_000; const clock = { phase: "running", frozenAt: null, pausedMs: 0, pauses: [] };
    for (const cap of [2, 5, 100]) for (const mode of ["auto", "manual"]) { combo(c);
      let s = rules.init({ eid: "E", winners: 1, draw: mode, closeAt: NOW + 10_000, cap, idKind: "emp" }, [], NOW);
      for (const p of ["a1", "a2", "a1", "a3", "A-1"]) s = rules.step(s, { type: "register", player: p }, NOW, clock).state;
      check(c, "R-ENTRY-ONCE-PER-PERSON", new Set(s.entries).size === s.entries.length, { cap, mode, e: s.entries }, "luckydraw/src/index.ts:step register");
      check(c, "R-ENTRY-CAP", s.entries.length <= cap, { cap, n: s.entries.length }, "luckydraw/src/index.ts:step register");
      const late = rules.step(s, { type: "register", player: "zz9" }, NOW + 20_000, clock).state; if (mode === "auto") check(c, "R-REG-CLOSES-AT-DRAW-TIME", late.entries.length === s.entries.length, { cap }, "luckydraw/src/index.ts:step");
    }
  }
}
