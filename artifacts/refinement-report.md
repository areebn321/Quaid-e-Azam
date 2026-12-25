# Jinnah Legacy refinement review

The original live snapshot records the site before refinement. A later check of the [public homepage](https://quaideazam.vercel.app/) found the corrected canonical and title. The latest selected navigation state was tested on the local production build. I made no push, deployment or remote configuration change.

## What changed

| Area | Public site at review | Local production build |
| --- | --- | --- |
| Search engines and sharing | 13 localhost canonicals, no page-specific Open Graph URLs, a homepage titled “Home” and a localhost sitemap | 13 distinct branded titles with HTTPS canonicals, descriptions, page-specific Open Graph URLs, social images, robots rules and a 13-entry sitemap |
| Archive | The full illustrated history opened with a second hero | Search, four suggestions, nine direct collection links, the Pakistan Movement and a jump to the illustrated history |
| Portraits | Fatima Jinnah’s face and part of Liaquat Ali Khan’s head fell outside their frames | Complete portraits on the gallery and people pages, with image-specific proportions and captions |
| Journey | Biography repeated the introductory text | Six questions, short chapters, six different photographs and direct references. The optional quiz gives four explanations and four onward links |
| Biography | Reused journey paragraphs | Six separate chapters trace the school register, legal career, family events, constitutional proposals, cabinet and final year |
| Navigation | Combined People and Places link and three records with the same political leadership ID | Separate footer links and eight mobile collection shortcuts. The current page is selected across the site. The 1913 link still works. 1916 and 1947 have distinct anchors |
| Measurement | No browser analytics provider identified in the inspected page loads | Local event hooks distinguish visits, chapter exposure, results opened, source interactions and quiz completion |

Compare [the live route inventory](refinement-live.json) and [the local metadata and internal link inventory](refinement-build.json). The raw local canonical for the root may omit the final slash. The test compares parsed absolute URLs.

## Before and after

The left column shows the public deployment. The right column shows a local production build. Desktop comparisons use the same 1440 × 900 viewport. Select a photograph to open the full screenshot.

| Before | After |
| --- | --- |
| [![archive before](screenshots/live-audit/before-archive-viewport.png)](screenshots/live-audit/before-archive-viewport.png) | [![archive after](screenshots/live-audit/after-archive-1440x900.png)](screenshots/live-audit/after-archive-1440x900.png) |
| [![gallery before](screenshots/live-audit/before-gallery-viewport.png)](screenshots/live-audit/before-gallery-viewport.png) | [![gallery after](screenshots/live-audit/after-gallery-1440x900.png)](screenshots/live-audit/after-gallery-1440x900.png) |
| [![people before](screenshots/live-audit/before-people-viewport.png)](screenshots/live-audit/before-people-viewport.png) | [![people after](screenshots/live-audit/after-people-1440x900.png)](screenshots/live-audit/after-people-1440x900.png) |
| [![home before](screenshots/live-audit/before-home-1440x900.png)](screenshots/live-audit/before-home-1440x900.png) | [![home after](screenshots/live-audit/after-home-1440x900.png)](screenshots/live-audit/after-home-1440x900.png) |

Additional views include the [mobile archive](screenshots/live-audit/after-archive-390x844.png), [mobile Fatima Jinnah record](screenshots/live-audit/after-gallery-fatima-390x844.png), [tablet timeline](screenshots/live-audit/after-timeline-768x1024.png), [tablet homepage](screenshots/live-audit/after-home-768x1024.png) and [guided journey](screenshots/live-audit/after-journey-1440x900.png).

### Current navigation

The [desktop header](screenshots/live-audit/after-timeline-1440x900.png) uses a [sliding underline](screenshots/live-audit/navigation-slide.webm) that follows navigation and previews links on hover. It returns to the current page when the pointer leaves. Visitors who prefer reduced motion get instant selection. Subcollections highlight Archive as their parent. The [mobile menu](screenshots/live-audit/after-selected-gallery-menu-360x800.png) and footer identify the exact page, and the mobile wordmark shows its name with the menu closed. The selected journey chapter follows the reading position.

### Large-screen typography

Above 1100 CSS pixels the site scales navigation, reading text, buttons, archive links, captions and source notes with the viewport. The display headings keep their existing sizes. At 1920 × 1080, the measured primary navigation grew from 12px to 18.72px, reading text from 17px to 21.68px and primary buttons from 13px to 18px. The desktop sizes are capped at 19px, 22px and 18px respectively.

| 1920 × 1080 | Before | After |
| --- | --- | --- |
| Homepage | [Original sizes](screenshots/live-audit/type-before-home-1920x1080.png) | [Updated sizes](screenshots/live-audit/type-after-home-1920x1080.png) |
| Timeline | [Original sizes](screenshots/live-audit/type-before-timeline-1920x1080.png) | [Updated sizes](screenshots/live-audit/type-after-timeline-1920x1080.png) |
| Archive | [Original sizes](screenshots/live-audit/type-before-archive-1920x1080.png) | [Updated sizes](screenshots/live-audit/type-after-archive-1920x1080.png) |

## Collections and historical review

The homepage, guided journey, biography, timeline, Pakistan Movement, speeches, quotations, gallery, people, places, documents, sources and full archive all remain available. The archive retains the long narrative and legacy links. Its timeline, quotations, speeches, photographs, institutions and documents now use shared data. The site retains 13 events, three speech records, eleven quotation records, six historical document links, two people profiles, two Karachi place records, six original gallery records and four quiz questions. The [barrister portrait from around 1910](https://commons.wikimedia.org/wiki/File:Mohammad_Ali_Jinnah,_1910.jpg) brings the gallery to seven records.

- The [school register](https://www.smiu.edu.pk/pdf/Makers-of-Modern-Sindh-Feb-2020.pdf#page=21) distinguishes earlier Gujarati study from entry to the English branch in 1887. [Lincoln’s Inn](https://www.lincolnsinn.org.uk/wp-content/uploads/2020/05/Annual-Review-2017.pdf#page=120) records admission and qualification separately.
- The [National Assembly chronology](https://na.gov.pk/uploads/documents/1393237355_142.pdf#page=6) supports the March 1929 date. Its [August 1947 chronology](https://na.gov.pk/uploads/documents/1393237355_142.pdf#page=9) separates the Assembly election, transfer ceremony and oath. The [Muslim League chronology](https://nihcr.edu.pk/Downloads/Chronology.pdf) supports the discussion of the 1940 resolution and later proposal.
- The [Assembly transcript](https://na.gov.pk/en/content.php?id=74) uses the plural “places”. The quotation collection retains the earlier singular variant and flags it. The 14 August summary links to [the proceedings](https://na.gov.pk/uploads/documents/1434523887_782.pdf) and [Jinnah’s response](https://epwing.gov.pk/SiteImage/Misc/files/Coffee%20Table%20Quaid%20Book%20final.pdf#page=142). The [education message](https://www.pips.gov.pk/wp-content/uploads/2023/03/Syngenta-Policy-Dialogue-Report-New-Design-Final-AW-1.pdf#page=5) has a separate reference.
- The [government anthology](https://epwing.gov.pk/SiteImage/Misc/files/Coffee%20Table%20Quaid%20Book%20final.pdf#page=158) differs in the order of the motto on pages 158 and 162. The former citation to a September issue predates the October broadcast. The record identifies this conflict. Later collections and commemorative publications do not establish a verbatim transcript.
- The [Fatima Jinnah file record](https://en.wikipedia.org/wiki/File:Fatima_jinnah1.jpg) reports public-domain status in Pakistan. U.S. copyright status, the photographer and the date remain unresolved. The small original limits sharpness. The gallery cites each file and credits A.Savin’s 2020 Karachi photographs under the [Free Art License](https://artlibre.org/licence/lal/en/). File-page evidence does not constitute worldwide rights clearance.
- The public interface and passages remain English with left-to-right direction. Three earlier Urdu drafts remain in a separate unpublished data file. No verified Urdu translation set was available.

## Validation

The production build, lint and 32 Chromium regression tests passed. The [test suite](../tests/e2e/) includes routing, browser history, filter restoration, keyboard focus, mobile navigation, Escape, photograph controls, reduced motion, a timeline without WebGL, delayed imagery, search, quiz feedback and local engagement events.

| Check | Result |
| --- | --- |
| Route and fragment validation | 104 distinct internal links resolved, including destinations for 73 search records. No duplicate IDs detected. All 13 timeline years have source links. |
| Legacy navigation | All 14 legacy homepage fragments opened their archive sections. The six movement destinations cleared the fixed header. Back returned from the Lahore record to the previous journey position. |
| Search | 1929, Lahore Resolution, Fatima Jinnah, Fourteen Points, Education, 11 August 1947, Wazir Mansion, the “14 points” alias and a zero-result query passed. |
| Desktop and mobile layouts | All 13 routes checked at 2560 × 1440, 1920 × 1080, 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844 and 360 × 800. No page-width overflow, failed image decodes or hidden pointers detected in the tested controls. Each size included 54 rendered image elements across the routes. |
| Visual review | Desktop, tablet and phone screenshots exposed overlapping year labels and tablet hero text over the portrait. The adjusted layouts keep the controls clear. Portrait checks cover both people in both collections. |
| Accessibility | axe found zero violations under the selected WCAG 2.0, 2.1 and 2.2 A/AA rules on all 13 routes in both themes. Additional [mobile checks](refinement-mobile-axe.json) covered all 13 routes plus open navigation, search results, the photograph dialog and submitted quiz. |
| Console and resource checks | No browser console errors, page exceptions or unexpected request failures in the primary route sweep. |
| Engagement | Synthetic tests verified opening records, searching, selecting results, completing the journey and quiz, returning on a later day, and suppression under Global Privacy Control. Direct entry to chapter six alone did not trigger completion. |

The browser was Chromium on Windows. Responsive testing used emulated viewports, including an extra 390 × 844 touch context. Safari, Firefox, physical devices and manual screen-reader sessions were outside this run. Automated scans do not certify WCAG conformance. External archives may block automated requests or change their files. Item notes describe evidence and uncertainties, and the internal-link check does not guarantee external availability.

## Performance

Lighthouse 13.9.1 ran against production builds on localhost using Chromium 161 with simulated throttling. The homepage baseline is the existing pre-refinement local profile. The performance profiles and extra touch scans were taken before the final navigation and typography updates. The full browser suite and both theme scans cover that update. Desktop used 1350 × 940. The matched mobile comparison used 390 × 844 with device scale 1. The additional standard mobile runs used 412 × 823 with device scale 1.75. The live site supplied the screenshots and metadata baseline. The table links to individual JSON reports and shows first contentful paint (FCP), largest contentful paint (LCP), total blocking time (TBT) and cumulative layout shift (CLS).

| Page | Performance | Accessibility | Best practices | SEO | FCP ms | LCP ms | TBT ms | CLS | KiB transferred |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Home, desktop before](lighthouse-desktop.json) | 100 | 100 | 100 | 100 | 268 | 563 | 0 | 0 | 386.0 |
| [Home, mobile before](lighthouse-mobile.json) | 100 | 100 | 100 | 100 | 911 | 1286 | 66 | 0 | 356.2 |
| [Home, desktop after](refinement-desktop.json) | 100 | 100 | 100 | 100 | 249 | 349 | 0 | 0 | 397.0 |
| [Home, mobile after](refinement-matched-mobile.json) | 100 | 100 | 100 | 100 | 908 | 1283 | 52 | 0 | 365.0 |
| [Home, standard mobile](refinement-mobile.json) | 98 | 100 | 100 | 100 | 910 | 1660 | 165 | 0 | 382.1 |
| [Archive, mobile](refinement-archive-mobile.json) | 99 | 100 | 100 | 100 | 975 | 975 | 117 | 0 | 401.0 |
| [Journey, mobile](refinement-journey-mobile.json) | 98 | 100 | 100 | 100 | 913 | 2495 | 47 | 0 | 542.9 |
| [Gallery, mobile](refinement-gallery-mobile.json) | 98 | 100 | 100 | 100 | 915 | 2342 | 84 | 0 | 462.6 |

On matching profiles the homepage scored 100 for performance before and after. The two mobile LCP results differ by only 3 ms. The desktop sample recorded a lower LCP, but a single run cannot establish a lasting speed improvement. Transfer increased by about 11 KiB on desktop and 9 KiB on the matched mobile profile. The expanded search data is part of the shared client bundle. The standard mobile journey had the highest LCP at 2.50 seconds. The separate Lighthouse agentic browsing category scored 67 on both desktop runs because there is no llms.txt. No field or retention data was available.

To reproduce, serve the build on port 3100 and run the following commands with Chrome or Chromium available to Lighthouse. Append `--output=json --output-path=./artifacts/local-check.json` to keep a fresh profile.

```sh
npm run audit:lighthouse -- http://127.0.0.1:3100/ --preset=desktop
npm run audit:lighthouse -- http://127.0.0.1:3100/ --screenEmulation.width=390 --screenEmulation.height=844 --screenEmulation.deviceScaleFactor=1
npm run audit:lighthouse -- http://127.0.0.1:3100/journey
```

## Engagement and privacy

The live inspection recorded external hosts and possible analytics paths at page load. It observed no provider requests. This cannot rule out server-side platform metrics, consent-gated integrations or account-level analytics. There was no verified visitor dataset.

`jinnah:analytics` emits browser events only. Search success means a result was selected. Journey completion requires all six chapters to cross the reading area during the same mounted journey. A visit on a later UTC day in the same browser profile emits a local return signal using one date in storage. There is no visitor identifier. Clearing storage resets the signal. Privacy preferences suppress measurement. These signals cannot establish retention percentages or whether a person learned the material. See [configuration and event semantics](../README.md#engagement-events).

## Changed files

**Routes and styles**

- [`src/app/[collection]/page.js`](../src/app/%5Bcollection%5D/page.js)
- [`src/app/archive/ArchiveClient.jsx`](../src/app/archive/ArchiveClient.jsx)
- [`src/app/archive/page.js`](../src/app/archive/page.js)
- [`src/app/globals.css`](../src/app/globals.css)
- [`src/app/journey/page.js`](../src/app/journey/page.js)
- [`src/app/layout.js`](../src/app/layout.js)
- [`src/app/page.js`](../src/app/page.js)
- [`src/app/robots.js`](../src/app/robots.js)
- [`src/app/sitemap.js`](../src/app/sitemap.js)
- [`src/app/timeline/page.js`](../src/app/timeline/page.js)

**Components**

- [`src/components/GalleryExplorer.jsx`](../src/components/GalleryExplorer.jsx)
- [`src/components/JourneyNavigation.jsx`](../src/components/JourneyNavigation.jsx)
- [`src/components/SlidingIndicator.jsx`](../src/components/SlidingIndicator.jsx)
- [`src/components/KnowledgeCheck.jsx`](../src/components/KnowledgeCheck.jsx)
- [`src/components/TimelineExplorer.jsx`](../src/components/TimelineExplorer.jsx)
- [`src/components/layout/Footer.jsx`](../src/components/layout/Footer.jsx)
- [`src/components/layout/Header.jsx`](../src/components/layout/Header.jsx)
- [`src/components/layout/Providers.jsx`](../src/components/layout/Providers.jsx)
- [`src/components/layout/SearchOverlay.jsx`](../src/components/layout/SearchOverlay.jsx)
- [`src/components/ArchiveDirectory.jsx`](../src/components/ArchiveDirectory.jsx)
- [`src/components/useArchiveSearch.js`](../src/components/useArchiveSearch.js)

**Historical data, site configuration and engagement**

- [`src/data/gallery.js`](../src/data/gallery.js)
- [`src/data/journey.js`](../src/data/journey.js)
- [`src/data/search.js`](../src/data/search.js)
- [`src/data/timeline.js`](../src/data/timeline.js)
- [`src/lib/analytics.js`](../src/lib/analytics.js)
- [`src/data/biography.js`](../src/data/biography.js)
- [`src/data/collections.js`](../src/data/collections.js)
- [`src/data/research.js`](../src/data/research.js)
- [`src/data/urdu-drafts.js`](../src/data/urdu-drafts.js)
- [`src/lib/site.js`](../src/lib/site.js)

**Photograph, documentation and regression tests**

- [`README.md`](../README.md)
- [`tests/e2e/experience.spec.js`](../tests/e2e/experience.spec.js)
- [`public/images/jinnah-barrister-1910.jpg`](../public/images/jinnah-barrister-1910.jpg)
- [`tests/e2e/refinement.spec.js`](../tests/e2e/refinement.spec.js)

## Running and releasing

Use `npm ci` and `npm run dev` for local development. For validation, install Chromium with `npx playwright install chromium`, then run `npm run lint`, `npm run build` and `npm run test:e2e -- --workers=3`. The tests start a production server if none is running on port 3100. For manual review run `npm run start -- --hostname 127.0.0.1 --port 3100` and visit [the local build](http://127.0.0.1:3100/).

For an approved release, confirm the Vercel production domain. Leave `NEXT_PUBLIC_SITE_URL` unset for the existing domain or set it to the correct HTTPS origin before rebuilding. Publish through the existing Vercel project after approval and recheck each public canonical, `robots.txt`, `sitemap.xml`, social preview and legacy hash redirect. Index refreshes and sharing-service caches are outside this local validation.
