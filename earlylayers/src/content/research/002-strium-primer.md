---
record: 2
title: "Strium: Testing the Exchange-Layer Thesis"
subject: "Strium / Startale Group"
date: 2026-08-15
status: drafting
summary: "A ground-up read of Strium's public materials, technical documentation, and the Startale Group relationship — separating architecture that ships from architecture that is described. Intended as the reference document a fund analyst can hand to an IC without further translation."
---

> **INTERNAL WORKING DRAFT — NOT FOR PUBLICATION.** Primary-source review initiated 31 October 2026. This is an evidence inventory, not a final record or a signed position. Frontmatter date is a pre-publication placeholder; set it to the actual date only when the record is approved for release. Statements below use the public-source cut-off shown; unverified points must remain explicitly unverified.

## The question

Strium proposes to be the exchange layer for tokenized securities and real-world-asset-linked markets. The institutional question is whether a distinct Layer 1 materially improves trading, settlement, investor access and liquidity relative to existing regulated venues and existing blockchain infrastructure—and which parts of that proposition can be demonstrated rather than announced.

The term **exchange layer** is the project’s positioning, not evidence that Strium operates a licensed exchange. The existence of a blockchain would not itself confer authority to issue or trade securities.

## Evidence chronology (first pass)

**22 August 2025 — joint venture plan.** SBI Holdings and Startale announced a strategic joint venture programme to develop an onchain trading platform for tokenized shares and RWAs. Their announcements contemplated 24/7 access, near-instant cross-border settlement, fractional ownership, compliance systems and institutional custody. Startale said the alliance would establish and operate *two* specialized JV companies: one for core technology, one for branding and business expansion; it mentioned milestone-based committed funding. These are statements of planned arrangements. The sources reviewed here do **not** establish legal incorporation details, paid-in capital, ownership percentages or the operating status of those two proposed entities. [SBI Japanese release](https://www.sbigroup.co.jp/news/2025/0822_15682.html); [Startale release](https://startale.com/en/blog/sbi-startale-tokenized-stocks-rwa-platform).

**5 February 2026 — Strium unveiled.** SBI and Startale publicly named Strium as a purpose-built Layer 1 for tokenized securities and RWA-linked spot and derivatives markets. Startale characterized proofs of concept as ready for internal presentation and described performance, resilience, settlement efficiency and interoperability as technical areas to be demonstrated. SBI's Japanese release described PoC work in progress and a testnet to be provided subsequently. These statements do not disclose independently reproducible benchmarks, a chain explorer, or production settlement. [Startale announcement](https://startale.com/en/blog/strium-announcement); [SBI Japanese release](https://www.sbigroup.co.jp/news/2026/0205_16088.html).

**26 March 2026 — investment in Startale, not proof of Strium adoption.** SBI announced an agreement under which its group would invest approximately US$50 million **in Startale Group** through a subsidiary, with Startale *expected* to become an equity-method affiliate. This is not a disclosed US$50 million contribution to Strium specifically; nor does the release alone establish closing, the final stake in a Strium JV or trading-platform revenues. [SBI Japanese release](https://www.sbigroup.co.jp/news/2026/0326_16202.html).

**30 October 2026 — distinct JPYSC workstream.** SBI's agreement with SMBC concerned research, pilots and possible future stablecoin-based services, as well as an agreed 5% SMBC investment in SBI Startale Marketing. The release refers to cooperation between SBI and Startale on Strium, but does **not** report that Strium has launched or that its exchange infrastructure is integrated with the JPYSC marketing JV. [SBI Japanese release](https://www.sbigroup.co.jp/news/2026/1030_16698.html).

**31 October source check — public presentation.** The official [Strium website](https://strium.org/) describes trading in tokenized securities alongside synthetic perpetual exposure and displays a waitlist headed *Testnet Launching Soon*. Its marketing wording about 24/7 trading, real-time settlement, and scale is not empirical operational evidence. No public technical specification, deployment endpoint, third-party validation report, production volume, or active explorer was established in the primary documents examined for this draft. This is a statement about the materials inspected, **not** a claim that no private code, private testnet or further internal testing exists.

## Architecture: what still needs a document

Strium is presented as distinct from asset issuance and custody: an exchange/market layer intended to support price formation and transactions across spot and derivatives. However, the currently reviewed public description does not establish its consensus mechanism, finality guarantees, validator control, data availability, execution environment, permissioning model, compliance hooks, market-matching mechanism, oracle dependencies, clearing arrangements, or an audited custody/payment pathway.

In particular, **tokenized equities** and **synthetic perpetual exposures** are not the same product. A derivative linked to a stock price does not by itself grant shareholder rights; a token referring to a share may or may not carry enforceable rights depending on its legal structure and intermediaries. Any future record must identify what would actually trade, the issuer and investor perimeter, and which obligations the blockchain settles versus which remain with a broker, issuer, custodian, clearing entity or bank.

A claim of continuous *matching* does not establish continuous *liquidity*, cash withdrawals, corporate-action processing, market surveillance, or settlement finality across regulated counterparties. These must be separately tested.

## Corporate structure, distribution and conflicts

The parent-group relationship is documented as a strategic partnership and a later investment agreement. The exact ownership and governance of any Strium-specific entity are not established from the releases reviewed here. Do not conflate (1) Startale equity held or contemplated by SBI, (2) the Strium development venture, (3) SBI Startale Marketing, and (4) existing SBI securities businesses.

SBI's customer base is presented as an ecosystem distribution advantage in its announcement. It does not establish that those customers have accounts on Strium, are eligible to trade any proposed tokenized securities, or will use the product.

A potential competitive advantage from financial distribution is plausible but unproven: it needs named licensed partners, eligible investor jurisdictions, product terms, committed market makers and observable turnover.

## The regulated-market comparison

SBI's [PTS overview](https://www.sbigroup.co.jp/english/business/financialservice/pts.html) identifies ODX's START as a security-token proprietary trading system operating since December 2023. START is an existing venue; Strium is a separately announced Layer 1 project. The sources reviewed do not establish a production link or an intended migration of ODX trades to Strium.

Japan's [Financial Services Agency guide](https://www.fsa.go.jp/en/policy/marketentry/guidebook/reference1.html) distinguishes securities and types of financial instruments businesses, including Type I business and operation of proprietary trading systems. It does not confer a Strium-specific licence. Which permissions would apply depends on issuer, security or derivative, entity, service function, customer jurisdiction and applicable exemptions; do not infer a definitive licensing answer from general guidance.

A responsible comparison should ask what Strium adds beyond ODX's existing market structure and which regulatory/custody roles remain offchain.

## Evidence maturity table

| Subject | Established in sources reviewed | Not established |
| --- | --- | --- |
| Strategic partnership | Announced 22 Aug 2025 | Final JV legal structure, current share register |
| Strium Layer 1 | Publicly named 5 Feb 2026 as a development project | Public production chain, verified live throughput |
| PoC | Internal PoC work described by SBI/Startale | Public reproductions, raw test data, independent benchmarks |
| Testnet | Publicly promised; official site says launching soon at cut-off | Open and verifiable network endpoint or deployment |
| Instruments | Intended spot securities and RWA-linked/synthetic derivatives | Named issued assets, instrument legal terms, customer activity |
| Settlement | Efficiency/real-time claims made by sponsors | Verified end-to-end cash and security transfer in production |
| Distribution | SBI customer ecosystem cited as strategic advantage | Eligible active users, actual trading volume, market makers |
| Regulatory | General FSA rules identifiable | Strium entity-specific authorisations and approved products |
| ODX relationship | ODX START is operating separately | Onchain bridge or common Strium settlement in production |

## Questions that must be closed before publication

1. Obtain a technical paper or technical disclosure identifying consensus, validator model, transaction finality, market mechanism, oracle design, compliance architecture and disaster recovery; distinguish what is documented from what remains proprietary.
2. Verify whether a *publicly accessible* Strium testnet, chain ID, block explorer, RPC, source repository, independently auditable test, validator set and version history exists. Preserve negative-search limitations.
3. Resolve JV entity names, jurisdiction, current shareholders, capital arrangements and whether SBI's approximately US$50 million Startale investment closed; do not claim the investment was Strium's funding.
4. Identify instrument types and legal rights: underlying shares vs depositary claims vs synthetic derivatives, issuer, custody, corporate actions, collateral, liquidation and market-making arrangements.
5. Map each required permission and restriction by market (Japan first; others only with evidence); seek primary regulatory, licensing and securities offering documents.
6. Find evidence, if any, of operational linkage to ODX/START, JPYSC, SBI Digital Markets, brokers or external issuers. An affiliated brand is not evidence of integrated infrastructure.
7. Obtain dated, reproducible measures of real activity: executed trades, actual settlement elapsed time, depth/spreads, failed trades, market makers and external customers.
8. Refresh every source at final cut-off, inspect any updated technical materials, test all links and independently verify the revised claims against Records 004 and 005.

## Editorial assessment (provisional; **not** the signed position)

The evidence justifies a research record about the strategic logic and execution risks of a proposed exchange-layer blockchain. It does **not yet** support describing Strium as an operating institutional trading venue or a vertically integrated SBI issuance–exchange–settlement stack. An eventual signed position should be conditional on measurable deployment, the financial and legal instrument design and demonstrated institutional usage, and must specify what evidence would falsify it.

## Primary-source reading list (reviewed in first pass)

1. [SBI / Startale, 22 Aug 2025: joint-venture development announcement (Japanese)](https://www.sbigroup.co.jp/news/2025/0822_15682.html)
2. [Startale, 22 Aug 2025: strategic partnership and proposed division of JV roles](https://startale.com/en/blog/sbi-startale-tokenized-stocks-rwa-platform)
3. [SBI / Startale, 5 Feb 2026: Strium announcement (Japanese)](https://www.sbigroup.co.jp/news/2026/0205_16088.html)
4. [Startale, 5 Feb 2026: Strium announcement and PoC description](https://startale.com/en/blog/strium-announcement)
5. [SBI, 26 Mar 2026: Startale equity investment announcement (Japanese)](https://www.sbigroup.co.jp/news/2026/0326_16202.html)
6. [SBI / SMBC, 30 Oct 2026: JPYSC-related agreement and SBI Startale Marketing (Japanese)](https://www.sbigroup.co.jp/news/2026/1030_16698.html)
7. [Strium official product website and testnet waitlist](https://strium.org/)
8. [SBI, PTS business: ODX and START](https://www.sbigroup.co.jp/english/business/financialservice/pts.html)
9. [Japan FSA, financial instruments business classification and transferable rights](https://www.fsa.go.jp/en/policy/marketentry/guidebook/reference1.html)

*Documented-source cut-off: 31 October 2026. Some Japanese SBI pages are rendered through JavaScript or indexed content and need a second browser-level link/content check before publication. This is not a completed link, licensing, or onchain audit.*

## Dated research addendum — 3 November 2026

This addendum updates the 31 October evidence inventory above against repository main `26c4544ef7037ab9f769afe509a3ae93b4b8d080`. It supersedes the earlier blanket unknowns only where specified below. The original cut-off and wording remain visible for traceability. Status remains **drafting**; the frontmatter date remains an unapproved placeholder.

### Funding and entity evidence: narrower unknowns

**Documented sponsor closing statement.** Startale's [26 March announcement](https://startale.com/en/blog/sbi-fundraise), opening funding paragraphs, explicitly reports a US$50m second close completing a US$63m Series A. The earlier paragraph describes only SBI's agreement language; it must not imply that no closing statement exists.

**Documented counterparty disclosure.** SBI's [5 June shareholder-meeting notice](https://www.sbigroup.co.jp/investors/share/pdf/28th_convocation_notice.pdf), printed/PDF p.8, describes Startale as an equity-method affiliate. Its p.42 lists Sota Watanabe as a director of **SBI Startale Labs Pte. Ltd.** from September 2025. These narrow the affiliation and entity-name gaps. They do not establish a current Strium operator cap table, its permissions or paid-in capital.

**Documented proposed ratios.** SBI's [1 May results presentation](https://www.sbigroup.co.jp/investors/library/presentation/pdf/presen260501.pdf#page=103), printed p.102 / PDF page 103, gives a planned development JV split of SBI 40% / Startale 60% and marketing JV split of SBI 60% / Startale 40%. The slide says the JVs are planned (設立予定). These are disclosed proposed ratios, not a verified current shareholder register. The slide does not map the development company conclusively to the legal entity above.

### Architecture: sponsor design statements, with attribution limits

Startale's undated [Senior DevOps / Infrastructure Engineer vacancy](https://startale.com/en/career/4016929008), About the Role, explicitly associates Strium with an onchain order book and a trading-specific consensus layer. This is **sponsor design evidence**, not an implementation specification or benchmark.

A related [Senior Rust Blockchain Engineer vacancy](https://startale.com/ja/career/4922565008), About Us / Position Overview / Responsibilities, describes an SBI-partnered exchange project with a custom state transition and consensus layer, and Rust order-book/matching work. The body does **not name Strium**. Connecting every component to Strium is therefore an **inference**, not an established specification. The requirement's Solana/Cosmos SDK/Substrate examples do not identify the project's framework.

The DevOps page also uses production-oriented language, while the Rust page describes early development. Neither is dated. Record this ambiguity; do not use recruitment language to date a launch, establish customers, identify deployed software or infer validator ownership.

### Deployment and comparison decisions

The [Strium homepage](https://strium.org/), Release / waitlist, still describes the testnet as forthcoming when inspected on 3 November. No official chain ID, RPC, explorer, genesis or reproducible deployment was established in the bounded source/search pass. This is an evidence limit, not proof of non-existence.

Startale's [28 October company announcement](https://www.startale.com/en/blog/cb-insights-fintech-100), About Startale Group, still describes Strium as being developed. That sponsor description does not independently resolve deployment maturity.

| Question | Current classification | Evidence still needed |
| --- | --- | --- |
| Parent financing and affiliation | Closing reported by Startale; affiliation disclosed by SBI | Current register/accounts if precise ownership or cash completion is asserted |
| JV ownership and operator identity | Proposed percentages and a candidate legal entity documented; current mapping unknown | Dated entity registration, current shareholders, development/operator agreement |
| Exchange design | Sponsor description available; related Rust implementation attribution provisional | Versioned specification/code, named framework, reproducible tests |
| Public testnet and validator control | Unknown | Official endpoint/configuration, observable blocks, validator/admission/governance records |
| Securities products, permissions and legal/cash finality | Unknown for Strium | Named entity and permission scope; offering/custody/redemption terms; complete settlement path |
| Repeat external activity and liquidity | Unknown | Executed trades, independent counterparties, depth/spreads, failures and repeat use |

The stronger corporate evidence supports economic alignment; it does not establish the shared operating architecture tested by Record 005's 31 December 2028 falsifier. Records 004/005 and their signed positions remain unchanged. Any eventual public correction needs its own dated, reciprocal trace.

### Publication decision and next handoff

This is a research update, **not a signed position or approval to publish**. Research/editor must next obtain the versioned technical package and entity/ownership mapping; then instrument and permission documents, counterparty corroboration and activity evidence. Editor conflict/holdings review and exact-text approval remain required. Older source-register entries are not automatically reverified by this addendum.

### Follow-up evidence check — 3 November 2026

**Website operator identified.** The [Strium privacy policy](https://strium.org/privacy-policy), last revised February 2026, names SBI Startale Labs Pte. Ltd., registration 202541123H, as the website operator. Its opening paragraph was read in a rendered browser. This identifies a website role, not an authorised trading venue.

**Independent entity identity.** The [ACRA S-entities dataset](https://data.gov.sg/datasets/d_df7d2d661c0c11a7c367c9ee4bf896c1/view), filtered by that UEN in the browser, matches the name, records incorporation on 15 September 2025 and lists Live Company in its 14 October 2026 snapshot. Registration does not establish operations, shareholders, capital or securities permissions. The direct metadata API returned 403; the browser dataset row supplied the corroboration.

**Public developer material has a different scope.** Startale's [documentation index](https://docs.startale.com/llms.txt) and [Networks page](https://docs.startale.com/concepts/networks) describe the App SDK on Soneium and Ethereum. Those endpoints and chain IDs are not Strium network configuration.

The official documentation links to [StartaleGroup on GitHub](https://github.com/StartaleGroup). A scoped repository-name/description search returned no Strium repository. Code search found internal project-name references in the App SDK's workflow templates, including [this file at commit 44c3b0](https://github.com/StartaleGroup/app-sdk/blob/44c3b0616bd6a205eece45450f60a40159984114/.claude-lib/shared/.github/workflows/sync-to-projects.yml). A branch label is not a chain implementation, deployment or activity receipt. The inspected tree's 501 entries are a path inventory, not a full code audit. Private or differently named repositories remain outside this conclusion.

Bounded MAS/FSA and product-term searches established no Strium-specific permission or instrument document; search misses do not prove that authorisations or documents do not exist. No network endpoint was guessed or transaction fabricated. The next handoff is a versioned technical/deployment package, website-to-developer/venue/issuer role map, current ownership evidence, product and permission terms, and independently corroborated usage. No counterparty was contacted.

## Dated source-watch addendum — 5 November 2026

This bounded follow-up refreshes the sources named below against main `2e96a0cc25e63c55e6830b881a72ef69437ea816`, which has separately published Record 003. It preserves the 31 October inventory and 3 November follow-ups as dated history. Record 002 remains **drafting**, with no signed position or publication decision. Earlier sources not named here have not been reverified by this pass.

| Source and exact location | Finding and classification | What it does not establish |
| --- | --- | --- |
| [Strium homepage](https://strium.org/), Release and waitlist, inspected 5 November | **Documented public presentation:** release material is forthcoming and the testnet waitlist remains open. Performance and liquidity language elsewhere is **sponsor marketing**. | Public network availability, a dated launch, deployed software, licensed operation or measured activity. |
| [Startale Senior DevOps / Infrastructure Engineer vacancy](https://startale.com/en/career/4016929008), About Startale / About the Role, undated; inspected 5 November | **Sponsor recruiting claim:** explicitly names Strium, describes an onchain order book and a trading-specific consensus layer, and places the App and Strium in production-oriented operating conditions. | Versioned implementation, launch environment/date, public access, validator control, authorised securities products or independently observed settlement. |
| [Startale English homepage](https://startale.com/en), Startale in numbers, undated live page; inspected 5 November | **Sponsor metrics for named other products:** JPYSC issuance, Startale App users and Startale Card reservations are separately labelled. | Strium customers, executed trades, market depth, cash settlement, or integration among these products. |

The recruiting page's operational language does not resolve the product site's forthcoming-testnet message. This may reflect different environments or editorial timing; neither explanation is established. The 5 February announcement's internal-PoC/future-testnet account remains historical sponsor evidence, not a current deployment receipt. Scoped official-site searches in this pass did not establish a Strium chain ID, genesis, RPC, explorer or versioned deployment package. This is a search limitation, not proof that no private network or differently named public material exists.

### Focused evidence questions — prepared, not sent

1. **Environment and reproducibility:** What environment does the recruiting page describe: internal PoC, private testnet, public testnet or restricted production? Supply its dated release, chain ID, genesis/configuration, official endpoint/explorer, and a reproducible transaction or test report. Separate publication date from first operation.
2. **Control and software:** Supply a versioned architecture specification and implementation/release reference, finality assumptions, validator admission and operator roles, upgrade authority, matching/oracle dependencies and recovery tests. A vacancy's technology requirements are not deployed components.
3. **Entity and instrument:** Map the verified website operator to developer, venue, issuer, broker, custodian and cash-provider roles. Supply current ownership evidence, exact permission entries and scope, and the issued instrument's title, custody, corporate-action, redemption and liquidation terms. An affiliated entity's licence is not transferable evidence.
4. **Cash, failures and repeat use:** Identify both securities and cash obligations and their legal discharge points. Provide dated settlement/failure/recovery records and independently corroborated repeat non-affiliate activity, with metric definitions and time windows. Do not substitute App users, card reservations or a different stablecoin's issuance for Strium activity.

No counterparty was contacted, paid registry report ordered, account opened, endpoint guessed or transaction fabricated. The website-operator finding from 3 November remains narrower than a venue/issuer/ownership finding. The published Record 003 provides a documentary comparison method; it does not supply missing Strium permissions, product rights or operational receipts. Records 004/005 and their signed text remain unchanged. Publication requires a separately reviewed final argument, current source register and exact-text approval after the central evidence gaps are addressed.

## Dated source-watch addendum — 15 November 2026

This review incorporates released main `7c2ab664ad6136bf9217efe21d0abb161b75bddb` into the existing draft branch, preserving its 31 October / 3 November / 5 November research history. The [bounded source-and-claim ledger](../../../ops/research/record-002-source-watch-2026-11-15.json) records nine currently inspected sources, their HTTP-body hashes, claim classes, locators and limitations. It is an internal research artifact for review, not a signed position or a published update. Record 002 stays **drafting**, with its placeholder date unchanged.

**Rendered presentation, not deployment evidence.** The [Strium homepage](https://strium.org/) still presents a forthcoming testnet and waitlist. After client-side loading, the browser's Release section displays the **5 February 2026 announcement** and two forthcoming placeholders. The initial text extraction did not show that loaded announcement; do not describe the whole section as empty. Neither the loaded historical release nor the waitlist establishes a current reproducible network.

**Recruiting language remains attributed.** The [DevOps vacancy](https://startale.com/en/career/4016929008), About the Role, retains production-oriented descriptions. The newly inspected [Product Security Engineer vacancy](https://startale.com/en/career/5186125008), About the role and Key responsibilities, explicitly names Strium's exchange components and proposed threat-modelling work. These are **sponsor claims**, not an independent audit, completed assessment, actual vulnerability report or operational receipt. Its target start of Q3 2026 is not an established posting date. The [Rust vacancy](https://startale.com/en/career/4922565008), About Us and Position Overview, still does not name Strium in its role body; mapping its implementation details to Strium remains an **inference**.

**Roles and documentation stay bounded.** The [privacy policy](https://strium.org/privacy-policy), opening paragraph, still identifies SBI Startale Labs Pte. Ltd., UEN 202541123H, as website operator and displays a February 2026 revision. This rechecks the site's self-description, not the ACRA register, current shareholders or a venue/issuer permission. The [developer index](https://docs.startale.com/llms.txt) and [Networks page](https://docs.startale.com/concepts/networks) remain scoped to the App and its Soneium/Ethereum networks. Their identifiers are not Strium configuration. The [news index](https://startale.com/en/news) is a limited visible listing, not an exhaustive search of all releases.

**Dated link trace.** A HEAD-only check of the draft's 22 external URLs returned 18 HTTP 200 results and four HTTP 308 redirects from Startale's `/en/blog/` paths to corresponding `/en/news/` paths. Availability alone is not content verification. The [current February announcement](https://startale.com/en/news/strium-announcement) was fetched and read separately; the other three destination bodies were not reverified by that link check. Python 3.9's client raised the redirects as HTTP errors; they are not recorded as missing pages. Prior dated links remain visible for historical trace.

**Publication gate remains unmet.** This pass does not establish versioned Strium code/configuration, observable blocks or a reproducible official endpoint; validator/upgrade authority; current legal-role and ownership mapping; a specified instrument and permissions; complete cash/failure/finality terms; or independently corroborated usage. These are bounded unknowns, not findings of non-existence. Corporate/registry/regulatory sources outside the named current set are carried forward only at their earlier dates. No counterparty contact, signup, paid lookup, transaction, regulatory permission or deployment evidence was fabricated. The evidence supports further attributed research, not promotion to an operating-institutional-venue claim.
