// headless Edge via playwright-core (installed in tools\node_modules). Screenshots go to ..\shots.
import { createRequire } from "node:module"; import { join } from "node:path"; import { mkdirSync } from "node:fs"; import { ROOT } from "./env.mjs";
const require = createRequire(join(ROOT, "tools/package.json")); const { chromium } = require("playwright-core");
export const SHOTS = join(ROOT, "shots"); mkdirSync(SHOTS, { recursive: true });
export async function launch(country = "IN") {
  const browser = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--disable-gpu", "--no-sandbox"] });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 } });
  await ctx.addCookies(["localhost"].map((domain) => ({ name: "replica_country", value: country, domain, path: "/" })));
  return { browser, ctx };
}
