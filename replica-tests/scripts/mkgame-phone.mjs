// runs ON THE PARTNER (called over ssh by the phone group): makes one fake unpaid Housie game for demo2 and prints {"id":..}
import * as H from "./lib/h.mjs"; const g = await H.makeGame("tambola", { kind: "ph", state: "unpaid", email: H.FAKE.org2 }); console.log("GAME " + JSON.stringify({ id: g.id }));
