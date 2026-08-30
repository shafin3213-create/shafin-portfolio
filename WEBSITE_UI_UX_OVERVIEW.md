# SHAFIN® Portfolio — Complete UI/UX Overview

*For AI-assisted development & future reference*

---

## 1. PROJECT IDENTITY

| Property | Value |
|----------|-------|
| **Name** | SHAFIN® — "Digital Creator \| Tech & E-Commerce Strategist \| Student" |
| **Persona** | Shafin (SHA FiN) — top-performing student (SSC 2026) from Tangail, Dhaka, Bangladesh |
| **Tagline** | "Discipline and curiosity in equal measure" |
| **Email** | hello@shafin.design |
| **Availability** | Open to projects & collaborations, worldwide |
| **Established** | 2026 |

---

## 2. DESIGN SYSTEM (tokens at `styles/globals.css:7-25`)

### Color Palette
```css
--paper:        #faf9f6     /* warm ivory background */
--surface:      #ffffff     /* card/white surfaces */
--ink:          #0c0c0c     /* primary text (near-black) */
--ink-soft:     #4c4c47     /* secondary text */
--ink-faint:    #8d8d86     /* muted / meta text */
--line:         #e7e4dc     /* subtle borders/dividers */
--line-strong:  #d8d4c9     /* stronger borders */
--gold:         #e8a317     /* primary accent (CTAs, highlights) */
--gold-soft:    #f3d28f     /* lighter gold */
--gold-deep:    #c47f0e     /* hover/active gold */
```

### Typography
- **Sans (UI/Body)**: **Inter** — `var(--font-inter)` — system fallback
- **Serif (Display/Accent)**: **Fraunces** — `var(--font-fraunces)` — editorial, italic used for emphasis
- **Base size**: 1.0625rem (17px), line-height 1.6
- **Scale**: Fluid `clamp()` for responsive headings

