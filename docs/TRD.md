# Technical Requirements Document — Shafin® Portfolio

## Technology Stack

| Layer | Technology | Version / Notes |
|-------|------------|-----------------|
| Framework | **Next.js** | 15.1.3 (Pages Router) |
| React | **React** | 19.0.0 |
| Animation | **Framer Motion** | 11.15.0 |
| Icons | **Lucide React** | 1.28.0 (inline SVGs) |
| Fonts | **next/font** | self‑hosted Inter & Fraunces (no runtime Google Fonts request) |
| Styling | **CSS** | Single file `styles/globals.css` (CSS variables) |
| Build | **Babel + SWC / webpack** | Next.js defaults |
| Type‑checking | **jsconfig.json** | baseUrl + path alias `@/*` |
| Linting / Formatting | Not configured in repo | (eslint/prettier absent) |
| Testing | None detected | (no `__tests__` or test files outside node_modules) |
| Dev Tools | Playwright | 1.62.1 (E2E) |
| Asset Hosting | Vercel (or similar) | production build output |
| Runtime Data | **Static JSON** | `components/data.js` (exported objects) |

## Frontend Architecture

* Next.js Pages Router (`pages/`).
* Layout shell: `components/Layout.jsx` → `CustomCursor` → skip link → `NavBar` → `<main id="main">` → `Footer`.
* All pages import `Seo` from `components/Seo.jsx` and set meta per route.
* Common UI components are in `components/` (hero, section heading, reveal, page hero, project visual, selected works, etc.).
* Content is sourced exclusively from `components/data.js`:
  - `site` – global information (name, tagline, email, location, availability, socials, legal name, established).
  - `hero` – hero identity, meta line, status label, animated words, tagline, primary/secondary CTAs, scroll label.
  - `projects` – array of project objects (id, title, category, year, description, art gradient, optional external link + image).
  - `principles` – array of principle objects.
  - `services` – array of service/skill objects.
  - `tools` – array of tool objects for the marquee.
  - `liveByProof` – array of video objects (posterSrc, videoSrc, caption).
  - `faq` – array of Q&A objects.
  - `about` – intro array, stats, credentials, sscShowcase, topShowcase.
  - `interests` – array of interest objects.
  - `meta` – SEO objects per page (title, description, keywords).

## Backend Architecture

* **No backend** – the application is entirely static front‑end with client‑side routing.
* No API routes, no server‑side rendering beyond Next.js HTML generation, no serverless functions, no database.
* The contact form does not post to an endpoint; on submit it reveals a `mailto:` link populated with the form values.
* The only “server” artifact is the Next.js dev server (`next dev`) and production server (`next start`).

## Application Architecture

1. **Layout Shell** – provides consistent header, custom cursor, skip link, and footer.
2. **Page Composition** – each page imports the layout via `_app.jsx` and assembles sections.
3. **Section Components** – reusable UI primitives (`Reveal`, `SectionHeading`, `PageHero`, `Stats`, `Principles`, `Services`, `ClientsMarquee`, `SelectedWorks`, `Credentials`, `Interests`, `FAQ`, `CTA`, `ContactForm`, `ResultModal`, `InteractiveStat`, `LiveByProof`, `CustomCursor`).
4. **Data Flow** – components read data imports directly from `data.js`. No state‑management library; local React state (`useState`, `useReducer`, `useRef`, `useMotionValue`) handles UI interactions (nav scroll, mobile menu open, form submit, video showcase drag, modal open, bubble animation).
5. **Styling Flow** – all visual tokens are defined as CSS variables in `:root` inside `globals.css`. Component styles reference these variables (e.g., `var(--gold)`, `var(--ink-soft)`). Media queries at the bottom of the file adapt layout for ≤900px and ≤560px.
6. **Motion Flow** – components use Framer Motion via the `motion` component, `useReducedMotion` hook, and `AnimatePresence` where needed. All animations check `reduce` to fall back to instant or disabled motion.

## Folder Structure

