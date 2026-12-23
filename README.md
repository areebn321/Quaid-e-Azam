# Jinnah Legacy

An editorial digital historical museum exploring the life, leadership, speeches, principles, and enduring legacy of Quaid-e-Azam Muhammad Ali Jinnah.

The site pairs a concise homepage and self-paced guided journey with dedicated biography, timeline, movement, speech, quotation, gallery, people, places, document, and source destinations. The previous long-form archive is preserved at `/archive` with its section anchors.

## Technology

- Next.js 16 App Router and React 19
- Historical timeline, gallery, and archive data in `src/data/`
- Static archival imagery and accessible event exploration; decorative WebGL scenes were removed
- Playwright, axe-core, and Lighthouse for local browser and accessibility checks

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — curated discovery homepage
- `/journey` — six self-paced chapters, with chapter links and progress
- `/biography` — biographical overview
- `/timeline` — accessible chronology with year selection and deep links
- `/movement` — political milestones and context
- `/speeches` — speech records with excerpt/summary labels
- `/quotations` — preserved quotation records and citations
- `/gallery` — contextual photographs and accessible lightbox
- `/people` — family and associates
- `/places` — Wazir Mansion and Mazar-e-Quaid records
- `/documents` and `/sources` — institutions and research notes
- `/archive` — preserved full-length archive and legacy section anchors

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run test:e2e` | Run Playwright browser and axe checks against a production build |
| `npm run audit:lighthouse -- http://127.0.0.1:3100 --view` | Run Lighthouse against the local production server |
| `npx playwright install chromium` | Install Playwright's Chromium browser |

Playwright starts the production server on port 3100. Its tests cover the five requested viewport sizes, core routes, search queries, timeline selection and history, gallery keyboard behavior, reduced motion, quiz feedback, legacy hash redirects, and automated WCAG checks. Screenshots are written to `artifacts/screenshots/`.

## Content and source notes

Timeline records live in `src/data/timeline.js`; gallery records and rights notes live in `src/data/gallery.js`; journey, speech, and quotation records live in `src/data/journey.js`; `src/data/search.js` builds the item-level search index from those records.

Quotation records retain the citations from the previous archive and are labeled as not independently reverified. Check quotations, historical claims, image provenance, and reuse rights against their original institutional records before publication or redistribution. The site currently presents English content; no global Urdu/RTL switch is provided until verified translations and complete interface strings are available.

## Engagement events

`src/lib/analytics.js` exposes allowlisted `jinnah:analytics` browser events for journey, timeline, search, gallery, speech, source, and quiz actions. It does not transmit data or activate a third-party provider. An approved provider can subscribe to this event and map the allowlisted properties; search text and personal information are not included. Configure and review any provider separately before enabling network collection.

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the public deployment origin for metadata, canonical URLs, sitemap, and robots output:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## Deployment

Build and serve with `npm run build` and `npm run start`. This implementation does not deploy or push changes.
