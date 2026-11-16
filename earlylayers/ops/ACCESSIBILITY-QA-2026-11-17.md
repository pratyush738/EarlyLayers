# Expanded practical accessibility QA — 17 November 2026 IST

Responsible owner: Pratyush Ranjan. Current main baseline: `347d0bd9e159d755ccf4b563fecb29f4b5f7b7ae`. This is a dated task-based check, not a WCAG conformance audit or certification. Website source, assets and Astro configuration are unchanged between the earlier `7c2ab66` accessibility baseline and this main baseline; the earlier actual 200% zoom and enabled reduced-motion observations remain applicable within their stated scope.

## Agent-observed Chrome checks

- **92 route/width observations:** all 23 generated HTML routes at 320, 390, 768 and 1280 CSS pixels, with heights 800/900. Every document's scroll width equalled its viewport width. Each had one main and one H1, English language metadata and no broken local section targets. This is page-level reflow/structure evidence, not an assertion that every pixel or every possible interaction was inspected.
- **Subscription keyboard sequence at 320px:** brand → Research → Notes → X → Subscribe link → email input → Subscribe button → RSS → footer brand. All nine inspected focused controls had a solid 2px outline. No outbound X link was activated.
- **Form constraints:** visible accessibility tree names the input “Email address” and the button “Subscribe.” Clicking with an empty field left the URL on Subscribe, focused the email input and exposed `valueMissing: true`. The literal `not-an-email` exposed `typeMismatch: true` and also stayed on-site. The field was cleared afterward. No valid address was supplied and no subscription was created. Browser validation-message text was empty in the inspection surface, so no error-announcement claim is made.
- **Foreground native keyboard:** in a fresh ordinary Chrome tab, Tab reached Skip to content; Return changed the fragment to `#main`; the next Tab reached All records. Eight more Tabs reached Source register, Return activated it, and a later settled native screenshot showed the Source register heading at the top. The temporary native tab was closed, returning to the prior article tab; site zoom was not changed.
- Earlier attached-tab observations captured a normal-motion comparison jump while smooth scrolling was incomplete. Those measurements are retained as incomplete, not passed off as settled alignment. The native follow-up above supplies the successful source-jump evidence.

[92-check matrix](evidence/accessibility-reflow-2026-11-17.json) · [keyboard, form, native follow-up and owner report](evidence/accessibility-keyboard-form-2026-11-17.json) · [earlier actual 200% zoom and reduced-motion emulation](ACCESSIBILITY-QA-2026-11-15.md).

## Physical-device and screen-reader result — owner reported

The owner was asked to use **Safari on an iPhone**, enter Home, open Research/Record 003, activate Source register, then open Subscribe without submitting. He first reported “everything is working fine” and then explicitly confirmed **“Yes—VoiceOver was on and spoke those controls”**, in response to the named links, Email address field and Subscribe button check.

The follow-up requested model/iOS version and an **OS Reduce Motion** test: enable the setting, reload, check Home entry and article contents navigation for unwanted transition/smooth-scroll motion, and restore original Motion/VoiceOver preferences. The reply was **“Iphone 17 pro - 27.2.1 - pass.”** Record the supplied version verbatim; do not independently infer or certify its release/build.

| Item | Evidence and limit |
| --- | --- |
| Device / OS | iPhone 17 Pro / 27.2.1, supplied by owner. |
| Browser | Safari; exact Safari build not supplied. |
| VoiceOver task | Owner explicitly reports VoiceOver on and speaking the named controls. No agent-observed audio, rotor/table-navigation audit or usability study claimed. |
| Layout/navigation | Requested physical Safari path reported working; no clipping/sideways-scroll issue reported. No measured phone viewport captured. |
| OS Reduce Motion | Requested task reported pass. This is separate from the agent-observed browser emulation on 15 November. |
| Restoration | Owner was instructed to restore original Motion/VoiceOver settings. Restoration is not independently observed. |

## Scope, restoration and checklist decision

The browser viewport override was reset after the matrix and local exercise review; the observed normal browser state was 1710 CSS pixels, DPR2, reduced-motion query false and smooth scrolling. No site code, signup, message, campaign, account or provider configuration was changed by the agent's checks. No OS preference value was edited in Settings; the shortcut attempts did not provide an observable Mac VoiceOver on/off state. The agent inspected VoiceOver Utility's already-enabled caption option but did not obtain a successful desktop VoiceOver task result; shortcut attempts are not counted as a pass. No utility preference value was changed.

**Step 21 Partial → Verified for the specified practical QA deliverable:** actual screen-reader/physical-device tasks are now owner-reported with device/OS/browser context; OS motion, prior independently observed 200% zoom, keyboard and expanded reflow evidence are recorded with failures/limits. This closes the named dated check, not all future accessibility work. Broader assistive-technology/browser combinations, independent physical-device observation, exact app builds, comprehensive table reading, cognitive/usability testing and formal conformance remain outside this receipt.

Counts after review/release: **7 Verified / 2 Documented / 22 Partial / 24 Open / 5 Conditional = 60**. Phase 1 unfinished; Phase 2 active, now **6 Verified / 9 Partial / 1 Open**. Step 13 remains Partial despite the separately completed [applied correction exercise](APPLIED-CORRECTION-EXERCISE-2026-11-17.md).
