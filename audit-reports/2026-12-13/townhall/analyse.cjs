// Reproducible checks over the 35 live pages saved by curl (13 Dec 2026). Prints plain text.
const fs = require("fs");
const files = fs.readdirSync("pages").filter((f) => f.endsWith(".html")).sort();
const out = [];
const push = (s) => out.push(s);
const RETIRED = ["$38", "$59", "$78", "$99", "$118", "$198", "301 to 1,000", "Up to 300 homes"];
const PACKS = ["$19", "$28", "$33.50", "$48.50", "$68"];
const RUPEE = { "Rs 1,710": "19", "Rs 2,520": "28", "Rs 810": "9", "Rs 3,015": "33.50", "Rs 6,030": "67", "Rs 4,365": "48.50", "Rs 8,730": "97", "Rs 6,120": "68", "Rs 12,240": "136" };
const BUY = /buy now|pay now|add to cart|checkout|pay with|you can buy|buy today/i;
push("# Live check of 35 Townhall pages, 13 Dec 2026 (read-only GET, browser User-Agent). Source: curl -L, saved HTML.");
push("# columns: page | devanagari | version | canonical | description | jsonld | retired-price hits | buy-phrase hits | rupees");
let dev = 0, bad = 0;
for (const f of files) {
  const s = fs.readFileSync("pages/" + f, "utf8");
  const d = [...s].filter((c) => c >= "\u0900" && c <= "\u097F").length;
  const v = (s.match(/Website version 0\.[0-9.]+/) || ["none"])[0];
  const can = (s.match(/rel="canonical" href="([^"]+)"/) || [, "none"])[1];
  const desc = /name="description"/.test(s) ? "yes" : "no";
  const ld = /application\/ld\+json/.test(s) ? "yes" : "no";
  const ret = RETIRED.filter((r) => s.includes(r));
  const buy = (s.match(BUY) || []).length;
  const rup = Object.keys(RUPEE).filter((r) => s.includes(r)).join("; ") || "-";
  if (d > 0) dev++;
  if (ret.length || buy) bad++;
  push(`${f} | dev=${d} | ${v} | ${can} | desc=${desc} | jsonld=${ld} | retired=${ret.join(",") || "none"} | buy=${buy} | ${rup}`);
}
push("");
push(`pages carrying the 139 mark (Devanagari digits 139): ${dev} of ${files.length}`);
push(`pages with retired price or buy-phrase match (buy-phrase matches are negated: "nothing to buy today"): ${bad}`);
const pr = fs.readFileSync("pages/home__pricing.html", "utf8");
push("pricing (home): packs present: " + PACKS.map((p) => p + "=" + pr.includes(p)).join(" "));
const hp = fs.readFileSync("pages/hoa__pricing.html", "utf8");
push("pricing (hoa): packs present: " + PACKS.map((p) => p + "=" + hp.includes(p)).join(" "));
fs.writeFileSync("analysis.txt", out.join("\n") + "\n");
console.log(out.join("\n"));
