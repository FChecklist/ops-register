// Housie pricing page for an Indian visitor (INR) and a US visitor (US$): the page picks the currency by country (1.17.7); the replica country switch stands in for Cloudflare's country field.
import { launch, SHOTS } from "./lib/browser.mjs"; import { join } from "node:path"; import { writeFileSync, appendFileSync } from "node:fs";
const out = join(SHOTS, "proof-housie-currency.txt"); writeFileSync(out, "");
for (const country of ["IN", "US"]) {
  const { browser, ctx } = await launch(country); const p = await ctx.newPage();
  await p.goto("http://localhost:9102/pricing", { waitUntil: "networkidle" }); await p.waitForTimeout(1500);
  const meta = await p.$$eval("meta", (m) => m.filter((x) => /cur/i.test(x.name || "")).map((x) => x.name + "=" + x.content));
  const t = await p.innerText("body"); const am = [...new Set(t.match(/(?:₹|US\$|\$)\s?[0-9][0-9,]*/g) || [])].slice(0, 10);
  const line = `visitor country ${country}: meta ${JSON.stringify(meta)}; amounts on /pricing: ${am.join("  ")}`; console.log(line); appendFileSync(out, line + "\n");
  await p.screenshot({ path: join(SHOTS, `housie-pricing-${country}.png`) }); await browser.close();
}
{ const { browser, ctx } = await launch("IN"); const p = await ctx.newPage();
  for (const [name, url] of [["housie-game-page", "http://localhost:9102/z.html?e=rep-housie-paid-100"], ["housie-organizer-page-unpaid", "http://localhost:9102/zc.html?e=rep-housie-unpaid-100"]]) {
    await p.goto(url, { waitUntil: "networkidle" }).catch(() => {}); await p.waitForTimeout(2500); const t = (await p.innerText("body")).replace(/\s+/g, " ").slice(0, 300);
    const line = `${name}: ${url} -> ${t}`; console.log(line); appendFileSync(out, line + "\n"); await p.screenshot({ path: join(SHOTS, name + ".png") }); }
  await browser.close(); }
