// LOCAL MAIL SINK. Stands in for the mail service (Resend: POST /emails). Nothing is ever sent to a real mailbox; every mail is written to data/mail/ and listed at /outbox.
import { createServer } from "node:http"; import { mkdirSync, writeFileSync, readdirSync, readFileSync } from "node:fs"; import { join } from "node:path";
import { ROOT, PORTS } from "./lib/env.mjs";
const DIR = join(ROOT, "data/mail"); mkdirSync(DIR, { recursive: true }); let n = readdirSync(DIR).length;
createServer(async (req, res) => {
  const u = new URL(req.url, "http://x"); const send = (c, o) => { res.writeHead(c, { "content-type": "application/json" }); res.end(JSON.stringify(o)); };
  if (u.pathname === "/health") return send(200, { ok: true, part: "mail-sink", stored: n });
  if (u.pathname === "/outbox") return send(200, readdirSync(DIR).sort().slice(-50).map((f) => JSON.parse(readFileSync(join(DIR, f), "utf8"))).map((m) => ({ id: m.id, to: m.to, subject: m.subject, text: String(m.text || "").slice(0, 400) })));
  if (req.method === "POST" && /\/emails(\/batch)?$/.test(u.pathname)) {
    let b = ""; for await (const c of req) b += c; let j = {}; try { j = JSON.parse(b); } catch {}
    const id = "mail_replica_" + String(++n).padStart(5, "0"); writeFileSync(join(DIR, id + ".json"), JSON.stringify({ id, at: new Date().toISOString(), ...j, attachments: (j.attachments || []).map((a) => ({ filename: a.filename, bytes: String(a.content || a.contentB64 || "").length })) }, null, 1));
    return send(200, { id });
  }
  send(404, { error: "not found" });
}).listen(PORTS.mailsink, "127.0.0.1", () => console.log("mail sink on " + PORTS.mailsink));
