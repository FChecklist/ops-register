// node run-all.mjs [A,B,C,D,E,G]   -- runs the groups one after the other on the PARTNER laptop and prints one PASS/FAIL table. Group F (phone) runs on the MAIN laptop: see run-all.sh there.
import { spawnSync } from "node:child_process"; import * as H from "./lib/h.mjs";
const want = (process.argv[2] || "A,B,D,C,G,H,E").split(","); const FILES = { A: "groupA.mjs", B: "groupB.mjs", C: "groupC.mjs", D: "groupD.mjs", E: "groupE.mjs", G: "groupG.mjs", H: "groupH.mjs" };
console.log(`run-all ${new Date().toISOString()}  free RAM ${H.freeMB()} MB  results ${H.RESULTS}`);
const health = spawnSync("node", [H.R + "/scripts/health.mjs"], { encoding: "utf8" }); const hl = (health.stdout || "").trim().split("\n"); console.log("health:", hl[hl.length - 1] || "no answer"); if (health.status !== 0) console.log(health.stdout);
for (const g of want) { if (!FILES[g]) { console.log("group " + g + " runs on the main laptop (phone)"); continue; } const r = spawnSync("node", [FILES[g]], { stdio: "inherit", cwd: H.HERE, env: process.env }); if (r.status) console.log(`group ${g} script exited with ${r.status}`); }
spawnSync("node", ["table.mjs"], { stdio: "inherit", cwd: H.HERE });
