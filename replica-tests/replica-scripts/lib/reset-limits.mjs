// REPLICA convenience: the console rate-limits sign-in codes per e-mail/IP (real behaviour, kept). Scripts that sign in many times call this to clear the LOCAL counters.
import { execFileSync } from "node:child_process"; import { join } from "node:path"; import { ROOT } from "./env.mjs";
export function resetLimits() {
  execFileSync("cmd", ["/c", join(ROOT, "scripts/wr.cmd"), "d1", "execute", "DB", "--local", "--persist-to", join(ROOT, "data/console"), "--command=DELETE FROM rate"], { cwd: join(ROOT, "run/console"), stdio: "pipe" });
}
