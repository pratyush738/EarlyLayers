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
