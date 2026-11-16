# Applied correction exercise — 17 November 2026 IST

Identifier: **EL-EX-20261117-01**. Accountable owner/editor: Pratyush Ranjan. Executor and self-review: agent in this chat. Current baseline: `347d0bd9e159d755ccf4b563fecb29f4b5f7b7ae`. All venues, claims and numbered records used below are **fictional test fixtures**, never real research or a real incident. No independent reviewer participated.

## Owner participation and editorial judgment

The owner requested completion of an applied correction exercise. He received the exact original claim, contradictory exercise source, publication date and questions about materiality, revised conclusion, dated history and separately approved notification. He replied **“i dont actually remember do whatever is right.”** This delegates the exercise judgment to the agent. It is not evidence that the owner independently diagnosed the error, recalled a real event or supplied a fresh holdings declaration.

The agent judged the invented error material: saying payment automatically triggers delivery changes the settlement interpretation and invalidates the dependent atomic-settlement conclusion. The correction states a staged bank-payment/cash-confirmation sequence, without inferring either successful execution or failure from a prescribed rule. Original 1 November claim/position/date stay preserved; a separately signed 17 November correction links both ways and a dated notice marks the original. In the fictional emailed scenario, affected readers would need a correction edition subject to separate exact-text/audience approval and suppression checks. **No real correction or email is authorised by that exercise decision.**

## Applied pipeline, rather than a text-only walkthrough

[Source and fixtures](exercises/correction-2026-11-17/README.md) live under private `ops/exercises`, outside `src/content` and `public`. The runner copies the actual application into a disposable local project, links existing dependencies and uses its unmodified `npm run build` pipeline. All full builds run the existing tests and built-site audit. Outputs stay outside the production checkout and are served only on loopback for browser review.

| Stage | Applied result |
| --- | --- |
| Deliberately wrong original | Fictional Record 999, 1 November; 16 tests / 24-page audit pass in isolated output. |
| Reviewed correction | Fictional Record 998, 17 November; original retains 1 November date and position, gets linked correction/revision notice; new assessment has its own signature/date. 16 tests / 25-page audit pass. |
| Later source-access failure | A clearly simulated availability note distinguishes access failure from withdrawal, contradiction or execution failure; retains prior correction and avoids claiming fresh remote verification or third-party copying rights. 16 tests / 25-page audit pass. |
| Linked drafts — negative case | Setting both samples to drafting while retaining public-style draft-to-draft links causes the existing prebuild integrity check to reject them: 15 tests pass / one expected unresolved-link failure. No failed/stale output is accepted. |
| Safe draft exclusion | Plain unpublished references replace those public links; 16 tests / 23-page audit pass. Both fictional routes disappear from generated pages, Home, Research, RSS and sitemap. |

**37 exercise assertions passed**, including the required negative case, with **zero unexpected final-run failures**. Checks cover material correction text, preserved original claim/position/publication metadata, separate modified metadata, reciprocal links, citation dates, stable original RSS pubDate, absolute correction links and correction context in RSS, corrected summary, index ordering, sitemap, simulated availability, draft exclusion and unchanged real source-tree hashes.

Browser review used the actual rendered layouts: original correction notice → new correction → original via reciprocal links → Research index; the simulated availability note was separately read. The index clearly labels the original “Corrected by” and the new sample “Corrects.” No fictional canonical link was followed to production. Screenshots and failed-attempt logs remain local task evidence, not public routes.

[Sanitized build/assertion/browser receipt](evidence/correction-exercise-2026-11-17.json).

## Timing, findings and retest trace

Final raw build window: **16 November 20:14:05–20:14:10 UTC = 17 November 01:44:05–01:44:10 IST**. Per-stage millisecond durations are build timings only. They are not owner response times, an incident recovery objective or a service guarantee. Prompt/delegation/verification are recorded as events in this chat; no stopwatch result is invented for the whole exercise.

Two harness findings were corrected and retained in the local trace. The first citation assertion was whitespace-sensitive even though the actual dates were correct; text normalization fixed that assertion. A later linked-draft rejection was the production guard working as designed, and is now an explicit required negative case before positive exclusion. Reporter parsing was made explicit for the Node spec reporter. No production assertion was weakened to obtain a pass; the final runner checks all 16/0 positive results and the 15/1 expected rejection.

## Closure and next gates

- [x] Execute a material correction and source-availability fixture through the real build, with dates/history, source scope, page/index/feed effects, browser links, negative guard and safe exclusion.
- [x] Preserve real publication source bytes and avoid false public correction, real subscriber/provider change, newsletter/X action or source-copying claim.
- [ ] Step 13 overall remains **Partial**: applied account recovery/compromise, provider/mail execution, timing, absence capability and other earlier acceptance gaps remain open.
- [ ] Step 33 remains **Partial**: this is one executed correction exercise, not a demonstrated recurring editorial control or independent review.

No account, credential, licence, DNS, domain, approved X schedule or distribution state changes. Record 002 remains drafting and PR #15 remains unmerged. This receipt adds operational evidence, not regulatory, deployment, settlement or commercial research evidence.
