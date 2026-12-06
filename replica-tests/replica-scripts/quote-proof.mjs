// the same unpaid Housie game, quoted through the REAL chain (console -> Moneypenny) for an Indian and a US visitor, plus the visitor-country switch in the games' own price answer
import { Console } from "./lib/client.mjs"; import { origin } from "./lib/env.mjs";
const c = new Console("demo1@demo-test.invalid"); await c.signIn();
for (const country of ["IN", "US"]) {
  const q = await c.raw("/pay/quote?game=tambola&eid=rep-housie-unpaid-100&item=100", { headers: { "x-console": "1", origin: origin("console"), cookie: c.cookie + "; replica_country=" + country } });
  console.log(country, "quote", q.status, JSON.stringify(q.json?.price ?? q.json).slice(0, 400));
  const cap = await fetch(origin("housie") + "/api/console/capabilities", { headers: { cookie: "replica_country=" + country } }).then((r) => r.json());
  const s100 = cap.sizes.find((s) => s.pack === 100); console.log(country, "housie size 100:", JSON.stringify(s100));
}
