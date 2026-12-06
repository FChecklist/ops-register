// GROUP D  hand-offs and sites (R27-R31, R41, R42). Console 0.4.12 in front of the three games; home 2.6.4 (R30 needs 2.6.5).
import * as H from "./lib/h.mjs"; const { ok, eq, has, lacks, text, goto } = H;
let b;
const PORT = { tambola: H.PORTS.housie, bingo: H.PORTS.bingo, luckydraw: H.PORTS.luckydraw };
// open the control room from My games for a PAID game and for an UNPAID game; the person must stay on the game site (no bounce back to the console = no pay loop)
async function control(t, game) {
  const slug = H.GSLUG[game]; const out = [];
  for (const kind of ["paid-100", "unpaid-100"]) {
    const eid = `rep-${slug}-${kind}`; const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); await goto(p, "#/mygames"); await p.waitForSelector(`article[data-eid='${eid}']`, { timeout: 30000 }); await H.sleep(1500);
    const hops = []; p.on("framenavigated", (f) => { if (f === p.mainFrame()) hops.push(new URL(f.url()).port + new URL(f.url()).pathname); });
    await p.locator(`article[data-eid='${eid}'] button:text-is('Open control room')`).first().click();
    await p.waitForURL((u) => u.port === String(PORT[game]), { timeout: 45000 }); await H.sleep(8000); { const op = p.locator("button:has-text('Open your game'), a:has-text('Open your game'), button:text-is('Open'), a:text-is('Open')").first(); if (await op.isVisible().catch(() => false)) { await op.click(); await H.sleep(3000); } } await H.waitText(p, new RegExp(eid + "|Your game|Game dashboard|Your progress"), 90000).catch(() => {}); /* slow first load of the organizer page is normal; the one-time Open button is by design */
    const u = new URL(p.url()); eq(u.port, String(PORT[game]), `${kind}: still on the ${slug} site 8 s later (no loop back to the console)`); ok(/\/zc(\.html)?$/.test(u.pathname), `${kind}: the organizer page (zc.html), got ${u.pathname}`);
    ok(!hops.some((h) => h.startsWith(String(H.PORTS.console)) && h.includes("/pay")), `${kind}: never sent to a console pay page (${hops.join(" > ")})`);
    const tx = await text(p, "body"); ok(tx.includes(eid) || p.url().includes(eid) || /Your game ·/.test(tx), `${kind}: the page is about this game (id in page or address, or the 'Your game' header)`); has(tx, /Game dashboard|Your game at a glance|Published and paid|payment due|Your progress|Registration is open/i, `${kind}: a control room (dashboard) is shown`);
    out.push(`${kind} -> ${u.host}${u.pathname}${u.search.slice(0, 30)} (${hops.length} hops)`); await ctx.close();
  } return out.join("; "); }
