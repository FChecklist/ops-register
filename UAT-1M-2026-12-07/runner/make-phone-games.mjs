// partner: make 3 fake free published games (Housie, Bingo, Lucky Draw) that stay open so the OnePlus can open their player pages; prints and saves ids.
import * as H from "../lib/h.mjs"; import { writeFileSync, mkdirSync } from "node:fs"; mkdirSync("out", { recursive: true }); const o = {};
for (const g of ["tambola", "bingo", "luckydraw"]) { const x = await H.makeGame(g, { kind: "ph", size: 10, state: "unpaid", email: H.FAKE.org3 }); o[g] = { id: x.id }; }
writeFileSync("out/phone-games.json", JSON.stringify(o)); console.log(JSON.stringify(o));
