// Static + cross-source checks: GST switches, free-tier second path, US$ wording in user text, known open gaps. Plain file reading; nothing is changed.
import { readFileSync, existsSync } from "node:fs";
import { cls, combo, check, imp, product } from "./lib.mjs";
import { HOUSIE, BINGO, LUCKY, CONSOLE, MNP, ITS } from "./paths.mjs";
const rd = (p) => readFileSync(p, "utf8");
const lineOf = (txt, re) => { const i = txt.split(/\r?\n/).findIndex((l) => re.test(l)); return i < 0 ? 0 : i + 1; };
export async function run() {
  // ---------- ST-GST: both GST switches, per game, US$ never taxed ----------
  { const c = cls("ST-GST", "Housie+Bingo+Lucky Draw", "GST switch (pricing GST_ON, billing GST_ENABLED) x currency x buyer GSTIN x supplier state x gstOn", "game(3) x currency(2) x gstin(3) x state(3) x gstOn(2)");
    for (const [name, root] of [["Housie", HOUSIE], ["Bingo", BINGO], ["Lucky Draw", LUCKY]]) {
      const b = await imp(`${root}/packages/billing/src/index.ts`);
      combo(c); check(c, "R-GST-OFF", b.GST_ENABLED === false, { name }, `${root}/packages/billing/src/index.ts:30`);
      for (const [cur, gstin, state, on] of product(["INR", "USD"], [undefined, "07AAAAA0000A1Z5", "27AAAAA0000A1Z5"], ["07", "27", ""], [false, true])) {
        combo(c); const r = b.splitGst(1000, cur, state, gstin, on); const tax = r.cgst + r.sgst + r.igst;
        const exp0 = on === false || cur === "USD";
        check(c, "R-NO-GST-ON-USD-AND-WHEN-OFF", exp0 ? tax === 0 && r.total === 1000 : true, { name, cur, gstin, state, on, r }, `${root}/packages/billing/src/index.ts:53-55`);
      }
    }
  }
  // ---------- ST-FREE: free only up to 10 ----------
  { const c = cls("ST-FREE", "Housie+Bingo+Lucky Draw+Console", "free tier size: DEMO_CAP, FREE_LAUNCH second path, console price list", "game(4) x source(3)");
    for (const [name, root] of [["Housie", HOUSIE], ["Bingo", BINGO], ["Lucky Draw", LUCKY]]) {
      const pay = rd(`${root}/apps/edge/src/pay.ts`); const m = /FREE_CAP\s*=\s*(\d+)/.exec(pay); combo(c);
      check(c, "R-FREE-ONLY-10", m ? Number(m[1]) <= 10 : true, { name, FREE_CAP: m && m[1] }, `${root}/apps/edge/src/pay.ts:${lineOf(pay, /FREE_CAP\s*=/)}`, "FREE_LAUNCH=\"1\" (env, not in any wrangler.toml; live value unchecked) would make games up to FREE_CAP free: that is 100, not 10");
    }
    { combo(c); const pl = JSON.parse(rd(`${CONSOLE}/tools/prices/price-list.json`)); const ld = LUCKY ? Number(/DEMO_CAP\s*=\s*(\d+)/.exec(rd(`${LUCKY}/packages/beacon/src/config.ts`))[1]) : 0;
      check(c, "R-FREE-10-SAME-EVERYWHERE", pl.freeDemo.luckydraw === ld, { priceList: pl.freeDemo.luckydraw, game: ld }, `${CONSOLE}/tools/prices/price-list.json:6`, "price-list.json says Lucky Draw free = 5, the game gives 10 (file is a test fixture only; no runtime read found)"); }
  }
  // ---------- ST-USDWORD: "US$" never "USD" in text a person reads ----------
  { const c = cls("ST-USDWORD", "All", "the letters USD in human-readable text (organizer, payer, invoice, errors)", "confirmed text lines (static reading of scan-usd.mjs output)");
    const T = [
      [HOUSIE, "apps/edge/src/ai-go.ts", /about USD \$\{/, "organizer AI assistant reply: (about USD 34)"],
      [HOUSIE, "apps/edge/src/ai-link.ts", /\/ USD \$\{price/, "AI manual size list: / USD 34"],
      [BINGO, "apps/edge/src/ai-link.ts", /\/ USD \$\{price/, "AI manual size list"],
      [LUCKY, "apps/edge/src/ai-link.ts", /\/ USD \$\{price/, "AI manual size list"],
      [MNP, "src/gamepay.js", /pay in USD\./, "payer-facing error when the INR rate is stale"],
      [MNP, "src/gate.js", /pay in USD\./, "same error"],
      [MNP, "src/spend.js", /pay in USD\./, "same error"],
      [MNP, "src/invoice/render.js", /\$\{v\.payment\.currency\} \(/, "foreign invoice prints 'USD ($)'"],
      [ITS, "functions/_report.js", /"USD "/, "owner report money() prefix"],
    ];
    for (const [root, f, re, what] of T) { combo(c); const p = `${root}/${f}`, t = existsSync(p) ? rd(p) : ""; check(c, "R-US-DOLLAR-WORD", !re.test(t), what, `${p.replace(/^.*scratchpad\/r\//, "").replace(/^C:\/ct\//, "")}:${lineOf(t, re)}`, what); }
  }
  // ---------- ST-OPEN: known open gaps, asserted so they turn green when fixed ----------
  { const c = cls("ST-OPEN", "Housie+Console", "known open gaps (F4, private price on console path, quick-setup occasions, 3-ticket hidden)", "gap(6)");
    const zf = rd(`${HOUSIE}/apps/web/public/pack/zc-flow.js`); combo(c);
    check(c, "F4-STATUSOF-UNPAID-FLAG", !/return raw\.demo \? "free" : "paid";/.test(zf), "statusOf fall-through", `${HOUSIE}/apps/web/public/pack/zc-flow.js:${lineOf(zf, /return raw\.demo \? "free" : "paid";/)}`, "absent `unpaid` is read as paid when the page has no organizer key");
    const ca = rd(`${HOUSIE}/apps/edge/src/console-adapter.ts`), co = rd(`${HOUSIE}/apps/edge/src/console-origin.ts`); combo(c);
    check(c, "R-PRIVATE-PRICE-ON-CONSOLE-PATH", /adjustFor|price-adjust/.test(ca + co), "console-adapter.ts / console-origin.ts", `${HOUSIE}/apps/edge/src/console-adapter.ts (no adjustFor); used only at pay.ts:600,661`, "owner private price / Rs 1 payment test applies on Housie's own pay path, not on the console pay path");
    const zc = rd(`${HOUSIE}/apps/web/public/zc.js`); combo(c);
    const qk = zc.split(/\r?\n/).findIndex((l) => /grp\("occ", "Occasion", OCC\.map/.test(l)) + 1; check(c, "R-QUICKSETUP-OCCASIONS-3", !/grp\("occ", "Occasion", OCC\.map\(\(o\) => \[o, occLabel\(o\)\]\)\)/.test(zc), "quick setup shows all 7 occasions", `${HOUSIE}/apps/web/public/zc.js:${qk}`, "1.17.9 hid four occasions in step 1 only; quick setup still lists all seven");
    combo(c); const fl = rd(`${HOUSIE}/apps/web/public/zc-flow-prizes.js`); check(c, "R-3-TICKET-PILL-HIDDEN", /for \(const n of \[1, 2, 3\]\)/.test(fl) && /hidden/.test(fl.split(/\r?\n/)[85] || ""), "pill 3 hidden, logic kept", `${HOUSIE}/apps/web/public/zc-flow-prizes.js:86`, "3 stays valid on the server (config.ts:263) by design");
  }
}
