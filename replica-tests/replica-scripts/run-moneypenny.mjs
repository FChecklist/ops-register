// Moneypenny, local. Same code as the live Worker (src/api.js, the real migrations, the real IT Services rail); the only change is the database: a SQLite file via node:sqlite
// instead of the Durable Object's SQLite (the live Worker needs Cloudflare's runtime). Cwd must be run/moneypenny.
import { createServer } from "node:http"; import { mkdirSync } from "node:fs"; import { join } from "node:path"; import { pathToFileURL } from "node:url";
import { ROOT, PORTS, SECRETS, origin } from "./lib/env.mjs";
const M = join(ROOT, "run/moneypenny"); const imp = (f) => import(pathToFileURL(join(M, f)).href);
const { openDb, migrate } = await imp("src/db.js"); const { createApp } = await imp("src/api.js"); const { railFromEnv } = await imp("src/itservices-rail.js"); const { resendMailer, fetchSend } = await imp("src/invoice/delivery.js");
mkdirSync(join(ROOT, "data/moneypenny"), { recursive: true });
const db = openDb(join(ROOT, "data/moneypenny/mnp.sqlite")); migrate(db);
const env = { ITS_BASE_URL: origin("itservices"), ITS_SITE: "moneypenny.corporatetambola.com", ITS_SITE_KEY: SECRETS.ITS_SITE_KEY, RESEND_API_KEY: SECRETS.RESEND_API_KEY };
const app = createApp({ db, master: SECRETS.MNP_MASTER_SECRET, rail: railFromEnv(env), status: async () => ({ hub: { mode: "on" } }) /* REPLICA: stands in for the Hub's status.json (live global off-switch) */, requireRate: true, send: fetchSend(), mail: resendMailer(env.RESEND_API_KEY) });
const port = PORTS.moneypenny;
createServer(async (req, res) => {
  try {
    const chunks = []; for await (const c of req) chunks.push(c); const body = Buffer.concat(chunks);
    const r = await app.fetch(new Request(`http://localhost:${port}${req.url}`, { method: req.method, headers: req.headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : body }));
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) { res.writeHead(500); res.end(String(e)); }
}).listen(port, "127.0.0.1", () => console.log("Moneypenny (replica) on " + port));
