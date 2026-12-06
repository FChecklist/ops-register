import * as H from "./lib/h.mjs"; import { pathToFileURL } from "node:url"; import { join } from "node:path";
const { SECRETS } = await import(pathToFileURL(join(H.R, "scripts/lib/env.mjs")).href);
const sw = await fetch(H.CON + "/cron/sweep", { method: "POST", headers: { authorization: "Bearer " + SECRETS.CRON_SWEEP_TOKEN, "content-type": "application/json" }, body: "{}" }); console.log("sweep", sw.status, (await sw.text()).slice(0, 400));
const { execFileSync } = await import("node:child_process");
const q = (sql) => { try { return execFileSync("cmd", ["/c", join(H.R, "scripts/wr.cmd"), "d1", "execute", "DB", "--local", "--persist-to", join(H.R, "data/console"), "--command=" + sql], { cwd: join(H.R, "run/console"), encoding: "utf8", timeout: 60000 }).slice(-900); } catch (e) { return "ERR " + String(e.message).slice(0, 300); } };
console.log(q("SELECT eid, state, credits, game FROM pay_refund ORDER BY rowid DESC LIMIT 5"));
const c = await H.api(H.FAKE.org2); const r = await c.raw("/pay/credits", { method: "POST", body: {} }); console.log("credits", JSON.stringify(r.json).slice(0, 400));
