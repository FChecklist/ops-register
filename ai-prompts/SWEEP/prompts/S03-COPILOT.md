# ROUND 3 SWEEP PROMPT S03-COPILOT for Microsoft Copilot: write the failing tests (pasted code only)

PROMPT ID: S03-COPILOT
STORED AT: ai-prompts/SWEEP/prompts/S03-COPILOT.md
YOUR REPLY WILL BE STORED AT: ai-prompts/SWEEP/replies/S03-COPILOT-R.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 05:40 UTC. The GitHub commit time of this file is the official issue time. You cannot see a clock: copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.
STRATEGY: ai-prompts/STRATEGY.md (read it first if you can; if you cannot, this file is enough). In round 3 each AI does ONE type of work across ALL products, by what it is best at.

## THE FIVE QUESTIONS
- WHAT: act as a senior developer: write tests that fail on today's code.
- WHERE: only the files and text listed in this prompt.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of products P05 to P13, then Phase 2 (commercial release). The owner is not a coder: be plain.
- WITH WHOM: alone. The project manager (Claude) confirms each finding; a different AI may be asked to confirm it.
- WHEN: one reply. Order: read, then sweep, then findings, then cleared list.

## RULES
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file, with a line number) or GUESS. Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you saw the output. A desk-check is a paper walk-through, not a test.
- Do not read the replies/ folders and do not read other AIs' answers.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name file and line, never the value.
- No legal wording for products. Say 'draft for the owner and a lawyer'.
- Your suggestions and patches are leads only. Nothing you write is merged or deployed without CI and two independent audits. The project manager checks every claim.

## YOUR TYPE OF WORK: WRITE THE TESTS THAT FAIL TODAY
You cannot fetch files, so the two source files are copied below. Task: write complete test files that FAIL on the code as it is now and would PASS after a correct fix. Do not fix the code in this task; if you want, add a separate small fix as text after the tests.
TEST 1 (Housie, Bun/Vitest style, file apps/edge/test/claimhold-load-error.test.ts): when the database read throws, the loader must not answer as if there were no holds. Today `load()` returns an empty record. Use a fake `db` object with `prepare().bind().first()` that throws. State what the fixed code should do (throw, or return an explicit unavailable result) and test that.
TEST 2 (DPDP, Vitest, file dpdp-app/src/lib/device-copy/copy-store.test.ts addition): a tap queued while offline paints the row YES; when the server later refuses it (a thrown error with code P0001), the saved copy must show NO again and no tap may stay queued; a network error (TypeError) must keep both the tap and the YES.
TEST 3: one reusable helper `verifyStatePersistence` for any store with save, reload and read functions: round trip, a failing save leaves the previous state, double submit creates one record. Keep it under 80 lines and generic (TypeScript).
For each test say VERIFIED if it matches the code below, or GUESS if you had to assume a name or shape; list every assumption.

