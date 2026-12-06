// Core of the test harness: results csv, assertions, case runner. No replica imports, so it also runs on the MAIN laptop (phone group).
import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"; import { execFileSync } from "node:child_process";
export const HERE = join(dirname(fileURLToPath(import.meta.url)), "..");
export const TODAY = process.env.TEST_DATE || new Date().toISOString().slice(0, 10);
export const RESULTS = process.env.RESULTS_FILE || join(HERE, `results-${TODAY}.csv`);
export const SHOTS = process.env.SHOTS_DIR || join(HERE, "shots", TODAY); mkdirSync(SHOTS, { recursive: true });
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const freeMB = () => { try { return Math.round(Number(execFileSync("powershell", ["-NoProfile", "-Command", "(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory"], { encoding: "utf8" }).trim()) / 1024); } catch { return -1; } };
export class Fail extends Error {} export class Blocked extends Error {}
// ---- the CSV (one file, one row per case id) ----
const q = (v) => { const s = String(v ?? "").replace(/\r?\n/g, " "); return /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const parse = (line) => { const o = []; let c = "", inq = false; for (let i = 0; i < line.length; i++) { const ch = line[i]; if (inq) { if (ch === '"' && line[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') inq = false; else c += ch; } else if (ch === '"') inq = true; else if (ch === ",") { o.push(c); c = ""; } else c += ch; } o.push(c); return o; };
export function readResults(file = RESULTS) { if (!existsSync(file)) return []; return readFileSync(file, "utf8").split(/\r?\n/).slice(1).filter(Boolean).map(parse).map(([id, status, evidence, screenshot, time]) => ({ id, status, evidence, screenshot, time })); }
export function record(row, file = RESULTS) {
  const rows = readResults(file).filter((r) => r.id !== row.id); rows.push(row); rows.sort((a, b) => a.id.localeCompare(b.id));
  writeFileSync(file, ["id,status,evidence,screenshot,time", ...rows.map((r) => [r.id, r.status, r.evidence, r.screenshot, r.time].map(q).join(","))].join("\r\n") + "\r\n");
}
// ---- assertions: each says what was expected and what was seen ----
export const ok = (cond, what) => { if (!cond) throw new Fail("expected: " + what); return true; };
export const eq = (got, want, what) => { if (got !== want) throw new Fail(`${what}: expected ${JSON.stringify(want)} got ${JSON.stringify(got)}`); return true; };
export const has = (text, re, what) => { const m = typeof re === "string" ? text.includes(re) : re.test(text); if (!m) throw new Fail(`${what}: ${re} not found in "${String(text).replace(/\s+/g, " ").slice(0, 160)}"`); return true; };
export const lacks = (text, re, what) => { const m = typeof re === "string" ? text.includes(re) : re.test(text); if (m) throw new Fail(`${what}: ${re} must NOT be there but is`); return true; };
// ---- the runner ----
export async function runCases(group, cases, { pre } = {}) {
  const only = (process.env.ONLY || "").split(",").filter(Boolean);
  console.log(`== group ${group}  ${new Date().toISOString()}  free RAM ${freeMB()} MB`);
  let shared = {}; if (pre) { try { shared = (await pre()) || {}; } catch (e) { for (const c of cases) if (!only.length || only.includes(c.id)) finish(c, "BLOCKED", "group setup failed: " + String(e.message || e).split("\n")[0].slice(0, 200), ""); await shared.close?.(); return summary(group); } }
  for (const c of cases) {
    if (only.length && !only.includes(c.id)) continue;
    const t = { ...shared, page: null, shots: [], note: "", block: (why) => { throw new Blocked(why); }, shot: async (page, name) => { const f = join(SHOTS, `${c.id}${name ? "-" + name : ""}.png`); try { await page.screenshot({ path: f, fullPage: false }); } catch {} t.lastShot = f; return f; } };
    let status = "PASS", evidence = "", t0 = Date.now();
    try { evidence = await Promise.race([c.fn(t), new Promise((_, rj) => setTimeout(() => rj(new Fail("timed out after " + (c.timeout || 150) + " s")), (c.timeout || 150) * 1000))]) || "ok"; }
    catch (e) { if (e instanceof Blocked) { status = "BLOCKED"; evidence = e.message; } else { status = "FAIL"; evidence = e instanceof Fail ? e.message : "error: " + String(e.message || e).split("\n")[0]; } }
    let shot = t.lastShot || ""; if (t.page && !t.page.isClosed?.()) { shot = join(SHOTS, `${c.id}.png`); try { await t.page.screenshot({ path: shot }); } catch { shot = t.lastShot || ""; } }
    finish(c, status, evidence, shot, t0);
    if (t.page?.context) await t.page.context().close().catch(() => {});
  }
  await shared.close?.(); return summary(group);
}
function finish(c, status, evidence, shot, t0) { const row = { id: c.id, status, evidence: String(evidence).slice(0, 300), screenshot: shot, time: new Date().toISOString() }; record(row); console.log(`RESULT ${c.id} ${status} ${row.evidence}${t0 ? "  (" + Math.round((Date.now() - t0) / 1000) + "s)" : ""}`); }
function summary(group) { const rows = readResults(); console.log(`== group ${group} done. results file: ${RESULTS}`); return rows; }
