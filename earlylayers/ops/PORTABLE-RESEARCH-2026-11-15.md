# Portable research verification — 15 November 2026 client date

Responsible owner: Pratyush Ranjan. Tested production source baseline: `a3861a9e552e34239491a98d7927b246c4ebbe4c`. This is a layout/export verification of already-published research, not a new research cut-off or public correction.

## The previously open print limit

The 12 November receipt verified standalone PDFs but left an unexplained extra sheet in the existing Mac Chrome print workflow. After the owner made the Mac available, the current native print dialog was inspected through **Finished loading PDF**, rather than relying on its initial loading count.

| Controlled observation | Browser headers/footers | Settled pages | Result |
| --- | --- | ---: | --- |
| Record 003, existing automation-attached business-profile tab | On | 8 | Eight content-bearing pages. |
| Record 005, automation-attached business-profile tab | On | 7 | Last page contains only browser header/footer. |
| Record 005, same attached tab | Off | 7 | Last page empty; the saved diagnostic PDF has zero text on it. Turning browser headers off alone does not remove the artifact. |
| Record 005, fresh tab opened with native Chrome controls in that business profile, without claiming it through browser automation | Off | 6 | No blank last page. |
| Same fresh Record 005 tab, repeat | On | 6 | No extra page after restoring the original option. |

This bounds the observed problem to the tested tab/automation context. It does **not** isolate a particular injected element or prove a universal Chrome defect. The site print CSS was not changed. The later clean Record 003 export used a fresh native-only public tab in the Mac's pratyush Chrome profile; it is not presented as another controlled business-profile comparison.

## Verified ordinary export workflow

Open the public record in a fresh ordinary Chrome tab, use Print → Save as PDF, All pages, one page per sheet and Default margins. Existing site CSS supplies A4 / 16mm margins. Final copies below used browser headers/footers off and background graphics off. Close the dialog afterward; the original headers/footers option was restored to on in the profiles used for the checks, and temporary native-only tabs closed.

| Final export | Pages / size | Visual and structural verification | Retained links |
| --- | --- | --- | --- |
| Record 003 | 8 A4 pages, approximately 594.96 × 841.92 pt | All eight rendered pages inspected; no blank page, clipping or overlap. Publication date, signed position, sources, citation and notice retained. | All 25 article URL destinations and 8 internal section jumps. |
| Record 005 | 6 A4 pages, same size | All six rendered pages inspected; no blank page, clipping or overlap. Correction/revision history, signed position, falsifier, citation and notice retained. | All 17 article URL destinations and 7 internal section jumps. |

URL comparison uses the print-visible article links in the tested generated HTML, including resolved relative links, and PDF annotations. It does not reverify external source content or guarantee those destinations never change. Text presence was checked on every page and the saved seven-page diagnostic's last page was confirmed empty. The two final PDFs have browser-only headers removed; their immutable research dates and source cut-offs are unchanged.

[PDF validation and SHA-256 receipts](evidence/print-pdf-validation-2026-11-15.json), [native comparison and restoration](evidence/print-native-comparison-2026-11-15.json). PDFs and rendered review images are retained in the local task artifacts, not added as public routes or placed in the repository. The print dialog/host displayed 16 November while this chat's supplied client date is 15 November; raw observations/metadata are retained separately rather than rewriting that clock display as a research date.

## Checklist decision

**Step 20 moves Partial → Verified for the released citation/portable-export deliverable.** Its previously stated gate allowed the profile-specific behavior to be resolved **or bounded** before closure. The ordinary native export workflow now has settled interactive previews, saved files, all-page visual inspection and complete article-link evidence. The attached-tab artifact remains a documented limitation, not a claimed code fix.

Counts: **6 Verified / 2 Documented / 23 Partial / 24 Open / 5 Conditional = 60**. Verified steps: **1, 16, 17, 19, 20, 22**. Phase 1 remains unfinished; Phase 2 active, now 5 Verified / 10 Partial / 1 Open. Step 21's screen-reader/physical-device/wider coverage, applied incident/recovery exercises, legal/rights, human backup and other existing gates remain open. No website source, publication state, newsletter/X, paid service, account, DNS or deferred domain-renewal change follows from this receipt.
