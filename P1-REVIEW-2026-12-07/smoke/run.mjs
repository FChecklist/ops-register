import { classes, prunes } from "./lib.mjs";
import { writeFileSync } from "node:fs";
const parts = process.argv.slice(2).length ? process.argv.slice(2) : ["housie", "bingo", "lucky", "money", "static"];
for (const p of parts) { try { const m = await import(`./t-${p}.mjs`); await m.run(); } catch (e) { console.log("SUITE ERROR", p, e.stack); process.exitCode = 2; } }
let T = { combos: 0, checks: 0, pass: 0, fail: 0 };
for (const c of classes.values()) { T.combos += c.combos; T.checks += c.checks; T.pass += c.pass; T.fail += c.fail; console.log(`${c.id.padEnd(16)} combos=${String(c.combos).padStart(6)} checks=${String(c.checks).padStart(6)} pass=${String(c.pass).padStart(6)} FAIL=${c.fail}`); }
console.log("TOTAL", JSON.stringify(T));
for (const c of classes.values()) for (const f of c.fails.slice(0, 6)) console.log("FAIL", c.id, f.rule, f.input.slice(0, 160), "|", f.where, "|", f.detail);
writeFileSync(new URL("./results.json", import.meta.url), JSON.stringify({ at: new Date().toISOString(), total: T, classes: [...classes.values()].map((c) => ({ ...c, rules: [...c.rules] })), prunes }, null, 1));
