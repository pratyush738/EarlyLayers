---
record: 3
title: "Tokens, registers and cash are different layers"
subject: "Tokenized securities — documentary comparison"
date: 2026-09-01
status: research
sources: 18
summary: "ODX's public rules describe T+2 securities and bank-money settlement with separate performance triggers. A currently listed Ichigo instrument's historical prospectus places the beneficiary register with a trustee and investor access with an intermediary. Singapore's regulator records establish DigiFT's permissions, while its public platform terms leave product-specific rights to other documents. Korea's preliminary permissions and proposed rules belong to a separate chronology. These documents support a comparison of legal and operational boundaries; they do not support a ranking of measured settlement performance."
---

**Publication review — 5 November 2026.** Unpublished candidate; source cut-off 5 November 2026 IST. The frontmatter date remains a draft placeholder. The position below is proposed for explicit editor approval and is not an approved signature. The prior dated research matrix and addendum are preserved in commit `1d0e9099adca0a0b8e2d40b19ff694410812d6fc`. No earlier signed record is amended.

“Tokenized securities” is too broad a comparison unit. A token can represent a contractual entitlement, a register entry can determine whose transfer is recognised, and cash can move through a separate institution. The evidence for one layer does not establish the others.

This record compares **what the inspected documents establish**, rather than attempting an exhaustive venue survey. **Documented** means a directly inspected primary document supports the stated proposition. **Sponsor claim** attributes an operator's report without independent execution evidence. **Inference** is the desk's interpretation. **Unknown** means not established in this review; it does not mean absent. Original-language documents govern the working English summaries.

## Japan: the register is part of the instrument

**Documented:** ODX's current securities list includes **いちごＲＴ仲之町・小日向他５件**, code **1A0H**, ISIN **JP8000080005**. The list displayed an update of 4 November 2026, 19:00:27. Admission is established by that current venue list, not inferred from a 2024 launch plan. [J10]

The September 2024 prospectus for the corresponding seven-location Ichigo Residence Token identifies SMBC Trust Bank as trustee and IRS5 as settlor. Its general beneficial interests are interests in a trust backed by an anonymous-partnership investment and cash, not direct title to seven buildings. Investors use SBI Securities' accounts; the described accounts and keys are managed through the intermediary. The trustee maintains the beneficiary register using E-Prime connected to ibet for Fin. The instrument's transfer provisions make registration a condition of transfer effectiveness, with transfer-data registration due by 17:00 on delivery day. These are **documented historical contractual arrangements**, not an audit of today's register. [J09, printed pp.3, 5, 69, 91 / PDF pp.7, 9, 73, 95]

**Documented legal distinction:** Japan's Trust Act permits specified beneficial interests without issued certificates under Article 185(2), requires a beneficiary register under Article 186, and addresses the ability to assert a transfer against the trustee and, for Article 185(2) interests, other third parties under Article 195(1)–(2). That statutory third-party effect is a separate question from the prospectus's contractual transfer-effectiveness condition. A blockchain transaction alone is not a legal opinion answering both. [J11]

The historical prospectus must also be read as historical. The issuer's public news page links a March 2026 notice changing ordinary trust dividend payment months from April/October to June/December, applicable from the April 2026 calculation date. We inspected that notice; we have **not** established a complete consolidated current contract or certified that all other provisions are unchanged. Neither the old payment calendar nor the entire 2024 offer should be presented as today's unamended terms. [J13, J14]

## ODX settlement: prescribed sequence, separate cash

**Documented:** ODX's currently linked clearing and settlement rules prescribe T+2. Article 6 describes bilateral cash obligations, normally bank-transfer cash, and ST transfers through participant omnibus accounts on the platform designated for the instrument. Article 6(6) states that performance on the cash and ST sides is not designed to trigger the other. [J06, Arts.5–6, pp.1–3]

The implementing bylaws schedule cash by T+2 10:00, generally with bank-transfer booking on T+1. For the two trading sessions, seller-to-buyer intermediary ST delivery is generally due at 11:00/15:00 after confirming cash receipt; buyer-to-customer delivery is due at 12:00/16:00. Agreed cash deferral or refund can apply when ST delivery fails. Times are those in the Japanese venue's rules. [J07, Art.3(4)–(5), pp.2–3]

**Inference:** the process documented here is staged delivery with a cash-confirmation dependency. It is insufficient evidence for a claim that ordinary START trades execute atomic on-chain delivery-versus-payment. This does not establish that any trade failed, or that the prescribed controls were followed in every trade.

