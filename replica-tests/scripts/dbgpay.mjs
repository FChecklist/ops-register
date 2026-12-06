import * as H from "./lib/h.mjs";
const g = await H.makeGame("tambola", { kind: "dbg", size: 100, email: H.FAKE.org2 });
const b = await H.openBrowser(); const ctx = await H.signedCtx(b, { email: H.FAKE.org2 }); const p = await ctx.newPage();
p.on("response", async (r) => { const u = r.url(); if (/pay|billing/.test(u) && !/\.(js|css|png)/.test(u)) console.log(r.status(), r.request().method(), u.slice(0, 110), (await r.text().catch(() => "")).slice(0, 220)); });
p.on("console", (m) => { if (m.type() === "error") console.log("console.error", m.text().slice(0, 200)); });
await H.goto(p, "#/billing"); await p.waitForSelector("#bill-topay"); await H.sleep(2000);
await p.locator(`#bill-topay > li[data-eid='${g.id}'] button:text-is('Pay')`).click(); await H.sleep(12000); console.log("url", p.url()); console.log((await H.text(p, "body")).slice(0, 400));
await b.close(); try { await H.gameCall("tambola", g.key, `/api/z/${g.id}/discard`, { method: "POST", body: {} }); } catch {}
