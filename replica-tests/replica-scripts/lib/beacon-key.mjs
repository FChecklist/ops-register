// REPLICA-ONLY stand-in for the public random beacon (drand "quicknet", api.drand.sh).  NEVER committed to a product repo.
// A fixed, publicly-known TEST key signs every round, so the page's own BLS check still runs - against the replica's test chain.
import { createRequire } from "node:module"; import { createHash } from "node:crypto"; import { join } from "node:path";
export const DRAND_PUBKEY = "83cf0f2896adee7eb8b5f01fcad3912212c437e0073e911fb90022d3e760183c8c4b450b6a0a6c3ac6a5776a2d1064510d1fec758c921cc22b0e17e63aaf4bcb5ed66304de9cf809bd274ca73bab4af5a6e9c76a4bc09e76eae8991ef5ece45a";
export const CHAIN = "52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971";
export const GENESIS = 1692803367, PERIOD = 3;
export const MIRRORS = ["https://api.drand.sh", "https://api2.drand.sh", "https://api3.drand.sh", "https://drand.cloudflare.com"];
const DST = "BLS_SIG_BLS12381G1_XMD:SHA-256_SSWU_RO_NUL_";
export const roundAt = (ms) => Math.floor((ms / 1000 - GENESIS) / PERIOD) + 1;
export const roundMs = (r) => (GENESIS + (r - 1) * PERIOD) * 1000;
/** root = any folder of a game checkout that has @noble/curves installed (e.g. run\corporate-tambola) */
export function beaconKey(root) {
  const req = createRequire(join(root, "packages", "beacon", "package.json"));
  const { bls12_381 } = req("@noble/curves/bls12-381"); const SS = bls12_381.shortSignatures;
  const sk = createHash("sha256").update("REPLICA beacon stand-in test key (NOT the drand key), fixed seed v1").digest(); sk[0] &= 0x3f;
  const pubHex = Buffer.from(SS.getPublicKey(sk).toRawBytes(true)).toString("hex");
  const cache = new Map();
  const signed = (r) => { let x = cache.get(r); if (!x) { const rb = new Uint8Array(8); new DataView(rb.buffer).setBigUint64(0, BigInt(r)); const sig = SS.sign(SS.hash(createHash("sha256").update(rb).digest(), DST), sk).toRawBytes(true);
    x = { round: r, randomness: createHash("sha256").update(sig).digest("hex"), signature: Buffer.from(sig).toString("hex") }; cache.set(r, x); } return x; };
  return { pubHex, signed };
}
