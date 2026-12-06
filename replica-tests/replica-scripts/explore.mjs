import { Console, gameCall } from "./lib/client.mjs";
const c = new Console("demo1@demo-test.invalid"); console.log("signin", JSON.stringify(await c.signIn()).slice(0, 200));
for (const g of ["tambola", "bingo", "luckydraw"]) { try { const k = await c.gameKey(g); console.log(g, "key", k.slice(0, 8) + "..."); const h = await gameCall(g, k, "/api/history"); console.log(g, "history", h.status, JSON.stringify(h.json).slice(0, 200)); } catch (e) { console.log(g, "ERR", e.message); } }
