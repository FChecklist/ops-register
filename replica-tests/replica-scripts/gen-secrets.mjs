// Makes the replica's LOCAL TEST secrets (random, never real, never committed). Output: ../secrets/replica.env (git-ignored folder).
// Existing values are KEPT; only missing names are added. --force makes everything new.
import { generateKeyPairSync, randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(ROOT, "secrets"); mkdirSync(dir, { recursive: true });
const file = join(dir, "replica.env");
const parse = (t) => Object.fromEntries(t.split(/\r?\n/).filter(Boolean).map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1)]; }));
const old = existsSync(file) && !process.argv.includes("--force") ? parse(readFileSync(file, "utf8")) : {};
const { privateKey, publicKey } = generateKeyPairSync("ed25519");
const pk8 = privateKey.export({ type: "pkcs8", format: "der" }).toString("base64");
const rawPub = publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("base64url");
const h = (n = 24) => randomBytes(n).toString("hex");
const fresh = {
  CONSOLE_SIGNING_KEY: pk8, CONSOLE_PUBKEYS: "k1:" + rawPub, SESSION_PEPPER: h(), CRON_SWEEP_TOKEN: h(20),
  MNP_MASTER_SECRET: h(), ITS_SITE_KEY: h(32), RECONCILE_KEY: h(),
  RAZORPAY_KEY_ID: "rzp_test_REPLICAFAKE" + h(4), RAZORPAY_KEY_SECRET: h(), RAZORPAY_WEBHOOK_SECRET: h(),
  ORGANIZER_SECRET: h(), TICK_SECRET: h(), STATS_OWNER_KEY: h(), BOUNCE_TOKEN: h(), MNP_WEBHOOK_SECRET: h(),
  RESEND_API_KEY: "re_replica_fake_" + h(8),
  DATA_KEY: h(32), RUNNER_KEY: h(), VISIT_KEY: h(), INBOUND_SECRET: h(), CRON_KEY: h(), PHONE_SALT: h(), ANALYTICS_KEY: h(),
};
const v = { ...fresh, ...old };
writeFileSync(file, Object.entries(v).map(([k, x]) => `${k}=${x}`).join("\n") + "\n");
writeFileSync(join(dir, ".gitignore"), "*\n");
console.log("secrets file ready: " + file + " (" + Object.keys(v).length + " names)");
