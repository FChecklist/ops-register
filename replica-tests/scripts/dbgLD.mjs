import * as H from "./lib/h.mjs";
const game = process.argv[2] || "luckydraw"; const slug = H.GSLUG[game];
const b = await H.openBrowser(); const ctx = await H.signedCtx(b); const p = await ctx.newPage();
p.on("response", async (r) => { const u = r.url(); if (/handoff|signin|consume|session|zc/.test(u) && !/\.(js|css|png|svg|woff|ico)/.test(u)) console.log(r.status(), r.request().method(), u.slice(0, 140), (await r.text().catch(() => "")).slice(0, 160).replace(/\s+/g, " ")); });
p.on("console", (m) => { if (m.type() === "error") console.log("console.error", m.text().slice(0, 200)); });
await H.goto(p, "#/mygames"); await p.waitForSelector(`article[data-eid='rep-${slug}-paid-100']`, { timeout: 30000 }); await H.sleep(1500);
await p.locator(`article[data-eid='rep-${slug}-paid-100'] button:text-is('Open control room')`).first().click(); await H.sleep(20000); console.log("final", p.url()); console.log((await H.text(p, "body")).slice(0, 300));
await b.close();
