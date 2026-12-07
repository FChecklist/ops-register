// usage: node analyze-fails.mjs file.csv  -> groups FAIL/BLOCKED rows by check + product, with one example each
import { readFileSync } from "node:fs";
export function parseCsv(txt) { const rows = []; let row = [], c = "", q = false; for (let i = 0; i < txt.length; i++) { const ch = txt[i]; if (q) { if (ch === '"' && txt[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = false; else c += ch; } else if (ch === '"') q = true; else if (ch === ",") { row.push(c); c = ""; } else if (ch === "\n") { row.push(c); rows.push(row); row = []; c = ""; } else if (ch !== "\r") c += ch; } if (c || row.length) { row.push(c); rows.push(row); } return rows; }
if (process.argv[1]?.endsWith("analyze-fails.mjs")) {
  const rows = parseCsv(readFileSync(process.argv[2], "utf8")).slice(1).filter((r) => r.length >= 11); console.log("rows", rows.length, JSON.stringify(rows.reduce((a, r) => (a[r[9]] = (a[r[9]] || 0) + 1, a), {})));
  const g = new Map(); for (const r of rows) { if (r[9] === "PASS") continue; const chk = /-(C\d\d|L\d+|N\d|ERR|SETUP)$/.exec(r[0])?.[1].replace(/^L\d+$/, "L") || r[0]; const k = `${r[9]} ${chk} | ${r[2]} | ${r[7].slice(0, 45)}`; const e = g.get(k) || { n: 0, ex: r }; e.n++; g.set(k, e); }
  for (const [k, e] of [...g].sort((a, b) => b[1].n - a[1].n).slice(0, 60)) console.log(String(e.n).padStart(5), k, "\n        e.g.", e.ex[0].slice(0, 60), "|", e.ex[10].slice(0, 140));
}
