// Bingo logic smoke: real pure code from corporate-bingo release/1.8.4 (head 9d2d241). No network, no DB.
import { cls, combo, check, imp, product } from "./lib.mjs";
import { BINGO, OWNER_PACKS } from "./paths.mjs";
const B = (p) => `${BINGO}/${p}`;
export async function run() {
  const pricing = await imp(B("packages/shared/src/pricing.ts"));
  const cfgm = await imp(B("packages/beacon/src/config.ts"));
  const game = await imp(B("packages/beacon/src/game.ts"));
  const { seededRand } = await imp(B("packages/beacon/src/index.ts"));
  const { validateCfg, defaultCfg } = cfgm;
  { const c = cls("BG-PRICE", "Bingo", "pack x currency (price())", "pack(8) x currency(2) + invalid");
    check(c, "R-NOGST-SWITCH", pricing.GST_ON === false, "GST_ON", "packages/shared/src/pricing.ts:9");
    for (const [[pack, inr, usd], cur] of product(OWNER_PACKS, ["INR", "USD"])) { combo(c); const r = pricing.price(pack, cur), want = cur === "INR" ? inr : usd;
      check(c, "R-PRICE-TABLE", r.total === want && r.tax === 0, { pack, cur, r }, "pricing.ts:15-24"); }
    for (const pack of [0, 10, 99, 10001, -1]) { combo(c); let t = false; try { pricing.price(pack, "INR"); } catch { t = true; } check(c, "R-ONLY-PACKS", t, pack, "pricing.ts:16"); }
    check(c, "R-FREE-10", cfgm.DEMO_CAP === 10, cfgm.DEMO_CAP, "packages/beacon/src/config.ts:120");
  }
  { const c = cls("BG-OPTS", "Bingo", "cards per person x winner cap x prize house x ordinal x brand moments", "cards(10) x winnerCap(9) x house(10) x ordinal(3) x tickets/brand");
    for (const t of [undefined, 1, 2, 3, 0, 4, "1", null]) { combo(c); const r = validateCfg(t === undefined ? {} : { tickets: t }); check(c, "R-CARDS-1-2", r.ok === (t === undefined || t === 1 || t === 2), { t, ok: r.ok }, "packages/beacon/src/config.ts:181", "Bingo: 1 or 2 cards (3 is a Housie-only option)"); }
    for (const [h, wc, ordPick] of product(cfgm.PRIZE_HOUSES, [undefined, 0, 3, 4, 5, 100, 101, "x", 1.5], ["one", "max", "over"])) {
      const max = h.max, cap = Number.isInteger(wc) && wc >= 4 && wc <= 100 ? wc : 0, eff = Math.max(max, cap);
      const ord = ordPick === "one" ? 1 : ordPick === "max" ? eff : eff + 1; if (ord > 400) continue;
      combo(c); const input = { rewards: Array.from({ length: ord }, (_, i) => ({ pattern: h.id, scope: "ticket", ordinal: i + 1, text: "" })) }; if (wc !== undefined) input.winnerCap = wc;
      const r = validateCfg(input); const capBad = wc !== undefined && wc !== 0 && wc !== null && wc !== false && !(Number.isInteger(wc) && wc >= 4 && wc <= 100);
      const exp = !capBad && ord <= eff;
      check(c, "R-WINNERS-PER-PRIZE", r.ok === exp, { house: h.id, wc, ord }, "config.ts:184-200", `want ok=${exp}`);
    }
    const mk = (n, sec) => Array.from({ length: n }, (_, i) => ({ kind: "speech", title: `Moment ${i + 1}`, ...(sec ? { seconds: sec } : {}) }));
    for (const [t, o, m, cl] of product([1, 2], [0, 1, 2, 3], [0, 1, 3, 4, 6, 7], [0, 1, 2, 3])) { combo(c); const r = validateCfg({ tickets: t, opening: mk(o, 30), breaks: mk(m, 30), closing: mk(cl) });
      check(c, "R-BRAND-PER-CARD", r.ok === (o <= t && m <= 3 * t && cl <= t), { t, o, m, cl }, "config.ts maxMidFor/maxEdgeFor"); if (r.ok && m) { const a = r.cfg.breaks.map((b) => b.after); check(c, "R-BREAKS-SPREAD", a.every((x, i) => x >= 1 && x <= cfgm.MAX_CALLS - 1 && (i === 0 || x > a[i - 1])), { t, m, a }, "config.ts autoAfter (75 calls)"); } }
    const d = validateCfg({}); combo(c); check(c, "R-HIDDEN-DEFAULTS", d.ok && d.cfg.tickets === 1 && d.cfg.rounds === 1 && d.cfg.breaks.length === 0 && d.cfg.rewards.length === 4, d.cfg, "config.ts:defaultCfg", "default prizes: Line, Four Corners, X, Blackout, 1 card");
    combo(c); check(c, "R-INVITES-MAX", cfgm.MAX_INVITES_PER_PERSON === 4, cfgm.MAX_INVITES_PER_PERSON, "config.ts:103", "Bingo allows 4 invitees per person (Housie 10) -- informational, owner rulings differ per game");
  }
  { const c = cls("BG-WINNERS", "Bingo", "prize sets x cards x people (real settleAll, 75 numbers)", "set(2) x cards(2) x people(3)");
    const rw = (pattern, n) => Array.from({ length: n }, (_, i) => ({ pattern, scope: "ticket", ordinal: i + 1, text: "" }));
    const SETS = { default4: defaultCfg().rewards, wide: [...rw("line", 3), ...rw("corners", 3), ...rw("x", 2), ...rw("blackout", 2)] };
    const shuffle = (seed) => { const r = seededRand(seed); const a = Array.from({ length: 75 }, (_, i) => i + 1); for (let i = 74; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const pids = (n) => Array.from({ length: n }, (_, i) => `${i + 1}b00000000${(i + 1).toString(16).padStart(4, "0")}`);
    const norm = (xs) => xs.map((x) => `${x.pattern}:${x.ordinal}:${x.idx}:${[...x.pids].sort().join(",")}`).sort();
    for (const [s, t, n] of product(Object.keys(SETS), [1, 2], [10, 60, 200])) { combo(c);
      const cfg = { ...defaultCfg(), tickets: t, rewards: SETS[s] }, eid = `B-${s}-${t}-${n}`, log = shuffle(eid);
      const out = game.settleAll(eid, pids(n), log, cfg), out2 = game.settleAll(eid, [...pids(n)].reverse(), log, cfg);
      check(c, "R-SEAT-ORDER-INDEPENDENT", JSON.stringify(norm(out)) === JSON.stringify(norm(out2)), { s, t, n }, "packages/beacon/src/game.ts:95 settleAll");
      const by = new Map(); for (const x of out) { if (!by.has(x.pattern)) by.set(x.pattern, []); by.get(x.pattern).push(x); }
      for (const [pat, xs] of by) { xs.sort((a, b) => a.ordinal - b.ordinal);
        check(c, "R-ORDINALS-CONSECUTIVE", xs.every((x, i) => x.ordinal === i + 1), { s, t, n, pat, o: xs.map((x) => x.ordinal) }, "game.ts:95-140");
        check(c, "R-ONE-WINNER-PER-POSITION", xs.every((x) => x.pids.length === 1), { s, t, n, pat, w: xs.map((x) => x.pids.length) }, "game.ts:95-140", "owner rule: Bingo keeps ONE winner per prize line");
        const people = xs.flatMap((x) => x.pids); check(c, "R-ONE-WIN-PER-HOUSE", new Set(people).size === people.length, { s, t, n, pat }, "game.ts"); }
      const maxPos = SETS[s].length; check(c, "R-NO-EXTRA-POSITIONS", out.length <= maxPos, { s, t, n, got: out.length }, "game.ts");
    }
  }
}