```
D:\Shafin's Porfolio
├─ components/
│  ├─ Layout.jsx
│  ├─ NavBar.jsx
│  ├─ Footer.jsx
│  ├─ CustomCursor.jsx
│  ├─ Reveal.jsx
│  ├─ Seo.jsx
│  ├─ PageHero.jsx
│  ├─ SectionHeading.jsx
│  ├─ Hero.jsx
│  ├─ HomeAbout.jsx
│  ├─ Stats.jsx
│  ├─ InteractiveStat.jsx
│  ├─ ResultModal.jsx
│  ├─ Principles.jsx
│  ├─ Services.jsx
│  ├─ ClientsMarquee.jsx
│  ├─ SelectedWorks.jsx
│  ├─ ProjectVisual.jsx
│  ├─ Credentials.jsx
│  ├─ Interests.jsx
│  ├─ FAQ.jsx
│  ├─ CTA.jsx
│  ├─ ContactForm.jsx
│  └─ data.js
├─ pages/
│  ├─ _app.jsx
│  ├─ _document.jsx
│  ├─ index.jsx
│  ├─ projects.jsx
│  ├─ about.jsx
│  ├─ get-started.jsx
│  ├─ privacy-policy.jsx
│  ├─ terms-conditions.jsx
│  └─ 404.jsx
├─ public/
│  ├─ favicon.svg
│  ├─ images/ (hero‑portrait, ink‑splatter, bookflow‑cover, ssc‑2026‑result, top3‑award, live‑by/* posters, live‑by/* videos)
│  └─ videos/ (live‑by/* mp4)
├─ styles/
│  └─ globals.css
├─ .gitignore
├─ jsconfig.json
├─ next.config.js
├─ package.json
├─ package-lock.json
├─ README.md
├─ WEBSITE_UI_UX_OVERVIEW.md
└─ (dev‑only files: server.log, screenshot.js, verify‑mask.js, invert‑splatter.js)
```

## Component Architecture

### Layout

* `Layout.jsx` composes `CustomCursor`, skip link (`a.skip-link`), `NavBar`, `<main id="main">`, and `Footer`.

### Navigation

* `NavBar.jsx` – fixed header with logo, primary links, CTA, scrolled glassmorphism (`background: rgba(...); backdrop-filter: blur(14px)`), and hamburger → full‑screen mobile drawer (`AnimatePresence`).
* Mobile menu locks body scroll when open and restores on close.

### Footer

* `Footer.jsx` – three‑column grid (brand, Explore links, Contact links) with social icons, legal links, and watermark.

### Hero

* `Hero.jsx` – animated ink‑splatter background (`mix-blend-mode: multiply`), grid mask, hero portrait with custom mask‑image, animated meta line, word‑by‑word reveal (`whileInView` style), tagline, dual CTAs, and vertical scroll indicator.

### Page Hero

* `PageHero.jsx` – reused sub‑page header with serif label, large title, intro paragraph, and a divider rule.

### Section Heading

* `SectionHeading.jsx` – index number (serif), uppercase title with serif‑italic emphasis, optional subtitle.

### Reveal

* `Reveal.jsx` – scroll‑triggered fade + slide up (`whileInView`, `viewport={{once:true, margin:"-80px"}}`).

### Stats & InteractiveStat

* `Stats.jsx` – grid of stat cards; if a card has a `showcaseKey`, it renders `InteractiveStat`; otherwise a plain stat.
* `InteractiveStat.jsx` – hover/focus triggers sequential floating bubbles (one‑at‑a‑time animation); click/tap/Enter/Space opens `ResultModal` (full‑screen backdrop with grow‑from‑card animation). Reduced motion disables bubbles.

### Live By Proof

* `LiveByProof.jsx` – horizontal scrollable track (`overflow-x: auto`) with snap‑align cards.
* Drag detection distinguishes click vs drag; arrow buttons scroll by fixed step; keyboard arrows work.
* One video plays at a time (paused when another starts); fullscreen detection removes custom cursor.
* Overscroll resistance and iOS‑style exponential momentum.
* Poster/video error fallback to poster or empty state.

### Project Card & Project Visual

* `SelectedWorks.jsx` maps `projects` array; external projects link via `<a>` to `project.href`; non‑external link via `next/link` to `/get-started`.
* `ProjectVisual.jsx` renders `project.image` if present; otherwise renders a data‑driven gradient (`linear-gradient(135deg, ${art.from} 0%, ${art.to} 100%)`), large serif glyph, SVG noise filter (`feTurbulence`), scanline overlay, and category tag.

### Credentials, Services, Interests, Principles

* Simple card grids with hover lift (`transform: translateY(-6px)`) and border/background changes.
* Services rows include a title that slides on hover and a rotating circular arrow button.

### Contact Form

* `ContactForm.jsx` – controlled form fields (`name`, `email`, `budget`, `message`) with native validation.
* On submit, sets `sent: true` and renders a confirmation with a `mailto:` link using the entered values.

### Result Modal

* `ResultModal.jsx` – backdrop with blur, modal that grows from the card’s position (`initial` transform based on `cardRect`), focus trap, Escape to close, backdrop click closes (image click does not), body scroll lock.

### Custom Cursor

* `CustomCursor.jsx` – gold dot (instant follow) and trailing ring (spring physics). Disabled when `reduce` is true or pointer is coarse. Adds `custom-cursor` class to `document.documentElement` for styling in `globals.css`.

### FAQ

* `FAQ.jsx` – accordion list; each item toggles open/closed state; height animated via `AnimatePresence`.

### CTA

* `CTA.jsx` – centered section with large serif‑emphasis title, gold + outline buttons, and radial gold glow background.

## API Architecture

