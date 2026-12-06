// GROUP G  keyboard and focus (R40): Tab through Create and My games, radios by arrow keys, visible focus.
import * as H from "./lib/h.mjs"; const { ok, eq, goto } = H; let b;
async function tabWalk(p, startSel, maxTabs = 80) {
  const interactive = await p.$$eval("#outlet a[href], #outlet button:not([disabled]), #outlet input:not([disabled]), #outlet summary, #outlet [tabindex='0']", (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; }).length);
  await p.evaluate(() => { document.activeElement && document.activeElement.blur(); window.scrollTo(0, 0); }); await p.focus("header.top nav a"); const seen = new Set(); const noRing = []; let sawOutlet = 0;
  for (let i = 0; i < maxTabs; i++) { await p.keyboard.press("Tab"); const f = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); const ring = (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== "none") ; const inOutlet = !!e.closest("#outlet"); return { key: e.tagName + "|" + (e.id || e.getAttribute("href") || e.name || e.innerText || "").slice(0, 40) + "|" + [...document.querySelectorAll(e.tagName)].indexOf(e), ring: !!ring, inOutlet }; }); if (!f) continue; if (seen.has(f.key)) break; seen.add(f.key); if (f.inOutlet) { sawOutlet++; if (!f.ring) noRing.push(f.key); } }
  return { interactive, reached: sawOutlet, noRing }; }
const cases = [
 { id: "R40", timeout: 200, fn: async (t) => { const ctx = await H.signedCtx(b); const p = t.page = await ctx.newPage(); const out = [];
    await goto(p, "#/create"); await p.waitForSelector("input.gamepick-radio"); await H.sleep(1500);
    // radios by arrow keys: focus the first radio, Down/Right moves the tick to the next game
    await p.focus("#gp-tambola"); await p.keyboard.press("ArrowDown"); await H.sleep(300); eq(await p.isChecked("#gp-bingo"), true, "ArrowDown ticks the second game (Bingo)"); await p.keyboard.press("ArrowRight"); await H.sleep(300); eq(await p.isChecked("#gp-luckydraw"), true, "ArrowRight ticks the third game (Lucky Draw)");
    await p.keyboard.press("ArrowUp"); await H.sleep(300); eq(await p.isChecked("#gp-bingo"), true, "ArrowUp goes back to Bingo"); eq(await p.isDisabled("button[data-continue]"), false, "Continue is on after arrows");
    await p.reload(); await p.waitForSelector("input.gamepick-radio"); await H.sleep(1500); await p.click("label.gamecard[data-game='tambola']"); const c = await tabWalk(p); ok(c.reached >= 3, "Tab reaches the controls on Create, reached " + c.reached); eq(c.noRing.join(","), "", "controls with no visible focus mark on Create"); out.push(`Create: ${c.reached} stops of ${c.interactive} controls (radios count once per group)`);
    await goto(p, "#/mygames"); await p.waitForSelector("#mg-h-next", { timeout: 30000 }); await H.sleep(2500); const m = await tabWalk(p, null, 120); ok(m.reached >= 8, "Tab reaches the controls on My games, reached " + m.reached); eq(m.noRing.join(","), "", "controls with no visible focus mark on My games"); out.push(`My games: ${m.reached} stops of ${m.interactive} controls`);
    return "arrow keys move the radio tick; Tab reaches controls with a visible focus mark; " + out.join("; "); } },
];
b = await H.openBrowser();
try { await H.runCases("G a11y", cases); } finally { await b.close(); }
