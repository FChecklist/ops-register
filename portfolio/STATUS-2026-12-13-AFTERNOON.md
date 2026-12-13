# Status of all sessions and of priorities P05 to P11, 13 Dec 2026 about 17:15 IST

Written by the coordinator session. Facts come from session reports, GitHub and live checks made today. "Verified" means I read it myself. "Reported" means a session said so and I did not re-check it.

## 1. Sessions

| Session | State | Last result | Pending |
|---|---|---|---|
| p05-games (P05 Games: complete and release) | idle, unread | Housie PR 71 (reload restore, 3 commits): reload test red before the fix, fix and failed-save test added; CI on the newest commit still running. RCA note in ops-register PR 212. | Send head for two audits; P05-12 Bingo bugs, P05-13 sign-in paths, P05-14 time zone, P05-15/16 wizard comparison and speed, P05-17 CSP |
| p05-d2-limits (Games D2) | idle | Lucky Draw 1.6.10 and Bingo 1.8.12 deployed; PRs 29 and 33 merged. Housie PR 69 (v1.17.16) NOT deployed: audit A pass, audit B fail (claims floor); fix pushed (claims pack x 100, vote test) | Housie fresh heads, diff-only audits, deploy |
| p05-bingo-d1, p05-housie-d1 | done | D1 device binding merged (Bingo PR 183, Housie PR 67); live | none |
| owner-review | idle | Partial UAT: Housie draft E4ewqn5 and Bingo draft Ewet3n9 created; two live bugs found (save not kept, draft not loading) and sent to p05-games; Word report in the owner's Downloads folder | resume after the fixes; owner answers on screenshot option and 10 real participants |
| p06-townhall-b | idle | Release list, decision options, brief for 0.3.9 merged (ops-register PRs 210, 211) | none until audits return |
| p06-townhall-039 | idle | Townhall app 0.3.9 built, head c95a3c1465a6, CI green (1466 pass). Not merged, not deployed, no migration applied | two audits are running (verified: started); owner wording and migration 0011 go |
| p06-townhall (old) | failed | merged earlier work (PR 139) | none (superseded) |
| p07-dpdp-b | idle | DPDP migrations 0001 and 0002 applied by the coordinator on 13 Dec after pre-check; PR 43 (mail sender, head 119d92ee) and PR 44 (wiring, head ebd97238) fixed after audits, CI green | two fresh audits on the new heads; live wiring still incomplete (flag false) |
| p07-dpdp (old) | failed | PR 19 open | none (superseded) |
| p08-projexa | idle | nothing release-ready; R-93 test branch not finished | R-93, remaining Sumeet requirements |
| p09-rajatsir | needs input (owner types in its own chat) | live 1.4.2 | owner actions (Razorpay key move, MAIL_FROM, privacy sentence, support drafts) |
| p10-vastu | idle | PR 47 merged (test-only, no deploy); commercial status report written (row 100 YES); relay script prepared in PR 209 | owner: Tailscale off on the phone, evidence files, Cloudflare binding and Worker deploy |
| p10-oneplus | needs input | rows 054, 059, 061, 062 marked BLOCKED (phone cannot resolve the Vastu host while Tailscale is on) | owner turns Tailscale off or uses mobile data |
| archive-stale-files | needs input | freed 0.044 GB only; stale files total 0.15 GB | owner decision on moving 14.2 GB of old transcripts |
| sa2-priorities | needs input (owner types in its own chat) | PR 17 open | owner approvals in its chat |

## 2. Releases live today (verified by live check)

| Product | Version | Deploy | Rollback |
|---|---|---|---|
| Lucky Draw | 1.6.10 (commit e9f87e0b8f6c) | a0d50b57 | 6c1a65a6 (1.6.9) |
| Bingo | 1.8.12 (commit 2c7bb228ae14) | a1a55826 | 69616765 (1.8.11) |
| Housie | 1.17.15 (unchanged live) | 78936a43 | fb156d39 |
| Vastu Draw | 1.0.7 (unchanged) | ee4493f1 | f92efdc1 |
| Townhall site | 0.8.5 | d7944ec6 | fdbe0a5f |
| DPDP database | migrations 0001 and 0002 applied to Supabase project verdian-ai (13 Dec) | n/a | drop of the five empty tables (plan in PR 207) |

## 3. Priorities P05 to P11

