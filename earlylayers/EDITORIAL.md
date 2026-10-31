# ELRM editorial release gate

Internal operating procedure, established 31 October 2026. This is a process description, not evidence that every earlier publication passed these controls.

## Stage A — scope and source register

1. Identify the claim, audience, geography, legal instruments and the intended format: a short Note or a numbered Research Record.
2. Log every material source with document title, issuer, original publication date, time inspected, exact permanent URL, relevant section/page, original-language quotations where needed, and whether the material is a regulator/issuer's document, dataset, sponsor statement, independent corroboration or secondary background.
3. Compare independent sources. Two copies of one release count as one originating assertion. Exclude unsupported extrapolations.
4. Apply a maturity ladder: idea or memorandum → proof of concept → public testnet → restricted production use → repeat customer activity. Keep these separate from licensing, liquidity, settlement finality and product distribution.

## Stage B — fact and interpretation review

5. For each sentence that matters, record one of: **documented** / **sponsor claim** / **inference** / **unknown**, and a supporting source citation or the reason it cannot be verified.
6. Check amounts, units, exchange rates, jurisdictions, fund/share-class names, legal entities, eligibility, implementation dates and retrospective versus forward-looking claims.
7. Compare the draft with every prior EarlyLayers publication about the same counterparties. Identify corrections needed in older work; do not rewrite their signed text silently.
8. For a Research Record, require findings, a distinct signed position, unresolved evidence and, for a forecast, criteria and a specific review horizon. Founding/editorial charters are not forecasts. Draft/research-stage records must not appear publicly.

## Stage C — links and release

9. Open each external source and follow every redirect to the intended **document**, not merely a successful landing page. Check document date and the exact claim. Check any PDF visually where needed. Record 403/JS challenge/geo-blocked cases as **not independently checked**; never relabel them 200.
10. Run `npm test` and `npm run build`. Inspect Astro warnings, generated routes, notes index, research index, canonical tags, RSS and sitemap. Test internal links and fragment anchors.
11. Review conflicts and holdings against `/disclosure/`. Confirm that contact/subscribe promises match real service capability. Keep research and X queue approvals separate.
12. Record actual first publication date, source cut-off, responsible editor and release notes. A draft's creation date is not its publication date.
13. Publish only after the editor explicitly approves the exact final text and source register. Inspect production deployment state and the full public route. Test critical linked sources independently after release.

## Stage D — follow-through

14. Maintain a correction log with original text preserved and dated updates. Any significant later evidence should prompt a new Note or dated revision, not an undocumented replacement.
15. Measure meaningful uptake without compromising subscriber privacy: number of editions sent, qualified replies, external citations and source requests, and referrals from relevant institutions. Do not invent traffic or delivery metrics.
16. Any unverified item remains an open issue with owner, evidence required and release-blocking status.

## Stop conditions

No release if a central factual claim is unsupported, the signed position has not been approved, source links point to the wrong documents, conflicts are unresolved, or the production build fails. A successful Vercel build alone is not a substitute for an end-to-end browser and link check.

## Reference status

- Record 002: internal Strium draft; technical, legal and operational corroboration remains open.
- Record 003: research placeholder; venue-by-venue primary-source inventory remains open.
- X Manager: a separate cloud publisher with its own approved queue; **do not change or bypass its one-attempt-per-IST-day safeguard** to distribute a website note.
