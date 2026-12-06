// node scripts\prepare-game.mjs housie|bingo|luckydraw   -- builds one game at its exact live commit into run\<repo>, with the replica patches (see README FAKES).
import { execFileSync } from "node:child_process"; import { rmSync, existsSync, readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs"; import { join } from "node:path";
import { ROOT, PORTS, SECRETS, origin } from "./lib/env.mjs"; import { localize } from "./lib/localize.mjs"; import { SHIM_SOURCE } from "./lib/country-shim.mjs";
const REPO = { housie: "corporate-tambola", bingo: "corporate-bingo", luckydraw: "corporate-luckydraw" };
const name = process.argv[2]; if (!REPO[name]) throw new Error("housie|bingo|luckydraw"); const repo = REPO[name];
const RUN = join(ROOT, "run", repo), PAGES = join(RUN, "pages"), BUN = "C:/dev/tools/bun/bun.exe";
const sh = (c, a, o = {}) => execFileSync(c, a, { stdio: "inherit", ...o });
if (existsSync(RUN)) rmSync(RUN, { recursive: true, force: true });
sh("git", ["clone", "-q", "-b", "live", join(ROOT, "src", repo), RUN]);
console.log("localized files:", localize(RUN, PORTS).files);
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (["node_modules", ".git", "tests", "test"].includes(e.name) ? [] : walk(join(d, e.name))) : [join(d, e.name)]);
for (const f of [...walk(join(RUN, "apps")), ...walk(join(RUN, "pages", "functions")), ...walk(join(RUN, "packages"))]) { if (!/\.(ts|js|mjs)$/.test(f)) continue; const t = readFileSync(f, "utf8"); if (t.includes("https://api.resend.com")) writeFileSync(f, t.replaceAll("https://api.resend.com", origin("mailsink"))); }
// country switch
writeFileSync(join(PAGES, "functions/_replica_country.js"), SHIM_SOURCE);
const mw = join(PAGES, "functions/_middleware.ts"); let m = readFileSync(mw, "utf8");
if (!/export const onRequest = async \(/.test(m)) throw new Error("middleware shape changed: patch needs a look");
m = 'import { __replicaWrap } from "./_replica_country.js";\n' + m.replace("export const onRequest = async (", "const __origOnRequest = async (") + "\nexport const onRequest = __replicaWrap(__origOnRequest);\n";
writeFileSync(mw, m);
// wrangler.toml vars
let w = readFileSync(join(PAGES, "wrangler.toml"), "utf8");
w = w.replace(/^CONSOLE_PUBKEYS = .*$/m, `CONSOLE_PUBKEYS = "${SECRETS.CONSOLE_PUBKEYS}"`);
w += `\n# REPLICA additions\nPUBLIC_ORIGIN = "${origin(name)}"\nRAZORPAY_BASE_URL = "${origin("razorpay")}/v1"\n`;
// [vars] is the LAST table before the second [[d1_databases]]; appended keys must sit inside [vars]: move them there
const add = w.slice(w.indexOf("# REPLICA additions")); w = w.slice(0, w.indexOf("# REPLICA additions"));
w = w.replace("[vars]", "[vars]\n" + add.split("\n").slice(1).join("\n").trim());
writeFileSync(join(PAGES, "wrangler.toml"), w);
const S = SECRETS;
writeFileSync(join(PAGES, ".dev.vars"), ["ORGANIZER_SECRET", "RUNNER_KEY", "DATA_KEY", "VISIT_KEY", "INBOUND_SECRET", "CRON_KEY", "PHONE_SALT", "ANALYTICS_KEY", "RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET", "RAZORPAY_WEBHOOK_SECRET", "RESEND_API_KEY"].map((k) => `${k}=${S[k]}`).join("\n") + `\nREPLICA_COUNTRY=IN\n`);
// wrangler pages dev did not apply the toml [vars] / bindings for this layout, so every var goes into .dev.vars (read for sure) and the D1 bindings are passed on the command line by svc.ps1
{ const NL = String.fromCharCode(10); const sec = w.slice(w.indexOf("[vars]") + 6); const cut = sec.search(/^[[]/m); const body = cut < 0 ? sec : sec.slice(0, cut); const extra = [];
  for (const line of body.split(NL)) { const mm = /^([A-Z][A-Z0-9_]*)[ ]*=[ ]*(?:"([^"]*)"|'([^']*)')/.exec(line.trim()); if (mm) extra.push(mm[1] + "=" + (mm[3] !== undefined ? "'" + mm[3] + "'" : mm[2])); }
  const dv = join(PAGES, ".dev.vars"); writeFileSync(dv, readFileSync(dv, "utf8") + extra.join(NL) + NL);
  const ids = [...w.matchAll(/binding = "([A-Za-z0-9_]+)"[^]*?database_id = "([0-9a-f-]+)"/g)].map((x) => x[1] + "=" + x[2]); writeFileSync(join(PAGES, "d1-args.txt"), ids.map((x) => "--d1 " + x).join(" ")); }
writeFileSync(join(RUN, ".gitignore"), (existsSync(join(RUN, ".gitignore")) ? readFileSync(join(RUN, ".gitignore"), "utf8") : "") + "\n.dev.vars\n.wrangler/\n");
sh(BUN, ["install", "--frozen-lockfile"], { cwd: RUN });
// REPLICA PATCH (README FAKES #11): the public random beacon (api.drand.sh) is unreachable without internet, so the run copy talks to the local stand-in (scripts\beacon-stub.mjs, port ports.beacon) and trusts its fixed TEST public key instead of drand's. The page's own BLS signature check still runs. Run copy only; nothing here is ever committed to a product repo.
{ const { beaconKey, DRAND_PUBKEY, MIRRORS } = await import("./lib/beacon-key.mjs"); const K = beaconKey(RUN); const stub = origin("beacon"); let n = 0;
  const SKIPD = new Set(["node_modules", ".git", "tests", "test", "docs", ".wrangler", "tools"]);
  const wk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) { if (!SKIPD.has(e.name)) wk(join(d, e.name)); continue; } if (!/\.(js|mjs|ts|html)$|^_headers$/.test(e.name)) continue; const f = join(d, e.name); let s = readFileSync(f, "utf8"); let o = s.split(DRAND_PUBKEY).join(K.pubHex); for (const m of MIRRORS) o = o.split(m).join(stub); if (o !== s) { writeFileSync(f, o); n++; } } };
  wk(RUN); console.log("beacon stand-in patch: " + n + " files, test pubkey " + K.pubHex.slice(0, 12) + "..."); }
sh(BUN, ["run", "pages/build.mjs"], { cwd: RUN });
// database schema = the repo's own migrations, applied to the local D1 (miniflare) in order
const persist = join(ROOT, "data", name); mkdirSync(persist, { recursive: true });
const WR = join(ROOT, "scripts/wr.cmd"); const mig = join(RUN, "apps/edge/migrations");
if (!existsSync(join(persist, "v3"))) for (const f of readdirSync(mig).filter((x) => x.endsWith(".sql")).sort()) { try { execFileSync("cmd", ["/c", WR, "d1", "execute", "DB", "--local", "--persist-to", persist, "--file=" + join(mig, f)], { cwd: PAGES, stdio: "pipe" }); } catch (e) { console.log("MIGRATION " + f + " : " + String(e.stderr || e.stdout || e.message).split("\n").filter((l) => /error/i.test(l)).slice(0, 2).join(" | ")); } }
console.log(name + " ready at " + RUN);
