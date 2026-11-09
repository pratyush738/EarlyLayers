# Research evidence model — field contract v0.1

Prepared 10 November 2026 for review. Supports steps 25–26, 29–30. This is a portable JSON field contract and one pilot, not an application feature, full JSON Schema engine or completed desk-wide migration.

## Identity and version rules

Use stable IDs with explicit kinds: `SRC-` source, `CLM-` claim, `ENT-` legal entity, `INS-` instrument, `PROC-` process and `PUB-` publication. A dataset has `SET-` and a separate immutable dataset version. Names and URLs may change; do not reuse an ID for a different entity/document/claim. Use an ISIN where actually established, without assuming an ISIN establishes present admission or legal rights. An unresolved identity stays unresolved instead of becoming an invented legal entity.

Each object has an integer version. A material statement, document version, classification, relationship or scope change creates a new object version with an explicit predecessor/change note; retain the old dataset. A different document/identity needs a new ID and a superseding relationship where justified. The initial pilot is version 1 with no invented prior versions. Legacy publication citations such as J06 remain intact and map through a crosswalk. Original signed text, original publication date and its source cut-off are not changed by an internal refresh.

## Minimum fields

| Object | Required evidence / fields |
| --- | --- |
| Dataset | Model and dataset version, as-of/timezone, scope, base commit, internal/public status, open gates; exact per-object provenance |
| Source | ID/version, publisher/category/title/language, exact URL, index link where applicable, displayed revision/publication versus effective dates, retrieval versus inspection date, access result/method and limits, artifact/hash scope, rights status |
| Claim | ID/version, classification, exact bounded statement, evidence cut-off, source ID + source version + page/section locator + relationship, limits and review state; publication link where relevant |
| Entity | ID/version, legal/display name with evidence, specific role and source refs; ownership, operator, issuer, custodian and permissions must not be conflated; unknowns explicit |
| Instrument | ID/version, established identifiers, source refs/cut-off and limits; rights, register, custody, cash and failure terms require their own verified documents |
| Process | ID/version, prescribed/experiment/observed status, entity/instrument links only where established, exact source/claim links and scope; no automatic deployment inference |
| Publication | Stable record ID, original date and cut-off, repository path/blob, public URL, original citation crosswalk; subsequent revisions recorded separately |
| Refresh item | Source ID, accountable owner, last inspection, next review gate/material-change triggers and priority; automatic monitoring only if actually configured |

Dates can be unknown, but must be explicitly null with a reason where material. Do not substitute a file timestamp or directory update for a legal effective/licence date. A URL that still resolves is not proof that its contents are unchanged; record a PDF byte hash and current-link context when available. A hash proves byte identity only. An HTML visible-row capture is not a hash/archive of the full website. Local research files are not verified off-device backups or redistribution rights.

## Claim classes and evidence relationships

- **documented:** a directly inspected primary document supports this exact proposition at the stated date; require a supporting reference and locator. A rule proves a prescribed process, not execution.
- **sponsor_claim:** an operator/sponsor reports an event or capability. Attribute it and retain the lack of independent corroboration. A press-release copy is not independent confirmation.
- **inference:** identify the documented premises and uncertainty; do not present the interpretation as a quotation or regulator finding.
- **unknown:** state the missing evidence and the review boundary. Context refs explain the question; they do not prove non-existence.

Evidence relationships are `supports`, `contradicts`, `qualifies` and `context`. Preserve contradictory sources and describe the resolution; do not erase them. An unresolved material contradiction prevents promoting a claim to verified publication wording. Classification and factual correctness still require human judgment; structural validation cannot certify truth, legal effect or deployment.

`lastInspectedLocalDate` is per source. `rechecked` requires actual current inspection; `carried_forward` retains its earlier inspection/cut-off and is rechecked before current use. Automated HTTP failures remain failures even if a separate normal-browser path succeeds. Do not describe this pilot as a new verification of all 18 Record 003 sources.

## Pilot, validation and adoption gates

The accompanying [ODX pilot](record-003-odx-pilot-2026-11-10.json) includes six source entries: three freshly downloaded rule/guideline PDFs, their freshly inspected official index, and two clearly marked 5 November carry-forwards. Eleven claims exercise the four classes. One entity stub, one historical instrument identifier, a prescribed process and a publication crosswalk demonstrate the six ID kinds; they are not complete dossiers.

The local consistency check verifies unique IDs, valid references and source versions, evidence locators, documented-support/inference-premise/unknown-reason requirements, and that a claim is not assigned a fresher evidence cut-off than its supporting inspection. It is a bounded check of this dataset, not a general schema validator or an automated publication approval system. No website dependency or runtime was added.

Open before desk-wide adoption: independent sample review; broader ID and entity/instrument reconciliation; explicit predecessor/change log on subsequent versions; rights/retention decisions; all current material claims migrated; and an actual recurring refresh/review process. Steps 25, 26 and 30 become partial preparation, not completed institutional controls.
