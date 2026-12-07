// Static scan: the word USD inside human-readable text (not as a code value). Prints candidates; t-static.mjs counts the unreviewed ones.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { HOUSIE, BINGO, LUCKY, CONSOLE, MNP, ITS, HOME } from "./paths.mjs";
const SKIP = /node_modules|\.git|\/test\/|\/tests\/|\.test\.|\/tools\/|vendor|pdf\.worker|\.min\.|CHANGELOG|KNOWLEDGE|\/docs\/|releases\.json|\.md$/;
function* walk(d) { for (const n of readdirSync(d)) { const p = `${d}/${n}`; let s; try { s = statSync(p); } catch { continue; } if (SKIP.test(p)) continue; if (s.isDirectory()) yield* walk(p); else if (/\.(html|js|ts|mjs|json|txt)$/.test(n)) yield p; } }
export function scan() {
  const hits = [];
  for (const [name, root, subs] of [["Housie", HOUSIE, ["apps/web/public", "apps/edge/src", "pages"]], ["Bingo", BINGO, ["apps/web/public", "apps/edge/src", "pages"]], ["Lucky Draw", LUCKY, ["apps/web/public", "apps/edge/src", "pages"]], ["Console", CONSOLE, ["public", "functions"]], ["Moneypenny", MNP, ["src"]], ["IT Services", ITS, ["functions", "public"]], ["Home", HOME, ["."]]]) {
    for (const sub of subs) { let files = []; try { files = [...walk(`${root}/${sub}`)]; } catch { continue; }
      for (const f of files) { const lines = readFileSync(f, "utf8").split(/\r?\n/); lines.forEach((l, i) => { if (!/\bUSD\b/.test(l)) return;
        const code = l.replace(/(["'`])USD\1/g, "").replace(/\bUSD\s*[:=)\]},]/g, "").replace(/\bUSD\b\s*\?/g, "");
        if (/\bUSD\b/.test(code) || /(["'`])[^"'`]*[A-Za-z0-9₹,.:] USD\b[^"'`]*\1|(["'`])[^"'`]*\bUSD [A-Za-z0-9(][^"'`]*\2/.test(l)) hits.push({ product: name, file: f.replace(root, ""), line: i + 1, text: l.trim().slice(0, 200) }); }); } }
  }
  return hits;
}
if (process.argv[1].endsWith("scan-usd.mjs")) for (const h of scan()) console.log(`${h.product} ${h.file}:${h.line}  ${h.text}`);