Failure handling is partly public. ODX's wrong-address guideline calls for an immediate correction request to the person authorised under the relevant blockchain platform's rules; an error discovered after the deadline is treated as a fail. Where the transfer record cannot be corrected, the interparticipant procedure calls for error correction and reversal of funds. The guideline also calls for periodic reconciliation between customer ST balances and blockchain records. **Documented procedure is not observed recovery performance**: neither actual reconciliation logs nor elapsed recovery times were obtained. [J12, §§3–5, pp.1–2]

## Singapore: permissions do not supply the product terms

**Documented regulator records:** MAS lists **DIGIFT TECH (SINGAPORE) PTE. LTD.** as a Capital Markets Services licensee for securities/CIS dealing and custodial services, and as a Recognised Market Operator. Its separate entry for **SBI DIGITAL MARKETS PTE. LTD.** lists securities/CIS dealing, custody, corporate-finance advice and exempt financial-adviser activities; that inspected entry does not list RMO status. These are different entities and permission sets. Directory update dates are not licence grant dates. [S05, S06]

DigiFT's currently linked RMO disclosure limits recognition to its organised market in securities and CIS whose property consists solely of capital-market products; it excludes non-SFA products from that recognition and states that admission of issuers is outside MAS oversight. An entity's recognition therefore cannot be relabelled as MAS approval of every token. [S07, paragraphs 1–4]

**Documented contractual scope:** the Platform Terms currently linked by DigiFT's public site are dated 28 September 2026. Clause 4.6 covers authority for minting/burning, smart-contract settlement/debiting and custodian appointment. The displayed clauses 2.5–2.6 on page 9 distinguish issuer liability, with the EIT exception, and product-specific Token Terms and Documents. They do not establish one universal ownership, segregation, insolvency or redemption arrangement for all tokens. Older reachable terms are not substitutes for this currently linked version. [S08]

There is a material access limit. DigiFT's official instructions direct users to sign in and open Legal Document to see the latest Exchange Rules and Listing Rules. Those full rules were not inspected in this review; public Platform Terms are a different document. No financial account was created and no investor-eligibility attestation was made to obtain access. Product-specific title, register reconciliation, actual settlement cash and failure handling remain **unknown here**. This is a limit of the comparison, not evidence that DigiFT lacks those controls. [S10]

## Korea: keep the chronology intact

**Documented historical decision:** the FSC's 13 February 2026 announcement concerns preliminary beneficiary-certificate OTC authorisations for the NXT consortium, conditionally, and KDX. It requires a further final-authorisation process before business begins. It is not a general operating permission for every tokenized security, and Nextrade's listed-equity ATS is a separate perimeter. [K02]

The FSC's 1 October notice describes consultation on subordinate rules from 2 October to 11 November, with planned commencement on 4 February 2027. Those proposed provisions must not be described as final current operating rules. We did not establish current final NXT/KDX authorisations or inspect their current instrument and settlement terms. No claim that such final authorisations do not exist follows from that research limit. [K04]

## Announcements stay in their own evidence class

**Sponsor claim:** the nine-company Project Trinity report of 6 October describes two proprietary ST transfers between SBI Securities and Daiwa in a controlled experiment assuming START trading. It reports an actually issued private-placement bond ST and an experiment-limited SMBC electronic payment instrument, with Progmat/Datachain infrastructure. This is more specific than an architectural aspiration, but it does not establish routine customer production or a shared Strium/JPYSC/Ondo settlement stack. [J05]

DigiFT's separate 15 July JX statement reports a Solana launch giving eligible institutional/accredited investors access to an SBI AM Japanese-equity strategy. We did not obtain JX's definitive token terms, holder register, contract deployment or independently corroborated settlement. The launch statement is not sufficient to classify the token as direct legal ownership of underlying fund units. It must also remain distinct from the separately documented July Ethereum-testnet PoC using a JPYSC-model verification token. [S09, J15]

## Comparison and limits

| Question | What is available | What this record cannot establish |
|---|---|---|
| ODX instrument and ownership | Current admission; a dated prospectus; statutory register provisions; a later dividend-date notice | A complete consolidated current contract, a current verified holder register or insolvency opinion |
| ODX cash and ST settlement | Current-linked T+2 rules, cash-confirmation sequence, fail/recovery and reconciliation procedures | Actual bank completion, atomic ordinary-trade settlement, recovery success or measured liquidity |
| DigiFT | Exact MAS entity permissions; current-linked public platform terms and RMO disclosure | The full gated rules, product-specific title/custody/cash terms and independently verified execution |
| SBI Digital Markets | Exact MAS entity/activity entry | Current production platform, product terms, issuance or volume |
| Korea | February preliminary decision and October proposed-rule chronology | Present final venue permissions, product-level rights or executed settlement |
| Strium | A separate Record 002 research file | A verified public network, deployed securities product or production integration |

