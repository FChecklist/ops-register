// prints the PASS/FAIL table for all 42 cases (reads the results csv + cases.csv)
import { readFileSync, existsSync } from "node:fs"; import * as H from "./lib/h.mjs";
const cases = readFileSync(new URL("./cases.csv", import.meta.url), "utf8").split(/\r?\n/).slice(1).filter(Boolean).map((l) => l.split(",")); const rows = Object.fromEntries(H.readResults().map((r) => [r.id, r]));
const cnt = { PASS: 0, FAIL: 0, BLOCKED: 0, "NOT RUN": 0 }; console.log("\nID    STATUS   AREA                       EVIDENCE");
for (const [id, area] of cases) { const r = rows[id]; const s = r ? r.status : "NOT RUN"; cnt[s]++; console.log(`${id.padEnd(5)} ${s.padEnd(8)} ${area.padEnd(26)} ${(r ? r.evidence : "").slice(0, 110)}`); }
console.log(`\nTOTAL ${cases.length}:  PASS ${cnt.PASS}   FAIL ${cnt.FAIL}   BLOCKED ${cnt.BLOCKED}   NOT RUN ${cnt["NOT RUN"]}    (file ${H.RESULTS})`);