* None – no API routes, no server‑side data fetching.
* All data is imported statically at build time from `data.js`.
* External links (e.g., BookFlow, socials) are regular `<a href>` with `target="_blank" rel="noreferrer"` where appropriate.

## Authentication / Authorization

* None – site is fully public. No login, roles, or protected routes.

## Database Technology

* None – runtime database absent.
* Content is stored as JavaScript objects in `components/data.js`. These objects could be considered a “schema” of static JSON.

## External Services

* None integrated.
* Placeholder social URLs in `data.js` point to generic domains (`instagram.com`, `x.com`, `dribbble.com`, `linkedin.com`).
* External project link (`BookFlow`) points to `https://smartbookflow.vercel.app`.

## State Management

* Local React state:
  - NavBar: `scrolled` (window scrollY), `open` (mobile menu).
  - Hero: none (pure animation).
  - LiveByProof: drag state (`isDownRef`, `startXRef`, `startScrollLeftRef`, `startTimeRef`, `velocitySamplesRef`, `didDragRef`, `maxMovedRef`, `overscrollRef`, `momentumRafRef`), scroll position, active card index, left/right arrow disabled states, playing video reference and ID.
  - InteractiveStat: `isHovered`, `isModalOpen`, `activeBubbleIndex`, `cardRef`, `replayIntervalRef`, `timeoutsRef`, `isAnimatingRef`, `lastAnimationTimeRef`.
  - ResultModal: handled by parent via `isModalOpen`.
  - ContactForm: `sent`, `form` object.
  - FAQ: `open` index.
* No global state library (Redux, Context, Zustand, etc.).

## Data Flow

* Build time: `next` bundles all imported JS/CSS; `data.js` is tree‑shaked into the client bundle.
* Runtime: components read the imported objects directly; UI state is derived from user interactions (scroll, drag, clicks, form input).
* No data fetching after initial load; all content is present in the initial HTML/JS payload.

## Error Handling

* Client‑side only: form uses browser validation; video cards handle poster/video errors; missing images fall back to alt text or placeholder.
* No global error boundaries or error pages beyond Next.js 404.

## Validation

* Form fields use HTML5 validation (`required`, `type="email"`).
* No custom validation beyond that.

## Security Architecture

* No authentication or authorization to bypass.
* No user‑generated content is stored or reflected without escaping (all content is static strings from `data.js`).
* External links use `rel="noreferrer"` where opened in new tab.
* No injection vectors: all dynamic content is either trusted strings from `data.js` or user‑input that is immediately placed into a `mailto:` link (no rendering of raw user input in the DOM).

## Environment Variables

* None used in the codebase.
* Next.js supports `.env.local` etc., but the project does not reference `process.env`.

## Deployment

* Build: `npm run build` produces an optimized `.next` output.
* Start: `npm run start` serves the optimized build via Next.js server.
* Commonly deployed to Vercel (Next.js‑first) or any Node.js host capable of serving a Next.js production build.
* No build‑time env vars are required.

## Build Process

* `next dev` – fast‑refresh development server.
* `next build` – production build (bundling, minification, tree‑shaking, static optimization).
* `next start` – production server.
* No custom webpack/Babel configuration visible.

## Testing

* No unit or integration tests present in the source tree.
* Playwright is installed (`devDependencies`) suggesting E2E tests may exist elsewhere (not in repo).

## Performance Considerations

* Fonts are self‑hosted via `next/font` eliminating external Google Fonts requests.
* Images are optimized via Next.js `Image` component (`priority`, `sizes`, `lazy` loading where appropriate).
* The contact form and legal pages are lightweight.
* The largest assets are hero portrait, ink splatter, and live‑by‑proof videos (served from `public/`).
* No code‑splitting beyond Next.js page boundaries.

## Scalability Considerations

* Adding more projects, services, tools, FAQ items, or live‑by‑proof videos increases the initial JS payload linearly.
* The site is intended as a portfolio; expected scale is modest (dozens of items max).
* Should the data grow substantially, consider lazy‑loading sections or moving to a CMS.

## Known Technical Debt

* No linting/formatter configuration – code style relies on manual consistency.
* No automated tests (unit, integration, E2E) present in repo.
* The contact form remains a front‑end demo; a backend or third‑party service is needed for production mail delivery.
* Social URLs in `data.js` are placeholder links.
* Some animation timings are hard‑coded; extracting them to CSS variables or JS constants could improve maintainability.
* The `CustomCursor` adds a global class to `document.documentElement`; ensure no other styles depend on its presence/absence.

## Known Architectural Risks

* Tight coupling between UI components and `data.js` – any change to the data shape requires component updates.
* No abstraction for fetching remote data; introducing a backend would require refactoring data‑fetching logic.
* Reliance on `next/Image` for optimization; if images are moved out of `public/` the loader must be updated.
* Use of CSS variables for theming is sound, but adding new tokens requires updating both `globals.css` and any component that uses the new token directly (currently all component styles use the variables).