const cases = [
 { id: "R27", timeout: 200, fn: async (t) => "Housie control room: " + (await control(t, "tambola")) },
 { id: "R28", timeout: 200, fn: async (t) => "Bingo control room: " + (await control(t, "bingo")) },
 { id: "R29", timeout: 200, fn: async (t) => "Lucky Draw control room: " + (await control(t, "luckydraw")) },
 { id: "R30", fn: async (t) => { const v = await (await fetch(H.origin("home") + "/version.json")).json(); if (!/^2\.6\.(5|[6-9])|^2\.[7-9]/.test(String(v.version))) t.block(`home ${v.version} is in the replica; the button fix is Home 2.6.5 (not synced yet)`);
    const ctx = await H.signedCtx(b, { width: 1280 }); const p = t.page = await ctx.newPage(); await p.goto(H.origin("home") + "/", { waitUntil: "domcontentloaded" }); await H.sleep(5000);
    const label = await p.$$eval("nav.main a", (a) => a.map((x) => x.textContent.trim()).filter((s) => /open|sign in/i.test(s))); ok(label.length, "a top-bar button exists"); eq(label.find((s) => /open/i.test(s)), "Open Console", "top-bar button words (capital C, one space)");
    return "home " + v.version + " at 1280px signed in: top-bar button reads exactly 'Open Console'"; } },
 { id: "R31", timeout: 240, fn: async (t) => { const res = []; const bad = [];
    for (const [n, port] of [["home", 9100], ["housie", 9102], ["bingo", 9103], ["luckydraw", 9104]]) {
      const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); await p.goto(`http://localhost:${port}/`, { waitUntil: "domcontentloaded" }); await H.sleep(3500);
      const start = p.locator(`a[href*="${H.PORTS.console}/?from="]`).filter({ hasText: /^(Free up to 10|Sign in or start|Create your game)/i }).first(); await start.click({ timeout: 10000 }).catch(() => {}); await H.sleep(2500);
      await p.waitForURL((u) => u.port === String(H.PORTS.console), { timeout: 15000 }).catch(() => {}); await H.sleep(2500); const u = new URL(p.url()); const onCreate = u.port === String(H.PORTS.console) && /#\/create/.test(u.hash);
      res.push(`${n}: ${u.port === String(H.PORTS.console) ? "console" + (u.hash || u.search.slice(0, 24)) : "stayed " + u.host}`); if (!onCreate) bad.push(n); await ctx.close(); }
    eq(bad.join(","), "", "sites whose start button does NOT end on the console Create page (" + res.join("; ") + ")"); return "all four start buttons end on the console Create page: " + res.join("; "); } },
];
// R41  words on the legal pages of all five sites
const SITES = [["home", 9100], ["console", 9101], ["housie", 9102], ["bingo", 9103], ["luckydraw", 9104]];
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
cases.push({ id: "R41", timeout: 200, fn: async () => { const seen = []; const problems = [];
  for (const [n, port] of SITES) for (const path of ["/", "/terms", "/privacy", "/legal/terms", "/legal/privacy", "/refund", "/cancellation"]) {
    const r = await fetch(`http://localhost:${port}${path}`, { redirect: "follow" }).catch(() => null); if (!r || r.status !== 200) continue; const ct = r.headers.get("content-type") || ""; if (!/html/.test(ct)) continue; const tx = strip(await r.text()); if (tx.length < 200) continue;
    seen.push(`${n}${path}`); const bads = [[/Ghaziabad|Uttar Pradesh|Noida|Gurgaon|Gurugram|Indirapuram|Sector \d+/i, "an address/city word"], [/\bUSD\b/, "the word USD"], [/money.?back|refund(ed)? (to|into) your (card|bank|account)/i, "money-back wording"], [/courts? (of|at|in) (?!New Delhi)(Mumbai|Bengaluru|Bangalore|Chennai|Kolkata|Ghaziabad|Noida)/i, "a dispute city other than New Delhi"]];
    for (const [re, what] of bads) if (re.test(tx)) problems.push(`${n}${path}: ${what} (${(tx.match(re) || [""])[0]})`);
    if (/refund|cancel/i.test(tx) && /Moneypenny/i.test(tx) === false && /paid game/i.test(tx)) problems.push(`${n}${path}: talks of cancelling a paid game but does not say Moneypenny Credits`);
    if (/(dispute|jurisdiction|courts?)/i.test(tx) && /Delhi/.test(tx) === false && /(terms)/i.test(path)) problems.push(`${n}${path}: dispute clause without New Delhi`); }
  ok(seen.length >= 8, "at least 8 legal/footer pages were read, got " + seen.length); eq(problems.join(" | "), "", "legal-word problems"); return `${seen.length} pages read (${seen.join(" ").slice(0, 150)}): no address/city, no USD, no money-back wording, refund = Moneypenny Credits`; } });
// R42  headers
cases.push({ id: "R42", fn: async () => { const out = []; const probs = [];
  for (const [n, port] of SITES) { const r = await fetch(`http://localhost:${port}/`); const csp = r.headers.get("content-security-policy") || ""; const xfo = r.headers.get("x-frame-options") || "";
    if (!csp) { probs.push(`${n}: no content-security-policy header`); continue; } if (/razorpay/i.test(csp)) probs.push(`${n}: razorpay host in the page CSP`);
    if (n === "console") { const pay = await fetch(H.CON + "/auth/pubkey"); ok(pay.status === 200, "console pubkey answers"); if (!/frame-src[^;]*localhost:9106|frame-src[^;]*itservices|frame-src[^;]*'self'/.test(csp)) probs.push("console: CSP frame-src does not name the payment frame origin"); }
    else if (["housie", "bingo", "luckydraw"].includes(n)) { if (/frame-src[^;]*localhost:9106/.test(csp)) probs.push(`${n}: a game page may frame the payment origin`); }
    out.push(`${n}: CSP ${csp.length} chars, XFO '${xfo || "-"}'`); }
  eq(probs.join(" | "), "", "header problems"); return "no razorpay host in any page CSP; " + out.join("; ").slice(0, 200); } });
b = await H.openBrowser();
try { await H.runCases("D handoffs-and-sites", cases); } finally { await b.close(); }
