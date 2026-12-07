// Writes the PLAN run sheet (before any run): one row per page load x check. Link steps, back/forward and journey steps are added at run time by the runners (they depend on what is on the page) and appear only in the results files.
import { readFileSync, writeFileSync } from "node:fs"; import { metaOf } from "../runner/catalog.mjs";
const { loads } = JSON.parse(readFileSync(new URL("../runner/pages.json", import.meta.url), "utf8")); const PROD = { home: "Home", console: "Console", housie: "Housie", bingo: "Bingo", luckydraw: "Lucky Draw", itservices: "IT Services" };
const q = (v) => { const s = String(v ?? ""); return /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }; const rows = ["step_id,family,product,persona,viewport,country,page,action,expected"];
const slug = (l) => `${l.site}${l.path.replace(/[^A-Za-z0-9]+/g, "-")}`.replace(/-+$/, "");
for (const l of loads) for (const c of metaOf()) { if (c.id === "C20" && l.vp !== "mobile360") continue; rows.push([`${slug(l)}-${l.vp}-${l.country}`.slice(0, 90) + "-" + c.id, c.family, PROD[l.site], l.signed ? "organizer (signed in)" : l.kind === "player" ? "player" : "visitor", l.vp, l.country, l.site + l.path, c.action, c.expected].map(q).join(",")); }
writeFileSync(new URL("../runsheets/RUNSHEET-pages-plan.csv", import.meta.url), rows.join("\n")); console.log("planned page-check steps", rows.length - 1);
