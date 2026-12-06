// Player-side drivers for the game-play cases (R32-R34, R43-R47). They need the REPLICA-ONLY beacon stand-in (port 9109, see the replica README FAKES #11).
import * as H from "./h.mjs";
const { ok, eq, has } = H;

export const BEACON_HEALTH = "http://localhost:9109/health";
/** BLOCKED (with the exact reason) unless the replica's beacon stand-in answers AND the game site's pages were built against it. */
export async function needBeacon(t, game = "tambola") {
  let j = null; try { j = await (await fetch(BEACON_HEALTH, { signal: AbortSignal.timeout(5000) })).json(); } catch { /* down */ }
  if (!j?.ok) t.block("the replica's beacon stand-in (port 9109) is not running: start it with 'powershell -File C:\\work\\g3\\replica\\scripts\\svc.ps1 start beacon' (README FAKES #11)");
  const port = H.PORTS[{ tambola: "housie", bingo: "bingo", luckydraw: "luckydraw" }[game]];
  const js = await (await fetch(`http://localhost:${port}/zgame.js`, { signal: AbortSignal.timeout(15000) }).catch(() => null))?.text?.() ?? "";
  if (js && !js.includes(j.pubkey)) t.block(`the ${game} site was built before the beacon stand-in existed (its page still trusts drand's own key): run 'scripts\\reprep.cmd ${{ tambola: "housie" }[game] || game}' once`);
  return j;
}

/** a published game that starts in about startInSec seconds; returns { id, key, game } (the caller cancels it at the end). */
export async function soonGame(game, { size = 10, startInSec = 75, tickets, email = H.FAKE.org2, callSeconds = 12, extra = {} } = {}) {
  const body = { ...(tickets ? { tickets } : {}), ...extra };
  const g = await H.makeGame(game, { kind: "play", size, startInSec, callSeconds, email, body });
  H.d1(game, `INSERT OR IGNORE INTO kv (k, v) VALUES ('pub/${g.id}', '1')`);
  return g;
}

/** a fake player joins by the public link on their own browser context */
export async function joinPlayer(b, game, id, { phone, name = "Fake Player", width = 420, height = 900 } = {}) {
  const port = H.PORTS[{ tambola: "housie", bingo: "bingo", luckydraw: "luckydraw" }[game]];
  const ctx = await H.newCtx(b, { width, height }); const p = await ctx.newPage();
  await p.goto(`http://localhost:${port}/z?e=${id}`, { waitUntil: "domcontentloaded" });
  await p.waitForSelector("#ph", { timeout: 40000 });
  await p.fill("#ph", phone); const nm = await p.$("#nm"); if (nm) await nm.fill(name);
  for (const bx of await p.$$("input[type=checkbox]")) await bx.check({ timeout: 2000 }).catch(() => {});
  await p.click("#go");
  return { ctx, p };
}
/** wait until the page has a player id (joined) */
export const waitJoined = (p, ms = 40000) => p.waitForFunction(() => window.__rt && window.__rt.pid, null, { timeout: ms });

/** Housie ticket checks: 3 rows x 9 columns, 15 distinct numbers, 5 per row, column ranges 1-9, 10-19, ... 80-90 */
export function checkHousieTicket(rows, label) {
  ok(Array.isArray(rows) && rows.length === 3 && rows.every((r) => r.length === 9), `${label}: 3 rows x 9 columns`);
  const nums = rows.flat().filter((n) => n > 0); eq(nums.length, 15, `${label}: 15 numbers`); eq(new Set(nums).size, 15, `${label}: 15 different numbers`);
  rows.forEach((r, i) => eq(r.filter((n) => n > 0).length, 5, `${label}: row ${i + 1} has 5 numbers`));
  rows.forEach((r) => r.forEach((n, c) => { if (n > 0) { const lo = c === 0 ? 1 : c * 10, hi = c === 8 ? 90 : c * 10 + 9; ok(n >= lo && n <= hi, `${label}: ${n} is in column ${c + 1} (${lo}-${hi})`); } }));
  return nums;
}
export const ticketsOf = (p) => p.evaluate(() => { const v = window.__rt.view(); return JSON.parse(JSON.stringify(v.tickets || [])); });
