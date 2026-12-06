// node scripts\health.mjs  -- hits every part and prints OK/FAIL. Exit code 1 if any FAIL.
import { readFileSync } from "node:fs"; import { join } from "node:path"; import { ROOT } from "./lib/env.mjs";
const M = JSON.parse(readFileSync(join(ROOT, "scripts/lib/manifest.json"), "utf8"));
const get = async (url, ms = 20000) => { try { const r = await fetch(url, { signal: AbortSignal.timeout(ms) }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {} return { status: r.status, j, t }; } catch (e) { return { status: 0, err: String(e.message || e) }; } };
const rows = []; let bad = 0;
const row = (name, ok, detail) => { rows.push(`${ok ? "OK  " : "FAIL"} ${name.padEnd(30)} ${detail}`); if (!ok) bad++; };
for (const p of M) {
  const base = `http://localhost:${p.port}`; const r = await get(base + p.version_url);
  if (r.status !== 200) { row(p.part + " :" + p.port, false, `no answer (${r.err || "HTTP " + r.status})`); continue; }
  if (p.part === "moneypenny") { row("moneypenny :" + p.port, r.j?.ok === true && r.j?.db === true && r.j?.rail?.ok === true && r.j?.fx?.state === "fresh", `db=${r.j?.db} rail.ok=${r.j?.rail?.ok} fx=${r.j?.fx?.state}`); continue; }
  if (["razorpay", "mailsink"].includes(p.part)) { row(p.part + " :" + p.port, r.j?.ok === true, JSON.stringify(r.j)); continue; }
  const v = r.j?.version, c = String(r.j?.commit || "").slice(0, 12);
  if (p.part === "itservices") { const pg = await get(base + "/api/pay/ping"); row("itservices :" + p.port, v === p.live && pg.j?.ok === true, `version ${v} (live ${p.live}) ping=${pg.j?.ok}`); continue; }
  row(`${p.part} :${p.port}`, v === p.live && (!c || p.commit.startsWith(c) || c.startsWith(p.commit.slice(0, 7))), `version ${v} (live ${p.live}) commit ${c || "-"} (live ${p.commit})`);
}
// the bridge between console and each game: capabilities must answer
for (const [g, port] of [["housie", 9102], ["bingo", 9103], ["luckydraw", 9104]]) { const r = await get(`http://localhost:${port}/api/console/capabilities`); row(`${g} console bridge`, r.status === 200 && r.j?.ok !== false, r.status === 200 ? `game=${r.j?.game} bridgeSchema=${r.j?.bridgeSchema}` : `HTTP ${r.status}`); }
// replica-only beacon stand-in (not a product part; only game-play tests R32-R34/R44-R47 need it, so "not running" is a note, not a failure)
{ const r = await get("http://localhost:9109/health"); rows.push((r.j?.ok ? "OK  " : "note") + " " + "beacon stand-in :9109".padEnd(30) + " " + (r.j?.ok ? "pubkey " + String(r.j.pubkey).slice(0, 12) + "... latest round " + r.j.latest : "not running (start: svc.ps1 start beacon)")); }
// payment chain: IT Services answers Moneypenny's site key
{ const r = await get("http://localhost:9105/health"); row("chain: moneypenny -> IT Services rail", r.j?.rail?.ok === true, JSON.stringify(r.j?.rail)); }
console.log(rows.join("\n")); console.log(`\n${bad === 0 ? "ALL OK" : bad + " FAIL"}  (${rows.length} checks, ${new Date().toISOString()})`); process.exit(bad ? 1 : 0);