### Spacing & Layout
- **Container max-width**: 1240px (`--container`)
- **Section padding**: `clamp(4.5rem, 9vw, 8rem)` (`--section-pad`)
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease`) — custom springy ease-out

### Shadows
- `--shadow-sm`: 0 1px 2px rgba(12,12,12,0.05)
- `--shadow-md`: 0 20px 50px -20px rgba(12,12,12,0.25)

### Reduced Motion
Respects `prefers-reduced-motion: reduce` — disables all animations, scroll-behavior, marquee.

---

## 3. ARCHITECTURE & TECH STACK

| Layer | Technology |
|-------|------------|
| Framework | **Next.js 15** (Pages Router) |
| React | **19** |
| Animation | **Framer Motion 11** |
| Icons | **Lucide React** (inline SVGs in components) |
| Fonts | **next/font** — self-hosted Inter + Fraunces (no runtime Google Fonts requests) |
| Styling | Single **CSS file** (`styles/globals.css`) with CSS variables |
| Content | Centralized **`components/data.js`** — ALL copy, projects, skills, FAQs live here |

---

## 4. SITE MAP (6 routes + 404)

```
├── /                          # Home — hero → about → principles → skills → tools → projects → credentials → interests → CTA
├── /projects                  # Full projects grid + FAQ + CTA
├── /about                     # Intro + stats + principles + skills + credentials + FAQ + CTA
├── /get-started               # Contact form + contact info + FAQ + CTA
├── /privacy-policy            # Legal page
├── /terms-conditions          # Legal page
└── /404                       # Custom 404 with back-to-home
```

---

## 5. COMPONENT ARCHITECTURE

### Layout Shell (`components/Layout.jsx`)
```
Layout
├── CustomCursor          # Gold dot + springy ring (desktop only)
├── SkipLink              # Accessibility: "Skip to content"
├── NavBar                # Fixed header, scrolled glassmorphism, mobile drawer
├── <main id="main">      # Page content
└── Footer                # Dark theme, brand, links, contact, legal
```

### Core UI Components

| Component | Purpose | Key Features |
|-----------|---------|--------------|
| **Seo** | Per-page meta tags | OG, Twitter, canonical, keywords |
| **PageHero** | Sub-page header | Staggered entrance, serif label + huge title + intro + rule |
| **SectionHeading** | Editorial section titles | Index number (serif italic), uppercase title with serif-emphasis, optional subtitle/action |
| **Reveal** | Scroll-triggered fade-up | Framer Motion `whileInView`, respects reduced-motion, configurable delay/y-offset |
| **CustomCursor** | Desktop-only cursor | Gold dot (instant) + ring (spring), grows on interactive elements, disabled on touch/reduced-motion |
| **NavBar** | Fixed navigation | Logo, 4 links, CTA, scrolled state (glassmorphism), hamburger → full-screen mobile drawer |
| **Footer** | Site footer | Dark bg, 3-col grid (brand/explore/contact), watermark text-stroke |
| **Hero** | Home page only | Radial gold glows, grid mask, word-by-word reveal, dual CTA, vertical scroll indicator |
| **HomeAbout / About (page)** | Intro + stats | Two-column: prose + stats grid (2×2 on desktop) |
| **Principles** | 3 value cards | Icon + number + title + text, hover lift + gold top border |
| **Services** | 5 skill rows | Number, huge title (slides right on hover), description, circular arrow button (rotates on hover) |
| **ClientsMarquee** | Endless tool logos | Duplicated track, CSS `translateX(-50%)` loop, pauses on hover, serif/sans per item |
| **SelectedWorks / ProjectCard** | Project showcase | 2-col grid (1-col mobile), gradient placeholder art + grain/scanlines, hover lift + glyph rise |
| **ProjectVisual** | Project thumbnail | Data-driven gradient, large serif glyph, SVG noise filter, scanline overlay, category tag |
| **Credentials** | 3 mentor/cert cards | Colored avatar circle + initials, name, role, hover lift |
| **Interests** | 3 personal cards | Number, title, text, same hover pattern as principles |
| **FAQ** | Accordion list | Framer Motion height animate, +/- icon rotation, one open at a time |
| **CTA** | Centered conversion | Large serif-emphasis title, gold + outline buttons, radial gold glow bg |
| **ContactForm** | Lead capture | Name, email, budget select, message; submit → mailto fallback (no backend yet) |
| **Stats** | Metric grid | 2×2 cards (1-col mobile), huge serif-suffix numbers |

---

## 6. INTERACTION & MOTION DESIGN

### Entrance Animations
- **Hero words**: Staggered 0.12s delay, `y: "115%" → 0%`, 0.9s duration
- **Section content**: `Reveal` wrapper — fade + slide up 36px, 0.8s, viewport `once: true, margin: "-80px"`
- **PageHero**: StaggerChildren 0.12s, each item `y: 30 → 0`
- **Mobile menu**: Staggered slide-up + fade

### Hover States (consistent pattern)
| Element | Hover Effect |
|---------|--------------|
| Buttons (`.btn`) | Background fill from bottom (::before), arrow translates (3px, -3px) |
| Gold buttons | Fill → `--gold-deep` |
| Nav links | Color → ink, underline scales from center |
| Project cards | Lift -6px, shadow → `--shadow-md`, glyph rises |
| Principle/Interest cards | Lift -6px, gold top border scales 0→1 |
| Service rows | Title slides +14px + gold color, arrow circle → ink bg + rotates -45° |
| Team/Credential cards | Lift -6px, shadow |
| Marquee items | Color → ink |
| Footer links | Color → gold |

### Custom Cursor
- **Dot**: 6px gold, instant follow
- **Ring**: 38px, spring (stiffness 350, damping 32, mass 0.6)
- **On interactive**: Ring scales 1.9×, border → gold
- **Disabled**: Touch devices, `prefers-reduced-motion`

### Marquee
- CSS-only infinite `translateX(-50%)` (track duplicated)
- 32s linear loop
- Pauses on hover
- Fade masks at edges

---

## 7. CONTENT STRUCTURE (`components/data.js`)

### Site Config
```js
site: { name, legalName, tagline, email, location, availability, established, socials[] }
```

### Hero
```js
hero: { metaLine, statusLabel, words[{text, accent?}], tagline, primaryCta, secondaryCta, scrollLabel }
```

### Projects (6 items)
```js
projects: [{ id, title, category, year, description, art: {from, to, glyph} }]
```

### Principles (3)
```js
principles: [{ num, title, text }]
```

### Services / Skills (5)
```js
services: [{ num, title, desc }]
```

### Tools (10) — Marquee
```js
tools: [{ name, serif: boolean }]  // serif=true → italic Fraunces rendering
```

### FAQ (4)
```js
faq: [{ q, a }]
```

### About
```js
about: {
  intro: [string, string],  // first paragraph gets <strong>
  stats: [{ value, suffix, label }],
  credentials: [{ name, role, initials, color }]
}
```

### Interests (3)
```js
interests: [{ num, title, text }]
```

### SEO Meta (per page)
```js
meta: { home, projects, about, getStarted, privacy, terms } — each: title, description, keywords
```

---

## 8. RESPONSIVE BREAKPOINTS

| Breakpoint | Changes |
|------------|---------|
| **≤ 900px** | Nav links/CTA hidden → burger menu; hero bottom → 1-col; works grid → 1-col; principles/interests → 1-col; team → 1-col; about/contact grids → 1-col; footer → 1-col; service rows → grid areas |
| **≤ 560px** | Hero scroll indicator hidden; stats → 1-col; project meta hidden |

---

## 9. ACCESSIBILITY FEATURES

- **Skip link** (first focusable element)
- **Semantic HTML**: `<header>`, `<main>`, `<footer>`, `<section>`, `<article>`, `<nav>`
- **ARIA**: `aria-label`, `aria-expanded`, `aria-controls`, `aria-hidden`, `role="img"`, `role="region"`, `role="status"`
- **Focus visible**: 2px gold outline, 3px offset
- **Reduced motion**: Global opt-out via media query
- **Touch-friendly**: Custom cursor disabled on `(pointer: coarse)`
- **Color contrast**: Gold-on-ink meets WCAG AA; ink-on-paper high contrast
- **Font scaling**: `rem`/`clamp` units, respects user zoom

---

## 10. KEY FILES TO KNOW

| File | Purpose |
|------|---------|
| `components/data.js` | **Single source of truth** — all content |
| `styles/globals.css` | **Design tokens + all styles** — edit variables at top to re-theme |
| `components/Layout.jsx` | App shell |
| `components/Hero.jsx` | Home-only hero |
| `components/PageHero.jsx` | Sub-page hero |
| `components/Reveal.jsx` | Scroll animation wrapper |
| `components/CustomCursor.jsx` | Desktop cursor |
| `components/NavBar.jsx` | Navigation + mobile drawer |
| `components/Footer.jsx` | Footer |
| `pages/index.jsx` | Home page composition |
| `pages/projects.jsx` | Projects page |
| `pages/about.jsx` | About page |
| `pages/get-started.jsx` | Contact page |
| `components/ProjectVisual.jsx` | **Placeholder** — swap for real images when ready |

---

## 11. CUSTOMIZATION CHECKLIST

### To make it yours (from README):
1. **`components/data.js`** → Replace all copy, projects, skills, tools, FAQs, socials, email
2. **`styles/globals.css`** → Tweak `--paper`, `--ink`, `--gold`, `--font-*` variables
3. **`components/ProjectVisual.jsx`** → Replace gradient placeholders with `<img>` when real assets exist
4. **`components/ContactForm.jsx`** → Wire to Formspree/Resend/own API
5. **`public/favicon.svg`** → Update brand mark

---

## 12. DEVELOPMENT COMMANDS

```bash
npm install       # first time
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve optimized build
```

---

## 13. NOTABLE UX PATTERNS TO REUSE

1. **Editorial typography** — Serif italic for emphasis inside uppercase sans headlines
2. **Gold accent system** — One accent color for all interactive highlights
3. **Reveal-on-scroll** — Reusable wrapper, consistent timing/easing
4. **Card hover system** — Lift + shadow + border animation (principles, interests, projects, team)
5. **Button system** — Fill-from-bottom + arrow micro-interaction
6. **Marquee** — CSS-only, paused on hover, duplicated track
7. **Custom cursor** — Desktop delight, graceful degradation
8. **FAQ accordion** — Motion height animate, icon rotation
9. **PageHero consistency** — Same component across all sub-pages
10. **Centralized content** — Zero prop-drilling, single data file

---

## 14. FUTURE EXTENSION IDEAS

- **Project detail pages** — Dynamic routes `/projects/[id]`
- **Blog/Case studies** — MDX + same design system
- **Dark mode** — CSS variable swap (paper↔ink, surface↔dark-surface)
- **Real project images** — Replace `ProjectVisual` gradients
- **Backend contact form** — API route + Resend/Formspree
- **Analytics** — Privacy-friendly (Plausible, Umami)
- **CMS** — Move `data.js` to Notion/Sanity/Contentful

---

*Generated from codebase analysis — August 2026*