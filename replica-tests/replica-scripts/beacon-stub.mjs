// node scripts\beacon-stub.mjs <port>   -- REPLICA-ONLY drand-shaped beacon on a local port (default from ports.json "beacon" = 9109).
// GET /<chain>/public/<round|latest>  (and /public/<round|latest>) -> {round,randomness,signature}, signed with the fixed replica TEST key; a round that is not yet due -> 404 like the real beacon.
import { createServer } from "node:http"; import { join } from "node:path"; import { ROOT, PORTS } from "./lib/env.mjs"; import { beaconKey, roundAt, roundMs, CHAIN } from "./lib/beacon-key.mjs";
const port = Number(process.argv[2] || PORTS.beacon || 9109);
const K = beaconKey(join(ROOT, "run", "corporate-tambola")); let served = 0, notYet = 0;
const H = { "content-type": "application/json", "access-control-allow-origin": "*" };
createServer((q, s) => { const u = new URL(q.url, "http://x");
  if (u.pathname === "/health") { s.writeHead(200, H); return s.end(JSON.stringify({ ok: true, stub: "beacon", chain: CHAIN, pubkey: K.pubHex, served, notYet, latest: roundAt(Date.now()) })); }
  const m = /^(?:\/([0-9a-f]{64}))?\/public\/(latest|\d+)$/.exec(u.pathname);
  if (!m || (m[1] && m[1] !== CHAIN)) { s.writeHead(404, H); return s.end('{"error":"not found"}'); }
  const r = m[2] === "latest" ? roundAt(Date.now()) : Number(m[2]);
  if (r < 1 || Date.now() < roundMs(r)) { notYet++; s.writeHead(404, H); return s.end('{"error":"round not published yet"}'); }
  served++; s.writeHead(200, H); s.end(JSON.stringify(K.signed(r))); }).listen(port, "127.0.0.1", () => console.log("beacon stand-in on :" + port + " pubkey " + K.pubHex.slice(0, 16) + "..."));
