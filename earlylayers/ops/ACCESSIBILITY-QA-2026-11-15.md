# Browser accessibility follow-up — 15 November 2026 IST

Responsible owner: Pratyush Ranjan. Tested production baseline: `7c2ab664ad6136bf9217efe21d0abb161b75bddb`. Chrome on this Mac, EarlyLayers business profile. This supersedes the earlier inability to verify actual zoom and enabled reduced motion for the specific checks below. It is not a claim of WCAG conformance or an assistive-technology audit.

## Actual browser zoom

Native Chrome controls reported **Zoom: 200%**. The same window changed from 1710 CSS pixels / device pixel ratio 2 at 100% to **855 CSS pixels / device pixel ratio 4** at 200%. This is browser zoom, distinct from the earlier 390px viewport test.

| Page / check | Observed result at 200% | Limit |
| --- | --- | --- |
| Record 003 | Document width and viewport both 855px; inspected article descendants had no horizontal overflow. Heading/text remained readable in the captured view. | One existing window size and article; no claim for every zoom/window combination. |
| Home | Document width and viewport both 855px; inspected visible descendants had no horizontal overflow. Primary navigation remained available. | No full-site visual certification. |
| Subscribe | Widths both 855px. Keyboard from the email field reached Subscribe, with a solid 2px focus outline. Required email input and direct Buttondown form destination retained. | No address entered or form submitted; this does not establish subscriber delivery. |

At 200% the source-register keyboard activation changed the fragment, but target alignment was not established in that normal-motion attempt; do not count it as a completed smooth-scroll alignment test. The separate reduced-motion section jump below was measured at the target.

## Enabled reduced motion

Chrome DevTools Rendering began at **No emulation** and was temporarily set to **prefers-reduced-motion: reduce** using the visible UI. Page inspection independently reported the media query **true**.

- Home: `scroll-behavior: auto`, no non-`none` CSS animation names among inspected elements, sampled button transitions `0s`.
- Landing page `/`: heading opacity 1 and no non-`none` CSS animation names; the entry link reached `/home/`, whose heading was visible and no wipe overlay remained. One automation observation timed out during navigation; the later DOM and native screenshot verified the destination rather than treating the attempted click as success.
- Record 003: the preference remained true; keyboard source-register activation reached `#source-register`, measured heading top approximately **−0.19px**, with immediate scrolling.

This checks the rendered media-query response and sampled navigation. It does not measure every possible animation or change the Mac's accessibility preference. A page-animation enumeration API was unavailable in the browser inspection scope; the receipt uses computed CSS names/durations instead and makes no exhaustive JavaScript-animation claim.

## Restoration and evidence

Zoom restored to 100%; Rendering restored to **No emulation** and DevTools closed. Final observation: 1710 CSS pixels, device pixel ratio 2, reduced-motion query false and smooth scrolling restored. No signup, message, campaign, provider setting or website code changed.

[Structured observed results](evidence/accessibility-browser-2026-11-15.json). Screenshots of the zoomed article, subscription focus and enabled-motion control are retained in the restricted local task evidence; no raw private browser/profile content is published.

## Remaining acceptance gates

- [x] Actual 200% zoom independently verified for the named pages and window.
- [x] Enabled reduced-motion media query, rendered styles and named navigation checked; original browser state restored.
- [ ] Screen-reader task flow, physical-device coverage and wider reflow/browser combinations remain unverified.
- [ ] Earlier interactive-print trailing blank sheet remains a separate step 20 issue.

Print follow-up was attempted after restoration, but native control reported the Mac locked before the print dialog could be inspected. No new print-page count, PDF export or diagnosis is claimed. The owner was asked to unlock directly; this does not invalidate the completed zoom/motion observations made before the lock.

**Subsequent print continuation:** owner access later allowed the controlled comparison and exports documented in [portable research verification](PORTABLE-RESEARCH-2026-11-15.md). That receipt supersedes the pending-print state above and closes step 20 under a bounded ordinary export workflow. The attached-tab artifact remains documented; step 21 and the scope limits of this accessibility receipt are unchanged. Current programme totals are 6 Verified / 2 Documented / 23 Partial / 24 Open / 5 Conditional.

**Historical original 15 November checkpoint:** Step 21 was Partial; totals were **5 Verified / 2 Documented / 24 Partial / 24 Open / 5 Conditional = 60**. The subsequent print continuation above superseded that total.

**17 November follow-up:** [Expanded practical QA](ACCESSIBILITY-QA-2026-11-17.md) adds wider reflow/native keyboard and owner-reported physical Safari/VoiceOver/OS-motion evidence, with explicit scope limits. Step 21 moves to Verified for that dated deliverable; current total is 7 Verified / 2 Documented / 22 Partial / 24 Open / 5 Conditional. No formal conformance or independent phone observation claimed.
