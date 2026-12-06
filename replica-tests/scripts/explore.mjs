import * as H from "./lib/h.mjs";
const b = await H.openBrowser(); const ctx = await H.signedCtx(b); const p = await ctx.newPage();
await p.goto(H.CON + "/", { waitUntil: "domcontentloaded" }); await p.waitForSelector("#outlet > *"); await H.sleep(2500);
console.log("HOME:", (await H.text(p, "#outlet")).slice(0, 900));
console.log("NAV:", JSON.stringify(await p.$$eval("header.top nav a", (a) => a.map((x) => x.innerText + "|" + x.getAttribute("href")))));
for (const h of ["#/create", "#/mygames", "#/billing"]) { await H.goto(p, h); await H.sleep(3500); console.log("\n=====", h, "\n" + (await H.text(p, "#outlet")).slice(0, 1800)); }
await b.close();
