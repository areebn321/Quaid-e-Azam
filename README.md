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
- `/journey` — six self-paced chapters, photographs, source links and an optional four-question quiz
- `/biography` — six detailed chapters with research references
- `/timeline` — accessible chronology with year selection and deep links
- `/movement` — political milestones and context
- `/speeches` — speech records with excerpt/summary labels
- `/quotations` — preserved quotation records and citations
- `/gallery` — contextual photographs and accessible lightbox
- `/people` — family and associates
- `/places` — Wazir Mansion and Mazar-e-Quaid records
- `/documents` and `/sources` — institutions and research notes
- `/archive` — searchable collection directory followed by the full illustrated archive and its original section anchors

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

Playwright starts the production server on port 3100. Its tests cover the five requested viewport sizes, all primary routes, search queries, metadata and sitemap output, unique item anchors, timeline selection and history, gallery keyboard behavior and portrait loading, reduced motion, journey quiz feedback, legacy hash redirects, and automated WCAG checks. Screenshots are written to `artifacts/screenshots/live-audit/`.

## Content and source notes

The timeline, biography, photographs, research directories, speeches, quotations and guided journey have data modules in `src/data/`. The full archive shares the speech, quotation, document, institution, timeline and photograph records. `src/data/search.js` builds a single search index for the header and the archive directory.

The [Assembly address](https://na.gov.pk/en/content.php?id=74) uses “places” where the earlier quotation reads “place”. The speeches page reproduces the transcript and the quotations page flags the variant. Other records distinguish summaries, later compilations and uncertain wording. The [Fatima Jinnah file record](https://en.wikipedia.org/wiki/File:Fatima_jinnah1.jpg) reports public-domain status in Pakistan. U.S. status remains unresolved.

The current site uses English and left-to-right text. The three earlier Urdu drafts are retained separately in `src/data/urdu-drafts.js` for review. They are unverified and excluded from the public interface. If verified translations are added, include translator and source details, use `lang="ur" dir="rtl"` on the translated passage, and preserve English quotations in their own language and direction.

## Engagement events

`src/lib/analytics.js` emits allowlisted `jinnah:analytics` browser events. No provider, network transport or visitor database is enabled. For a local check, subscribe in the browser console and use the search or journey.

```js
window.addEventListener("jinnah:analytics", ({ detail }) => console.log(detail))
```

- `journey_start` marks opening the journey. `chapter_open` marks each distinct chapter reaching the reading area. `journey_complete` requires all six during one mounted journey. It indicates exposure, not proof of learning.
- `search_submit` records a count once per edited query on submission or selection. `search_zero_result` marks a submitted search with no results. `search_success` marks selecting a result. Counts reflect displayed results, capped at 12. No search terms are recorded.
- `archive_open` records a known collection, `timeline_select` records the year, and `gallery_open`, `speech_open` and `source_open` identify records. `quiz_complete` includes the question count only.
- `return_visit` marks a visit on a later UTC day in the same browser profile. Only the latest day is kept locally in `jinnah:last-visit-day`. No date, identifier, fingerprint or search text is sent. Clearing storage resets this signal. Blocked storage disables it. Global Privacy Control and Do Not Track suppress all events and visit storage.

For any approved future integration, subscribe once to the browser event in a client component, forward only the approved event and properties after consent checks, and remove the listener on unmount. Review provider defaults for automatic page URLs, search data or personal identifiers. The local events alone cannot establish visitor retention rates.

## Environment

The production origin defaults to `https://quaideazam.vercel.app`. A public HTTPS origin can be configured at build time with `NEXT_PUBLIC_SITE_URL`. Blank values, HTTP and loopback hosts fall back to the production origin. Use `EXPECTED_SITE_ORIGIN` for test assertions when verifying an alternative domain.

## Deployment

Build and serve with `npm run build` and `npm run start`. This implementation does not deploy or push changes.
