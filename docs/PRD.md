# Product Requirements Document — Shafin® Portfolio

## Product Overview

**Shafin®** is a premium, typography-driven portfolio and studio site for Shafin (SHA FiN), a student, digital creator, tech and e-commerce strategist from Tangail, Bangladesh. The product is a static, content-led marketing site: it introduces the person, presents projects and skills, and converts interested visitors into project enquiries.

## Product Purpose

* Establish a credible, memorable personal brand.
* Showcase projects, academic achievement, skills, and working principles.
* Make it easy for prospective clients or collaborators to understand the offer and start a conversation.

## Target Users

* Prospective freelance / project clients.
* Studios, founders, and teams looking for a web, e-commerce, AI-content, or digital-strategy collaborator.
* Recruiters or internship coordinators.
* People interested in Shafin’s projects, tools, and academic work.

## Core Problems Solved

1. **Trust gap** — combines personal story, credentials, projects, and availability in one place.
2. **Discovery friction** — visitors can quickly move from hero → projects → contact.
3. **Project enquiry friction** — the contact page explains what can be sent and offers a mailto fallback.
4. **Content maintenance** — site copy and portfolio data are centralized in `components/data.js`.

## Main User Journeys

### 1. First-time visitor → understand → contact

1. Land on `/`.
2. Read hero identity and availability.
3. Scroll through about, principles, live proof, services, projects, credentials, and interests.
4. Use a CTA or “Let’s work together” to reach `/get-started`.
5. Submit the front-end contact form and send the resulting email via mailto.

### 2. Visitor interested in work → inspect projects → contact

1. Navigate to `/projects`.
2. Browse the selected works grid.
3. Open the external BookFlow link or use a project card to reach `/get-started`.
4. Submit an enquiry.

### 3. Visitor interested in the person → about → FAQ → contact

1. Navigate to `/about`.
2. Read the introduction and stats.
3. Review principles, services, credentials, and FAQ.
4. Use the CTA or footer link to start a project.

### 4. Legal / policy review

1. Navigate to `/privacy-policy` or `/terms-conditions`.
2. Review the legal blocks.
3. Use the email link for questions.

## Current Features

### Home (`/`)

* Fixed navigation with logo, primary links, CTA, scrolled glass state, and mobile menu.
* Hero with identity, animated word reveal, portrait, ink-splatter background, availability pulse, and two CTAs.
* About intro and stats grid.
* Principles cards.
* Live By Proof horizontal video showcase with drag, wheel, keyboard, arrows, momentum, and overscroll resistance.
* Services list.
* Endless tools marquee.
* Selected works grid.
* Credentials cards.
* Interests cards.
* CTA section.
* Footer with contact, socials, and legal links.

### Projects (`/projects`)

* Page hero.
* Reusable selected works grid.
* FAQ and CTA.

### About (`/about`)

* Page hero and introduction.
* Interactive stats grid.
* Principles, services, credentials, FAQ, and CTA.
* Top 3 and SSC 2026 stat cards open result modals.
* Hover/focus bubbles appear sequentially on interactive stat cards.

### Get Started (`/get-started`)

* Page hero.
* Contact information (email, location, availability).
* Controlled front-end contact form: name, email, budget, and message.
* On submit, shows a confirmation and mailto fallback button.
* FAQ and CTA.

### Legal Pages

* Privacy Policy (`/privacy-policy`) with eight legal blocks and last-updated date.
* Terms & Conditions (`/terms-conditions`) with nine legal blocks and last-updated date.

### 404 (`/404`)

* Branded not-found page with a “Back to home” link.

## Feature-by-Feature Requirements

### Navigation

* Logo links home.
* Primary links: Home, Projects, About, Get Started.
* CTA links to `/get-started`.
* Mobile menu opens a full-screen overlay and closes on route change.
* Active route is underlined in the desktop nav.

### Contact Form

* Required name, email, and message.
* Email uses native `type="email"` validation.
* Budget is a controlled select with four ranges.
* Submit does **not** send data to a server.
* Submit shows a confirmation state and a mailto button using the entered values.

### Selected Works

* Six projects are rendered from `components/data.js`.
* External projects open their configured URL in a new tab.
* Non-external projects link to `/get-started`.
* Projects without `image` use a generated gradient, large glyph, grain, and scanline visual.
* BookFlow uses a real image (`/images/bookflow-cover.png`).

