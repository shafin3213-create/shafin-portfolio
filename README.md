# SHAFIN® — Portfolio Site

A premium, typography-driven portfolio site built with **Next.js** and **Framer Motion**.
Warm ivory paper palette, a serif-italic gold accent, custom cursor, scroll-triggered
animations, an endless tools marquee, an accordion FAQ, and six fully routed pages.

## Quick start

```bash
npm install     # first time only
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start   # serve the optimized build
```

## Structure

```
pages/                    # 6 routes + 404 + _app/_document
  index.jsx               # Home — hero → about → principles → skills → tools → projects → credentials → interests → CTA
  projects.jsx            # full projects grid
  about.jsx               # intro, stats, principles, skills, credentials, FAQ
  get-started.jsx         # contact form + FAQ
  privacy-policy.jsx      # legal text page
  terms-conditions.jsx    # legal text page
components/
  data.js                 # ← ALL site content lives here. Edit this file.
  Layout, NavBar, Footer, CustomCursor, Reveal, Seo
  Hero, PageHero, SectionHeading, SelectedWorks, ProjectVisual
  HomeAbout, Stats, Principles, Services, ClientsMarquee (tools), Credentials, Interests
  FAQ, CTA, ContactForm
styles/globals.css        # design tokens + all styles (CSS variables at the top)
```

## Making it yours

1. **`components/data.js`** — every word, link, project, skill, tool, FAQ and email lives here.
   Swap in your real projects, certifications, socials and email.
2. **`styles/globals.css`** — the design tokens at the top (`--paper`, `--ink`, `--gold`, …)
   control the whole look in one place.
3. **`components/ProjectVisual.jsx`** — currently renders stylized gradient "artwork".
   Replace its internals with `<img>` tags when you have real project images.

## Tech & notes

- Next.js 15 (Pages Router), React 19, Framer Motion 11.
- Fonts (Inter + Fraunces) are self-hosted at build time via `next/font` — no runtime
  requests to Google Fonts.
- Respects `prefers-reduced-motion`; custom cursor is disabled for touch devices.
- The contact form is a front-end demo — wire `ContactForm.jsx` to a form service
  (e.g. Formspree, Resend) or your own API before going live.
- No analytics, no ad trackers, no cookie banners — it's just a portfolio.
