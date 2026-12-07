// Builds the page list for the UI/navigation crawl from the REAL repos' public html files (same commits as the replica) -> runner/pages.json and runsheets/RUNSHEET-pages.csv (the plan before the run).
import { execFileSync } from "node:child_process"; import { writeFileSync } from "node:fs";
const R = "C:/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad/r";
const repos = { home: { dir: `${R}/corporate-home`, prefix: "", port: 9100 }, housie: { dir: "C:/ct/bld-housie1179", prefix: "apps/web/public/", port: 9102 }, bingo: { dir: `${R}/corporate-bingo`, prefix: "apps/web/public/", port: 9103 }, luckydraw: { dir: `${R}/corporate-luckydraw`, prefix: "apps/web/public/", port: 9104 } };
const SKIP = /^(_prototype_shell|404|offline)\.html$|(^|\/)gamelog\.html$/; const OWNER = /^owner-/; const PARAM = /^(z|zc|big|board|screen|report|play|preview|confirm|verify|pay|paylink|paytest|console|demo|helpdesk|helpdesk-accept|helpdesk-approve|ai-link|ai-prompt)\.html$/;
const pages = [];
for (const [site, r] of Object.entries(repos)) {
  const files = execFileSync("git", ["-C", r.dir, "ls-files"], { encoding: "utf8" }).split("\n").filter((f) => f.startsWith(r.prefix) && f.endsWith(".html") && !f.slice(r.prefix.length).includes("/") && !f.includes("/tools/"));
  for (const f of files) { const name = f.slice(r.prefix.length); if (SKIP.test(name)) continue; const slug = name.replace(/\.html$/, ""); const kind = OWNER.test(name) ? "owner" : PARAM.test(name) ? "app" : "static";
    pages.push({ site, port: r.port, path: slug === "index" ? "/" : "/" + slug, kind, signed: false, needsGame: ["z", "big", "board", "screen", "report", "play"].includes(slug) && site !== "home" }); }
  // player pages WITH a real fake game id (filled in at run time)
  if (site !== "home") for (const s of ["z", "big", "board", "screen", "report"]) if (files.some((f) => f.endsWith("/" + s + ".html"))) pages.push({ site, port: r.port, path: `/${s}?e={id}`, kind: "player", signed: false, needsGame: true });
}
for (const [slug, p] of [["signin", "/signin"], ["root", "/"]]) pages.push({ site: "console", port: 9101, path: p, kind: "static", signed: false });
for (const h of ["home", "mygames", "create", "billing", "account"]) pages.push({ site: "console", port: 9101, path: `/#/${h}`, kind: "app", signed: true });
pages.push({ site: "itservices", port: 9106, path: "/", kind: "static", signed: false });
// money/country sensitive pages also run as a US visitor
const US = /^\/(pricing|pay|paylink|signin|zc|z|games|how-it-works|)?(\?.*)?$|#\/(home|create|billing)/;
const rows = [];
for (const p of pages) for (const vp of ["desktop", "mobile360"]) for (const country of ["IN", ...(US.test(p.path) && p.kind !== "owner" ? ["US"] : [])]) rows.push({ ...p, vp, country });
writeFileSync(new URL("../runner/pages.json", import.meta.url), JSON.stringify({ pages, loads: rows }, null, 1));
console.log("pages", pages.length, "page loads", rows.length, "by site", JSON.stringify(rows.reduce((a, r) => (a[r.site] = (a[r.site] || 0) + 1, a), {})));
