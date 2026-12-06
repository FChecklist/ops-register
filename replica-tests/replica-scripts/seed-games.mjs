// node scripts\seed-games.mjs   -- loads FAKE data only: fake organizer/host/players, games in every state for Housie/Bingo/Lucky Draw, a Moneypenny credit balance.
// Needs every part UP (health.mjs all OK). Idempotent: ids are fixed ("rep-..."), existing ones are skipped. Nothing here is real, nothing leaves this machine.
import { readFileSync, existsSync } from "node:fs"; import { join } from "node:path"; import { execFileSync } from "node:child_process"; import { pathToFileURL } from "node:url";
import { ROOT, origin } from "./lib/env.mjs"; import { Console, gameCall, GAMEKEY } from "./lib/client.mjs";
const keys = JSON.parse(readFileSync(join(ROOT, "data/seed/mnp-keys.json"), "utf8"));
const { signedCall } = await import(pathToFileURL(join(ROOT, "run/moneypenny/scripts/call.js")).href);
const PL = JSON.parse(readFileSync(join(ROOT, "src/corporate-console/tools/prices/price-list.json"), "utf8"));
const say = (...a) => console.log(...a);
const ORG = { email: "demo1@demo-test.invalid" }; // fake organizer (console TEST_MODE sign-in, code 123456)
const HOSTS = ["demo2@demo-test.invalid", "demo3@demo-test.invalid"]; // fake second and third organizers (also usable as hosts)

// ---- 1. Moneypenny Credits for the fake organizer (what a verified IT Services payment would have credited; the payment id is a FAKE) ----
{
  const bal = await signedCall({ base: origin("moneypenny"), keyId: keys.read.key_id, secret: keys.read.secret, method: "GET", path: "/v1/balance?email=" + encodeURIComponent(ORG.email) });
  say("balance before:", bal.status, JSON.stringify(bal.body).slice(0, 200));
  const have = Number(bal.body?.credits ?? bal.body?.total_credits ?? bal.body?.balance ?? 0);
  if (!(have > 0)) {
    const r = await signedCall({ base: origin("moneypenny"), keyId: keys.purchase.key_id, secret: keys.purchase.secret, method: "POST", path: "/v1/credit_purchase", idem: "replica-seed-credit-1", body: { email: ORG.email, amount: 40000, paid_minor: 40000, currency: "USD", payment_ref: "replica_fake_pay_0001" } });
    say("credit_purchase (fake US$400):", r.status, JSON.stringify(r.body).slice(0, 200));
  }
  const b2 = await signedCall({ base: origin("moneypenny"), keyId: keys.read.key_id, secret: keys.read.secret, method: "GET", path: "/v1/balance?email=" + encodeURIComponent(ORG.email) });
  say("balance after:", JSON.stringify(b2.body).slice(0, 300));
}

// ---- 2. games ----
const c = new Console(ORG.email); await c.signIn();
const WR = join(ROOT, "scripts/wr.cmd");
const d1 = (game, sql) => execFileSync("cmd", ["/c", WR, "d1", "execute", "DB", "--local", "--persist-to", join(ROOT, "data", GAMEKEY[game]), "--command=" + sql], { cwd: join(ROOT, "run", { tambola: "corporate-tambola", bingo: "corporate-bingo", luckydraw: "corporate-luckydraw" }[game], "pages"), encoding: "utf8" });
const DAY = 864e5;
const plan = [ // [suffix, size (people), startsInDays, how]
  ["draft-100", 100, 5, "draft"],
  ["draft-250", 250, 6, "draft"],
  ["paid-100", 100, 4, "pay"],
  ["paid-250", 250, 7, "pay"],
  ["cancel-100", 100, 3, "cancel"],
  ["unpaid-100", 100, 8, "publish"],
  ["done-100", 100, -2, "complete"],
];
const out = [];
const PER_DAY = 28800; // rounds per day (one round = 3 s)
const buy = async (game, id, size) => c.raw("/pay/buy", { method: "POST", body: { game, eid: id, item: String(size), price: PL.usd[size] * 100, currency: "USD" } });
for (const game of ["tambola", "bingo", "luckydraw"]) {
  const key = await c.gameKey(game);
  const have = new Set(((await gameCall(game, key, "/api/history")).json?.engagements || []).map((e) => e.id));
  for (const [suffix, size, days, how] of plan) {
    const id = `rep-${game === "tambola" ? "housie" : game}-${suffix}`;
    const notes = [];
    const at = new Date(Date.now() + Math.max(days, 1) * DAY + 3600e3).toISOString();
    const s = await gameCall(game, key, "/api/z/schedule?at=" + encodeURIComponent(at));
    if (!have.has(id)) {
      const cr = await gameCall(game, key, "/api/z", { method: "POST", body: { id, startRound: s.json.startRound, callSeconds: 12, cap: size } });
      if (cr.status !== 200) { out.push([game, id, "CREATE FAILED " + cr.status + " " + JSON.stringify(cr.json).slice(0, 120)]); continue; }
      notes.push("created");
    } else notes.push("exists");
    const sum = (await gameCall(game, key, `/api/z/${id}/summary`)).json || {};
    const paidNow = /paid/.test(String(sum.status));
    if ((how === "pay" || how === "complete") && !paidNow) { const r = await buy(game, id, size); notes.push(`pay/buy ${r.status} ${JSON.stringify(r.json).slice(0, 60)}`); }
    if (how === "publish") { try { d1(game, `INSERT OR IGNORE INTO kv (k, v) VALUES ('pub/${id}', '1')`); notes.push("published, not paid"); } catch (e) { notes.push("publish FAILED"); } }
    if (how === "cancel" && !/cancel/.test(String(sum.status))) { try { d1(game, `UPDATE engagement SET cancelled_ms=${Date.now()}, cancelled_by='organizer' WHERE id='${id}'`); notes.push("cancelled"); } catch (e) { notes.push("cancel FAILED"); } }
    if (how === "complete") { try { d1(game, `UPDATE engagement SET start_round=${s.json.startRound - (Math.max(days, 1) + 2) * PER_DAY} WHERE id='${id}' AND start_round > ${s.json.startRound - 3 * PER_DAY}`); notes.push("start moved 2 days into the past (local D1 update)"); } catch (e) { notes.push("complete FAILED"); } }
    out.push([game, id, notes.join("; ")]);
  }
}
for (const o of out) say(o.join(" | "));
// fake players are loaded by the organizer in the console Participants card (names/phones never go through the games' AI API) or by the scenario runner later.
say("done. organizer:", ORG.email, "(sign-in code 123456, TEST_MODE only). Other fake organizers:", HOSTS.join(", "));
