// node scripts\proof.mjs  -- the visible proof: fake organizer signs in at the LOCAL console (real UI), sees My games and Billing, opens a Housie game page in INR (visitor country IN) and US$ (country US). Screenshots + text in ..\shots.
import { launch, SHOTS } from "./lib/browser.mjs"; import { join } from "node:path"; import { writeFileSync } from "node:fs"; import { resetLimits } from "./lib/reset-limits.mjs";
resetLimits(); const log = []; const L = (...a) => { const s = a.join(" "); log.push(s); console.log(s); };
const money = (t) => [...new Set((t.match(/(?:₹|Rs\.?|INR|US\$|\$|USD)\s?[0-9][0-9,]*(?:\.[0-9]+)?/g) || []))].slice(0, 8).join("  ");
for (const country of ["IN", "US"]) {
  const { browser, ctx } = await launch(country); const p = await ctx.newPage();
  L(`\n===== visitor country ${country} =====`);
  await p.goto("http://localhost:9101/", { waitUntil: "networkidle" }); await p.waitForTimeout(800);
  await p.fill("#si-email", "demo1@demo-test.invalid"); await p.click("button[type=submit]:has-text('Get your code')");
  await p.waitForSelector("#si-code", { state: "visible" }); await p.fill("#si-code", "123456"); await p.click("button[type=submit]:has-text('Sign in')");
  await p.waitForSelector("a[href='#/mygames']", { timeout: 20000 }); L("signed in as the fake organizer:", await p.innerText("a#me").catch(() => "demo1@demo-test.invalid"));
  for (const [name, hash] of [["mygames", "#/mygames"], ["billing", "#/billing"]]) {
    await p.goto("http://localhost:9101/" + hash); await p.waitForSelector("text=rep-housie",{timeout:20000}).catch(()=>{}); await p.waitForTimeout(1500);
    const t = (await p.innerText("#app").catch(() => p.innerText("body"))); L(`--- console ${name} (${country}) ---`); L(t.slice(0, 1400)); L("amounts seen:", money(t));
    await p.screenshot({ path: join(SHOTS, `console-${name}-${country}.png`), fullPage: true });
  }
  { await p.goto("http://localhost:9101/#/billing"); await p.waitForSelector("text=rep-housie-unpaid-100",{timeout:20000}).catch(()=>{}); await p.waitForTimeout(800);
    await p.locator("text=rep-housie-unpaid-100").first().locator("xpath=ancestor::*[.//button or .//a][1]").locator("button:has-text('Pay'), a:has-text('Pay')").first().click().catch((e)=>L("click pay failed",e.message.slice(0,80))); await p.waitForTimeout(5000);
    const t2 = await p.innerText("#app").catch(()=>p.innerText("body")); L(`--- console pay screen, Housie game (${country}) ---`); L(t2.slice(0, 1200)); L("amounts seen:", money(t2));
    await p.screenshot({ path: join(SHOTS, `console-pay-housie-${country}.png`), fullPage: true }); }
  await p.goto("http://localhost:9102/", { waitUntil: "networkidle" }).catch(() => {}); await p.waitForTimeout(1500);
  { const t = await p.innerText("body"); L(`--- Housie home page (${country}) ---`); L(t.slice(0, 700)); L("amounts seen:", money(t)); await p.screenshot({ path: join(SHOTS, `housie-home-${country}.png`), fullPage: true }); }
  await browser.close();
}
writeFileSync(join(SHOTS, "proof.txt"), log.join("\n")); L("\nsaved", join(SHOTS, "proof.txt"));
