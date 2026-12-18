# ROUND 3 SWEEP PROMPT S03-CHATGPT for ChatGPT: swallowed-error and data-integrity sweep across all products

PROMPT ID: S03-CHATGPT
STORED AT: ai-prompts/SWEEP/prompts/S03-CHATGPT.md
YOUR REPLY WILL BE STORED AT: ai-prompts/SWEEP/replies/S03-CHATGPT-R.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 05:40 UTC. The GitHub commit time of this file is the official issue time. You cannot see a clock: copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.
STRATEGY: ai-prompts/STRATEGY.md (read it first if you can; if you cannot, this file is enough). In round 3 each AI does ONE type of work across ALL products, by what it is best at.

## THE FIVE QUESTIONS
- WHAT: act as a senior developer and auditor: sweep for errors that are hidden and data that can be lost silently.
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

## YOUR TYPE OF WORK: THE SWALLOWED-ERROR AND DATA-INTEGRITY SWEEP
Task: for every item below (found by a plain text search for empty or value-returning catch blocks, so some are harmless and some may be missing), decide: is this error hiding a real failure (a failed database read treated as empty, a failed save treated as saved, a storage error thrown away) or is it a sensible choice (a non-essential notification, malformed JSON)? Give file, line, VERIFIED or GUESS, the plain-words effect for a user, and the one-line fix. Also check: writes that can change zero rows without the caller knowing (missing affected-row check), double submit, and retry that can duplicate a record.
Your own earlier finding is confirmed: corporate-tambola apps/edge/src/claimhold.ts line 15 (do not repeat it; look for the same pattern elsewhere).
In round 2 you could not check the organizer save screens because they were not in your link list. They are now: open these first (Housie, repo corporate-tambola): https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/zc.js , https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/zc-flow-tambola.js , https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/edge/src/worker.ts . If a file path does not exist, say so and use the nearest file.
Products and commits scanned (default branch, 2026-12-18 05:40 UTC):
- corporate-tambola branch master commit 81b585038189b3f7f978b7af938b6e55e8e88a95
- corporate-bingo branch master commit 31e2fbbd5bfb0c4dd164213b717d4b6103d34458
- corporate-luckydraw branch feat/luckydraw-on-engine-2026-10-31 commit 5c9341741b9c9345b788f5c63e0410448c321855
- townhall-records branch townhall-items-2026-11-02 commit 5d957104717e2a3eba73b0eb054b395171a16d7a
- veridian-dpdp branch main commit e0e9ad8ae1c9c7f8fc6e1538d475e62260249536
- projexa branch main commit aa479f8e1ff5298d3df5ded620d3f9629bc236cf
- rajatsir-site branch master commit b7243277e3b6801ea73971865bc4279077dec79c
- vastu-draw branch main commit 34eacb0a9d9480423f098982300d9867dbd2e24e
- sumeet-vastu branch main commit d3d7d507ac0bdbf12a9fb5fbe42d9538ca6f0047

