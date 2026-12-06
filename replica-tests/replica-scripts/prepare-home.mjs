import { execFileSync } from "node:child_process"; import { rmSync, existsSync, readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path";
import { ROOT, PORTS } from "./lib/env.mjs"; import { localize } from "./lib/localize.mjs"; import { SHIM_SOURCE } from "./lib/country-shim.mjs";
const RUN = join(ROOT, "run/corporate-home"); if (existsSync(RUN)) rmSync(RUN, { recursive: true, force: true });
execFileSync("git", ["clone", "-q", "-b", "live", join(ROOT, "src/corporate-home"), RUN], { stdio: "inherit" });
execFileSync("node", ["tools/build.mjs"], { cwd: RUN, stdio: "inherit" }); // the repo's own build, unpatched
// replica patches AFTER the build (so the build's own checks run on the real text): live addresses -> local ports, country switch
console.log("localized:", localize(join(RUN, "dist"), PORTS).files, localize(join(RUN, "functions"), PORTS).files);
writeFileSync(join(RUN, "functions/_replica_country.js"), SHIM_SOURCE);
const mw = join(RUN, "functions/_middleware.js"); let m = readFileSync(mw, "utf8");
if (!/export async function onRequest\(context\)/.test(m)) throw new Error("home middleware shape changed");
m = 'import { __replicaWrap } from "./_replica_country.js";\n' + m.replace("export async function onRequest(context)", "async function __origOnRequest(context)") + "\nexport const onRequest = __replicaWrap(__origOnRequest);\n";
writeFileSync(mw, m);
writeFileSync(join(RUN, ".dev.vars"), "REPLICA_COUNTRY=IN\n");
console.log("home ready at " + RUN);
