// Replica-specific part of the harness (partner laptop): ports, fake organizers, headless Edge, console sign-in, fake game helpers.
import { createRequire } from "node:module"; import { join } from "node:path"; import { pathToFileURL } from "node:url"; import { execFileSync } from "node:child_process";
import { SHOTS, HERE } from "./core.mjs"; export * from "./core.mjs";
export const R = process.env.REPLICA_ROOT || "C:/work/g3/replica";
const imp = (p) => import(pathToFileURL(join(R, p)).href);
export const { origin, PORTS } = await imp("scripts/lib/env.mjs");
export const { resetLimits } = await imp("scripts/lib/reset-limits.mjs");
export const { Console, gameCall, GAMEKEY } = await imp("scripts/lib/client.mjs");
const require = createRequire(join(R, "tools/package.json")); const { chromium } = require("playwright-core");
export const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
export const FAKE = { org: "demo1@demo-test.invalid", org2: "demo2@demo-test.invalid", org3: "demo3@demo-test.invalid", code: "123456" };
export const CON = origin("console");
import { sleep, ok, eq } from "./core.mjs";
// ---- browser: headless Edge, one at a time (RAM) ----
export async function openBrowser() { return chromium.launch({ executablePath: EDGE, headless: true, args: ["--disable-gpu", "--no-sandbox"] }); }
const stateCache = new Map();
export async function newCtx(browser, { country = "IN", width = 1280, height = 900, state, extra = {} } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, acceptDownloads: true, ...(state ? { storageState: state } : {}), ...extra });
  await ctx.addCookies([{ name: "replica_country", value: country, domain: "localhost", path: "/" }]); ctx.setDefaultTimeout(20000); return ctx;
}
/** sign a fake organizer in through the real sign-in screen (e-mail, code 123456). */
export async function signInUI(page, email = FAKE.org) {
  resetLimits();
  await page.goto(CON + "/", { waitUntil: "domcontentloaded" });
  await page.fill("#si-email", email); await page.click("button[type=submit]:has-text('Get your code')");
  await page.waitForSelector("#si-code", { state: "visible" }); await page.fill("#si-code", FAKE.code); await page.click("button[type=submit]:has-text('Sign in')");
  await page.waitForSelector("header.top nav a[href='#/mygames']", { timeout: 25000 });
}
/** a context that is already signed in (signs in ONCE per e-mail+country, then reuses the saved cookies) */
export async function signedCtx(browser, opts = {}) {
  const email = opts.email || FAKE.org, country = opts.country || "IN", key = email + "|" + country;
  if (!stateCache.has(key)) { const c = await newCtx(browser, { country, width: opts.width }); const p = await c.newPage(); await signInUI(p, email); stateCache.set(key, await c.storageState()); await c.close(); }
  return newCtx(browser, { ...opts, country, state: stateCache.get(key) });
}
export const goto = async (page, hash) => { await page.goto(CON + "/" + hash, { waitUntil: "domcontentloaded" }); await page.waitForSelector("#outlet > *", { timeout: 25000 }); };
export const text = async (page, sel = "#outlet") => (await page.innerText(sel).catch(() => "")).replace(/[ \t]+/g, " ");
export const waitText = (page, re, ms = 25000) => page.waitForFunction((s) => new RegExp(s).test((document.body && document.body.innerText) || ""), re instanceof RegExp ? re.source : re, { timeout: ms });
// ---- test games (made through the real game API, fake) ----
const D1CWD = { tambola: "corporate-tambola", bingo: "corporate-bingo", luckydraw: "corporate-luckydraw" };
const d1once = (game, sql) => execFileSync("cmd", ["/c", join(R, "scripts/wr.cmd"), "d1", "execute", "DB", "--local", "--persist-to", join(R, "data", GAMEKEY[game]), "--command=" + sql], { cwd: join(R, "run", D1CWD[game], "pages"), encoding: "utf8" });
export const d1 = (game, sql) => { let last; for (let i = 0; i < 4; i++) { try { return d1once(game, sql); } catch (e) { last = e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 3000); } } throw last; }; // retried: the local database can be briefly busy while a game is running
export const GAMES = ["tambola", "bingo", "luckydraw"]; export const GNAME = { tambola: "Housie", bingo: "Bingo", luckydraw: "Lucky Draw" }; export const GSLUG = { tambola: "housie", bingo: "bingo", luckydraw: "luckydraw" };
let consoleClient; export async function api(email = FAKE.org) { if (!consoleClient || consoleClient.email !== email) { consoleClient = new Console(email); await consoleClient.signIn(); } return consoleClient; }
/** make a NEW fake game id like rt-<kind>-<time>; days = start in days. state "draft" | "unpaid" (published, payment due). Returns { id, key }. */
export async function makeGame(game, { kind = "x", size = 100, days = 20, state = "unpaid", email = FAKE.org, startInSec = 0, callSeconds = 12, body = {} } = {}) {
  const c = await api(email); const key = await c.gameKey(game); const id = `rt-${GSLUG[game]}-${kind}-${Date.now().toString(36)}`;
  const s = await gameCall(game, key, "/api/z/schedule?at=" + encodeURIComponent(new Date(startInSec ? Date.now() + startInSec * 1000 : Date.now() + days * 864e5 + 3600e3).toISOString()));
  const cr = await gameCall(game, key, "/api/z", { method: "POST", body: { id, startRound: s.json.startRound, callSeconds, cap: size, ...body } });
  if (cr.status !== 200) throw new Error(`could not make ${game} game: ${cr.status} ${JSON.stringify(cr.json).slice(0, 120)}`);
  if (state === "unpaid") d1(game, `INSERT OR IGNORE INTO kv (k, v) VALUES ('pub/${id}', '1')`);
  return { id, key, game, size };
}
export const summaryOf = async (g) => (await gameCall(g.game, g.key, `/api/z/${g.id}/summary`)).json || {};
export const reset = () => resetLimits();