The public-document comparison is deliberately asymmetric. More accessible ODX documentation does not prove better execution, and an inaccessible rulebook does not prove inferior controls. We obtained no independent settlement audit or comparable production dataset across these systems. The record makes no venue ranking, investment recommendation or claim of a complete Asian market census.

## Relationship to earlier records

[Record 004](/research/004-sbi-distribution-thesis/) remains preserved with its dated correction links. [Record 005](/research/005-announced-isnt-built/) distinguished announced integration from operations at its July/early-August cut-off. This record adds later and more granular evidence; it does not silently replace those signed findings. Trinity's controlled experiment and JX's separate sponsor announcement do not, on the evidence inspected here, satisfy Record 005's specific shared-production-stack falsifier. Record 002 remains unpublished while its Strium technical, legal and operating corroboration is unresolved.

**Disclosure:** on 5 November 2026, the editor confirmed no relevant holdings or paid/advisory relationships involving SBI, Startale/Strium, ODX, DigiFT, SBI Digital Markets or the instruments discussed. The desk's standing [disclosure policy](/disclosure/) also applies.

## Source register

All sources below were directly inspected on **5 November 2026 IST** during this research session. Inspection receipt times are retained in the research artifacts. “Current-linked” means linked by the inspected official site, not a guarantee against later replacement. HTML access failures and alternative successful browser readings remain distinct in the receipts.

### J06