| Priority | Product | Progress today | Pending |
|---|---|---|---|
| P05 | Games | D2 per-network caps live on Lucky Draw and Bingo after 8 audit rounds; Housie caps built, fix pending audits; release gate O-LIVE added (GATES.md, PR 213); external audit evaluated (PR 214); RCA of the organizer save bug in progress | Housie deploy; BUG-HOUSIE-01 fix (PR 71); Bingo draft bugs; time zone storage; wizard parity; speed; CSP; owner steps 15, 21, 19, 28, 37, 45; follow-ups: attempts counter, IPv6 /64 join key, Bingo 1.8.13 tolerance removal |
| P06 | Townhall | site 0.8.5 live; app 0.3.9 built (names masked on output, server-side verify, fail-closed secrets, no plaintext outbox, encrypted handshake, amount check, super console lock) | two audits; owner wording; migrations 0001 to 0011 (owner go); app host DNS; secrets; 14 owner rows; row 89 phone |
| P07 | DPDP | database tables created; mail sender and wiring PRs fixed | audits on PRs 43 and 44; sign-in wiring incomplete; recipient list decision D3; wording approval; service-role connection secret; mark-fix function deploys (PR 36, PR 38); 22 owner rows |
| P08 | Projexa | docs PRs merged; 93 of 111 Sumeet requirements | R-93, rest of the requirements; edge function redeploy (owner); R-40, R-A1, R-A2, R-A3, R-A5, R-A7, role mapping |
| P09 | RajatSir | live 1.4.2 | owner actions; not re-scored |
| P10 | Vastu Draw | 79 of 100 rows YES | 21 NO: phone and laptop device runs, compass at the door, relay steps (Cloudflare binding and Worker deploy are owner steps); evidence files |
| P11 | Jyotish | 0 (domain resolves to 127.0.0.1) | not started |

None of P05 to P10 is at 100 percent. What remains is mostly owner steps (payments, keys, legal wording, Cloudflare settings, device and phone checks, migrations for Townhall) plus the audited fixes listed above.

## 4. Environment problems

- This laptop (coordinator): C: nearly full (under 1 GB free) and at times out of memory. Cause: about 15 GB of old session transcripts in C:\Users\Dell\.claude\projects. Owner decision pending on moving transcripts older than 48 hours to the partner laptop.
- Partner laptop: reachable; ffmpeg installed under C:\Tools; archive folder C:\CD-Archive.

## 5. CD and SD card transfer on the partner laptop

| Item | Status |
|---|---|
| CD-001 (Video CD, volume 1) | Small files and AVSEQ01.DAT (121 MB) copied to C:\CD-Archive\CD-001\raw. AVSEQ02.DAT (520 MB) could NOT be read: the drive gave no answer at the start of the file or at 5 percent. MP4 of AVSEQ01 failed with a Windows permission error on the copied file (to fix). Nothing uploaded to Drive. |
| CD-002 | Not copied. Two runs: every file timed out (no answer) in the first run; after re-insertion the drive did not answer even a folder listing ("DISC NOT READABLE", 05:10 partner clock). Nothing uploaded. Needs the drive power-cycled or another CD drive. |
| SD card in the partner laptop | 31 WhatsApp photos (about 4.5 MB) copied to C:\CD-Archive\SD-002 with SHA-256 checksums (all match); a copy is on the coordinator laptop in C:\ct\_coord\upload\SD-002. Card formatted exFAT and ejected. Upload to Google Drive NOT confirmed: the new Drive folder was empty when checked; Drive only accepts files through a Windows file picker that automation cannot operate. |
| SD card in the coordinator laptop (59 GB) | Only hidden Mac system files (no photos or videos). Formatted exFAT and ejected on the owner's instruction. A 43 MB copy of the system files is in C:\CD-Archive\SD-001. |

## 6. Open owner items (short list)

1. Move or keep the 14.2 GB of old transcripts (disk).
2. Make the public repo FChecklist/corporate-internal-notes private, or accept it public (F-EXT-01).
3. Townhall: approve the new public wording, then the go for migrations 0001 to 0011 and the app deploy plan.
4. DPDP: approve sign-in wording, decide the recipient list source (D3), set the connection secret in the dashboard.
5. Vastu: turn Tailscale off on the OnePlus; Cloudflare binding and relay Worker deploy.
6. Games: walk the owner steps; approve one sign-in path for Housie.
7. Drive: put the 31 photos in the Drive folder (New, File upload) and replace the CD drive or its disc for CD-001 and CD-002.