SOURCE 1: corporate-tambola/apps/edge/src/claimhold.ts
```ts
// Claim hold (owner order, 1 Nov 2026): while a claim is being checked the game waits for everyone, then goes on for everyone.
// The hold is written here as plain pause intervals (beacon rounds) and published with the control file every phone already polls,
// so every phone and the server work out the same call times (identical logs). It starts a few rounds after the claim (the same lead the
// Organizer's pause has, so no phone shows a number the hold should have stopped), ends when the claim is decided (a winner settled or a false claim
// recorded) or after 60 seconds at most, and never stays stuck. Off unless env.CLAIM_HOLD === "1". The Organizer's and Hosts' Pause / Resume is untouched.
import { MAX_HOLD_ROUNDS, MAX_HOLDS_PER_GAME, readPublished, type PauseInterval } from "../../../packages/beacon/src/control";
import { roundAt } from "../../../packages/beacon/src/index";

interface Hold { start: number; cap: number; base: number; k: number; tLast: number; end?: number }
interface Rec { iv: Hold[] }
const key = (eid: string) => `chold/${eid}`;
export const claimHoldOn = (env: any) => env?.CLAIM_HOLD === "1";

async function load(db: any, eid: string): Promise<Rec> {
  try { const r = await db.prepare("SELECT v FROM kv WHERE k=?").bind(key(eid)).first(); return r ? (JSON.parse(r.v) as Rec) : { iv: [] }; } catch { return { iv: [] }; }
}
const save = (db: any, eid: string, rec: Rec) => db.prepare("INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(key(eid), JSON.stringify({ iv: rec.iv }) /* keep EVERY hold of the game: dropping old ones moved already-called numbers on phones (1.17.12) */).run();
async function decidedCount(db: any, eid: string): Promise<number> {
  const a = (await db.prepare("SELECT COUNT(*) AS c FROM settled WHERE eid=?").bind(eid).first())?.c ?? 0, b = (await db.prepare("SELECT COUNT(*) AS c FROM bogey WHERE eid=?").bind(eid).first())?.c ?? 0;
  return Number(a) + Number(b);
}
const asIv = (rec: Rec): PauseInterval[] => rec.iv.map((h) => ({ start: h.start, end: h.end ?? h.cap })).filter((i) => i.end > i.start);

/** A claim was stored: open a hold (or, if one is open, queue this claim behind it). */
export async function startClaimHold(env: any, eid: string, nowMs: number): Promise<boolean> {
  if (!claimHoldOn(env)) return false;
  const f = await readPublished({ get: async (k) => (await env.DB.prepare("SELECT v FROM kv WHERE k=?").bind(k).first())?.v ?? null, put: async () => {} }, eid);
  if (!f || (f as any).startOnly) return false; // phones can hear a hold only through the control file, and a big game has none
  const rec = await load(env.DB, eid), r = roundAt(nowMs), lead = f.leadRounds || 10, open = rec.iv.find((h) => h.end === undefined);
  if (open) { open.k++; open.tLast = nowMs; open.cap = Math.min(Math.max(open.cap, r + lead + MAX_HOLD_ROUNDS - 1), open.start + MAX_HOLD_ROUNDS); } // queue: the hold waits for every claim, but never more than 60 s in all
  else if (rec.iv.length >= MAX_HOLDS_PER_GAME) { return false; } // 1.17.12: at 500 holds a game stops opening new holds (the claim is still stored, the game does not pause for it)
  else { const start = r + lead; rec.iv.push({ start, cap: start + MAX_HOLD_ROUNDS, base: await decidedCount(env.DB, eid), k: 1, tLast: nowMs }); }
  await save(env.DB, eid, rec);
  return true;
}

/** Closes a hold whose claims are all decided (the game goes on, for everyone, after the same lead) or whose 60 seconds are up. Returns the hold intervals now in force. */
export async function claimHolds(env: any, eid: string, nowMs: number): Promise<PauseInterval[]> {
  const rec = await load(env.DB, eid); if (!rec.iv.length) return [];
  const open = rec.iv.find((h) => h.end === undefined);
  if (open) {
    const r = roundAt(nowMs), lead = (await readPublished({ get: async (k) => (await env.DB.prepare("SELECT v FROM kv WHERE k=?").bind(k).first())?.v ?? null, put: async () => {} }, eid))?.leadRounds ?? 10;
    const done = (await decidedCount(env.DB, eid)) - open.base >= open.k;
    if (done) { open.end = Math.min(open.cap, Math.max(open.start + 1, roundAt(nowMs + 2400) + 1)); await save(env.DB, eid, rec); }
    else if (r >= open.cap) { open.end = open.cap; await save(env.DB, eid, rec); }
  }
  return asIv(rec);
}
/** The holds as last stored (no clock): what the server's own call times use. */
export async function storedHolds(env: any, eid: string): Promise<PauseInterval[]> { return asIv(await load(env.DB, eid)); }

```

