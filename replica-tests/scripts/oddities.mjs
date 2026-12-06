// read-only probe for the two Billing oddities (no data changed)
import * as H from "./lib/h.mjs"; import { readFileSync } from "node:fs"; import { join } from "node:path"; import { pathToFileURL } from "node:url";
const keys = JSON.parse(readFileSync(join(H.R, "data/seed/mnp-keys.json"), "utf8")); const { signedCall } = await import(pathToFileURL(join(H.R, "run/moneypenny/scripts/call.js")).href);
const mp = (path) => signedCall({ base: H.origin("moneypenny"), keyId: keys.read.key_id, secret: keys.read.secret, method: "GET", path });
const bal = await mp("/v1/balance?email=" + encodeURIComponent(H.FAKE.org2)); console.log("MNP balance demo1:", JSON.stringify(bal.body).slice(0, 700));
for (const c of [4300, 14500, 3400, 5100, 10000]) { const q = await mp("/v1/quote?credits=" + c); console.log("quote", c, "usd", q.body.usd, "inr_minor", q.body.inr_minor, "inr_fixed", q.body.inr_fixed, "rate", q.body.inr_paise_per_usd); }
const c = await H.api(); const r = await c.raw("/pay/credits", { method: "POST", body: {} }); console.log("console /pay/credits:", JSON.stringify(r.json).slice(0, 900));
const bl = await c.raw("/me", {}); 
for (const g of ["tambola"]) { const k = await c.gameKey(g); const b = await H.gameCall(g, k, "/api/console/billing"); console.log("game billing:", b.status, JSON.stringify(b.json).slice(0, 900)); }
