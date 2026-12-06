// replica only (README FAKES #13): make the already-built IT Services payment frame announce "ready" to the replica console origin. Idempotent.
import { readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { ROOT, origin } from "./lib/env.mjs";
const f = join(ROOT, "run/itservices/dist/payframe/pay.js"); const t = readFileSync(f, "utf8"); const c = `"${origin("console")}"`;
if (t.includes(c + ", \"http://localhost:8787\"")) console.log("already patched"); else { if (!t.includes('"http://localhost:8787"')) throw new Error("pay.js shape changed"); writeFileSync(f, t.replace('"http://localhost:8787"', c + ', "http://localhost:8787"')); console.log("patched"); }
