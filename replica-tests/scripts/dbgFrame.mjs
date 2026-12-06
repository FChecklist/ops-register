import * as H from "./lib/h.mjs";
const EM = H.FAKE.org2; const g = await H.makeGame("tambola", { kind: "dbgf", size: 100, email: EM });
const b = await H.openBrowser(); const ctx = await H.signedCtx(b, { email: EM, country: process.argv[2] || "IN" }); const p = await ctx.newPage();
p.on("console", (m) => { if (m.type() === "error") console.log("console.error", m.text().slice(0, 220)); });
p.on("requestfailed", (r) => console.log("REQFAIL", r.url().slice(0, 120), r.failure()?.errorText));
p.on("response", async (r) => { if (/pay\/link\/start/.test(r.url())) console.log("START BODY", (await r.text().catch(() => "")).slice(0, 700)); if (r.status() >= 400 || r.request().method() === "POST") console.log(r.request().method(), r.status(), r.url().slice(0, 130), r.status()); });
await H.goto(p, "#/billing"); await p.waitForSelector(`#bill-topay > li[data-eid='${g.id}']`); await p.locator(`#bill-topay > li[data-eid='${g.id}'] button:text-is('Pay')`).click();
await p.waitForURL(/\/pay\//, { timeout: 30000 }); await p.waitForSelector("#due:not(:empty)", { timeout: 25000 });
if (!(await p.inputValue("#mail"))) await p.fill("#mail", EM); await p.click("#go"); await H.sleep(15000);
console.log("frames:", p.frames().map((f) => f.url().slice(0, 100)).join(" | ")); for (const f of p.frames()) if (/9106/.test(f.url())) console.log("frame text:", (await f.locator("body").innerText().catch(() => "")).slice(0, 300), "| html:", (await f.content().catch(() => "")).slice(0, 300)); console.log("page text:", (await H.text(p, "body")).slice(0, 300));
await b.close(); try { await H.gameCall("tambola", g.key, `/api/z/${g.id}/cancel`, { method: "POST", body: { confirmations: 3 } }); } catch {}
