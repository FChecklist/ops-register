# P1CHAIN replies: analysis by the project manager (20 Dec 2026)

Replies are leads, never gates. Time stamps are the paste time in chat; the GitHub commit time of this file is official. Replies seen so far: ChatGPT (P1CHAIN-001), Gemini (002), DeepSeek (004), Meta AI (answered the DeepSeek prompt by mistake; its own prompt 005 is still to be sent). Copilot (006) received. Grok (003) not yet received.

## What each AI could open
- ChatGPT: registry files and code files in four repos (all four repos are PUBLIC: itservices-site, moneypenny, corporate-console, townhall-records). Not the PR 35 generated docs (they are on the PR branch, not master).
- Gemini: only the attached bundle (three registry files). Code findings come from the older PAY-W1 audit text, so some may be stale.
- DeepSeek and Meta: pasted text only. All their findings are GUESS.

## Checked by the PM in code (itservices-site master)
- CONFIRMED: functions/api/pay/credit-order.js reads pay_order for a repeat, then creates the Razorpay order, then INSERT OR IGNORE. Two concurrent calls with the same payment_ref can both create a Razorpay order (ChatGPT F02, Gemini M10). Fix needs a unique index on (site, site_payment_ref) and a safe order-create step.
- CONFIRMED: functions/_mnp.js marks a credit row dead after 10 attempts, or at once when the payment was refunded or disputed before delivery; a person must requeue (ChatGPT F03). No owner alert exists in that file.
- CONFIRMED: event_seen is read in _central.js but the PM saw no write in the lines checked (Gemini M12, ChatGPT F08). Payment-level idempotency is the real protection.
- PARTLY: order_already_paid (409) exists, in itservices-site functions/_central.js line 235, not in MoneyPenny gate.js as ChatGPT wrote. No automatic refund of the second payment.
- STALE OR UNCLEAR: ChatGPT F11 and Gemini F05 say credit-order.js uses a hard-coded pack list; master reads packs from the CREDIT_PACKS setting through packsOf(env, cur). Re-check the default before acting.
- NOT YET CHECKED: refund reversal after delivery (all four AIs agree there is none), Gemini L1 to L5 (payer-visible "Moneypenny" in console text, GSTIN field and "TAX INVOICE" in corporate-tambola), secret names (Gemini lists MNP_KEY_ID, MNP_KEY_SECRET, CRON_SWEEP_TOKEN, which differ from the architecture note).

## Where the AIs agree (4 of 4)
1. Refunds and chargebacks do not reverse credits already delivered. Phase 1 decision: manual refund hold (a person reverses credits) until the owner decides the spent-credit rule.
2. Two decisions block sign-off: shared or per-brand wallet; keep or hide the "IT Services" name in the Razorpay checkout.
3. One authoritative price source is needed.
4. Double-credit protection needs one end-to-end test across webhook, return page, console, outbox and sweep.

## Where they disagree
- Key-to-product binding: Meta and DeepSeek say turn ON; ChatGPT and Gemini say keep OFF (the console uses one shared key across games). PM decision: keep OFF until a key inventory exists.
- 24-hour plan: all four plans leave out the audit gate. PR 35 needed five failed rounds. PM view: the code fixes below need their own two audits and cannot all land in 24 hours.

## New items adopted for Phase 1 (each needs a builder, two audits, green CI)
- N1 credit-order race: unique index on (site, site_payment_ref) plus safe order creation.
- N2 dead-row alert: owner notice when credit_outbox has dead rows.
- N3 payer-visible text: remove "Moneypenny", GSTIN input and "TAX INVOICE" wording from payer screens (after the PM confirms L1 to L5 in code).
- N4 end-to-end duplicate-credit test.
- N5 manual refund hold written as a runbook.
- N6 reconcile the secret names list against wrangler.toml and code before any key is set.
- N7 refresh PAYMENT-ARCHITECTURE.md (it still shows MoneyPenny 0.5.4/0.5.5).
- Excluded from Phase 1 (move to Phase 2): bypass paths in Townhall, voter-list, DPDP; missing brand consoles; real-money tests.

## Scoring (checked findings only)
ChatGPT: strongest; several findings confirmed by the PM, one file attribution wrong. Gemini: good documents-versus-behaviour catches; some code claims stale. DeepSeek and Meta: all GUESS, useful as a requirements checklist only.

## Copilot (P1CHAIN-006): analysis
- Read pasted text only; all findings are GUESS. It wrote 12 Bun test specs with a placeholder harness.
- Likely failing today: only the /pay/check poll case (T04), which the round-14 audits proved and round 15 fixes. Quote claim (T03) was fixed in round 11. Release visibility (T06, T07) was fixed in round 14 and confirmed by audit A14.
- Weak tests: T03 and T04 test the default state where the claim never shows; the real bugs need a MoneyPenny failure or a review status. /pay/check is a POST. T05 belongs in a client test because round 15 makes the server return codes only.
- T11 (refund reversal) fails by design until Phase 2; Phase 1 uses a manual refund hold.
- Missing: concurrent credit-order race, dead-row alert, second payment on a paid order, refund before delivery.
- Its plan allocates exactly 24 sequential hours with no audit rounds; most owner questions are code questions the PM answers.
- Used as a starting spec for W5 in the roadmap.
