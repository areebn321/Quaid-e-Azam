# Jinnah Legacy

An immersive digital historical archive exploring the life, leadership, speeches, principles, and enduring legacy of Quaid-e-Azam Muhammad Ali Jinnah.

Built with Next.js, React, and Three.js, the experience combines curated historical content with interactive timelines, 3D museum scenes, archival imagery, smooth navigation, and a responsive editorial design.

## Highlights

- Immersive introduction and cinematic presentation
- English and Urdu language support
- Interactive biography and historical timeline
- Pakistan Movement overview and historical context
- Curated speeches, quotations, and source links
- Three-dimensional museum-inspired scenes
- Historical photograph and place gallery with lightbox
- Historical places, associates, and archive references
- Search with keyboard shortcut (`Ctrl/Cmd + K`)
- Light and dark themes
- Smooth scrolling and reveal animations
- Responsive navigation and mobile menu
- Scroll progress and share/copy interactions
- SEO metadata, sitemap, and robots configuration

## Technology

| Technology | Purpose |
| --- | --- |
| [Next.js 16](https://nextjs.org/) | Application framework and App Router |
| [React 19](https://react.dev/) | User interface |
| [Three.js](https://threejs.org/) | 3D rendering |
| [React Three Fiber](https://r3f.docs.pmnd.rs/) | React integration for Three.js |
| [React Three Drei](https://github.com/pmndrs/drei) | Reusable Three.js helpers |
| [Framer Motion](https://motion.dev/) | Interface motion |
| [GSAP](https://gsap.com/) | Animation timelines |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scrolling |
| [next-themes](https://github.com/pacocoursey/next-themes) | Theme persistence |
| [Lucide React](https://lucide.dev/) | Interface icons |
| [Tailwind CSS](https://tailwindcss.com/) | Styling support and Turbopack integration |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm, pnpm, Yarn, or Bun

### Installation

```bash
git clone https://github.com/areebn321/Quaid-e-Azam.git
cd Quaid-e-Azam
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The development server supports hot reloading. Changes under `src/` are reflected immediately.

### Production

```bash
npm run build
npm start
```

The production build is generated in `.next/`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm install` | Install dependencies and run `patch-package` |

## Environment Variables

Create a `.env.local` file when the published URL differs from `http://localhost:3000`:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

This value is used as the metadata base URL and for sitemap and robots output.

## Project Structure

```text
src/
  app/
    layout.js       # Root layout, fonts, metadata, providers
    page.js         # Main historical archive experience
    robots.js       # Robots.txt configuration
    sitemap.js      # Sitemap configuration
  components/
    animations/     # Reveal, smooth scroll, progress, and cinematic effects
    layout/         # Header, footer, search, language, theme, and providers
    three/          # Three.js scenes and canvas components
    ui/             # Shared UI components
  data/
    gallery.js      # Gallery records and source/licensing metadata
    search.js       # Search index
    timeline.js     # Historical timeline data
public/
  images/           # Portraits, photographs, memorials, and archive assets
  favicon-jinnah.png
```

## Content and Navigation

The primary experience is rendered from `src/app/page.js`. Navigation uses section anchors rather than separate application routes:

- `#home`
- `#introduction`
- `#biography`
- `#timeline`
- `#movement`
- `#speeches`
- `#quotes`
- `#vision`
- `#gallery`
- `#places`
- `#archives`
- `#family`
- `#legacy`
- `#sources`

Content collections are separated into reusable data modules:

- `src/data/timeline.js` for chronological events
- `src/data/gallery.js` for gallery items and source details
- `src/data/search.js` for in-page search entries

When updating historical content, include clear dates and link to a reliable public or institutional source where possible.

## Assets and Attribution

Historical and modern photographs are stored in `public/images/`. Gallery records contain source URLs and available licensing notes. Image reuse rights should be verified against the original source before redistribution or commercial use.

Not all historical image licenses have the same terms. Do not assume that an image is public domain solely because it appears in this repository.

## Accessibility and Interaction

The interface includes:

- Semantic page structure and accessible navigation labels
- Keyboard support for search and menus
- Visible focus styles
- Reduced-motion-aware animation layers
- Responsive layouts for desktop and mobile
- Image alternative text and lightbox controls

For further improvements, test with keyboard-only navigation, a screen reader, and browser zoom at 200% or higher.

## Deployment

### Vercel

The project can be deployed directly to Vercel:

1. Import the GitHub repository into Vercel.
2. Add `NEXT_PUBLIC_SITE_URL` if a custom domain is used.
3. Use the standard Next.js build settings.
4. Deploy the project.

### Other Platforms

For a Node-compatible host:

```bash
npm run build
npm start
```

Configure the host to preserve `NEXT_PUBLIC_SITE_URL` at build time and serve Node.js traffic to the Next.js process.

## Contributing

Contributions are welcome. Before submitting a change:

1. Create a focused branch.
2. Preserve existing section IDs and search anchors.
3. Keep historical claims dated and sourced.
4. Verify that mobile and desktop layouts remain usable.
5. Run lint and production build checks.

```bash
npm run lint
npm run build
```

## Repository

- GitHub: [areebn321/Quaid-e-Azam](https://github.com/areebn321/Quaid-e-Azam)
