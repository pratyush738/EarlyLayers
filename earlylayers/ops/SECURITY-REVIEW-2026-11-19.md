# Security follow-up — 19 November 2026

Owner: Pratyush Ranjan. Baseline main: `f0298605f403b3f8e953349410a116dc8b5c6a97`. [Finding #38](https://github.com/pratyush738/EarlyLayers/issues/38) stays open as the owner requested. Programme step15 stays Partial. This is a dated advisory/control review, not a comprehensive security assessment.

## What changed upstream

The [GitHub advisory](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) and its public API now record withdrawal at **18 November15:38:56 UTC**, updated two seconds later. This follows the earlier18 November audit receipts. The [linked maintainer comment](https://github.com/micromatch/picomatch/pull/235#issuecomment-6315749381), by jonschlinkert with repository MEMBER association, disputes the vulnerability classification and advises against untrusted expression input. The proposed PR was closed rather than merged as a patch.

The API's withdrawal explanation contains inconsistent wording: it says “because it is a security issue,” while the linked maintainer comment disputes that classification. Preserve the ambiguity. Withdrawal metadata is established; a global CVE/NVD/CNA rejection, absence of pathological pattern behaviour or universal safety is not established by this review.

Fresh **installed-tree and lock-only npm audits both report0 findings**, including0 high/critical. Registry latest is still picomatch4.0.7. package.json and package-lock.json bytes equal the baseline; no upgrade, override, suppression or fork was applied. The current audit result reflects the advisory/feed change. The18 November10-high results remain historical receipts; do not rewrite them as if they never occurred. [Structured evidence](evidence/security-review-2026-11-19.json).

## Approved local-only control

The owner adopted reviewed repository inputs, local-only development servers and a security recheck before server-side execution or externally supplied matching rules. Astro7.4.12 already defaults server.host to false/localhost. The configuration now explicitly sets **127.0.0.1** for development and static preview, as supported by the installed implementation and [Astro's server-host reference](https://docs.astro.build/en/reference/configuration-reference/#serverhost).

This specifies the normal project commands' binding. An intentional CLI host override can change it and requires review under the owner's plan. This is not a machine-wide firewall, continuous process monitor or proof about unrelated services/forwarding. Vercel deployment protection is unchanged. The two application content-loader patterns remain fixed reviewed repository literals; scoped review is not a guarantee about future inputs.

## Actual verification

**Story:** start a local server → load reviewed filesystem content → render Home/Record003/source register/Subscribe, with a loopback-only listener. This is a static reader flow; no application API/database or subscriber-send request is needed for this check. No secret values or application environment settings were read or changed.

| Boundary | Observed evidence | Limit |
| --- | --- | --- |
| Development startup/listener | npm run dev with port44321; actual node listener127.0.0.1:44321; Home HTTP200 | Inspected process/port only, no wildcard listener there. |
| Development browser | Actual Home→Read record→003→Source register hash/heading→Subscribe by keyboard; email label/field/button present | No form submission. A sampled unattributed Sender error was recorded at @vite/client; no clean-console assurance. |
| Static preview startup/listener | npm run preview with port44322; actual node listener127.0.0.1:44322; Home HTTP200 | Same process/port scope. |
| Preview browser | Same reader/control journey; config file path rendered site404 | Sampled console had no local-URL error entries; other profile/extension logs remain in private receipt. |
| Build/output |16 tests passed/0 failed; full build and23-page audit;26 public HTML/XML outputs equal saved baseline | Published content unchanged. Not a full conformance or subscriber-delivery test. |
| Teardown | Only the two test-owned listener PIDs were stopped; both ports verified closed | No unrelated process stopped or persistent server left by these tests. |

Raw API/registry/audit, startup/listener and browser receipts are retained privately; only the compact factual summary is committed. Exact PR preview and any production release must have their own later receipt. No exploit test or unreviewed patch was run.

## Remaining work

- Keep #38 open under the owner's instruction; the changed advisory/audit status does not itself authorize closure or a blanket security claim.
- Retain reviewed-input/local-only practice; reassess any host override, server execution, externally supplied patterns or newly actionable advisory. No automated monitoring was configured.
- Repeat isolated compatibility/audit/test/preview/release review when a dependency change is actually needed. Step15's recurring control remains Partial.
- The refreshed19 November research@ sender/date/all-folder search found no matching counsel/reviewer/Vercel messages. The connector still needs reauthentication; other sender addresses and recipient delivery remain unverified. No follow-up sent.
- Independent/legal review, Polygon full-text/publication gates and Record002 evidence remain open. Counts stay **7 Verified /2 Documented /22 Partial /24 Open /5 Conditional**; Phase2 active, Phase1 unfinished.

No dependency version, signed research, newsletter/X schedule, account, paid plan, domain or DNS change.
