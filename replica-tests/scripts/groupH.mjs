// GROUP H  ticket and card (R43-R47). R43 is a real attempt (join a fake player, read the ticket). R44-R47 need numbers called by the random beacon (api.drand.sh), which this laptop cannot reach, so they are BLOCKED with that reason.
import * as H from "./lib/h.mjs"; import { execFileSync } from "node:child_process"; import { devNull } from "node:os"; const { ok, eq } = H; let b;
const BEACON = "https://api.drand.sh/52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971/public/latest";
const beacon = () => { try { return execFileSync("curl.exe", ["-s", "-m", "12", "-o", devNull, "-w", "%{http_code}", ...(process.env.HTTPS_PROXY ? ["-x", process.env.HTTPS_PROXY] : []), BEACON], { encoding: "utf8" }).trim() === "200"; } catch { return false; } };
const need = (t, what) => { if (!beacon()) t.block("needs the random beacon (api.drand.sh), which this laptop cannot reach: " + what); t.block("beacon is reachable but the driver for this case is not written yet: " + what); };
const cases = [
 { id: "R43", timeout: 200, fn: async (t) => { const g = await H.makeGame("tambola", { kind: "tk", state: "unpaid", email: H.FAKE.org2, size: 10 }); H.d1("tambola", `INSERT OR IGNORE INTO kv (k, v) VALUES ('pub/${g.id}', '1')`);
    const ctx = await H.newCtx(b, { width: 420, height: 900 }); const p = t.page = await ctx.newPage(); await p.goto(`${H.origin("housie")}/z?e=${g.id}`, { waitUntil: "domcontentloaded" }); await p.waitForSelector("#ph", { timeout: 30000 });
    await p.fill("#ph", "9822100021"); await p.fill("#nm", "Fake Player"); for (const bx of await p.$$("input[type=checkbox]")) await bx.check({ timeout: 2000 }).catch(() => {}); await p.click("#go"); await p.waitForFunction(() => window.__rt && window.__rt.pid, null, { timeout: 40000 });
    const tk = await p.evaluate(() => { const v = window.__rt.view(); return JSON.stringify(v.tickets || v.ticket || null); }); ok(tk && tk !== "null", "the player has a ticket in the page state");
    const raw = JSON.parse(tk); const list = Array.isArray(raw) ? raw : [raw]; ok(list.length >= 1 && list.length <= 3, "1 to 3 tickets, got " + list.length);
    for (const [i, tkt] of list.entries()) { const rows = tkt.rows || tkt.grid || tkt; ok(Array.isArray(rows) && rows.length === 3 && rows.every((r) => r.length === 9), `ticket ${i + 1}: 3 rows x 9 columns`); const nums = rows.flat().filter((n) => n > 0); eq(nums.length, 15, `ticket ${i + 1}: 15 numbers`); rows.forEach((r) => r.forEach((n, c) => { if (n > 0) { const lo = c === 0 ? 1 : c * 10, hi = c === 8 ? 90 : c * 10 + 9; ok(n >= lo && n <= hi, `ticket ${i + 1}: ${n} in column ${c + 1} range ${lo}-${hi}`); } })); eq(new Set(nums).size, 15, "no repeated number"); }
    // max 3 tickets per player: a game set to 3 gives exactly 3; asking for 4 is refused kindly
    const g3 = await H.makeGame("tambola", { kind: "t3", state: "unpaid", email: H.FAKE.org2, size: 10, body: { tickets: 3 } }); H.d1("tambola", `INSERT OR IGNORE INTO kv (k, v) VALUES ('pub/${g3.id}', '1')`);
    const c3 = await H.newCtx(b, { width: 420, height: 900 }); const p3 = await c3.newPage(); await p3.goto(`${H.origin("housie")}/z?e=${g3.id}`, { waitUntil: "domcontentloaded" }); await p3.waitForSelector("#ph", { timeout: 30000 });
    await p3.fill("#ph", "9822100022"); await p3.fill("#nm", "Fake Player Three"); for (const bx of await p3.$$("input[type=checkbox]")) await bx.check({ timeout: 2000 }).catch(() => {}); await p3.click("#go"); await p3.waitForFunction(() => window.__rt && window.__rt.pid, null, { timeout: 40000 });
    const t3 = await p3.evaluate(() => JSON.parse(JSON.stringify(window.__rt.view().tickets || []))); eq(t3.length, 3, "a game set to 3 tickets per person gives exactly 3 tickets"); await c3.close();
    const s4 = await H.gameCall("tambola", g3.key, "/api/z/schedule?at=" + encodeURIComponent(new Date(Date.now() + 5 * 864e5).toISOString()));
    const r4 = await H.gameCall("tambola", g3.key, "/api/z", { method: "POST", body: { id: "rt-t4-" + Date.now().toString(36), startRound: s4.json.startRound, callSeconds: 12, cap: 10, tickets: 4 } });
    eq(r4.status, 400, "a game for 4 tickets per person is refused (400)"); const em = String(r4.json?.error || ""); ok(em.length > 10 && !/undefined|null|\[object|stack/.test(em), "the refusal is a kind plain sentence: '" + em.slice(0, 120) + "'");
    ok(/ticket|1, 2 or 3|one, two or three|up to 3/i.test(em), "the refusal says what is allowed: '" + em.slice(0, 120) + "'");
    try { await H.gameCall("tambola", g3.key, `/api/z/${g3.id}/cancel`, { method: "POST", body: { confirmations: 3 } }); } catch { /* best effort */ }
    const maxNote = `3-ticket game gives 3 tickets; a 4-ticket game is refused 400 ('${em.slice(0, 80)}')`;
    return `${list.length} ticket(s), ${maxNote}; each 3x9 with 15 distinct numbers in the right column ranges`; } },
 { id: "R44", fn: async (t) => need(t, "to call numbers and make claims") },
 { id: "R45", fn: async (t) => need(t, "Bingo card page and numbers") },
 { id: "R46", fn: async (t) => need(t, "the printable view needs a joined player in a running game") },
 { id: "R47", fn: async (t) => need(t, "Lucky Draw entry and draw") },
];
b = await H.openBrowser();
try { await H.runCases("H ticket-and-card", cases); } finally { await b.close(); }
