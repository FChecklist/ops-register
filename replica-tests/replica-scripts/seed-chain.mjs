// Seeds the PAYMENT CHAIN with fake/test data only: Moneypenny tenant + keys + rate + price list + game.paid webhook, IT Services site row + keys.
// Needs: mailsink, razorpay, moneypenny UP; itservices and console DOWN (their .dev.vars are rewritten here). Idempotent: keys are kept in data/seed/mnp-keys.json (test values).
import { execFileSync } from "node:child_process"; import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"; import { join, dirname } from "node:path"; import { pathToFileURL } from "node:url"; import { createHash } from "node:crypto";
import { ROOT, SECRETS, origin } from "./lib/env.mjs";
const MNP = pathToFileURL(join(ROOT, "run/moneypenny/")).href; const { hmacHex } = await import(MNP + "src/util.js"); const { signedCall } = await import(MNP + "scripts/call.js");
const base = origin("moneypenny"); const KF = join(ROOT, "data/seed/mnp-keys.json"); mkdirSync(dirname(KF), { recursive: true });
const setup = async (b) => { const body = JSON.stringify(b), ts = Date.now(); const r = await fetch(base + "/v1/setup", { method: "POST", body, headers: { "x-setup-ts": String(ts), "x-setup-sig": await hmacHex(SECRETS.MNP_MASTER_SECRET, `mnp-setup\n${ts}\n${body}`) } }); return { status: r.status, body: await r.json().catch(() => null) }; };
let keys = existsSync(KF) ? JSON.parse(readFileSync(KF, "utf8")) : null;
if (!keys) { const r = await setup({ action: "create_tenant", name: "Corporate Games (replica)" }); if (r.status !== 200) throw new Error("create_tenant: " + r.status + " " + JSON.stringify(r.body)); keys = r.body; writeFileSync(KF, JSON.stringify(keys, null, 1)); console.log("tenant + keys made"); } else console.log("keys kept");
const sr = await setup({ action: "set_rate", rate: 92, reason: "replica fake rate (US$1 = INR 92)" }); console.log("rate", sr.status);
const adm = (method, path, body) => signedCall({ base, keyId: keys.admin.key_id, secret: keys.admin.secret, method, path, body });
// the one price list (console tools/prices/price-list.json is public in the repo): credits = US$ cents
const PL = JSON.parse(readFileSync(join(ROOT, "src/corporate-console/tools/prices/price-list.json"), "utf8"));
const packs = {}; for (const s of PL.sizes) packs[String(PL.usd[s] * 100)] = PL.inr[s] * 100;
let r = await adm("PUT", "/v1/admin/settings", { inr_packs: packs }); console.log("settings", r.status, JSON.stringify(r.body).slice(0, 160));
let n = 0; for (const g of ["tambola", "bingo", "luckydraw"]) for (const s of PL.sizes) { r = await adm("PUT", "/v1/admin/catalogue", { product: g, item: String(s), credits: PL.usd[s] * 100, active: true }); if (r.status === 200) n++; else console.log("catalogue", g, s, r.status, JSON.stringify(r.body).slice(0, 120)); }
console.log("catalogue items", n);
let wh = keys.webhook; if (!wh) { r = await adm("POST", "/v1/admin/webhooks", { url: origin("console") + "/pay/event" }); console.log("webhook", r.status, JSON.stringify(r.body).slice(0, 100)); wh = r.body?.secret || r.body?.webhook?.secret; if (wh) { keys.webhook = wh; writeFileSync(KF, JSON.stringify(keys, null, 1)); } }
// ---- .dev.vars for the console and IT Services ----
const rep = (file, kv) => { let t = existsSync(file) ? readFileSync(file, "utf8").split(/\r?\n/).filter(Boolean) : []; for (const [k, v] of Object.entries(kv)) { t = t.filter((l) => !l.startsWith(k + "=")); t.push(`${k}=${v}`); } writeFileSync(file, t.join("\n") + "\n"); };
rep(join(ROOT, "run/console/.dev.vars"), { MNP_KEY: keys.api.key_id, MNP_SECRET: keys.api.secret, ...(wh ? { MNP_WEBHOOK_SECRET: wh } : {}) });
rep(join(ROOT, "run/itservices/.dev.vars"), { RAZORPAY_KEY_ID: SECRETS.RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET: SECRETS.RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET: SECRETS.RAZORPAY_WEBHOOK_SECRET, RECONCILE_KEY: SECRETS.RECONCILE_KEY, LEDGER_KEY: SECRETS.RECONCILE_KEY, RESEND_API_KEY: SECRETS.RESEND_API_KEY, MNP_KEY_ID: keys.purchase.key_id, MNP_KEY_SECRET: keys.purchase.secret, OWNER_STATS_KEY: SECRETS.STATS_OWNER_KEY });
// ---- IT Services database: schema + the Moneypenny site row switched on with the test site key ----
const WR = join(ROOT, "scripts/wr.cmd"), cwd = join(ROOT, "run/itservices"), persist = join(ROOT, "data/itservices");
const d1 = (...a) => execFileSync("cmd", ["/c", WR, "d1", "execute", "DB", "--local", "--persist-to", persist, ...a], { cwd, encoding: "utf8" });
if (!existsSync(join(persist, "v3"))) { for (const f of ["0001", "0002", "0003", "0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015"]) { const m = require_glob(f); d1("--file=" + m); } }
function require_glob(prefix) { const dir = join(cwd, "migrations"); const name = readdirSyncSafe(dir).find((x) => x.startsWith(prefix)); return "migrations/" + name; }
function readdirSyncSafe(d) { return execFileSync("cmd", ["/c", "dir", "/b", d.replaceAll("/", "\\")], { encoding: "utf8" }).split(/\r?\n/).filter(Boolean); }
d1(`--command=UPDATE site SET key_hash='${createHash("sha256").update(SECRETS.ITS_SITE_KEY).digest("hex")}', active=1 WHERE host='moneypenny.corporatetambola.com'`);
console.log("IT Services site row switched on");
