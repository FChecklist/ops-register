// read-only: lists the start-like links/buttons on each site's home page (for fixing the R31 selector)
import * as H from "./lib/h.mjs";
const b = await H.openBrowser();
for (const [n, port] of [["home", 9100], ["housie", 9102], ["bingo", 9103], ["luckydraw", 9104]]) {
  const ctx = await H.signedCtx(b); const p = await ctx.newPage(); await p.goto(`http://localhost:${port}/`, { waitUntil: "domcontentloaded" }); await H.sleep(3500);
  const l = await p.$$eval("a,button", (els) => els.map((e) => ({ t: (e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 50), h: e.getAttribute("href") || "", id: e.id || "", c: String(e.className || "").slice(0, 30) })).filter((x) => /create|start|sign|console|new game|free/i.test(x.t + " " + x.h)));
  console.log("== " + n); for (const x of l) console.log(JSON.stringify(x)); await ctx.close();
}
await b.close();
