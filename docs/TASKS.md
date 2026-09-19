# Task Backlog — Shafin® Portfolio

## Completed

* Build a responsive Next.js portfolio with Pages Router and React 19.
* Centralize all site content in `components/data.js`.
* Implement home, projects, about, get-started, privacy-policy, terms-conditions, and 404 routes.
* Implement shared layout shell (`Layout`, `NavBar`, `Footer`, `CustomCursor`, `Seo`).
* Implement hero with animated words, portrait, ink splatter, and dual CTAs.
* Implement scroll reveal wrapper.
* Implement selected works grid with gradient placeholders and one real image (BookFlow).
* Implement Live By Proof horizontal video showcase with drag, momentum, arrows, keyboard, and reduced-motion fallback.
* Implement FAQ accordion.
* Implement services, principles, interests, credentials, tools marquee, and CTA sections.
* Implement interactive stat cards with sequential bubbles and result modal.
* Implement contact form with browser validation and mailto fallback.
* Add legal pages and custom 404.
* Add responsive breakpoints for tablet and mobile.
* Add `prefers-reduced-motion` support.
* Add custom cursor with touch/reduced-motion disablement.

## In Progress

* None confirmed in the current source tree.

## High Priority

* Wire the contact form to a backend or third-party form service so submissions are actually delivered.
* Replace placeholder project artwork with real project images for all non-BookFlow projects.
* Verify and replace the placeholder social URLs in `components/data.js` with real profile links.
* Confirm the production contact email in `components/data.js` (`hello@shafin.design`).
* Run a production build and smoke-test all routes on desktop and mobile.

## Medium Priority

* Add project detail pages (`/projects/[id]`) for deeper case studies.
* Add analytics (privacy-friendly, if desired) and update the privacy policy accordingly.
* Add a CMS or structured content source if content needs frequent non-code updates.
* Add automated E2E tests with Playwright for navigation, form submission, FAQ, and video showcase.
* Add a global error boundary or more explicit asset-error handling.

## Low Priority

* Extract hard-coded animation timings into shared constants or CSS variables.
* Add linting and formatting configuration.
* Add a dark mode after the light theme is stable.
* Add a blog or case-study section.
* Add keyboard shortcut or focus management improvements for the mobile menu.

## Bugs

* The contact form does not send data anywhere; it only builds a mailto link. This is intentional in the current implementation but incomplete for production.
* `components/data.js` contains a TODO to swap in the real email.
* The hero ink splatter comment says it is a white-background source and should be swapped for a transparent PNG when available.
* `InteractiveStat.jsx` debug logging was removed in M1 (`DEBUG = false`).
* Social URLs in `components/data.js` point to generic domains rather than real profiles.
* The custom cursor depends on adding/removing a global `custom-cursor` class on `document.documentElement`; confirm it does not conflict with future styles.

## Technical Debt

* No automated tests are present in the repo.
* No linting or formatting configuration exists.
* All content is bundled into the client; adding many projects/videos will grow the initial payload.
* The data shape is coupled directly to component assumptions.
* No API layer exists; adding a backend would require refactoring data-fetching assumptions.
* Several animation timings and behavior constants are hard-coded in components.

## UNKNOWN

* Whether the current `Live By Proof` videos are final assets.
* Whether the current project artwork is acceptable for production.
* Whether the legal copy has been formally reviewed.
* Whether analytics or a CMS is planned.
* Whether the contact email and social links are final.