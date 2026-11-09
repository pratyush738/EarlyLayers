# Performance baseline — 10 November 2026

Owner: **Pratyush Ranjan**. Measured production baseline: **83b79368a69f4d86b5629aefb2cdcb1d25a43d37** after PR #21. This is the initial dated step-22 measurement, not a field-performance, accessibility or site-wide certification. No site code or tracker changed.

## Method and coverage

Google PageSpeed Insights normal web interface, Lighthouse **13.6.0**, HeadlessChromium **157.0.8103.38**. Six audit requests produced **12 page/device reports**: home twice, Record 003 three times, subscription once, each with mobile and desktop panels. Captured **10 November, 00:54–01:01 IST**. Only public page URLs were submitted. A single prior keyless API attempt returned HTTP429 quota; no key, account, billing or paid service was created.

Mobile: emulated **Moto G Power**, **Slow 4G**; desktop: **Emulated Desktop**, **Custom throttling** as displayed. Initial page load, single page session. Google controls host resources/datacenter and detailed numeric settings were not exposed in the captured UI; these are external-service observations, not fixed local hardware benchmarks. Values below use displayed precision, including rounded seconds. Reruns have distinct report URLs/timestamps; they are not evidence of independent human reviews or representative reader samples.

## Measured results

| Page | Profile | Reports | Performance score range | LCP range, seconds | CLS range |
| --- | --- | ---: | --- | --- | --- |
| Home | Mobile | 2 | 100 | 0.8 | 0.035 |
| Home | Desktop | 2 | 100 | 0.2 | 0.044 |
| Record 003 | Mobile | 3 | 100 | 0.9 | 0.02 |
| Record 003 | Desktop | 3 | 96–100 | 0.3 | 0.0–0.126 |
| Subscribe | Mobile | 1 | 100 | 0.8 | 0.009 |
| Subscribe | Desktop | 1 | 100 | 0.4 | 0.0 |

All captured reports show **0 ms Total Blocking Time**. The six profiles returned **No Data** in the real-user section. No current field LCP/CLS/INP, Core Web Vitals pass, traffic count, conversion rate or absence of readers is inferred. TBT is a lab diagnostic, not measured INP. Automated accessibility scores in these reports do not replace the open manual screen-reader, device and OS-preference checks.

## Open finding: intermittent desktop article layout shift

**22-F1 — open, not fixed.** Record 003 desktop produced CLS **0.126, 0.126, 0** with performance scores **96, 96, 100**. Retain all three; do not select only the best report. In the first report, the expanded Layout shift culprits insight identifies the paragraph beginning “This record compares…” and lists web-font resources as contributors. This supports investigating font loading; it does not isolate one font as the sole cause or imply two-thirds of readers are affected.

Source inspection finds external Google Fonts CSS loaded with a non-blocking print/onload pattern and `display=swap` in `src/layouts/Base.astro`, with local metric-adjusted fallbacks in `src/styles/global.css`. These source facts and the report motivate a controlled font-delivery experiment; they do not prove that a blind font-policy replacement is correct. Typography, first paint, fallbacks, resource failures and privacy/rights implications must be checked together.

Next implementation gate: isolate a font-delivery change in a separate review branch; preserve the typography and research text; inspect exact preview cold-load behaviour on desktop/mobile, keyboard/zoom/reduced-motion and relevant browser coverage; compare repeated reports against this baseline. Proposed acceptance: eliminate reproduced CLS above 0.1 in at least three comparable article desktop runs, retain representative page loading/visual behaviour, and document remaining variance and rollback. The 0.1 value is a diagnostic target, not a field-CWV guarantee. Do not mark the finding fixed from a successful build or a single passing run.

No font asset, stylesheet, DNS, content, security preference or production routing change was made in this measurement checkpoint. Other unscored diagnostic suggestions are retained in local raw UI captures; they are not all confirmed defects or independent security audits.

## Reproduce and retain evidence

