// GROUP A  console: sign-in, Home, My games, Billing (R01-R03, R10-R17). Written for console 0.4.12. Fake organizers only.
import * as H from "./lib/h.mjs"; const { ok, eq, has, lacks, text, goto } = H;
const nextGroupText = (p) => p.$$eval("#mg-body h2.sechead", (h) => h.map((x) => x.innerText.trim()));
let b; const ORG = H.FAKE.org2; let GAMES3 = null;
const unpaid3 = async () => GAMES3 ||= { tambola: await H.makeGame("tambola", { kind: "pay", state: "unpaid", email: ORG }) };
const cases = [
 { id: "R01", fn: async (t) => { // sign in through the real screen
    const ctx = await H.newCtx(b); const p = t.page = await ctx.newPage(); await H.signInUI(p, H.FAKE.org);
    await p.waitForSelector("#h-next", { timeout: 25000 });
    eq((await p.innerText("#me")).trim(), H.FAKE.org, "signed-in e-mail shown in the top bar");
    has(await text(p), "Your next game", "Home shows the Your next game card");
    return "signed in as " + H.FAKE.org + "; Home shows the 'Your next game' card"; } },
 { id: "R02", fn: async (t) => { // Home order: next-game card, then To do (max 3), then the big Create button
    const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); await p.goto(H.CON + "/#/home"); await p.waitForSelector("#h-next"); await p.waitForSelector("a.big[href='#/create']");
    const order = await p.evaluate(() => { const g = (s) => document.querySelector(s); const a = g("#h-next"), c = g("#h-attn"), d = g("a.big[href='#/create']"); const pos = (x, y) => !!(x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING); return { hasAttn: !!c, nextBeforeAttn: c ? pos(a, c) : null, attnBeforeCreate: c ? pos(c, d) : null, nextBeforeCreate: pos(a, d), todo: c ? c.closest("section").querySelectorAll(".row").length : 0, bigText: d.innerText.trim() }; });
    ok(order.nextBeforeCreate, "the next-game card is above the big Create button"); ok(order.hasAttn, "a To do list is shown (demo1 has unpaid games)");
    ok(order.nextBeforeAttn && order.attnBeforeCreate, "order is next-game card, To do, Create button"); ok(order.todo >= 1 && order.todo <= 3, "To do has 1 to 3 items, saw " + order.todo);
    eq(order.bigText, "Create a new game", "big button words");
    return `order next-game > To do (${order.todo} items) > 'Create a new game'`; } },
 { id: "R03", fn: async (t) => {
    const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); await p.goto(H.CON + "/#/home"); await p.waitForSelector("header.top nav a");
    const items = await p.$$eval("header.top nav a", (a) => a.map((x) => x.innerText.trim())); eq(items.join(" | "), "Home | My games | Create New | Billing | Account", "top bar words and order");
    return "top bar: " + items.join(" | "); } },
 { id: "R10", fn: async (t) => {
    const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); await goto(p, "#/mygames"); await p.waitForSelector("#mg-h-next", { timeout: 30000 }); await H.sleep(2500);
    const chips = await p.$$eval(".seg label", (l) => l.map((x) => x.innerText.trim())); eq(chips.join("|"), "All|Next and Current|Completed|Draft", "filter chips");
    const heads = await nextGroupText(p); eq(heads[0], "Your next game", "next-game card is the first section");
    const want = ["Your next game", "Other coming-up games", "Drafts", "Completed"]; eq(heads.join("|"), want.join("|"), "section order");
    lacks(await text(p, "#mg-body"), /null/, "stray word null on My games"); return "chips " + chips.join("|") + "; sections " + heads.join(" > "); } },
 { id: "R11", fn: async (t) => {
    const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); await goto(p, "#/mygames"); await p.waitForSelector("#mg-h-next", { timeout: 30000 }); await H.sleep(2500);
    const cards = await p.$$eval("article.nextcard, article.gcard[data-group='next']", (a) => a.map((c) => ({ eid: c.dataset.eid, btn: [...c.querySelectorAll("button")].map((b) => b.innerText.trim()) })));
    ok(cards.length >= 4, "at least 4 live/upcoming cards (seeded), saw " + cards.length); const bad = cards.filter((c) => !c.btn.includes("Open control room")); eq(bad.length, 0, "cards without 'Open control room': " + bad.map((c) => c.eid).join(","));
    return cards.length + " live/upcoming cards, every one has 'Open control room'"; } },
 { id: "R12", fn: async (t) => { // a finished game made on purpose (local D1: life row) so that View report can be seen
    const em = H.FAKE.org2; const g = await H.makeGame("bingo", { kind: "fin", state: "draft", days: 2, email: em }); H.d1("bingo", `INSERT OR REPLACE INTO life (eid, end_ms, end_src) VALUES ('${g.id}', ${Date.now() - 3600e3}, 'replica-test')`);
    const ctx = await H.signedCtx(b, { email: em }); const p = t.page = await ctx.newPage(); await goto(p, "#/mygames"); await p.waitForSelector("details.donebox", { timeout: 30000 }); await H.sleep(2500);
    const d = await p.$eval("details.donebox", (x) => ({ open: x.open, sum: x.querySelector("summary").innerText.trim(), lines: [...x.querySelectorAll("li.doneline")].map((l) => ({ id: l.dataset.eid, btns: [...l.querySelectorAll("button")].map((b) => b.textContent.trim()), kids: l.children.length })) }));
    eq(d.open, false, "Completed box is collapsed at first"); has(d.sum, /^Completed games \(\d+\)/, "summary words");
    const mine = d.lines.find((l) => l.id === g.id); ok(mine, "the finished test game is in the Completed list"); eq(mine.btns.join(","), "View report", "finished game button");
    const bad = d.lines.filter((l) => l.btns.length !== 1); eq(bad.length, 0, "every completed line has exactly one button");
    const stray = (await text(p, "#mg-body")).match(/null/g); try { await H.gameCall("bingo", g.key, `/api/z/${g.id}/discard`, { method: "POST", body: {} }); } catch {}
     eq(stray ? stray.length : 0, 0, "stray word 'null' on My games (the page printed it " + (stray ? stray.length : 0) + " times)");
    return `Completed box collapsed (${d.sum}); ${d.lines.length} one-line rows, finished game ${g.id} shows 'View report'`; } },
 { id: "R13", fn: async (t) => {
    const ctx = await H.signedCtx(b, { email: H.FAKE.org3 }); const p = t.page = await ctx.newPage(); await goto(p, "#/mygames"); await H.waitText(p, /No games yet\.|Nothing here\./); await H.sleep(1500);
    const tx = await text(p); has(tx, "No games yet.", "friendly empty text"); ok(await p.$("#outlet a.btn.main.big[href='#/create']"), "Create a new game button is there"); lacks(tx, "rep-", "no seeded game of another organizer shows");
    return "demo3 (no games) sees 'No games yet.' and a Create a new game button"; } },
 { id: "R14", fn: async (t) => {
    const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); await goto(p, "#/billing"); await p.waitForSelector("#bill-topay", { timeout: 30000 });
    const rows = await p.$$eval("#bill-topay > li", (l) => l.map((x) => ({ eid: x.dataset.eid, pay: [...x.querySelectorAll("button")].some((b) => b.innerText.trim() === "Pay"), link: !![...x.querySelectorAll("button.linklike")].find((b) => b.innerText.trim() === "copy payment link") })));
    const ids = rows.map((r) => r.eid); for (const g of H.GAMES) ok(ids.includes(`rep-${H.GSLUG[g]}-unpaid-100`), "To pay lists the seeded unpaid " + g + " game"); ; eq(rows.filter((r) => !r.pay || !r.link).length, 0, "each To pay row has Pay and the small copy payment link");
    const paid = await p.$eval("details.donebox[data-collapsed='paid']", (d) => ({ open: d.open, s: d.querySelector("summary").innerText.trim() })); eq(paid.open, false, "Paid list is collapsed"); has(paid.s, /^Paid \(\d+\)/, "Paid summary");
    return `To pay: ${rows.length} rows with Pay + copy payment link; ${paid.s} collapsed`; } },
];
// R15 / R16 / R17: press Pay on the unpaid Housie game (size 100) and read the amount on the /pay page
async function payAmount(p) { const eid = (await unpaid3()).tambola.id; await goto(p, "#/billing"); await p.waitForSelector("#bill-topay"); await p.locator(`#bill-topay > li[data-eid='${eid}'] button:text-is('Pay')`).click(); await p.waitForURL(/\/pay\//, { timeout: 30000 }); await p.waitForSelector("#due:not(:empty)", { timeout: 20000 }); return (await p.innerText("#due")).trim(); }
cases.push(
 { id: "R15", fn: async (t) => { const ctx = await H.signedCtx(b, { country: "IN", email: ORG }); const p = t.page = await ctx.newPage(); const due = await payAmount(p);
    has(due, "₹", "rupee sign"); lacks(due, /US\$|USD/, "no dollar words"); eq(due, "Amount due: ₹2,399", "Housie size 100 price in rupees (pack table)");
    const body = await text(p, "body"); lacks(body, /\bUSD\b/, "word USD is never shown"); return "visitor India: pay page says '" + due + "'"; } },
 { id: "R16", fn: async (t) => { const ctx = await H.signedCtx(b, { country: "US", email: ORG }); const p = t.page = await ctx.newPage(); const due = await payAmount(p);
    eq(due, "Amount due: US$ 34.00", "Housie size 100 price in US$ (pack table)"); const body = await text(p, "body"); lacks(body, /\bUSD\b/, "word USD is never shown"); lacks(body, /GST/i, "no GST word for a US$ payment"); lacks(due, "₹", "no rupee sign");
    return "visitor US: pay page says '" + due + "', no GST, no USD word"; } },
 { id: "R17", fn: async (t) => { const ctx = await H.signedCtx(b, { country: "IN", email: ORG }); const p = t.page = await ctx.newPage(); await goto(p, "#/billing"); await p.waitForSelector("#bill-cur");
    await p.click("#bill-cur button[data-cur='USD']"); eq(await p.getAttribute("#bill-cur button[data-cur='USD']", "aria-pressed"), "true", "US$ button is pressed");
    const usd = await payAmount(p); eq(usd, "Amount due: US$ 34.00", "after switching to US$");
    await goto(p, "#/billing"); await p.waitForSelector("#bill-cur"); await p.click("#bill-cur button[data-cur='INR']"); const inr = await payAmount(p); eq(inr, "Amount due: ₹2,399", "after switching back to rupees");
    return `visitor India switched Billing to US$ -> '${usd}', back to rupees -> '${inr}' (Housie pack table values)`; } },
);
b = await H.openBrowser();
try { await H.runCases("A console-signin-home-mygames-billing", cases); } finally { await b.close(); }