ODX / effective 25 Oct 2023. [ST clearing/settlement rules](https://files.odx.co.jp/assets/55a717e738c8466cb661df5b1f0ce976/7b0aa5ea8b61495d8ebe350ed32cc438/セキュリティトークン清算・決済規程.pdf), Arts.5–6, pp.1–3; [current rules index](https://www.odx.co.jp/st/ja/library/regulations/).

Documented prescribed process; current-link and PDF hash refreshed, cited pages visually checked in the evidence review. Not a settlement receipt.

### J07

ODX / revised 31 Mar 2025. [Implementing bylaws](https://files.odx.co.jp/assets/55a717e738c8466cb661df5b1f0ce976/78bc0484811d4b0594044c676f476018/セキュリティトークン清算・決済規程施行規則.pdf), Art.3(4)–(5), pp.2–3.

Documented deadlines; current-linked version and hash refreshed; relevant tables visually checked.

### J09

SBI Securities / Sep 2024. [Ichigo prospectus](https://search.sbisec.co.jp/v2/popwin/info/home/kouhu/kouhu_st_240920_01.pdf), printed pp.3, 5, 69, 91 / PDF pp.7, 9, 73, 95.

Historical issuer/intermediary offer document; cited custody/register/transfer pages inspected. Not a consolidated current contract.

### J10

ODX / live list, displayed 4 Nov 2026 19:00:27. [Current securities list](https://www.odx.co.jp/st/ja/securities_info/securities_list/), 1A0H / JP8000080005 row.

Documented venue admission at inspection. No trading or liquidity inference from the displayed reference price.

### J11

Japanese legislature, e-Gov / Act No.108 of 2006; current in-force view 24 Jun 2026. [Trust Act](https://laws.e-gov.go.jp/law/418AC0000000108), Arts.185(2), 186, 195(1)–(2).

Primary statute read in rendered current-in-force view; future amendments separately marked uncommenced. Working summary, not transaction-specific legal advice.

### J12

ODX / revised 16 Jun 2025. [Wrong-address transfer guideline](https://files.odx.co.jp/assets/55a717e738c8466cb661df5b1f0ce976/0d7b27b6b03a48cebba354b943885dca/ブロックチェーン・アドレスの誤りによる誤移転に関する処理ガイドライン.pdf), §§3–5, pp.1–2.

Documented control procedure; current-linked PDF downloaded and both cited pages visually checked. No observed incident or recovery outcome claimed.

### J13

Ichigo Realty Management / SMBC Trust Bank / SBI Securities / Mar 2026; index dated 31 Mar. [Trust dividend payment-date change](https://www.ichigo-sto.com/fund_005/assets/pdf/release_20260331.pdf), p.1.

Issuer-side notice; original-language PDF visually checked. Does not certify completeness of amendments.

### J14

Ichigo Realty Management / live page. [Exact instrument page](https://www.ichigo-sto.com/fund_005/index.html), News / 31 Mar 2026 notice.

Issuer page reached through ODX's current instrument link. Forecast returns on the page are not adopted.

### S05

MAS / displayed updated 3 Nov 2026. [DigiFT institution entry](https://eservices.mas.gov.sg/fid/institution/detail/252967-DIGIFT-TECH-SINGAPORE-PTE-LTD), Licence Type/Status and activities.

Regulator entry; establishes listed permissions, not product approval or activity.

### S06

MAS / displayed updated 1 Sep 2026. [SBI Digital Markets institution entry](https://eservices.mas.gov.sg/fid/institution/detail/248149-SBI-DIGITAL-MARKETS-PTE-LTD), Licence Type/Status and activities.

Regulator entry; no production or permission beyond the inspected entry inferred.

### S07

DigiFT / last updated 1 Dec 2023. [Current-linked RMO disclosure](https://sg-files.digift.io/agree/RMO_Regulatory_Disclosure_20231201_v1.pdf), paragraphs 1–4, p.1.

Issuer regulatory disclosure; current public host returned HTTP 200 and PDF visually checked. Earlier doc.digift.sg HTTP 403 remains a failed access path, not rewritten as success.

### S08

DigiFT / 28 Sep 2026. [Current-linked Platform Terms](https://sg-files.digift.io/pub/202609/96d2a17f6a684209998f30854239c8b1.pdf), p.1, p.5 cl.4.6, p.9 displayed cls.2.5–2.6; [public site](https://www.digift.io/) footer.

Platform contract, not the separate Exchange Rules or product terms. Exact numbering preserved; relevant pages visually checked. Direct public PDF download succeeded; web extraction did not.

### S10

DigiFT Support / updated 18 Mar 2024. [How to access Exchange Rules and Listing Rules](https://support.digift.io/hc/en-us/articles/9286207198351-How-to-access-the-latest-DigiFT-Exchange-Rules-and-Listing-Rules), steps 1–3.

Operator access instructions. Full gated documents not inspected.

### K02

Korea FSC / 13 Feb 2026. [Preliminary OTC authorisations](https://www.fsc.go.kr/no010101/86295), decision and future plan.

Regulator historical decision; not a current final-authorisation certificate.

### K04

Korea FSC / 1 Oct 2026. [Subordinate-rule consultation](https://www.fsc.go.kr/no010101/87838), title, background and future plan.

Regulator proposal. Browser-rendered text read; automated fetch timeout retained. No claim of enacted final subordinate rules.

### J05

Nine participating companies / 6 Oct 2026. [Project Trinity phase-2 completion release](https://www.sbigroup.co.jp/news/2026/1006_16649.html), §§1–3.

Sponsor experiment report read in Chrome; automated extractor returned only an iframe. No independent production corroboration.

### S09

DigiFT / 15 Jul 2026. [JX launch statement](https://insights.digift.io/sbi-global-asset-management-and-digift-launch-jx-bringing-a-japanese-asset-managers-equity-strategy-on-chain-for-the-first-time/), opening, Solana paragraph, About the Fund, disclaimer.

Sponsor launch/eligibility assertions. No definitive token terms or independent chain/settlement verification.

### J15

Startale / SBI Global Asset Management / DigiFT / 15 Jul 2026. [JPYSC-model testnet PoC release](https://prtimes.jp/main/html/rd/p/000000025.000114522.html), opening and §4.

Sponsor technical-verification statement; Ethereum testnet and stand-in token limits explicit. Not mainnet settlement or a product offer.


## Proposed position — editor approval pending

The useful unit of comparison is an instrument inside a legal and settlement process. A chain name, a licence and a sponsor relationship cannot substitute for that work.

ODX's public documents let me identify a listed instrument, the register described in its historical offer, a bank-money settlement sequence and a correction procedure. They do not let me certify current contractual completeness or executed settlement. DigiFT's permissions are established, but its public platform terms cannot answer the product-level questions left to other documents. Korea's regulatory chronology is not evidence of an operating token market's settlement.

I would describe these as distinct arrangements with different evidence boundaries. I would not describe them as interchangeable token exchanges or as a demonstrated shared production stack. I will revisit the comparison when definitive current instrument/rulebook documents or independently corroborated settlement evidence become available, and review the Korean rulemaking position after 4 February 2027. This is a present documentary judgment, not a forecast of which venue wins.
