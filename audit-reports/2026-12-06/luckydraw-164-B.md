# Corporate Lucky Draw 1.6.4 - auditor B closed checks

Repo: FChecklist/corporate-luckydraw, PR #20
Head audited: 2001d33d28fd7b844e69b9b4defa2e743a07f1d2
Clone: C:\ct\aud-ld164-b (cloned from C:\ct\aud-ld164-a2, checked out at the head above, clean tree)
No code was changed.

| # | Check | Answer | Proof (file:line, short quote) |
|---|---|---|---|
| 1 | No whole-word we/our/us in tools/legal/*.frag.html (US country name OK) | YES | Case-sensitive grep: no hits. Case-insensitive grep: one hit only, tools/legal/terms.frag.html:27 "US privacy laws" (country name). |
| 2 | "New Delhi" only in the terms dispute clause (fragment and served terms.html), nowhere else in pages or fragments | YES (note a) | tools/legal/terms.frag.html:45 "seated in New Delhi, India, in English"; apps/web/public/terms.html:34 section 1.5 "The seat of the arbitration is New Delhi, India." Other hits are not pages or fragments: CHANGELOG.md:9, :57; apps/web/test/names-and-zones.test.ts:32-34; apps/web/test/no-address.test.ts:11. See note a. |
| 3 | No Ghaziabad / Road / Sector / Pin / PIN / six-digit number in legal fragments | YES | git grep -E "Ghaziabad\|Road\|Sector\|Pin\|PIN\|[0-9]{6}" over tools/legal/*.frag.html: zero hits (exit 1). |
| 4 | "within 365 days of payment" still in terms | YES (note b) | apps/web/public/terms.html:34 "A paid game can be moved to any date within 365 days of payment, at no charge." |
| 5 | Seller line "IT Services by Rajat Agarwal" present and unchanged in terms fragment | YES | tools/legal/terms.frag.html:9 "IT Services is a software business"... and :39 "Grievance Officer: Rajat Agarwal, IT Services by Rajat Agarwal, India." Two occurrences in HEAD and working tree. git diff b08c56e..HEAD -- tools/legal/terms.frag.html has no changed line containing "Rajat", so unchanged since 1.6.3. |
| 6 | Exact refund sentence present | YES (note b) | apps/web/public/terms.html:34 "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." (exact match, fixed-string grep). Source: tools/make-legal-pages.mjs:63. |
| 7 | No-address allowlist covers only the dispute-clause sentence(s) | YES | apps/web/test/no-address.test.ts:12 `const SEAT = ["The seat of the arbitration is New ", "Delhi, India. The courts at New ", "Delhi, India have exclusive jurisdiction."]`; :15 `const FRAG_SEAT = ["seated in New ", "Delhi, India, in English. Subject to this, the courts at New ", "Delhi, India have exclusive jurisdiction."]`; :17 `clean()` removes SEAT only from apps/web/public/terms.html and FRAG_SEAT only from tools/legal/terms.frag.html. |
| 8 | We/us guard test reads tools/legal fragments | YES | apps/web/test/no-we-wording-1-6-3.test.ts:9 `const LEGAL = join(import.meta.dir, "../../../tools/legal");` and :10 `...readdirSync(LEGAL).filter((f) => f.endsWith(".frag.html"))`; :13 `expect(FILES.filter((f) => f.endsWith(".frag.html")).length).toBe(4);`; :15 regex `/\b(we|our|us|ours|ourselves)\b/gi` with `m[0] !== "US"`. |
| 9 | Version 1.6.4 in version.json, package.json, releases.json, CHANGELOG top | YES | version.json:3 `"version": "1.6.4"`; package.json:3 `"version": "1.6.4"`; apps/edge/src/releases.json (first entry) `"version": "1.6.4"`; CHANGELOG.md:7 `## 1.6.4 - 6 Dec 2026`. |

## Notes (non-blocking, do not change the verdict)

a. The "New Delhi" clause also appears in vendor/game-core/packages/wording/src/documents.ts:60, a copy of the same dispute clause in vendor source. It is not a page or a fragment, and the no-address scan does not walk vendor/. Recorded here for the owner, not failed under step 2.

b. The 365-day line and the exact refund sentence are in the served apps/web/public/terms.html (line 34), not in tools/legal/terms.frag.html. The only 365-day line in the fragments is tools/legal/refund-policy.frag.html:2, which reads "There is no refund after payment, and the game can be rescheduled to any date within 365 days of payment." That contradicts the served refund-as-Moneypenny-Credits wording (terms.html:34). The fragments are drafts and are not served today, so this is a draft-consistency issue for a later release, not a 1.6.4 served-page failure.

## Result

9 of 9 steps YES.

AUDIT: PASS Head audited: 2001d33d28fd7b844e69b9b4defa2e743a07f1d2
