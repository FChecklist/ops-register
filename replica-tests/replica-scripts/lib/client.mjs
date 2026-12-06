// Tiny client for the replica: signs a (fake) organizer in at the LOCAL console and talks to the games the way the console page does.
import { origin } from "./env.mjs"; import { resetLimits } from "./reset-limits.mjs";
export const CON = () => origin("console");
export class Console {
  constructor(email) { this.email = email; this.cookie = ""; }
  async raw(path, { method = "GET", body, headers = {} } = {}) {
    const r = await fetch(CON() + path, { method, headers: { ...(method === "POST" ? { "content-type": "application/json", "x-console": "1", origin: CON() } : {}), ...(this.cookie ? { cookie: this.cookie } : {}), ...headers }, body: body === undefined ? undefined : JSON.stringify(body), redirect: "manual" });
    const sc = r.headers.getSetCookie ? r.headers.getSetCookie() : []; for (const c of sc) { const kv = c.split(";")[0]; const n = kv.split("=")[0]; this.cookie = this.cookie.split("; ").filter((x) => x && !x.startsWith(n + "=")).concat(kv).join("; "); }
    let j = null; try { j = await r.json(); } catch {} return { status: r.status, json: j };
  }
  async signIn() {
    resetLimits();
    const a = await this.raw("/auth/request", { method: "POST", body: { email: this.email, consent: true } }); if (a.status !== 200) throw new Error("auth/request " + a.status + JSON.stringify(a.json));
    const v = await this.raw("/auth/verify", { method: "POST", body: { email: this.email, code: "123456" } }); if (v.status !== 200) throw new Error("auth/verify " + v.status + JSON.stringify(v.json));
    return v.json;
  }
  async assert(requests) { const r = await this.raw("/auth/assert", { method: "POST", body: { requests } }); if (r.status !== 200) throw new Error("assert " + r.status + JSON.stringify(r.json)); return r.json.assertions; }
  /** organizer key of a game (account made there if create) */
  async gameKey(game, create = true) {
    const notes = await this.assert([{ game, act: "session", em: create }]); const note = notes.find((n) => n.game === game)?.assertion;
    const r = await fetch(origin(GAMEKEY[game]) + "/api/console/session", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ assertion: note, create }) });
    const j = await r.json().catch(() => null); if (!r.ok || !j?.organizer) throw new Error(game + " session " + r.status + " " + JSON.stringify(j).slice(0, 200)); return j.organizer.key;
  }
}
export const GAMEKEY = { tambola: "housie", bingo: "bingo", luckydraw: "luckydraw" };
export async function gameCall(game, key, path, { method = "GET", body } = {}) {
  const r = await fetch(origin(GAMEKEY[game]) + path, { method, headers: { "content-type": "application/json", "x-organizer": key }, body: body === undefined ? undefined : JSON.stringify(body) });
  let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch { j = { raw: t.slice(0, 300) }; } return { status: r.status, json: j };
}
