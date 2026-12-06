// Builds the LOCAL console from the exact live commit in src/corporate-console. Replica-only patches are listed in README (FAKES).
import { execFileSync } from "node:child_process"; import { rmSync, existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"; import { join } from "node:path";
import { ROOT, PORTS, SECRETS, origin } from "./lib/env.mjs"; import { localize } from "./lib/localize.mjs"; import { SHIM_SOURCE } from "./lib/country-shim.mjs";
const SRC = join(ROOT, "src/corporate-console"), RUN = join(ROOT, "run/console");
const sh = (c, a, o = {}) => execFileSync(c, a, { stdio: "inherit", ...o });
if (existsSync(RUN)) rmSync(RUN, { recursive: true, force: true });
mkdirSync(join(ROOT, "run"), { recursive: true });
sh("git", ["clone", "-q", "-b", "live", SRC, RUN]);
// 1. the six game addresses -> local ports (live origins are what a 'live' build writes into the page config and the CSP)
const gp = join(RUN, "config/games.json"); const cfg = JSON.parse(readFileSync(gp, "utf8"));
const GO = { tambola: origin("housie"), bingo: origin("bingo"), luckydraw: origin("luckydraw"), tictactoe: "http://localhost:9111", snakesladders: "http://localhost:9112", luckbychance: "http://localhost:9113" };
for (const g of cfg.games) g.live = GO[g.id];
cfg.payframeOrigins.live = [origin("itservices")];
writeFileSync(gp, JSON.stringify(cfg, null, 1));
// 1b. REPLICA PATCH (README FAKES #12): /api/me only answers https origins on corporatetambola.com; the replica's Home and games are http://localhost:<port>, so allow exactly those local origins (the ones in HOME_ORIGIN/GAME_ORIGINS) - otherwise the signed-in Home bar can never be seen here.
{ const mp = join(RUN, "functions/_lib/me-core.ts"); let m = readFileSync(mp, "utf8"); const a = 'u.origin === o && u.protocol === "https:" && (u.hostname === SITE || u.hostname.endsWith("." + SITE))'; if (!m.includes(a)) throw new Error("me-core.ts shape changed: replica patch needs a look"); writeFileSync(mp, m.replace(a, '(u.origin === o && u.protocol === "https:" && (u.hostname === SITE || u.hostname.endsWith("." + SITE))) || (u.origin === o && u.hostname === "localhost")')); }
// 2. mail never leaves the machine: the Resend address goes to the local mail sink
for (const f of ["functions/_lib/auth-core.ts", "functions/_lib/report-core.ts", "functions/_lib/cron-core.ts", "functions/_lib/cancel-credit.ts"]) { const p = join(RUN, f); if (existsSync(p)) { const t = readFileSync(p, "utf8"); writeFileSync(p, t.replaceAll("https://api.resend.com", origin("mailsink"))); } }
// 3. wrangler.toml vars
let w = readFileSync(join(RUN, "wrangler.toml"), "utf8");
const setVar = (k, v) => { const re = new RegExp("^" + k + " = .*$", "m"); if (re.test(w)) w = w.replace(re, `${k} = ${v}`); else w = w.replace("[vars]", `[vars]\n${k} = ${v}`); };
setVar("CONSOLE_ORIGIN", JSON.stringify(origin("console"))); setVar("CONSOLE_ALT_ORIGINS", '""');
setVar("GAME_ORIGINS", "'" + JSON.stringify(GO) + "'"); setVar("MNP_URL", JSON.stringify(origin("moneypenny")));
setVar("HOME_ORIGIN", JSON.stringify(origin("home")));
setVar("PAYFRAME_ORIGIN", JSON.stringify(origin("itservices")));
writeFileSync(join(RUN, "wrangler.toml"), w);
// 4. local test secrets (never committed; the run folder is outside any product repo and git-ignored)
const S = SECRETS;
writeFileSync(join(RUN, ".dev.vars"), [
  `CONSOLE_SIGNING_KEY=${S.CONSOLE_SIGNING_KEY}`, `SESSION_PEPPER=${S.SESSION_PEPPER}`, `CRON_SWEEP_TOKEN=${S.CRON_SWEEP_TOKEN}`,
  `RESEND_API_KEY=${S.RESEND_API_KEY}`, `TEST_MODE=1`, `REPLICA_COUNTRY=IN`, `TICK_SECRET=${S.TICK_SECRET}`, `STATS_OWNER_KEY=${S.STATS_OWNER_KEY}`, `BOUNCE_TOKEN=${S.BOUNCE_TOKEN}`,
  `MNP_WEBHOOK_SECRET=${S.MNP_WEBHOOK_SECRET}`, `PAY_VIA_MONEYPENNY=1`,
  // MNP_KEY / MNP_SECRET are added by seed-moneypenny.mjs once the local Moneypenny has issued them
].join("\n") + "\n");
writeFileSync(join(RUN, ".gitignore"), (existsSync(join(RUN, ".gitignore")) ? readFileSync(join(RUN, ".gitignore"), "utf8") : "") + "\n.dev.vars\n.wrangler/\ndist/\n");
console.log("localized files:", localize(RUN, PORTS).files);
writeFileSync(join(RUN, "functions/_replica_country.js"), SHIM_SOURCE);
writeFileSync(join(RUN, "functions/_middleware.js"), 'import { __replicaWrap } from "./_replica_country.js";\nexport const onRequest = __replicaWrap((ctx) => ctx.next());\n');
sh("node", ["build.mjs", "--env", "live"], { cwd: RUN });
console.log("console built at " + RUN);
