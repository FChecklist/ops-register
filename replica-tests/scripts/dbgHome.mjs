import * as H from "./lib/h.mjs";
const b = await H.openBrowser(); const ctx = await H.signedCtx(b, { width: 1280 }); const p = await ctx.newPage();
p.on("response", async (r) => { const u = r.url(); if (/9101/.test(u) && !/\.(js|css|png|svg|woff)/.test(u)) console.log(r.status(), r.request().method(), u.slice(0, 100), (await r.text().catch(() => "")).slice(0, 160)); });
p.on("console", (m) => console.log("console", m.type(), m.text().slice(0, 200)));
await p.goto(H.origin("home") + "/", { waitUntil: "load" }); await H.sleep(6000);
console.log("nav:", JSON.stringify(await p.$$eval("nav.main a, header a.btn, a.btn.main", (a) => a.map((x) => x.textContent.trim()))));
console.log("cookies:", JSON.stringify((await ctx.cookies()).map((c) => c.name + "@" + c.domain)));
await b.close();
