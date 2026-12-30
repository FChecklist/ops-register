// DRAFT. Not deployed. Change: tracking/SEO rollout, 30 Dec 2026.
// Why: a daily schedule makes the stated retention period predictable. `sweep` is the existing function: copy core.ts beside this file at deploy.
// wrangler: [triggers] crons = ["30 20 * * *"]  (02:00 IST); [[d1_databases]] binding = "ANALYTICS"
import { ensureSchema, sweep } from "./core";
export default {
  async scheduled(_event, env) {
    await ensureSchema(env.ANALYTICS);
    console.log("sweep", JSON.stringify(await sweep(env.ANALYTICS, Date.now())));   // counts only, no visitor data
  },
};
// Events and sessions become daily totals after 365 days (the brief's 12 months). Anonymous rows carry a shortened address and a hash, so no separate 90-day step is drafted.