SOURCE 2: veridian-dpdp/dpdp-app/src/lib/device-copy/copy-store.ts
```ts
// The person's copy of their own page on THIS device: the last good answer from dpdp_my_page, and the "Yes, it is done" taps made while
// offline, waiting to be sent. Private by construction:
//   * keyed by the signed-in email, so a second person on a shared laptop never sees the first person's copy;
//   * wipe() on every sign-out removes all of it;
//   * the service worker caches only the app's own code and fonts, never any of this data.
// Honest limit: a queued tap is a request, not a fact. The server decides, stamps the time when it RECEIVES it, and may refuse it.
import type { Kv } from "./kv"

/** Wire shape of a stored page: dates as ISO strings, so the stored form is plain JSON. */
export type StoredPage = { rows: Array<{ id: string; due: string; yes: boolean } & Record<string, unknown>> } & Record<string, unknown>
export type Snapshot = { page: StoredPage; clients: unknown[]; savedAt: string }
export type QueuedTap = { id: string; obligationId: string; queuedAt: string; attempts: number }

const SNAP = "snapshot:"
const OUTBOX = "outbox:"

const norm = (s: string) => s.trim().toLowerCase()
const snapKey = (email: string, org: string | null) => `${SNAP}${norm(email)}|${org ?? "default"}`
const outKey = (email: string, id: string) => `${OUTBOX}${norm(email)}|${id}`
// "Remind me on this device" (reminders.mjs, run by the service worker). The flag is per person and lives only here: keepOnly() drops it when a
// different person signs in, wipe() drops it on sign-out, and the worker reads it straight from this same database.
const remindKey = (email: string) => `remind:${norm(email)}|on`

export type CopyStore = ReturnType<typeof createCopyStore>

export function createCopyStore(kv: Kv, now: () => Date = () => new Date(), newId: () => string = () => crypto.randomUUID()) {
  return {
    async saveSnapshot(email: string, org: string | null, page: StoredPage, clients: unknown[]): Promise<void> {
      await kv.set(snapKey(email, org), { page, clients, savedAt: now().toISOString() } satisfies Snapshot)
    },
    async loadSnapshot(email: string, org: string | null): Promise<Snapshot | null> {
      const s = (await kv.get(snapKey(email, org))) as Snapshot | undefined
      return s && s.page && Array.isArray(s.page.rows) ? s : null
    },
    /** Queue "mark this job done" and show it done in the stored copy straight away (the row says yes until the server answers). */
    async queueMarkDone(email: string, org: string | null, obligationId: string): Promise<void> {
      const dup = (await this.pending(email)).find((t) => t.obligationId === obligationId)
      if (!dup) {
        const id = newId()
        await kv.set(outKey(email, id), { id, obligationId, queuedAt: now().toISOString(), attempts: 0 } satisfies QueuedTap)
      }
      const snap = await this.loadSnapshot(email, org)
      if (snap) {
        snap.page.rows = snap.page.rows.map((r) => (r.id === obligationId ? { ...r, yes: true } : r))
        await kv.set(snapKey(email, org), snap)
      }
    },
    async pending(email: string): Promise<QueuedTap[]> {
      const prefix = `${OUTBOX}${norm(email)}|`
      const out: QueuedTap[] = []
      for (const k of await kv.keys()) if (k.startsWith(prefix)) { const t = (await kv.get(k)) as QueuedTap | undefined; if (t) out.push(t) }
      return out.sort((a, b) => a.queuedAt.localeCompare(b.queuedAt))
    },
    /**
     * Send every waiting tap, oldest first. A tap the server accepts is removed. A network failure stops the run (keep the rest for later).
     * A refusal from the server (job already closed, no longer yours) drops that tap: retrying a "no" forever helps nobody. Returns counts.
     */
    async flush(email: string, send: (obligationId: string) => Promise<void>, isNetwork: (e: unknown) => boolean): Promise<{ sent: number; refused: number; left: number }> {
      let sent = 0, refused = 0
      const todo = await this.pending(email)
      for (let i = 0; i < todo.length; i++) {
        const t = todo[i]
        try {
          await send(t.obligationId)
          await kv.del(outKey(email, t.id))
          sent++
        } catch (e) {
          if (isNetwork(e)) return { sent, refused, left: todo.length - i }
          await kv.del(outKey(email, t.id))
          refused++
        }
      }
      return { sent, refused, left: 0 }
    },
    async setReminders(email: string, on: boolean): Promise<void> {
      if (on) await kv.set(remindKey(email), true)
      else { await kv.del(remindKey(email)); await kv.del(`remind:${norm(email)}|last`) }
    },
    /** The browser's own permission question is asked at most once per person per device; a "no" is never nagged again. */
    async reminderAsked(email: string): Promise<boolean> { return (await kv.get(`remind:${norm(email)}|asked`)) === true },
    async setReminderAsked(email: string): Promise<void> { await kv.set(`remind:${norm(email)}|asked`, true) },
    async remindersOn(email: string): Promise<boolean> { return (await kv.get(remindKey(email))) === true },
    /** A different person signed in on this device: remove everything that is not theirs. */
    async keepOnly(email: string): Promise<void> {
      const mine = `|`
      for (const k of await kv.keys()) {
        const who = k.slice(k.indexOf(":") + 1, k.indexOf(mine))
        if (who !== norm(email)) await kv.del(k)
      }
    },
    /** Sign-out: remove everything this device holds for anyone. */
    async wipe(): Promise<void> { await kv.clear() },
  }
}

```


## HOW TO REPLY (exactly this format, one reply)
Line 1: PROMPT ID: S03-COPILOT
Line 2: AI: Microsoft Copilot | Model/version you are | Issue time copied: 2026-12-18 05:40 UTC | Your time: <UTC, AI-stated, unverified>
A. VERDICT: ten lines at most.
B. FINDINGS table. Columns: Finding ID (S03-COPILOT-F01, F02, ...), UTC time, Product, File path (and raw link), Line, VERIFIED or GUESS, Severity (Critical / Major / Minor), What is wrong in plain words, Suggested fix (one line; a patch as text is welcome).
C. CLEARED: the calls or files you checked and found safe, with the reason (so we do not re-check them).
D. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. The rest is Minor.