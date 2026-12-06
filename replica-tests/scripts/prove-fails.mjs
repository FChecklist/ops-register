// node prove-fails.mjs   -- "does a test really fail when the thing is broken?"  For each case: (1) run it = PASS, (2) break the replica's own console copy (run\console\dist, NEVER a product repo), run it = must FAIL, (3) restore the file byte for byte, run it = PASS again.
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs"; import { join } from "node:path"; import { spawnSync } from "node:child_process"; import * as H from "./lib/h.mjs";
const DIST = join(H.R, "run/console/dist"); const TMP = join(H.HERE, "proof-tmp.csv");
const BREAKS = [
 { id: "R03", g: "groupA.mjs", files: ["copy/en.json"], from: '"create": "Create New"', to: '"create": "Make"', what: "top bar says Make instead of Create New" },
 { id: "R04", g: "groupB.mjs", files: ["screens/create.js"], from: 'GAME_ORDER = ["tambola", "bingo", "luckydraw"]', to: 'GAME_ORDER = ["bingo", "tambola", "luckydraw"]', what: "game cards in the wrong order" },
 { id: "R05", g: "groupB.mjs", files: ["core/errors.js"], from: 'CHOOSE_GAME = "Please choose a game to go on."', to: 'CHOOSE_GAME = "Oops."', what: "the kind message is replaced" },
 { id: "R10", g: "groupA.mjs", files: ["screens/mygames.js"], from: '["next", "Next and Current"]', to: '["next", "Upcoming"]', what: "a filter chip renamed" },
 { id: "R11", g: "groupA.mjs", files: ["screens/mygames.js", "screens/nextgame.js"], from: '"Open control room"', to: '"Open"', what: "the Open control room button renamed" },
 { id: "R14", g: "groupA.mjs", files: ["screens/ui.js"], from: '"copy payment link")', to: '"copy link")', what: "the small copy payment link renamed" },
 { id: "R16", g: "groupA.mjs", files: ["pay-link.js"], from: '"US$ " + (d.amountMinor', to: '"USD " + (d.amountMinor', what: "pay page writes USD instead of US$" },
];
const run = (b) => { spawnSync("node", [b.g], { cwd: H.HERE, env: { ...process.env, ONLY: b.id, RESULTS_FILE: TMP }, encoding: "utf8", timeout: 600000 }); return H.readResults(TMP).find((r) => r.id === b.id) || { status: "NO RESULT", evidence: "" }; };
const out = [];
for (const b of BREAKS) {
  const base = run(b); const saved = {}; let broken = { status: "?", evidence: "" }, after = { status: "?", evidence: "" };
  try { for (const f of b.files) { const p = join(DIST, f); saved[f] = readFileSync(p); const t = saved[f].toString("utf8"); if (!t.includes(b.from)) throw new Error(`cannot break ${f}: text not found`); writeFileSync(p, t.split(b.from).join(b.to)); } broken = run(b); }
  catch (e) { broken = { status: "ERROR", evidence: e.message }; }
  finally { for (const f of Object.keys(saved)) writeFileSync(join(DIST, f), saved[f]); }
  after = run(b); const proved = base.status === "PASS" && broken.status === "FAIL" && after.status === "PASS";
  out.push({ id: b.id, what: b.what, before: base.status, broken: broken.status, restored: after.status, proved, evidence: broken.evidence }); console.log(`${proved ? "PROVED " : "NOT PROVED"} ${b.id}: before ${base.status} | broken (${b.what}) ${broken.status} | restored ${after.status}  :: ${String(broken.evidence).slice(0, 110)}`);
}
const csv = ["id,what,before_break,while_broken,after_restore,proved,evidence_while_broken", ...out.map((o) => [o.id, o.what, o.before, o.broken, o.restored, o.proved, o.evidence].map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(","))].join("\r\n") + "\r\n";
writeFileSync(join(H.HERE, `proof-fails-${H.TODAY}.csv`), csv); console.log(`\n${out.filter((o) => o.proved).length} of ${out.length} cases proved to fail when broken and pass when restored. file proof-fails-${H.TODAY}.csv`);
