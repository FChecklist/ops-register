// Builds results/ui-steps-final.csv: first-pass crawl rows, minus every mobile360 row and every console row, plus the re-run rows (fixed C19, console up).
// node merge-rerun.mjs   (needs results/rerun-mobile360.csv and results/rerun-console.csv copied from the partner out2/)
import { readFileSync, writeFileSync, existsSync } from "node:fs"; import { parseCsv } from "./analyze-fails.mjs";
const R = (f) => new URL("../results/" + f, import.meta.url);
const q = (v) => { const s = String(v ?? "").replace(/\r?\n/g, " "); return /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const first = parseCsv(readFileSync(R("ui-steps.csv"), "utf8")); const head = first[0]; const vpI = head.indexOf("viewport"), prI = head.indexOf("product");
const rer = []; for (const f of ["rerun-mobile360.csv", "rerun-console.csv"]) if (existsSync(R(f))) rer.push(...parseCsv(readFileSync(R(f), "utf8")).slice(1).filter((r) => r.length >= head.length));
const keep = first.slice(1).filter((r) => r.length >= head.length && r[vpI] !== "mobile360" && r[prI] !== "Console");
const all = [head, ...keep, ...rer]; writeFileSync(R("ui-steps-final.csv"), all.map((r) => r.map(q).join(",")).join("\n"));
console.log("first", first.length - 1, "kept", keep.length, "rerun", rer.length, "final", all.length - 1);