Search hits (file:line, the text of that line). Open the raw link in the form FChecklist / repo / branch / path on raw.githubusercontent.com using the branch above:
- corporate-tambola: apps/edge/src/admin.ts:146  `let key: Uint8Array<ArrayBuffer>; try { key = unb64(secret.trim().replace(/^whsec_/, "")); } catch { return fa`
- corporate-tambola: apps/edge/src/admin.ts:191  `const readBody = async (req: Request): Promise<any | null> => { const t = await req.text(); if (t.length > 409`
- corporate-tambola: apps/edge/src/analytics-core.ts:161  `let j: any; try { j = JSON.parse(text); } catch { return { ok: false, status: 400 }; }`
- corporate-tambola: apps/edge/src/analytics-core.ts:296  `if (Math.random() < 0.005) await sweep(db, now).catch(() => {});`
- corporate-tambola: apps/edge/src/analytics-core.ts:309  `export const mirrorLink = (env: AEnv, req: Request, o: { org: string; vid?: string; sid?: string }): Promise<v`
- corporate-tambola: apps/edge/src/analytics-core.ts:321  `export const mirrorFunnel = (env: AEnv, host: string, org: string | null | undefined, step: string, now: numbe`
- corporate-tambola: apps/edge/src/audit.ts:383  `} catch { return { ...m, summary: null, summarizedBy: "built-in rules" }; }`
- corporate-tambola: apps/edge/src/cancel.ts:26  `const demoGame = (e: { config?: string | null }) => { try { return !!(e.config && JSON.parse(e.config).demo); `
- corporate-tambola: apps/edge/src/checkin.ts:64  `try { return Number(JSON.parse(r.v).t) || null; } catch { return null; }`
- corporate-tambola: apps/edge/src/claimhold.ts:15  `try { const r = await db.prepare("SELECT v FROM kv WHERE k=?").bind(key(eid)).first(); return r ? (JSON.parse(`
- corporate-tambola: apps/edge/src/console-adapter.ts:27  `const brandOf = (config: string | null): string | null => { try { const n = JSON.parse(config || "{}").brand?.`
- corporate-tambola: apps/edge/src/console-bridge/assertion.ts:63  `try { payload = JSON.parse(td.decode(b64uDecode(parts[1] as string))); } catch { return { ok: false, error: "b`
- corporate-tambola: apps/edge/src/credit.ts:70  `export const isConsolePayment = (p: { id?: string | null; meta?: string | null }): boolean => { if (String(p.i`
- corporate-tambola: apps/edge/src/gamelog.ts:57  `const by = (() => { return db.prepare("SELECT v FROM kv WHERE k=?").bind(`ctlby/${eid}`).first<{ v: string }>(`
- corporate-bingo: apps/edge/src/admin.ts:139  `let key: Uint8Array<ArrayBuffer>; try { key = unb64(secret.trim().replace(/^whsec_/, "")); } catch { return fa`
- corporate-bingo: apps/edge/src/admin.ts:171  `const readBody = async (req: Request): Promise<any | null> => { const t = await req.text(); if (t.length > 409`
- corporate-bingo: apps/edge/src/analytics-core.ts:161  `let j: any; try { j = JSON.parse(text); } catch { return { ok: false, status: 400 }; }`
- corporate-bingo: apps/edge/src/analytics-core.ts:296  `if (Math.random() < 0.005) await sweep(db, now).catch(() => {});`
- corporate-bingo: apps/edge/src/analytics-core.ts:309  `export const mirrorLink = (env: AEnv, req: Request, o: { org: string; vid?: string; sid?: string }): Promise<v`
- corporate-bingo: apps/edge/src/analytics-core.ts:321  `export const mirrorFunnel = (env: AEnv, host: string, org: string | null | undefined, step: string, now: numbe`
- corporate-bingo: apps/edge/src/audit.ts:418  `} catch { return { ...m, summary: null, summarizedBy: "built-in rules" }; }`
- corporate-bingo: apps/edge/src/checkin.ts:54  `try { return Number(JSON.parse(r.v).t) || null; } catch { return null; }`
- corporate-bingo: apps/edge/src/console-adapter.ts:23  `const brandOf = (config: string | null): string | null => { try { const n = JSON.parse(config || "{}").brand?.`
- corporate-bingo: apps/edge/src/console-bridge/assertion.ts:63  `try { payload = JSON.parse(td.decode(b64uDecode(parts[1] as string))); } catch { return { ok: false, error: "b`
- corporate-bingo: apps/edge/src/console-pay.ts:211  `try { const v = JSON.parse(text); return v && typeof v === "object" ? v : null; } catch { return null; }`
- corporate-bingo: apps/edge/src/google.ts:73  `} catch { return { ok: false, why: "format" }; }`
- corporate-bingo: apps/edge/src/helpdesk.ts:59  `async function body(req: Request, max = 2048): Promise<any | null> { const t = await req.text(); if (t.length `
- corporate-bingo: apps/edge/src/helpdesk.ts:77  `try { return !!(await db.prepare("SELECT 1 AS x FROM organizer_key WHERE hash=? AND created_by='d' AND kind='a`
- corporate-luckydraw: apps/edge/src/admin.ts:140  `let key: Uint8Array<ArrayBuffer>; try { key = unb64(secret.trim().replace(/^whsec_/, "")); } catch { return fa`
- corporate-luckydraw: apps/edge/src/admin.ts:172  `const readBody = async (req: Request): Promise<any | null> => { const t = await req.text(); if (t.length > 409`
- corporate-luckydraw: apps/edge/src/analytics-core.ts:161  `let j: any; try { j = JSON.parse(text); } catch { return { ok: false, status: 400 }; }`
- corporate-luckydraw: apps/edge/src/analytics-core.ts:296  `if (Math.random() < 0.005) await sweep(db, now).catch(() => {});`
- corporate-luckydraw: apps/edge/src/analytics-core.ts:309  `export const mirrorLink = (env: AEnv, req: Request, o: { org: string; vid?: string; sid?: string }): Promise<v`
- corporate-luckydraw: apps/edge/src/analytics-core.ts:321  `export const mirrorFunnel = (env: AEnv, host: string, org: string | null | undefined, step: string, now: numbe`
- corporate-luckydraw: apps/edge/src/audit.ts:381  `} catch { return { ...m, summary: null, summarizedBy: "built-in rules" }; }`
- corporate-luckydraw: apps/edge/src/checkin.ts:54  `try { return Number(JSON.parse(r.v).t) || null; } catch { return null; }`
- corporate-luckydraw: apps/edge/src/console-bridge/assertion.ts:63  `try { payload = JSON.parse(td.decode(b64uDecode(parts[1] as string))); } catch { return { ok: false, error: "b`
- corporate-luckydraw: apps/edge/src/google.ts:73  `} catch { return { ok: false, why: "format" }; }`
- corporate-luckydraw: apps/edge/src/helpdesk.ts:59  `async function body(req: Request, max = 2048): Promise<any | null> { const t = await req.text(); if (t.length `
- corporate-luckydraw: apps/edge/src/helpdesk.ts:77  `try { return !!(await db.prepare("SELECT 1 AS x FROM organizer_key WHERE hash=? AND created_by='d' AND kind='a`
- corporate-luckydraw: apps/edge/src/helpdesk.ts:81  `try { return !!(await db.prepare("SELECT 1 AS x FROM organizer_key WHERE substr(hash,1,10)=? AND created_by='d`
- corporate-luckydraw: apps/edge/src/helpdesk.ts:93  `try { return (await db.prepare("SELECT partner_code FROM helpdesk_game WHERE eid=?").bind(eid).first<{ partner`
- townhall-records: apps/api/dev.mjs:42  `setInterval(() => { handle(new Request("http://x/api/internal/tick", { method: "POST", headers: { "x-internal-`
- townhall-records: apps/api/public/assets/core.js:50  `get(k) { try { return JSON.parse(sessionStorage.getItem("tw_" + k) || "null"); } catch { return null; } },`
- townhall-records: apps/api/public/assets/core.js:54  `pref(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem("tw_p_" + k) || "null"); localS`
- townhall-records: apps/api/public/assets/core.js:217  `fetch(VERSION_URL).then((r) => r.json()).then((v) => { const el = $("#ver"); if (el) el.textContent = `Townhal`
- townhall-records: apps/api/public/assets/core.js:218  `if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});`
- townhall-records: apps/api/public/assets/desk-checkin.js:47  `ctx.refresh().catch(() => {});`
- townhall-records: apps/api/public/assets/desk-day.js:66  `ctx.refresh().catch(() => {});`
- townhall-records: apps/api/public/assets/desk-end.js:48  `h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn", onclick: () => copyText(url),`
- townhall-records: apps/api/public/assets/desk-setup.js:330  `navigator.share ? h("button", { class: "btn ghost", "data-test": "pay-link-share", onclick: () => navigator.sh`
- townhall-records: apps/api/public/assets/desk-setup.js:362  `navigator.share ? h("button", { class: "btn ghost", onclick: () => navigator.share({ title: m.title, text: sha`
- townhall-records: apps/api/public/assets/event.js:235  `navigator.share ? h("button", { class: "btn ghost", "data-test": "share-native", onclick: () => navigator.shar`
- townhall-records: apps/api/public/assets/hall.js:81  `if (document.fullscreenElement) document.exitFullscreen().catch(() => {});`
- townhall-records: apps/api/public/assets/hall.js:82  `else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}`
- townhall-records: apps/api/public/assets/verifier.js:6  `${o}`;async function J(t,e,o){let i=(s,c,u=0)=>({ok:!1,count:u,head:null,problems:[{seq:s,reason:c}]});if(!t.l`
- veridian-dpdp: dpdp-app/functions/_analytics/core.ts:161  `let j: any; try { j = JSON.parse(text); } catch { return { ok: false, status: 400 }; }`
- veridian-dpdp: dpdp-app/functions/_analytics/core.ts:296  `if (Math.random() < 0.005) await sweep(db, now).catch(() => {});`
- veridian-dpdp: dpdp-app/functions/_analytics/core.ts:309  `export const mirrorLink = (env: AEnv, req: Request, o: { org: string; vid?: string; sid?: string }): Promise<v`
- veridian-dpdp: dpdp-app/functions/_analytics/core.ts:321  `export const mirrorFunnel = (env: AEnv, host: string, org: string | null | undefined, step: string, now: numbe`
- veridian-dpdp: dpdp-app/functions/ai/_proxy.ts:57  `} catch {`
- veridian-dpdp: dpdp-app/functions/ai/_proxy.ts:77  `try { seg = decodeURIComponent(p) } catch { return null }`
- veridian-dpdp: dpdp-app/functions/api/_visit-mirror.ts:25  `try { j = JSON.parse(body) as Record<string, unknown> } catch { return null }`
- veridian-dpdp: dpdp-app/functions/api/console/_signin-wiring.ts:67  `} catch {`
- veridian-dpdp: dpdp-app/public/pwa.js:15  `navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(function () {})`
- veridian-dpdp: dpdp-app/public/rum.js:26  `try { navigator.sendBeacon("/api/telemetry", new Blob([b], { type: "application/json" })) } catch (e) {}`
- veridian-dpdp: dpdp-app/public/rum.js:33  `} catch (e) {}`
- veridian-dpdp: dpdp-app/public/rum.js:40  `} catch (e) {}`
- veridian-dpdp: dpdp-app/public/visit.js:17  `try { navigator.sendBeacon(ENDPOINT, new Blob([JSON.stringify(obj)], { type: "application/json" })) } catch (e`
- veridian-dpdp: dpdp-app/public/visit.js:39  `try { vid = cookieGet("dpdp_vid") || localStorage.getItem("dpdp_vid") || "" } catch (e) {}`
- projexa: ai-os/scripts/extract-db-schema-catalog.mjs:54  `} catch {`
- projexa: ai-os/scripts/measure-public-page-transfer.mjs:254  `} catch {`
- projexa: scripts/dev-warm-routes.mjs:49  `} catch (e) {`
- projexa: scripts/measure-perf.mjs:40  `} catch {}`
- projexa: scripts/measure-perf.mjs:46  `} catch {}`
- projexa: scripts/ocid020-sweep.mjs:14  `await page.waitForLoadState("networkidle").catch(() => {});`
- projexa: scripts/ocid020-sweep.mjs:27  `await page.waitForLoadState("networkidle").catch(() => {});`
- projexa: src/app/(app)/materials/page.tsx:48  `} catch {`
- projexa: src/app/api/email/inbound/route.ts:37  `} catch {`
- projexa: src/app/api/organization/email-schedule/route.ts:22  `} catch {`
- projexa: src/app/login/page.tsx:127  `}).then((on) => { if (alive) setGoogleOn(on); }).catch(() => {});`
- projexa: src/app/login/page.tsx:133  `void Promise.resolve().then(() => Promise.all([ensureServiceWorker(), prewarmReleaseBundle()])).catch(() => {}`
- projexa: src/app/shared/mom/[token]/page.tsx:37  `} catch {`
- projexa: src/components/AppTopbar.tsx:65  `.catch(() => {});`
- rajatsir-site: functions/_lib/auth.ts:35  `} catch {`
- rajatsir-site: functions/_lib/booking.ts:79  `} catch {`
- rajatsir-site: functions/_lib/security.ts:29  `} catch {`
- rajatsir-site: functions/_lib/session.ts:33  `} catch {`
- rajatsir-site: functions/api/_ledgerc.js:58  `export const later = (ctx, task) => { const p = Promise.resolve().then(task).catch(() => {}); if (ctx && typeo`
- rajatsir-site: functions/api/_ledgerc.js:71  `export async function paymentByOrder(db, orderId) { try { return (await db.prepare("SELECT * FROM payment WHER`
- rajatsir-site: functions/api/_ledgerc.js:136  `export async function eventSeen(db, eventId) { try { return !!(await db.prepare("SELECT 1 AS x FROM event_seen`
- rajatsir-site: functions/api/_ledgerc.js:201  `} catch (e) { return { pushed: 0, skipped: "error: " + String(e).slice(0, 80) }; }`
- rajatsir-site: functions/api/_limit.js:30  `} catch { return { over: false }; }`
- rajatsir-site: src/components/VerifyEmail.tsx:106  `await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})`
- rajatsir-site: src/lib/session.ts:20  `} catch {`
- vastu-draw: about.js:55  `let disk = null; try { disk = localStorage.getItem(KEY); } catch {}`
- vastu-draw: app.js:49  `let prevNonce=null;try{prevNonce=sessionStorage.getItem("vastudraw.page");sessionStorage.setItem("vastudraw.pa`
- vastu-draw: app.js:50  `let navType="";try{navType=(performance.getEntriesByType("navigation")[0]||{}).type||""}catch{}`
- vastu-draw: app.js:51  `function isOwnWrite(){let by=null;try{by=localStorage.getItem(KEY+".by")}catch{return false}`
- vastu-draw: app.js:55  `try{knownBy=localStorage.getItem(KEY+".by")}catch{}`
- vastu-draw: app.js:57  `function foreignOnDisk(){let by=null;try{by=localStorage.getItem(KEY+".by")}catch{return false}return by!==nul`
- vastu-draw: app.js:59  `const backupKeys=()=>{const k=[];try{for(let i=0;i<localStorage.length;i++){const n=localStorage.key(i);if(n&&`
- vastu-draw: app.js:65  `let left=0;for(const k of backupKeys()){try{localStorage.removeItem(k)}catch{}try{if(localStorage.getItem(k)!=`
- vastu-draw: app.js:74  `let onDisk=null;try{onDisk=localStorage.getItem(KEY)}catch{}`
- vastu-draw: app.js:83  `try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){try{if(priorBy===null)localStorage.removeItem(KEY+".b`
- vastu-draw: app.js:181  `if(ok){try{draw()}catch{}}`
- vastu-draw: app.js:198  `const markerRead=()=>{for(const st of [()=>localStorage,()=>sessionStorage])try{if(st().getItem(WARN_KEY))retu`
- vastu-draw: app.js:201  `const metaSet=on=>metaQueue=metaQueue.then(async()=>{for(let attempt=0;attempt<2;attempt++){let d;try{d=await `
- vastu-draw: app.js:201  `const metaSet=on=>metaQueue=metaQueue.then(async()=>{for(let attempt=0;attempt<2;attempt++){let d;try{d=await `

Total hits found: 1487; the list above shows up to 14 per repo.


## HOW TO REPLY (exactly this format, one reply)
Line 1: PROMPT ID: S03-CHATGPT
Line 2: AI: ChatGPT | Model/version you are | Issue time copied: 2026-12-18 05:40 UTC | Your time: <UTC, AI-stated, unverified>
A. VERDICT: ten lines at most.
B. FINDINGS table. Columns: Finding ID (S03-CHATGPT-F01, F02, ...), UTC time, Product, File path (and raw link), Line, VERIFIED or GUESS, Severity (Critical / Major / Minor), What is wrong in plain words, Suggested fix (one line; a patch as text is welcome).
C. CLEARED: the calls or files you checked and found safe, with the reason (so we do not re-check them).
D. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. The rest is Minor.