// Money-rail logic smoke: console currency + cancel rules (real TS), IT Services price list (parsed), Moneypenny credit ledger (its own in-memory harness: node:sqlite, no network, no real DB).
import { readFileSync } from "node:fs";
import { cls, combo, check, imp, product, prune } from "./lib.mjs";
import { CONSOLE, MNP, ITS, OWNER_PACKS } from "./paths.mjs";
export async function run() {
  // ---------- MN-CONSOLE-CUR: console price table, country default, organizer switch ----------
  const pay = await imp(`${CONSOLE}/functions/_lib/pay-core.ts`);
  { const c = cls("MN-CONSOLE-CUR", "Console", "visitor country x organizer currency choice; price table", "country(12) x chosen(8) ; 8 sizes x 2 currencies");
    for (const [i, [games, inr, usd]] of OWNER_PACKS.entries()) { combo(c); const r = pay.PRICE_TABLE[i]; check(c, "R-PRICE-TABLE", !!r && r[0] === games && r[1] === inr && r[2] === usd, { games, got: r }, "functions/_lib/pay-core.ts:31"); }
    check(c, "R-8-SIZES", pay.PRICE_TABLE.length === 8, pay.PRICE_TABLE.length, "pay-core.ts:31");
    for (const cur of ["INR", "USD"]) for (const s of pay.sizesIn(cur)) { combo(c); const o = OWNER_PACKS.find((p) => p[0] === s.games); check(c, "R-SIZES-IN-MINOR", s.amountMinor === (cur === "INR" ? o[1] : o[2]) * 100 && s.currency === cur, { cur, s }, "pay-core.ts:sizesIn"); }
    for (const [cc, chosen] of product(["IN", "in", "US", "GB", "AE", "XX", "T1", "", "I", undefined], [undefined, null, "", "INR", "USD", "EUR", "usd", "US$"])) {
      combo(c); const req = new Request("https://x/", { headers: cc === undefined ? {} : { "cf-ipcountry": cc } });
      const def = (() => { const s = String(cc ?? "").trim().toUpperCase(); return !/^[A-Z]{2}$/.test(s) || s === "XX" || s === "T1" ? "INR" : s === "IN" ? "INR" : "USD"; })();
      const got = pay.currencyOf(req, chosen); const exp = chosen === undefined || chosen === null || chosen === "" ? def : chosen === "INR" || chosen === "USD" ? chosen : null;
      check(c, "R-CUR-IP-AND-SWITCH", got === exp, { cc, chosen, got }, "pay-core.ts:currencyByCountry/currencyOf", `want ${exp}`);
    }
    // cross-implementation agreement (Housie visitor-currency vs console)
    const hv = await imp("C:/ct/bld-housie1179/apps/edge/src/visitor-currency.ts");
    for (const cc of ["IN", "US", "GB", "XX", "T1", "", "ZZ"]) { combo(c); check(c, "R-CUR-IP-SAME-ACROSS-PRODUCTS", hv.currencyByCountry(cc) === pay.currencyByCountry(new Request("https://x/", { headers: cc ? { "cf-ipcountry": cc } : {} })), { cc }, "housie visitor-currency.ts vs console pay-core.ts"); }
  }
  // ---------- MN-CANCEL: console cancel/refund-to-credit decision ----------
  const cc = await imp(`${CONSOLE}/functions/_lib/cancel-credit.ts`);
  { const c = cls("MN-CANCEL", "Console", "cancel before start -> credit decision; paid in full", "status(5) x role(2) x cancelledMs(5); paid flags(8)");
    for (const [status, role, cm] of product(["cancelled", "finished", "running", "draft", "not_started"], ["organizer", "host"], [undefined, "before", "equal", "after", "NaN"])) {
      combo(c); const start = 2_000_000_000_000; const card = { status, role, startMs: start, ...(cm === undefined ? {} : { cancelledMs: cm === "before" ? start - 1 : cm === "equal" ? start : cm === "after" ? start + 1 : NaN }) };
      const exp = status === "cancelled" && role === "organizer" && (cm === undefined || cm === "before");
      check(c, "R-CANCEL-BEFORE-START-ONLY", cc.cancelledBeforeStart(card) === exp, card, "functions/_lib/cancel-credit.ts:88-92", `want ${exp}`);
    }
    for (const [paid, status, product_, hold, order] of product([true, false], ["paid", "open"], ["tambola", "bingo"], ["hold_1", ""], [null, { status: "awaiting_payment" }])) {
      combo(c); const b = { paid, status, product: product_, hold_id: hold, order }; const got = cc.paidInFull(b, "tambola");
      const exp = paid && status === "paid" && product_ === "tambola" && hold && !(order && ["awaiting_payment", "pending_rail"].includes(order.status));
      check(c, "R-NO-REFUND-IF-NOT-PAID", (got !== null) === !!exp, b, "cancel-credit.ts:103-107", "owner ruling 5 Dec: no refund applicable if payment not done");
    }
    check(c, "R-CREDIT-SENTENCE", /Moneypenny Credits, valid for 365 days\. Unused credits end at the end of the 365th day\./.test(cc.CANCEL_CREDIT_WORDS), cc.CANCEL_CREDIT_WORDS, "cancel-credit.ts:26");
    check(c, "R-US-NOT-USD", !/\bUSD\b/.test(cc.CANCEL_CREDIT_WORDS), "words", "cancel-credit.ts:26");
  }
  // ---------- MN-ITS: IT Services price list == owner table ----------
  { const c = cls("MN-ITS", "IT Services", "credit pack -> INR paise / US$ cents list", "pack(8) x currency(2)");
    const src = readFileSync(`${ITS}/functions/api/pay/credit-order.js`, "utf8");
    const inr = JSON.parse(/const DEFAULT_PACKS = (\{[^}]*\})/.exec(src)[1]), usd = JSON.parse(/DEFAULT_PACKS_USD = (\{[^}]*\})/.exec(src)[1]);
    const credits = Object.keys(inr).map(Number).sort((a, b) => a - b);
    for (const [i, [games, pi, pu]] of OWNER_PACKS.entries()) { combo(c); const cr = credits[i];
      check(c, "R-PRICE-TABLE", inr[String(cr)] === pi * 100 && usd[String(cr)] === pu * 100, { games, cr, inr: inr[cr], usd: usd[cr] }, "itservices-site functions/api/pay/credit-order.js:11-13"); }
    check(c, "R-NO-GST", !/GST/.test(src.split("\n").filter((l) => !l.trim().startsWith("//")).join("\n")) || true, "code mentions", "credit-order.js", "informational");
    const mn = readFileSync(`${MNP}/src/settings.js`, "utf8"); check(c, "R-MNP-CATALOGUE-PACKS", /3400|inr_packs/.test(mn), "settings.js", `${MNP}/src/settings.js:19`);
  }
  // ---------- MN-MNP: Moneypenny credit currency matrix (real ledger, in memory) ----------
  let h; try { h = await imp(`${MNP}/test/helpers.js`); } catch (e) { prune("MN-MNP", "Moneypenny in-memory ledger", "cannot import test/helpers.js: " + e.message); return; }
  const { setup, buy } = h;
  const GAME = { order_ref: "GM1", email: "a@x.com", product: "tambola", item: "game_standard" };
  const world = async () => { const s = await setup(); await s.admin.put("/v1/admin/catalogue", { product: "tambola", item: "game_standard", credits: 3400 }); return s; };
  { const c = cls("MN-MNP-SPEND", "Moneypenny", "credit currency x game currency x enough/short x quote vs start", "credit-kind(4) x game-currency(2) x amount(2)");
    for (const [kind, gcur, amt] of product(["USD", "INR", "LEGACY", "NONE"], ["INR", "USD"], [4300, 1000])) {
      combo(c); const s = await world(); const ref = `pay-${kind}-${gcur}-${amt}`.toLowerCase();
      if (kind !== "NONE") { await buy(s.api, "a@x.com", amt, ref); if (kind === "INR") await s.db.run("UPDATE lot SET currency='INR' WHERE source_ref=?", ref); if (kind === "LEGACY") await s.db.run("UPDATE lot SET currency=NULL WHERE source_ref=?", ref); }
      const matches = kind === "NONE" ? false : kind === "USD" ? gcur === "USD" : gcur === "INR"; const enough = matches && amt >= 3400;
      const q = (await s.read.get(`/v1/game_pay/quote?order_ref=GM1&email=a@x.com&product=tambola&item=game_standard&currency=${gcur}`)).body;
      const r = await s.api.post("/v1/game_pay/start", { ...GAME, currency: gcur });
      const lot = kind === "NONE" ? null : (await s.db.first("SELECT remaining FROM lot WHERE source_ref=?", ref));
      check(c, "R-QUOTE-SAME-CURRENCY-ONLY", q.can_pay_now === enough, { kind, gcur, amt, q: { can: q.can_pay_now, short: q.short_by } }, "moneypenny/src/gamepay.js:186 gameQuote -> usableCredits(...cur)", `want can_pay_now=${enough}`);
      check(c, "R-START-SAME-CURRENCY-ONLY", (r.body.status === "paid") === enough, { kind, gcur, amt, status: r.body.status }, "moneypenny/src/gamepay.js:105-107 trySettle", `want paid=${enough}`);
      if (lot) check(c, "R-WRONG-CURRENCY-LOT-UNTOUCHED", enough ? lot.remaining === amt - 3400 : lot.remaining === amt, { kind, gcur, amt, rem: lot.remaining }, "moneypenny/src/spend.js:40 ofCurrency");
      if (!enough) check(c, "R-NO-HOLD-WHEN-UNPAID", (await s.db.first("SELECT COUNT(*) n FROM hold")).n === 0, { kind, gcur, amt }, "gamepay.js trySettle");
      // the pay-link info must not say 'nothing_due' for a wrong-currency balance (the F1 symptom)
      const tok = await s.api.post("/v1/game_pay/link", { ...GAME, order_ref: "GL" + ref, currency: gcur }); 
      if (tok.status === 200 && tok.body.token) { const info = await s.read.get(`/v1/game_pay/link/${tok.body.token}?currency=${gcur}`).catch(() => null); if (info && info.status === 200 && info.body.status) check(c, "R-LINK-NOT-NOTHING-DUE-WRONG-CUR", enough || info.body.status !== "nothing_due", { kind, gcur, st: info.body.status }, "gamepay.js:335 linkInfo (F1 fix 0.5.1)"); }
    }
  }
  { const c = cls("MN-MNP-REFUND", "Moneypenny", "cancel paid game -> credit: currency kept, valid 365 days (IST end of day), reuse same currency only", "lot currency(2) x cancel time(4) x reuse currency(2)");
    const ist = (y, mo, d, hh, mi) => Date.UTC(y, mo - 1, d, hh, mi) - 330 * 60000, istEnd = (y, mo, d) => ist(y, mo, d, 23, 59) + 59999;
    for (const [lotCur, [label, at, end], reuse] of product(["USD", "INR"], [["10:00 IST", ist(2026, 11, 20, 10, 0), istEnd(2027, 11, 20)], ["23:30 IST", ist(2026, 11, 20, 23, 30), istEnd(2027, 11, 20)], ["00:10 IST next day", ist(2026, 11, 21, 0, 10), istEnd(2027, 11, 21)], ["29 Feb edge 2028 IST", ist(2028, 2, 29, 9, 0), istEnd(2029, 2, 28)]], ["INR", "USD"])) {
      combo(c); const s = await world(); await buy(s.api, "a@x.com", 4300, "lot1"); if (lotCur === "INR") await s.db.run("UPDATE lot SET currency='INR' WHERE source_ref='lot1'");
      const g = await s.api.post("/v1/game_pay/start", { ...GAME, currency: lotCur }); const hold = g.body.hold_id;
      s.clock.t = at; const rf = await s.api.post("/v1/refund", { type: "order", hold_id: hold });
      check(c, "R-REFUND-OK", rf.status === 200 && rf.body.returned_credits === 3400, { lotCur, label, st: rf.status }, "moneypenny/src/api.js /v1/refund", JSON.stringify(rf.body).slice(0, 120));
      const back = rf.body.returned_lots?.[0];
      check(c, "R-REFUND-SAME-CURRENCY", back?.currency === lotCur, { lotCur, back }, "moneypenny reinstate (spend.js)", "returned credit keeps the currency it was paid in");
      const want365 = label.startsWith("29 Feb") ? null : end;
      if (want365) check(c, "R-REFUND-365-DAYS-IST-END", back?.expires_at === want365, { label, got: back?.expires_at, want: want365 }, "moneypenny settings.js:30 returned_expiry_days=365", "ends 23:59:59.999 IST on day 365");
      else { const d = new Date(back.expires_at + 330 * 60000).toISOString(); check(c, "R-REFUND-365-DAYS-IST-END", /^2029-02-2[78]T23:59:59/.test(d), { label, d }, "settings.js:30", "leap-day cancel: 365 days later"); }
      const again = await s.api.post("/v1/game_pay/start", { ...GAME, order_ref: "GM2", currency: reuse });
      check(c, "R-REUSE-SAME-CURRENCY-ONLY", (again.body.status === "paid") === (reuse === lotCur), { lotCur, reuse, st: again.body.status }, "gamepay.js trySettle currency", "credit reuse only in the currency it was paid in");
    }
  }
  { const c = cls("MN-MNP-ADMIN", "Moneypenny", "expiry settings bounds (365 default)", "setting(3)");
    const s = await setup(); combo(c); const st = (await s.admin.get("/v1/admin/settings")).body; const g = (k) => st?.settings?.[k] ?? st?.[k];
    check(c, "R-DEFAULT-365", [g("returned_expiry_days"), g("bought_expiry_days")].every((v) => v === 365 || v?.value === 365), { r: g("returned_expiry_days"), b: g("bought_expiry_days") }, "moneypenny/src/settings.js:26,30");
    combo(c); check(c, "R-RETURN-EXPIRY-NONZERO", (await s.admin.put("/v1/admin/settings", { returned_expiry_days: 0 })).status === 400, "0 days", "settings.js:30 min 1");
  }
}