### Live By Proof

* Fifteen local portrait videos with posters.
* Only one video plays at a time.
* Native video controls are available once a video is playing.
* Drag-to-scroll classifies click vs drag so clicks still reach the play control.
* Arrow buttons scroll by a fixed step.
* Keyboard arrows scroll the region.
* Reduced-motion users receive hard clamping and no momentum.

### Interactive Stats

* Top 3 and SSC 2026 cards are keyboard/touch accessible.
* Enter/Space opens the result modal.
* Modal traps focus, supports Escape, locks body scroll, and restores focus.
* Hover/focus triggers sequential bubbles.
* Reduced motion disables the bubble sequence.

## User Actions

* Navigate between pages.
* Scroll through sections.
* Open mobile menu.
* Play / pause local videos.
* Drag, wheel-scroll, or keyboard-scroll the video showcase.
* Open FAQ answers.
* Open project cards.
* Open external BookFlow link.
* Open result modals from interactive stats.
* Submit the contact form and send a mailto email.

## Expected Behavior

* The site is usable without a backend.
* All content is deterministic and data-driven from `data.js`.
* Motion respects `prefers-reduced-motion`.
* Custom cursor is absent on touch and reduced-motion devices.
* Reduced-motion users still receive readable content and functional controls.
* The contact form never silently claims delivery; it explicitly explains that no backend is wired.

## Business Rules

* Project enquiries are described as replying within one business day.
* The site is open to projects, collaborations, and internships.
* International clients are explicitly welcomed.
* Legal copy states that projects are scoped individually and quoted as fixed-price engagements.
* The terms page states that work remains owned until paid in full and is licensed on full payment.

## Validation Rules

* Contact form requires name, email, and message.
* Email uses browser-native email validation.
* Budget select always has a valid configured option.
* No server-side validation exists because there is no server endpoint.

## Error States

* Contact form: no server error state; browser validation handles missing/invalid required fields.
* Video cards: poster or video errors fall back to poster or empty state.
* 404 page: branded not-found state.
* External link failure: browser/network dependent; no in-app fallback is implemented.

## Empty States

* A video card renders a “Coming soon” placeholder only when `posterSrc` is absent.
* No empty-state UI exists for projects, services, FAQ, or credentials because the current data sets are non-empty.

## Loading States

* No application loading states exist.
* Fonts are self-hosted at build time via `next/font` with `display: "swap"`.
* The BookFlow project image uses native lazy loading.

## Permissions

* Public, read-only site.
* No authentication, authorization, roles, or protected routes.

## Edge Cases

* Reduced motion disables custom cursor, momentum, and most animations.
* Touch devices do not receive the custom cursor.
* External project links open in a new tab with `rel="noreferrer"`.
* Video playback can fail; the card falls back to poster/empty state.
* Dragging a video card suppresses the click event so a drag does not accidentally play a video.
* Fullscreen video removes the custom cursor class and restores it on exit.

## Current Limitations

* No backend, API routes, database, authentication, or server-side form delivery.
* Contact form is a front-end demo with mailto fallback.
* Most project visuals are generated gradient placeholders.
* Social links are generic placeholder URLs in `data.js`.
* No analytics or cookie banner.
* No project detail routes (`/projects/[id]`).
* No CMS; content changes require code edits.

## Non-Goals

* Building a backend or CMS.
* Implementing user accounts or protected content.
* Replacing the existing design system.
* Adding a blog, case-study pages, or dark mode in the current scope.

## Success Criteria

* The site builds and starts successfully with the existing Next.js stack.
* Visitors can understand the offer and reach `/get-started`.
* Contact form submission visibly transitions to the mailto fallback.
* Projects, videos, FAQ, modals, and navigation work on desktop and mobile.
* Reduced-motion and touch users retain functional navigation and content access.
* Content can be updated by editing `components/data.js`.

## Planned (not implemented in current code)

* Wire the contact form to a backend or form service.
* Replace gradient project artwork with real images for all projects.
* Add project detail pages.
* Add analytics or a CMS.
* Add a blog or case studies.
* Add dark mode.

## Unknown

* Whether the listed social URLs are intended to remain generic or be replaced with real profiles.
* Whether the local “Live By Proof” videos are final production assets or temporary placeholders.
* Whether the contact email is the final production address.
* Whether any analytics or external tracking is planned but not yet implemented.