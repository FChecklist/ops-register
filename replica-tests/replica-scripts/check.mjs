import { Console, gameCall } from "./lib/client.mjs";
const c = new Console("demo1@demo-test.invalid"); await c.signIn();
for (const g of ["tambola","bingo","luckydraw"]) { const k = await c.gameKey(g); const h = await gameCall(g,k,"/api/history");
 for (const e of h.json.engagements) { const s = await gameCall(g,k,`/api/z/${e.id}/summary`); console.log(g, e.id, "status="+s.json.status, "limit="+s.json.limit, "payable="+JSON.stringify(s.json.payable), "draft="+e.draft); } }
for (const p of ["/me","/me/games","/api/me"]) { const r = await c.raw(p); console.log(p, r.status, JSON.stringify(r.json).slice(0,300)); }
