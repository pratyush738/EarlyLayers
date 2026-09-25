# earlylayers.xyz — correction-pass audit (Phase 1)

Branch `site-corrections-sept-2026`, cut from `main` at `258fb8c` (PR #6 merged). Audited 26 Sep 2026 against a local production build (`npm run build`: 17 pages, **0 warnings**) and against live earlylayers.xyz. Read-only: nothing in the site has been changed.

**Summary.** Most of the site is already clean: internal links, feeds, sitemap, favicon, canonicals, `og:type`, note dates, and the public-disclosure check. The real work in Phase 2 is:

- the correction trail (4 one-way or missing links)
- cadence and delivery copy (8 strings)
- the duplicated entry-page disclaimer
- the signature format

Four items need your decision before Phase 2: **A–D** at the end.

---

## 1.1 The /notes index serving the pre-redesign page

**Found: not reproducible on the current site or build.**

- **Live production**, with and without the trailing slash, over https and http: `/notes` and `/notes/` both return 200 with the **redesigned** index (`class="site-nav"`, Research · Notes · X · Subscribe). The list starts at the 11 August note and includes 6 August. The deployment's files are dated 25 Sep 2026.
- **Local build:** `dist/notes/index.html` is the redesigned index listing all 7 notes, newest first.
- **The listed candidates are all clear:**
  - No stale files: `public/` contains only `apple-touch-icon.png, favicon.ico, favicon.svg, logo.svg, og.png, robots.txt`, with no `public/notes/` or `notes.html`.
  - No old page component: `src/pages/notes/` holds only the two redesigned files.
  - No trailing-slash split: `astro.config.mjs` sets neither `trailingSlash` (default `ignore`) nor `build.format` (default `directory`), and `vercel.json` has no `trailingSlash` or `cleanUrls`. Both forms therefore serve the same `notes/index.html`.
  - No proxy cache: DNS points straight at Vercel with no Cloudflare proxy, and responses carry `cache-control: public, max-age=0, must-revalidate`.
  - No archive copy: the Wayback Machine has no captures of `/notes`.

**What the page you saw must be.** Its nav (Research · Daily notes · About · `/#standards` · `/#subscribe`) is the pre-redesign `Base.astro` exactly. A list ending at **4 August** exists only in builds of three commits:

- `19ff7d3`, 4 Aug 02:26 IST
- `913de30`, 4 Aug 10:12 IST
- `348daac`, 4 Aug 10:25 IST

The 6 August note arrived in `7ee83d5`, 6 Aug 01:20. So what you loaded was a **~5 August snapshot**, most likely an old immutable Vercel deployment URL (`early-layers-y9qp-<hash>-early-layers.vercel.app`) or a long-open tab. I couldn't list deployments to confirm which: the Vercel connector returns 403 for that.

**Proposed fix (2.1).**
- There's nothing stale in the repo to remove.
- Add a 301 `/notes` → `/notes/`, so the two forms don't serve duplicate content, and verify both on the preview.
- Decision D asks for the exact URL you had in the address bar.

**Related finding (report only; Vercel settings are out of scope).** **`https://www.earlylayers.xyz` shows a certificate error in every browser.** The certificate served for `www` covers only `earlylayers.xyz` (SAN: `DNS:earlylayers.xyz`; curl exits 60), and `http://www…` 308-redirects into that error. The fix is adding `www.earlylayers.xyz` to the Vercel project as a redirect to the apex, which is your change to make.

## 1.2 Old-design leftovers

**Found: none on the public site.** Every hit from the search, in `src/`, `public/`, config and `dist/`, is one of these:

| Hit | Where | Verdict |
|---|---|---|
| `/about` | `research/005…md` (Sources), `notes/2026-07-30.md` | **External** URLs (`odx.co.jp/company/about/`, `boj.or.jp/en/about/…`), not the old page. No internal `href="/about"` anywhere in `dist/`. |
| `/about`, `/about/` | `vercel.json` | The existing 301 → `/home/`. Keep. |
| `#subscribe`, `#standards` | `src/pages/index.astro:16` | The intentional shim that forwards old shared anchors (`/#subscribe` → `/subscribe/`, `/#standards` → `/home/`). Keep. |
| `hero-sub` | `home.astro`, `motion.css` | A redesign class name, not the old `.hero-sub`. |
| "Daily notes" | `notes/index.astro` | Current-design copy; see 1.8. |
| "Independent research desk" | **`README.md:3`** (repo only, not deployed) | Old tagline. Propose updating the README. |

Old `Base.astro` nav, `article-head`, `eyebrow`, `desk-strip`, `band-note`: 0 hits.

**Proposed fix (2.2):** update `README.md` line 3. There's nothing on the site to remove, and `/about` is already redirected.

## 1.3 Internal links

**Found: 0 broken, 0 missing anchors.** I checked 307 internal links (22 unique) across all 17 pages, resolving each against `dist/` and the `vercel.json` redirects, and checked every `#fragment` against the `id`s on its target page. Record 004's in-text link to `/notes/2026-08-02/` resolves.

**Proposed fix (2.3):** none needed.

## 1.4 External links in records and notes

20 unique links, fetched with a browser user agent and redirects followed.

| Status | Link | Where |
|---|---|---|
| 200 | boostry.co.jp/blog/st-market-fy2025j | R005 |
| 200 *(redirects)* | docs.ondo.finance/ondo-global-markets/disclaimer → `/ondo-stocks/important-notes` | R005 |
| 200 *(redirects)* | docs.ondo.finance/ondo-global-markets/trust-and-transparency → `/ondo-stocks/trust-and-transparency` | R005 |
| 200 | prtimes.jp/main/html/rd/p/000000025.000114522.html | R005 |
| 200 | sbidm.com/…capital-markets-services-licence… | R005 |
| 200 | sbidm.com/…partners-with-securitize… | R005 |
| 200 | startale.com/en/blog/sbi-fundraise | R004, R005 |
| 200 | startale.com/en/blog/strium-announcement | note 28 Jul, R005 |
| 200 | strium.org/blog/strium-announcement | R005 |
| 200 *(redirects)* | bis.org/publ/othp110.htm → `/publications/project-agora-shared-programmable-platform-…` | note 6 Aug |
| 200 | boj.or.jp/en/about/press/koen_2026/ko260303a.htm | note 30 Jul |
| **manual check required** | fsc.go.kr/no010101/86064 | note 11 Aug |
| **manual check required** | fsc.go.kr/no010101/86371 | note 11 Aug |
| 200 | odx.co.jp/company/about/ | R005 |
| 200 | odx.co.jp/en/company/ | note 2 Aug |
| 200 | sbigroup.co.jp/company/group/odx.html | R005 |
| 200 | sbigroup.co.jp/english/company/group/odx.html | note 2 Aug |
| 200 | sbigroup.co.jp/news/2026/0326_16202.html | R004 |
| 200 | sbigroup.co.jp/news/2026/0716_16489.html | note 4 Aug, R005 |
| **manual check required** (Cloudflare bot challenge, 403 to scripts) | theblock.co/post/409702/… | note 29 Jul |

On The Block: a real browser loaded it on 23 Sep ("South Korea's KB Kookmin Bank to launch cross-border payment service on JPMorgan's Kinexys"), redirecting to The Block's new URL scheme.

**No action proposed.** The three redirects resolve. Ondo renamed its docs section, so the cited pages now live under `ondo-stocks`. Rewriting those source URLs would change published record text, so I'd leave them.

## 1.5 Correction trail

The homepage says "Corrections are published in place and linked both ways."

| Pair | A → B | B → A | Detail |
|---|---|---|---|
| Record 004 ↔ Record 005 | ✅ | ✅ | Each has a correction notice linking the other (`corrected_by` / `supersedes`). The `/disclosure/` log also links both. |
| Record 004 ↔ note of 2 Aug (ODX) | ✅ R004 "Update, 2 August" links `/notes/2026-08-02/` | ❌ | The note says "Record 004" twice as plain text (lines 6 and 8). |
| Record 005 ↔ note of 4 Aug | ❌ | ❌ | R005's heading "Correction to our note of 4 August 2026" is plain text. The note never mentions R005, and its only record mention ("Record 004", line 10) is plain text. |

Other one-way links found:
- **Note of 4 Aug → Record 004:** plain text (covered by 2.4).
- `/disclosure/` links into both records and the 4 Aug note, but nothing links back from them. That's a log, not a correction pair, so I propose no change.

**Proposed fix (2.4), linking existing words only:**
1. Note of 4 Aug: append the dated correction block. The target anchor is `/research/005-announced-isnt-built/#correction-to-our-note-of-4-august-2026` (verified in `dist/`). See decision C on the URL in your template.
2. Note of 4 Aug: link "Record 004" (line 10) → `/research/004-sbi-distribution-thesis/`.
3. Note of 2 Aug: link "Record 004" → the record. It appears twice; I propose the **first occurrence only** (line 6).
4. Record 005: the phrase "our note of 4 August 2026" occurs only in the **section heading** (line 76), so the link goes inside that heading. Heading text and its anchor id stay the same.

After this, all three pairs link both ways.

## 1.6 Date consistency

**Found: no mismatches.**

| Note | Filename | Frontmatter | Note page | Notes index | RSS pubDate |
|---|---|---|---|---|---|
| 28 Jul | 2026-07-28 | 2026-07-28 | 28 July 2026 | 28 July 2026 | 28 Jul |
| 29 Jul | 2026-07-29 | 2026-07-29 | 29 July 2026 | 29 July 2026 | 29 Jul |
| **30 Jul** | 2026-07-30 | **2026-07-30** | **30 July 2026** | 30 July 2026 | 30 Jul |
| 2 Aug | 2026-08-02 | 2026-08-02 | 2 August 2026 | 2 August 2026 | 2 Aug |
| 4 Aug | 2026-08-04 | 2026-08-04 | 4 August 2026 | 4 August 2026 | 4 Aug |
| 6 Aug | 2026-08-06 | 2026-08-06 | 6 August 2026 | 6 August 2026 | 6 Aug |
| 11 Aug | 2026-08-11 | 2026-08-11 | 11 August 2026 | 11 August 2026 | 11 Aug |

The known issue (`2026-07-30` displaying as 1 August) is **already fixed on `main`**. PR #4 (`433937a`) changed its frontmatter from `2026-08-01` to `2026-07-30`, because it was first committed at 01:23 IST on 31 July (19:53 UTC on 30 July), before 1 August. If you saw 1 August, it was on a pre-PR-#4 deployment (see 1.1). One nuance for your decision: the other notes committed after midnight IST carry the IST date, and by that convention this one would be 31 July. Not fixing in this PR, as instructed.

## 1.7 Subscribe

**The form posts to `https://buttondown.com/api/emails/embed-subscribe/earlylayers`**, from `src/components/Subscribe.astro` (username in `src/lib/site.ts`, `BUTTONDOWN_USER`). That's the right newsletter as far as can be checked from outside: `buttondown.com/earlylayers` is titled "EarlyLayers • Buttondown", and Buttondown's own subscribe form on that page posts to the identical `/api/emails/embed-subscribe/earlylayers`. Please still confirm in Buttondown settings that the renamed account's username is `earlylayers`.

**Wording that implies automatic delivery** (exact strings):

| # | Text | File | Appears on |
|---|---|---|---|
| S1 | "Every ELRM record and daily note, sent when it publishes." | `src/pages/home.astro:141` | `/home/` |
| S2 | "Every ELRM record and daily note, sent by email when it publishes." | `src/pages/subscribe.astro:13` | `/subscribe/` |
| S3 | "New records and daily notes by email, as they publish." | `src/components/Subscribe.astro:12` | `/home/`, `/subscribe/` (form note) |
| S4 | meta description: "Subscribe to ELRM: every research record and daily note from EarlyLayers, sent by email when it publishes." | `src/pages/subscribe.astro:7` | `/subscribe/` `<meta>`, `og:`, `twitter:` |

**Proposed fix (2.5).** Replace the form note (S3) with your line: "New ELRM records and notes by email. No promotional mail, ever. Delivered by Buttondown; unsubscribe from any issue." S1, S2 and S4 each need a delivery-neutral rewrite; that's decision B.

## 1.8 Cadence claims

Site copy only. Published record and note text is listed separately.

| # | Text | File | Proposed (per 2.6) |
|---|---|---|---|
| C1 | "EarlyLayers reads the primary record — filings, disclosures, governance records, and Japanese- and Korean-language releases — **on the day it publishes**, and tests what onchain capital-market projects announce against what they have actually built." | `home.astro:72` | Remove the timing clause only: "…Korean-language releases — and tests what…" |
| C2 | "**One observation a day.** Not news — the thing in the document that hasn't been picked up yet. These accumulate into the ELRM research records." | `notes/index.astro:16` | "Short observations from the reading, published as they arise. Not news — …" (rest unchanged) |
| C3 | meta description: "The EarlyLayers reading log: **one observation a day** from the primary record on Asian onchain capital markets. …" | `notes/index.astro:10` | "The EarlyLayers reading log: short observations from the primary record on Asian onchain capital markets, published as they arise. …" |
| C4 | page title "**Daily notes** — EarlyLayers" | `notes/index.astro:9` | see decision A |
| C5 | label "EarlyLayers · **Daily notes**" | `notes/index.astro:14` | see decision A |
| C6 | note page title "{title} — EarlyLayers **daily note**" | `notes/[...id].astro:17` | see decision A |
| C7 | note page label "**Daily note** · {date}" (and the fallback title "Daily note") | `notes/[...id].astro:13,22`, `home.astro:125` | see decision A |
| C8 | RSS channel description "…ELRM research records and **daily notes**." | `rss.xml.js:25` | "…ELRM research records and notes." |

S1–S4 above also say "daily note(s)"; they're handled with 2.5.

**Inside published text (off-limits under the ground rules):** Record 001's **position** says "It is reading the source documents **on the day they appear**, in the language they appear in…" (`001-why-this-desk-exists.md:10`). That's a `position:` block, so it isn't in the 2.6 scope; see decision A. No other cadence claim appears in record or note text.

## 1.9 Duplicated disclaimer on the entry page

**Found.** `src/pages/index.astro` renders the disclaimer twice, back to back, inside `<p class="entry-legal">`:
- `<span class="legal-long">`: "EarlyLayers Research & Management is a research organisation. It does not manage client assets, offer investment advice, or accept discretionary mandates. Nothing published on this site is a recommendation to buy or sell any security or digital asset."
- `<span class="legal-short">`: "ELRM is a research organisation. Not investment advice. Nothing here is a recommendation to buy or sell any asset."

CSS shows one per breakpoint (long on desktop, short under 640px), but anything reading the text without CSS gets both in succession: reader mode, crawlers and search snippets, copy-paste.

**Proposed fix (2.7):** delete the short span and its CSS; keep the full version everywhere. Measured with the change applied:
- 390×844: page height 844px, so it still fits one screen.
- 1440×900: unchanged.

(At 375×667 the page already overflows today, 734px, rising to 789px. That size was never in the acceptance set; noted only.)

## 1.10 Feeds and metadata

- **`/rss.xml`: correct.** 10 items: records 001, 004 and 005, plus all 7 notes, with dates matching the table in 1.6. Unpublished records 002 and 003 are excluded.
- **`/sitemap-index.xml` → `sitemap-0.xml`: correct.** 16 URLs: `/`, `/home/`, `/research/` and its 3 records, `/notes/` and 7 notes, `/subscribe/`, `/disclosure/`. No removed or old-design pages; the 404 is excluded.
- **Icons and OG image: on-palette.** `og.png` (navy, official layer mark, violet base rule), `favicon.svg`, `favicon.ico` and `apple-touch-icon.png` were all regenerated from the official mark on 22 Sep.
- **`favicon.svg` is valid XML** and contains no comments, so the old `--` problem can't recur.
- **Per page:** every page has a canonical URL, except `404.html`, which is `noindex` by design. All 17 meta descriptions are page-specific (0 duplicates). `og:type` is `article` on all 3 records and 7 notes and `website` elsewhere. Records use their summary (R005: `position_short` + summary); notes use their first paragraph.
- **Minor:** note descriptions are cut at 200 characters mid-word.

**Proposed fix (2.8):** trim note descriptions at a word boundary and add "…". Nothing else is wrong.

## 1.11 Signatures

**One variant everywhere:** `— Pratyush, EarlyLayers · {d MMM yyyy}`, from the default in `src/components/PositionBlock.astro:4` (`signature = 'Pratyush, EarlyLayers'`, rendered on line 14).

| Rendered | Page |
|---|---|
| — Pratyush, EarlyLayers · 28 Jul 2026 | Record 001 |
| — Pratyush, EarlyLayers · 29 Jul 2026 | Record 004 |
| — Pratyush, EarlyLayers · 4 Aug 2026 | Record 005 |
| — Pratyush, EarlyLayers · 4 Aug 2026 | `/home/` (latest verdict) |

No signature appears in any record or note markdown.

**Proposed fix (2.9):** change that one default to `Pratyush Ranjan, EarlyLayers`, giving "— Pratyush Ranjan, EarlyLayers · 4 Aug 2026". The date format stays as it is; say if you want "4 August 2026".

## 1.12 Public-disclosure check

**No hits.** STRATA and Aladdin appear nowhere in `src/`, `public/`, `dist/`, config or `README.md`. The only forward-looking text is the home list entry "More to come — Further work is in development and will be announced when it is ready · Coming soon", which is within the allowed maximum.

---

## Decisions needed before Phase 2

**A. What happens to "Daily notes" as a name, and to Record 001's "on the day they appear"?**
- 2.6 gives a sentence replacement, but C4–C7 are labels and titles. I propose **"Notes"**: "Notes — EarlyLayers", "EarlyLayers · Notes", "{title} — EarlyLayers note", "Note · {date}".
- Record 001's position makes the strongest speed claim on the site, but it's a signed position, so under your rules it can only be addressed with a dated correction block. Leave it, or add a block?

**B. What should S1, S2 and S4 say?** Your 2.5 line fits the form note (S3). For the rest I propose:
- S1: "Every ELRM record and note, by email."
- S2: "ELRM records and notes, by email."
- S4: "Subscribe to ELRM: EarlyLayers research records and notes by email."

**C. The correction block's link.** Your 2.4 template links to `https://claude.ai/research/005-announced-isnt-built/#…`, which looks like a paste artifact. I'll use the site's own path, `/research/005-announced-isnt-built/#correction-to-our-note-of-4-august-2026`, unless you say otherwise. The block's date will be the commit date.

**D. The exact URL you saw the old `/notes` page on.** That would confirm the stale-deployment explanation in 1.1. Also: do you want `www.earlylayers.xyz` fixed (a Vercel domain setting you'd make) or left?

**Deferred per brief, not touched:** note dates (1.6, currently all consistent), the Korea note of 11 August, 1.12 (no hits).
