import { execFileSync } from "node:child_process"; import { rmSync, existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"; import { join } from "node:path";
import { ROOT, origin } from "./lib/env.mjs";
const RUN = join(ROOT, "run/moneypenny"); if (existsSync(RUN)) rmSync(RUN, { recursive: true, force: true });
execFileSync("git", ["clone", "-q", "-b", "live", join(ROOT, "src/moneypenny"), RUN], { stdio: "inherit" });
const f = join(RUN, "src/invoice/delivery.js"); writeFileSync(f, readFileSync(f, "utf8").replaceAll("https://api.resend.com", origin("mailsink"))); // replica: mail goes to the local sink
console.log("moneypenny ready at " + RUN);
