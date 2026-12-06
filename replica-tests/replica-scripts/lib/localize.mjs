// REPLICA PATCH: rewrites live product addresses (https://<live host>) in a checkout's text files to the local ports, so no page, script, CSP or link of the replica points at a live site.
// Only whole "https://<host>" occurrences are changed (e-mail addresses like hello@corporatetambola.com are NOT touched). Tests, docs and git data are skipped.
import { readdirSync, statSync, readFileSync, writeFileSync } from "node:fs"; import { join, extname } from "node:path";
export function localize(dir, ports) {
  const L = (k) => `http://localhost:${ports[k]}`;
  const MAP = [
    ["itservices-rajat-agarwal.pages.dev", L("itservices")], ["moneypenny.corporatetambola.com", L("moneypenny")], ["console.corporatetambola.com", L("console")], ["corporate-console.pages.dev", L("console")],
    ["housie.corporatetambola.com", L("housie")], ["bingo.corporatetambola.com", L("bingo")], ["luckydraw.corporatetambola.com", L("luckydraw")],
    ["home.corporatetambola.com", L("home")], ["games.corporatetambola.com", L("home")], ["www.corporatetambola.com", L("home")], ["corporatetambola.com", L("home")],
    ["tictactoe.corporatetambola.com", "http://localhost:9111"], ["snakes.corporatetambola.com", "http://localhost:9112"], ["luck.corporatetambola.com", "http://localhost:9113"],
  ];
  const EXT = new Set([".js", ".mjs", ".ts", ".html", ".htm", ".css", ".json", ".toml", ".txt", ".xml", ".webmanifest", ".py", ".md", ""]);
  const SKIP = new Set(["node_modules", ".git", "tests", "test", "docs", ".wrangler", "dist", "public-built"]);
  let files = 0, hits = 0;
  const walk = (d) => { for (const n of readdirSync(d)) { if (SKIP.has(n)) continue; const p = join(d, n); const s = statSync(p); if (s.isDirectory()) { walk(p); continue; } if (!EXT.has(extname(n)) || s.size > 3_000_000) continue; let t; try { t = readFileSync(p, "utf8"); } catch { continue; } let u = t; for (const [h, l] of MAP) { u = u.replaceAll("https://" + h, l); u = u.replaceAll("http://" + h, l); } if (u !== t) { writeFileSync(p, u); files++; hits++; } } };
  walk(dir); return { files };
}
