import * as H from "./lib/h.mjs";
const c = await H.api(); for (const g of H.GAMES) { const k = await c.gameKey(g); for (const s of ["unpaid-100", "paid-100"]) { const id = `rep-${H.GSLUG[g]}-${s}`; const r = await H.summaryOf({ game: g, key: k, id }); console.log(id, r.status, JSON.stringify(r.payable || r.payment || "").slice(0, 80)); } }
const q = await c.raw("/me"); console.log("me", JSON.stringify(q.json).slice(0, 300));
const pc = await c.raw("/pay/credits"); console.log("credits", pc.status, JSON.stringify(pc.json).slice(0, 400));
