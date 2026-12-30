// DRAFT. Place as functions/api/t.js in a Cloudflare Pages project that has no collector yet. Not deployed.
// This is the brief's "/api/track"; the address stays /api/t because every existing tracker already uses it.
// Needs: core.ts copied to functions/_analytics/core.ts, D1 binding ANALYTICS, secret ANALYTICS_KEY (never in git).
// The collector already: caps the message size and rate, drops unknown hosts and cross-site posts, honours GPC/DNT,
// marks bots, keeps a shortened address plus keyed hash, and always answers quietly.
import { collect } from "../_analytics/core";
export async function onRequestPost({ request, env }) {
  // The brief's 4 KB ceiling, stricter than the collector's own limit.
  if (Number(request.headers.get("content-length") || 0) > 4096) return new Response(null, { status: 413 });
  return collect(request, env, Date.now());
}
