// LOCAL RAZORPAY MOCK (replica only). Follows Razorpay's documented order / payment / capture / refund / webhook behaviour in test mode.
// REAL TEST KEYS PLUG IN HERE: remove this process, set RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET / RAZORPAY_WEBHOOK_SECRET (and drop RAZORPAY_BASE_URL) on IT Services; nothing else changes.
import { createServer } from "node:http"; import { createHmac, randomBytes } from "node:crypto"; import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs"; import { join } from "node:path";
import { ROOT, PORTS, SECRETS, origin } from "./lib/env.mjs";
const DIR = join(ROOT, "data/razorpay"); mkdirSync(DIR, { recursive: true }); const SF = join(DIR, "state.json");
const S = existsSync(SF) ? JSON.parse(readFileSync(SF, "utf8")) : { orders: {}, payments: {}, refunds: {} };
const save = () => writeFileSync(SF, JSON.stringify(S));
const id = (p) => p + randomBytes(7).toString("base64url").replace(/[-_]/g, "x").slice(0, 14);
const KEY_ID = SECRETS.RAZORPAY_KEY_ID, KEY_SECRET = SECRETS.RAZORPAY_KEY_SECRET, WH = SECRETS.RAZORPAY_WEBHOOK_SECRET;
const WEBHOOK_URL = process.env.WEBHOOK_URL || origin("itservices") + "/api/pay/webhook";
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization", "access-control-allow-methods": "GET, POST, OPTIONS" };
const hmac = (k, d) => createHmac("sha256", k).update(d).digest("hex");
const now = () => Math.floor(Date.now() / 1000);
const CHECKOUT_JS = `/* REPLICA STAND-IN for checkout.razorpay.com/v1/checkout.js (Razorpay's real checkout cannot be loaded here). Same constructor: new Razorpay(opts).open(); opts.handler(resp); opts.modal.ondismiss(); .on('payment.failed', cb). */
(function(){var BASE=${JSON.stringify(origin("razorpay"))};
function Razorpay(o){this.o=o;this.cb={};}
Razorpay.prototype.on=function(e,f){this.cb[e]=f;};
Razorpay.prototype.open=function(){var me=this,o=this.o,d=document,w=d.createElement('div');
w.id='replica-rzp';w.setAttribute('style','position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;font:15px system-ui');
var sym=o.currency==='USD'?'US$':(o.currency==='INR'?'\\u20B9':o.currency+' ');var amt=(Number(o.amount)/100).toFixed(2);
w.innerHTML='<div style="background:#fff;color:#111;border-radius:10px;padding:20px;width:320px;box-shadow:0 8px 30px #0006"><div style="font-size:12px;color:#a33;margin-bottom:8px">REPLICA TEST CHECKOUT - not Razorpay, no money</div><div style="font-weight:600">'+(o.name||'Payee')+'</div><div style="color:#555;margin:2px 0 10px">'+(o.description||'')+'</div><div style="font-size:26px;margin-bottom:6px" id="rz-amt">'+sym+amt+'</div><div style="color:#777;font-size:12px;margin-bottom:12px">Order '+o.order_id+'</div><button id="rz-ok" style="width:100%;padding:10px;background:#0a7;border:0;color:#fff;border-radius:6px;font-size:15px;margin-bottom:8px">Pay (test card)</button><button id="rz-fail" style="width:100%;padding:8px;background:#fff;border:1px solid #c33;color:#c33;border-radius:6px;margin-bottom:8px">Fail this payment</button><button id="rz-x" style="width:100%;padding:8px;background:#eee;border:0;border-radius:6px">Close</button></div>';
d.body.appendChild(w);
function done(){w.remove();}
function pay(outcome){fetch(BASE+'/__mock/pay',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({order_id:o.order_id,outcome:outcome})}).then(function(r){return r.json();}).then(function(j){done();
 if(j.ok){if(o.handler)o.handler(j.response);}else{if(me.cb['payment.failed'])me.cb['payment.failed']({error:{description:j.message||'The payment failed.'}});}});}
d.getElementById('rz-ok').onclick=function(){pay('success');};d.getElementById('rz-fail').onclick=function(){pay('fail');};
d.getElementById('rz-x').onclick=function(){done();if(o.modal&&o.modal.ondismiss)o.modal.ondismiss();};};
window.Razorpay=Razorpay;})();`;
const authed = (req) => { const h = req.headers.authorization || ""; if (!h.startsWith("Basic ")) return false; const [k, s] = Buffer.from(h.slice(6), "base64").toString().split(":"); return k === KEY_ID && s === KEY_SECRET; };
async function fireWebhook(event, payment) {
  const body = JSON.stringify({ entity: "event", account_id: "acc_replica", event, contains: ["payment"], payload: { payment: { entity: payment } }, created_at: now() });
  try { const r = await fetch(WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json", "x-razorpay-signature": hmac(WH, body), "x-razorpay-event-id": id("evt_") }, body }); return r.status; } catch (e) { return "webhook target down: " + e.message; }
}
const payOut = (p) => p;
createServer(async (req, res) => {
  const u = new URL(req.url, "http://x"); const p = u.pathname; const j = (c, o, h = {}) => { res.writeHead(c, { "content-type": "application/json", ...CORS, ...h }); res.end(JSON.stringify(o)); };
  if (req.method === "OPTIONS") { res.writeHead(204, CORS); return res.end(); }
  if (p === "/health") return j(200, { ok: true, part: "razorpay-mock", orders: Object.keys(S.orders).length, payments: Object.keys(S.payments).length, mode: "test", keyId: KEY_ID });
  if (p === "/v1/checkout.js") { res.writeHead(200, { "content-type": "text/javascript", ...CORS }); return res.end(CHECKOUT_JS); }
  let body = ""; if (req.method === "POST") for await (const c of req) body += c; let b = {}; try { b = body ? JSON.parse(body) : {}; } catch {}
  if (p === "/__mock/pay" && req.method === "POST") {
    const o = S.orders[b.order_id]; if (!o) return j(404, { ok: false, message: "unknown order" });
    const pid = id("pay_"); const ok = b.outcome !== "fail";
    const pay = { id: pid, entity: "payment", amount: o.amount, currency: o.currency, status: ok ? "captured" : "failed", order_id: o.id, method: "card", captured: ok, description: null, email: "fake.payer@example.invalid", contact: "+910000000000", notes: o.notes, fee: ok ? Math.round(o.amount * 0.02) : null, tax: ok ? Math.round(o.amount * 0.0036) : null, error_code: ok ? null : "BAD_REQUEST_ERROR", error_description: ok ? null : "Payment failed (replica test)", created_at: now() };
    S.payments[pid] = pay; if (ok) { o.status = "paid"; o.amount_paid = o.amount; o.amount_due = 0; o.attempts++; } save();
    const wh = await fireWebhook(ok ? "payment.captured" : "payment.failed", pay);
    return j(200, ok ? { ok: true, webhook: wh, response: { razorpay_order_id: o.id, razorpay_payment_id: pid, razorpay_signature: hmac(KEY_SECRET, o.id + "|" + pid) } } : { ok: false, message: pay.error_description, webhook: wh });
  }
  if (p === "/__mock/state") return j(200, { orders: Object.values(S.orders).slice(-20), payments: Object.values(S.payments).slice(-20) });
  if (!p.startsWith("/v1/")) return j(404, { error: { description: "not found" } });
  if (!authed(req)) return j(401, { error: { code: "BAD_REQUEST_ERROR", description: "Authentication failed" } });
  const q = p.slice(3);
  if (q === "/orders" && req.method === "POST") {
    if (!Number.isInteger(b.amount) || b.amount < 100) return j(400, { error: { code: "BAD_REQUEST_ERROR", description: "Order amount less than minimum amount allowed" } });
    const oid = id("order_"); S.orders[oid] = { id: oid, entity: "order", amount: b.amount, amount_paid: 0, amount_due: b.amount, currency: b.currency || "INR", receipt: b.receipt || null, status: "created", attempts: 0, notes: b.notes || {}, created_at: now() }; save(); return j(200, S.orders[oid]);
  }
  let m;
  if ((m = q.match(/^\/orders\/([^/]+)$/)) && req.method === "GET") return S.orders[m[1]] ? j(200, S.orders[m[1]]) : j(400, { error: { description: "The id provided does not exist" } });
  if ((m = q.match(/^\/payments\/([^/]+)\/capture$/)) && req.method === "POST") { const x = S.payments[m[1]]; if (!x) return j(400, { error: { description: "The id provided does not exist" } }); x.status = "captured"; x.captured = true; save(); return j(200, x); }
  if ((m = q.match(/^\/payments\/([^/]+)\/refund$/)) && req.method === "POST") { const x = S.payments[m[1]]; if (!x) return j(400, { error: { description: "The id provided does not exist" } }); const rid = id("rfnd_"); const amt = b.amount || x.amount; S.refunds[rid] = { id: rid, entity: "refund", amount: amt, currency: x.currency, payment_id: x.id, status: "processed", notes: b.notes || {}, created_at: now() }; x.status = amt >= x.amount ? "refunded" : "captured"; x.amount_refunded = amt; save(); return j(200, S.refunds[rid]); }
  if ((m = q.match(/^\/payments\/([^/]+)$/)) && req.method === "GET") return S.payments[m[1]] ? j(200, S.payments[m[1]]) : j(400, { error: { description: "The id provided does not exist" } });
  if (q === "/payments" && req.method === "GET") { const items = Object.values(S.payments); return j(200, { entity: "collection", count: items.length, items: items.slice(Number(u.searchParams.get("skip") || 0), Number(u.searchParams.get("skip") || 0) + Number(u.searchParams.get("count") || 10)) }); }
  if (q === "/refunds" && req.method === "GET") { const items = Object.values(S.refunds); return j(200, { entity: "collection", count: items.length, items }); }
  return j(404, { error: { description: "The requested URL was not found on the server." } });
}).listen(PORTS.razorpay, "127.0.0.1", () => console.log("razorpay mock on " + PORTS.razorpay));
