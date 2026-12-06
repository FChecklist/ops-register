// REPLICA PATCH: the visitor-country switch. Cloudflare's edge tells the code the visitor's country (request.cf.country / the edge country header); locally there is no edge.
// This shim gives every request a country: cookie replica_country (set at /__replica/country?c=IN|US|GB...), else the env REPLICA_COUNTRY, else IN. Same cookie on every part (host-wide on localhost).
export const SHIM_SOURCE = `
export function __replicaCountry(request, env) {
  const m = /(?:^|; *)replica_country=([A-Za-z]{2})/.exec(request.headers.get("cookie") || "");
  const c = (m && m[1] || (env && env.REPLICA_COUNTRY) || "IN").toUpperCase();
  const cf = Object.assign({}, request.cf || {}, { country: c });
  return new Request(request, { cf });
}
export function __replicaCountryPage(request) {
  const u = new URL(request.url); if (u.pathname !== "/__replica/country") return null;
  const c = (u.searchParams.get("c") || "").toUpperCase();
  const ok = /^[A-Z]{2}$/.test(c);
  const html = '<!doctype html><meta charset="utf-8"><title>Replica visitor country</title><body style="font:16px system-ui;margin:2em"><h1>Replica: visitor country switch</h1><p>'
    + (ok ? 'Visitor country is now <b>' + c + '</b> (' + (c === "IN" ? "rupees, INR" : "dollars, US$") + ') on every replica part.' : 'Pick a country:') + '</p><p><a href="?c=IN">India (INR)</a> | <a href="?c=US">United States (US$)</a> | <a href="?c=GB">United Kingdom (US$)</a> | <a href="?c=AE">UAE (US$)</a></p><p>This is a replica-only stand-in for the edge IP geolocation. It sets a cookie on localhost.</p>';
  const h = { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" };
  if (ok) h["set-cookie"] = "replica_country=" + c + "; Path=/; Max-Age=86400; SameSite=Lax";
  return new Response(html, { headers: h });
}
export const __replicaWrap = (orig) => async (ctx) => {
  const page = __replicaCountryPage(ctx.request); if (page) return page;
  const req = __replicaCountry(ctx.request, ctx.env);
  return orig({ ...ctx, request: req, next: (r) => ctx.next(r || req) });
};
`;
