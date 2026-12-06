import * as H from "./lib/h.mjs";
const b = await H.openBrowser(); const ctx = await H.signedCtx(b); const p = await ctx.newPage();
for (const [n, port] of [["home", 9100], ["housie", 9102], ["bingo", 9103], ["luckydraw", 9104]]) {
  await p.goto(`http://localhost:${port}/`, { waitUntil: "domcontentloaded" }); await H.sleep(3500);
  console.log("\n###", n, await p.title(), "|", (await p.$$eval("a,button", (a) => a.filter((x) => /create|start|console|sign in|set up/i.test(x.innerText + (x.getAttribute("href") || ""))).slice(0, 14).map((x) => (x.innerText || "").trim().replace(/\s+/g, " ").slice(0, 30) + " -> " + (x.getAttribute("href") || "(button)")))).join(" ; "));
}
for (const n of ["housie", "bingo", "luckydraw"]) {
  const eid = `rep-${n}-paid-100`; const c = await ctx.newPage(); await H.goto(c, "#/mygames"); await H.sleep(3000);
  await c.locator(`article[data-eid='${eid}'] button:text-is('Open control room')`).first().click().catch((e) => console.log("click fail", e.message.slice(0, 80))); await H.sleep(7000);
  console.log("\n### control", n, c.url(), "|", (await H.text(c, "body")).replace(/\s+/g, " ").slice(0, 300)); await c.close();
}
await b.close();
