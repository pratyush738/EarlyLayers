# EarlyLayers

EarlyLayers — independent research on Asian onchain capital markets, published through ELRM. earlylayers.xyz

Astro static site. No database, no CMS, no build service to maintain.

## Run locally

    npm install
    npm run dev        # http://localhost:4321

## Publish a daily note

Create `src/content/notes/YYYY-MM-DD.md`:

    ---
    date: 2026-07-29
    title: "Short handle for the note"
    ---

    One observation. Two or three sentences.

Commit and push. Live in ~40 seconds.

## Publish a research record

Create `src/content/research/00N-slug.md`:

    ---
    record: 5
    title: "The record title"
    subject: "Entity or theme under examination"
    date: 2026-10-02
    status: research        # research → drafting → published
    sources: 14             # count of primary sources read
    summary: "One paragraph. Shows on the index."
    position: |             # omit entirely until you're ready to take a view
      Your thesis, first person.

      Blank line separates paragraphs.
    ---

    Findings body in markdown. Desk voice ("we"). Every claim traceable.

**The `status` field controls publication.** `research` and `drafting` records
stay in the source only: no public lists, individual pages, sitemap entries or
RSS items. Set `status: published` and add a
`position:` and the record goes live with its own URL.

That's deliberate: you can't accidentally publish a record without a position,
and you can't publish a position before the findings exist.

## Update or correct a publication

Keep `date` as the original publication date. Add a dated revision to either a
note or research record; use the date the change was made, not the date of the
underlying event. Preserve the original text when correcting it.

    revisions:
      - date: 2026-10-29
        kind: Correction   # Update, Correction or Revision
        text: >-
          Explain what changed and link to the [supporting record](/research/005-announced-isnt-built/).

Revisions appear above the original text and in RSS. The latest revision sets
the visible Updated date and article modified metadata; it does not change the
RSS publication date or item URL. Record corrections also belong in the
disclosure log. If a correction is published in one record before its notice is
added to another, log those as separate events.

## Deploy

Pushed to GitHub → Vercel auto-deploys on every commit to main.
