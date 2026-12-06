import { readFileSync } from "node:fs"; import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const PORTS = JSON.parse(readFileSync(join(ROOT, "scripts/lib/ports.json"), "utf8"));
export const SECRETS = Object.fromEntries(readFileSync(join(ROOT, "secrets/replica.env"), "utf8").split(/\r?\n/).filter(Boolean).map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1)]; }));
export const origin = (k) => `http://localhost:${PORTS[k]}`;
