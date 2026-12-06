// RUNS ON THE MAIN LAPTOP (the build needs Python, which the partner laptop lacks). Builds IT Services at the live commit with the replica patches, then packs it for the partner.
import { execFileSync } from "node:child_process"; import { rmSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync } from "node:fs"; import { join } from "node:path";
const ROOT = "C:/ct/replica-build", SRC = "C:/ct/replica-src/itservices-site", RUN = join(ROOT, "itservices");
const PORTS = JSON.parse(readFileSync("C:/ct/replica-scripts/lib/ports.json", "utf8")); const o = (k) => `http://localhost:${PORTS[k]}`;
if (existsSync(RUN)) rmSync(RUN, { recursive: true, force: true });
execFileSync("git", ["clone", "-q", "-b", "live", SRC, RUN], { stdio: "inherit" });
const edit = (f, fn) => { const p = join(RUN, f); writeFileSync(p, fn(readFileSync(p, "utf8"))); };
// Razorpay's checkout script and the payment window's allowed parents -> local (replica only)
edit("build.py", (t) => t.replaceAll("https://checkout.razorpay.com", o("razorpay")).replace("frame-ancestors https://corporatetambola.com", `frame-ancestors ${o("console")} ${o("housie")} ${o("bingo")} ${o("luckydraw")} ${o("home")} https://corporatetambola.com`));
// the payment frame announces "ready" only to a fixed list of parent origins; the replica console is http://localhost:<port>, so add it (replica only, README FAKES #13)
edit("build.py", (t) => t.replace('"http://localhost:8787"', `"${o("console")}", "http://localhost:8787"`));
edit("static/paytest.js", (t) => t.replaceAll("https://checkout.razorpay.com", o("razorpay")));
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const f of walk(join(RUN, "functions"))) { const t = readFileSync(f, "utf8"); if (t.includes("https://api.resend.com")) writeFileSync(f, t.replaceAll("https://api.resend.com", o("mailsink"))); }
execFileSync("python", ["build.py"], { cwd: RUN, stdio: "inherit", env: { ...process.env, SITE_URL: o("itservices") } });
// wrangler.toml: no real database ids matter locally; keep the three bindings, add replica vars
let w = readFileSync(join(RUN, "wrangler.toml"), "utf8");

w += `
[vars]
RAZORPAY_BASE_URL = "${o("razorpay")}/v1"
MNP_BASE_URL = "${o("moneypenny")}"
`;
writeFileSync(join(RUN, "wrangler.toml"), w);
rmSync(join(RUN, ".git"), { recursive: true, force: true });
execFileSync("tar", ["--force-local", "-cf", "C:/ct/replica-bundles/itservices-run.tar", "-C", RUN, "."], { stdio: "inherit" });
console.log("packed");