1. Verify the deployed commit and public page versions. Open Google PageSpeed Insights, submit the exact public URL and record the report URL, timestamp, device profile, Lighthouse/browser versions, displayed conditions, warnings and metrics.
2. Inspect both device panels; keep missing field data separate from lab results. Repeat a suspected issue at least three times and retain failures and passing runs. Do not run multiple local benchmarks simultaneously when comparing controlled local measurements.
3. Compare like-for-like versions, URLs and displayed conditions. Record changes in the Google service and metric precision. A subsequent code release or tool version requires its own dated baseline.
4. Keep raw panel text and issue screenshots in the research/operations workspace. The repository stores the compact factual [measurement dataset](performance-baseline-2026-11-10.json); no browser authentication, subscriber data or full report template is copied. No background monitor was configured.

### Individual report receipts

- [Home — Desktop, run 1](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-home/z5z0b4lj9k?form_factor=desktop): performance 100, LCP 0.2 s, CLS 0.044; Nov 10, 2026, 12:54 AM GMT+5:30.
- [Home — Desktop, run 2](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-home/bu3y7e00mo?form_factor=desktop): performance 100, LCP 0.2 s, CLS 0.044; Nov 10, 2026, 12:58 AM GMT+5:30.
- [Home — Mobile, run 1](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-home/z5z0b4lj9k?form_factor=mobile): performance 100, LCP 0.8 s, CLS 0.035; Nov 10, 2026, 12:54 AM GMT+5:30.
- [Home — Mobile, run 2](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-home/bu3y7e00mo?form_factor=mobile): performance 100, LCP 0.8 s, CLS 0.035; Nov 10, 2026, 12:58 AM GMT+5:30.
- [Record 003 — Desktop, run 1](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-research-003-tokenized-securities-stack/ddzlsh9uwd?form_factor=desktop): performance 96, LCP 0.3 s, CLS 0.126; Nov 10, 2026, 12:55 AM GMT+5:30.
- [Record 003 — Desktop, run 2](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-research-003-tokenized-securities-stack/usuts0jwkt?form_factor=desktop): performance 96, LCP 0.3 s, CLS 0.126; Nov 10, 2026, 1:00 AM GMT+5:30.
- [Record 003 — Desktop, run 3](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-research-003-tokenized-securities-stack/9gb7rqyh3b?form_factor=desktop): performance 100, LCP 0.3 s, CLS 0.0; Nov 10, 2026, 1:01 AM GMT+5:30.
- [Record 003 — Mobile, run 1](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-research-003-tokenized-securities-stack/ddzlsh9uwd?form_factor=mobile): performance 100, LCP 0.9 s, CLS 0.02; Nov 10, 2026, 12:55 AM GMT+5:30.
- [Record 003 — Mobile, run 2](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-research-003-tokenized-securities-stack/usuts0jwkt?form_factor=mobile): performance 100, LCP 0.9 s, CLS 0.02; Nov 10, 2026, 1:00 AM GMT+5:30.
- [Record 003 — Mobile, run 3](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-research-003-tokenized-securities-stack/9gb7rqyh3b?form_factor=mobile): performance 100, LCP 0.9 s, CLS 0.02; Nov 10, 2026, 1:01 AM GMT+5:30.
- [Subscribe — Desktop, run 1](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-subscribe/fnjgp67erp?form_factor=desktop): performance 100, LCP 0.4 s, CLS 0.0; Nov 10, 2026, 12:57 AM GMT+5:30.
- [Subscribe — Mobile, run 1](https://pagespeed.web.dev/analysis/https-earlylayers-xyz-subscribe/fnjgp67erp?form_factor=mobile): performance 100, LCP 0.8 s, CLS 0.009; Nov 10, 2026, 12:57 AM GMT+5:30.

[Google PSI method and field-data limitations](https://developers.google.com/speed/docs/insights/v5/about) explain the lab/field distinction and variation. The current UI conditions above govern this receipt; older generic documentation device examples are not substituted for the observed tool version.

## Programme gate decision

Step **22 is Verified for the initial dated measurement deliverable**: repeated lab observations with recorded conditions and honest missing field metrics satisfy the queue's stated acceptance evidence. This does not close finding 22-F1, ongoing measurement, the wider platform phase or institutional readiness. Step 37 remains Partial while the proposed [metrics dictionary](METRICS-AND-AVAILABILITY.md) and reader/commercial baselines need adoption and evidence.
