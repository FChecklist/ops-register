// read-only exploration of a game's PLAYER page (what the join form and the play screen are made of). usage: node explorePlay.mjs tambola|bingo|luckydraw
import * as H from "./lib/h.mjs";
const game = process.argv[2] || "bingo"; const port = H.PORTS[{ tambola: "housie", bingo: "bingo", luckydraw: "luckydraw" }[game]];
const g = await H.makeGame(game, { kind: "ex", size: 10, startInSec: 70 });
H.d1(game, `INSERT OR IGNORE INTO kv (k, v) VALUES ('pub/${g.id}', '1')`); console.log("game", g.id, "port", port);
const dump = async (p, label) => {
  const o = await p.evaluate(() => {
    const rows = [];
    for (const e of document.querySelectorAll("body *")) {
      if (!e.matches("input,button,a,select,textarea,[data-tap],[data-claim],[data-cell],[role=button],h1,h2,h3,[id]")) continue;
      const attrs = [...e.attributes].filter((a) => /^data-|^type$|^name$|^href$/.test(a.name)).map((a) => "[" + a.name + "=" + String(a.value).slice(0, 24) + "]").join("");
      const cls = e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
      rows.push(e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + cls + attrs + " :: " + (e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 40));
    }
    return { rows: [...new Set(rows)].slice(0, 90), rt: typeof window.__rt, text: document.body.innerText.slice(0, 500) };
  });
  console.log("---- " + label + " (window.__rt: " + o.rt + ")"); console.log(o.text.replace(/\n+/g, " | ")); console.log(o.rows.join("\n"));
};
const b = await H.openBrowser(); const ctx = await H.newCtx(b, { width: 420, height: 900 }); const p = await ctx.newPage();
await p.goto(`http://localhost:${port}/z?e=${g.id}`, { waitUntil: "domcontentloaded" }); await H.sleep(5000); await dump(p, "join page");
for (const bx of await p.$$("input[type=checkbox]")) await bx.check({ timeout: 2000 }).catch(() => {});
const ph = await p.$("#ph, input[type=tel], input[name=phone]"); if (ph) await ph.fill("9822100031").catch(() => {});
const nm = await p.$("#nm, input[name=name]"); if (nm) await nm.fill("Fake Player").catch(() => {});
const go = await p.$("#go, button[type=submit], button.zbtn, button.primary");
if (go) await go.click({ timeout: 5000 }).catch((e) => console.log("go click: " + e.message));
await H.sleep(6000); await dump(p, "after joining");
await p.screenshot({ path: `${H.R}/shots/explore-${game}.png` }); await b.close();
try { await H.gameCall(game, g.key, `/api/z/${g.id}/cancel`, { method: "POST", body: { confirmations: 3 } }); } catch { /* best effort */ }
