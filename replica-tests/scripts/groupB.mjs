// GROUP B  Create New: the mandatory choice and the hand-over to each game's own wizard (R04-R09). Console 0.4.12. Uses fake organizer demo2 (a clean one), drafts made are deleted at the end.
import * as H from "./lib/h.mjs"; const { ok, eq, has, lacks, text, goto } = H;
const EM = H.FAKE.org2; let b;
const idsOf = async (game) => { const c = await H.api(EM); const k = await c.gameKey(game); const h = await H.gameCall(game, k, "/api/history"); return { k, ids: (h.json?.engagements || []).map((e) => e.id) }; };
const countAll = async () => { let n = 0; for (const g of H.GAMES) n += (await idsOf(g)).ids.length; return n; };
const made = []; // drafts the tests made (removed at the end)
async function choose(p, game) { await goto(p, "#/create"); await p.waitForSelector("input.gamepick-radio"); await p.click(`label.gamecard[data-game='${game}']`); eq(await p.isChecked(`#gp-${game}`), true, "radio ticked after a click on the card"); eq(await p.isDisabled("button[data-continue]"), false, "Continue is on after a choice"); }
async function handoff(t, game, label, port) {
  const before = (await idsOf(game)).ids; const ctx = await H.signedCtx(b, { email: EM }); const p = t.page = await ctx.newPage(); await choose(p, game);
  await Promise.all([p.waitForURL((u) => u.port === String(port), { timeout: 60000 }), p.click("button[data-continue]")]);
  await p.waitForLoadState("domcontentloaded"); await H.sleep(2500);
  const u = new URL(p.url()); eq(u.port, String(port), label + " site port"); let clicked = false;
  const open = p.locator("button:has-text('Open your game'), a:has-text('Open your game'), main button:text-is('Open'), main a:text-is('Open'), button:text-is('Open')").first(); if (await open.isVisible().catch(() => false)) { await open.click(); clicked = true; }
  await H.waitText(p, /Date and time|Start a new game|Your progress/, 100000); await H.sleep(1500); const body = await text(p, "body");
  const after = (await idsOf(game)).ids; const mine = after.filter((x) => !before.includes(x)); mine.forEach((id) => made.push({ game, id }));
  return { body, url: p.url(), id: mine[0], clicked, drafts: mine.length };
}
function wizard(r, name) { has(r.body, /Date and time|Start a new game|Your progress/, name + " own first screen (wizard step 1 'Date and time', or its organizer page with 'Start a new game')"); const own = /Date and time/.test(r.body) ? "wizard step 1 'Date and time'" : "its own organizer page with 'Start a new game'"; return `${name} own screen opened at ${new URL(r.url).host}${r.clicked ? " (after the one-time 'Open your game' button)" : ""}: ${own}`; }
const cases = [
 { id: "R04", fn: async (t) => { const ctx = await H.signedCtx(b, { email: EM }); const p = t.page = await ctx.newPage(); await goto(p, "#/create"); await p.waitForSelector("input.gamepick-radio");
    const v = await p.$$eval("input.gamepick-radio", (r) => r.map((x) => ({ game: x.value, checked: x.checked, name: x.closest("label").innerText.trim() })));
    eq(v.map((x) => x.game).join(","), "tambola,bingo,luckydraw", "radio cards order Housie, Bingo, Lucky Draw"); eq(v.filter((x) => x.checked).length, 0, "no radio ticked");
    eq(await p.isDisabled("button[data-continue]"), true, "Continue disabled"); eq(await p.isDisabled("button[data-free]"), true, "free button disabled");
    eq(await p.getAttribute("fieldset.gamepick", "role"), "radiogroup", "radiogroup role"); eq(await p.getAttribute("fieldset.gamepick", "aria-required"), "true", "aria-required");
    return "3 radio cards " + v.map((x) => x.name).join(" / ") + "; none ticked; Continue and free button disabled"; } },
 { id: "R05", fn: async (t) => { const n0 = await countAll(); const ctx = await H.signedCtx(b, { email: EM }); const p = t.page = await ctx.newPage(); await goto(p, "#/create"); await p.waitForSelector("input.gamepick-radio");
    await p.focus("#gp-tambola"); await p.keyboard.press("Enter"); await H.sleep(500); // 1) keyboard Enter on a radio: no submit possible (button is off): nothing happens
    await p.evaluate(() => document.querySelector("form[data-create-form]").requestSubmit()); // 2) forced submit with nothing ticked
    await p.waitForSelector("#gamepick-error:not([hidden])", { timeout: 8000 }); eq((await p.innerText("#gamepick-error")).trim(), "Please choose a game to go on.", "kind message");
    eq(await p.evaluate(() => document.activeElement && document.activeElement.className), "gamepick-radio", "focus is on the radio group (first radio)"); eq(await p.getAttribute("fieldset.gamepick", "aria-invalid"), "true", "group marked invalid");
    ok(/#\/create/.test(p.url()) && new URL(p.url()).port === String(H.PORTS.console), "still on the Create page"); await H.sleep(1500); eq(await countAll(), n0, "no game was created (games before = after)");
    return "forced submit: message 'Please choose a game to go on.', focus on radios, still on Create, games " + n0 + " -> " + n0; } },
 { id: "R06", fn: async (t) => { const n0 = await countAll(); const c = await H.api(EM);
    const a = await c.raw("/auth/begin", { method: "POST", body: {} }); const b2 = await c.raw("/auth/begin", { method: "POST", body: { game: "nope" } }); const c3 = await c.raw("/auth/begin", { method: "POST", body: { game: "constructor" } }); const good = await c.raw("/auth/begin", { method: "POST", body: { game: "tambola" } });
    eq(a.status, 400, "no game id -> 400"); eq(a.json?.error, "choose_game", "no game id -> choose_game"); eq(b2.status, 400, "bad id -> 400"); eq(c3.status, 400, "prototype-name id -> 400"); eq(good.status, 200, "a real game id still works");
    has(String(a.json?.message), "Please choose a game to go on.", "kind words"); eq(await countAll(), n0, "no game created by the refused calls");
    const anon = await fetch(H.CON + "/auth/begin", { method: "POST", headers: { "content-type": "application/json", "x-console": "1", origin: H.CON }, body: "{}" }); ok(anon.status === 401 || anon.status === 400, "signed-out call is refused, got " + anon.status);
    return `no id ${a.status} ${a.json?.error}; bad id ${b2.status}; 'constructor' ${c3.status}; real id ${good.status}; signed-out ${anon.status}; games unchanged (${n0})`; } },
 { id: "R07", timeout: 200, fn: async (t) => wizard(await handoff(t, "tambola", "Housie", H.PORTS.housie), "Housie") },
 { id: "R08", timeout: 200, fn: async (t) => { const r = await handoff(t, "bingo", "Bingo", H.PORTS.bingo); return wizard(r, "Bingo"); } },
 { id: "R09", timeout: 200, fn: async (t) => { const r = await handoff(t, "luckydraw", "Lucky Draw", H.PORTS.luckydraw); return wizard(r, "Lucky Draw"); } },
];
b = await H.openBrowser();
try { await H.runCases("B create-and-mandatory-choice", cases); }
finally { for (const m of made) { try { const k = (await idsOf(m.game)).k; await H.gameCall(m.game, k, `/api/z/${m.id}/discard`, { method: "POST", body: {} }); } catch {} } await b.close(); }
