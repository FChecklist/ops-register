import { Console, gameCall } from "./lib/client.mjs";
const c = new Console("demo1@demo-test.invalid"); await c.signIn();
const k = await c.gameKey("tambola");
const at = new Date(Date.now() + 3 * 864e5 + 3600e3).toISOString();
const s = await gameCall("tambola", k, "/api/z/schedule?at=" + encodeURIComponent(at)); console.log("sched", s.status, JSON.stringify(s.json));
const cr = await gameCall("tambola", k, "/api/z", { method: "POST", body: { id: "rep-probe-1", startRound: s.json.startRound, callSeconds: 12, cap: 100 } }); console.log("create", cr.status, JSON.stringify(cr.json).slice(0, 300));
const su = await gameCall("tambola", k, "/api/z/rep-probe-1/summary"); console.log("summary", su.status, JSON.stringify(su.json).slice(0, 900));
const pl = await gameCall("tambola", k, "/api/z/rep-probe-1/paylink", { method: "POST", body: {} }); console.log("paylink", pl.status, JSON.stringify(pl.json).slice(0, 300));
const h = await gameCall("tambola", k, "/api/history"); console.log("history", JSON.stringify(h.json).slice(0, 500));
