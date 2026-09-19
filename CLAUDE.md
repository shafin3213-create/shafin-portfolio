# Project Instructions

## Project Overview

**Shafin® — Premium Creative Portfolio & Studio Site** built with Next.js 15 (Pages Router), React 19, and Framer Motion 11. A typography‑driven, warm‑ivory paper palette portfolio showcasing a student/creator’s work, discipline, and skills. No backend; all content lives in `components/data.js`. Design tokens and all CSS are in `styles/globals.css`.

## Documentation

Before making significant changes, read the relevant files:

* `docs/PRD.md` — product what / why / who / journeys / criteria
* `docs/TRD.md` — tech stack, folder / component / API architecture, env vars, build / deploy
* `docs/UI_UX.md` — visual system, component patterns, responsive breakpoints, animations, accessibility
* `docs/SCHEMA.md` — content schema (data.js objects), no runtime database
* `docs/AI_RULES.md` — agent behaviour principles
* `docs/TASKS.md` — backlog of completed / in‑progress / priority items
* `docs/CHANGELOG.md` — change history

## Source of Truth

* **Content**: `components/data.js` — single source of truth for all copy, projects, skills, tools, FAQs, socials, email.
* **Design**: `styles/globals.css` — design variables (`--paper`, `--ink`, `--gold`, `--font-*`, spacing, shadows). Edit variables to re‑theme.
* **UI components**: under `components/` — see `WEBSITE_UI_UX_OVERVIEW.md` for mapping.
* **Pages**: `pages/` — 6 routes + 404 + `_app` / `_document`.
* **Build / Deploy**: `npm run build` → `npm run start` (no server‑less functions, no DB).

## Development Workflow

### Before coding

1. Understand the request.
2. Read `docs/PRD.md` for product scope.
3. Inspect related code in `components/` and `pages/`.
4. Identify dependencies (data.js exports, CSS variables, Next.js config).
5. State important assumptions (e.g. “no backend yet”, “mailto fallback”).
6. Create a small implementation plan.

### During coding

1. Modify only what is necessary.
2. Follow existing architecture — reuse components, utilities, and conventions from the codebase.
3. Preserve the design tokens in `globals.css`.
4. Keep the contact form as a front‑end demo with mailto fallback unless a backend is added.
5. Respect `prefers-reduced-motion` (already wired via `useReducedMotion`).
6. Keep custom cursor disabled on touch / reduced‑motion.

### After coding

1. Run `npm run build` to verify the build succeeds.
2. Run `npm run start` locally to check the production build.
3. Review the diff; confirm unrelated behavior was not changed.
4. Update `docs/TASKS.md` if the task is completed.
5. Update `docs/CHANGELOG.md` for significant changes (new feature, bug fix, architectural shift).

## Important Project‑Specific Rules

* **No database** — data is static JSON in `data.js`; any new persistent storage must be opt‑in and not break the existing mailto‑only contact flow.
* **Contact form** — currently a static form that reveals a mailto link on submit. Do not wire a backend unless explicitly instructed.
* **Custom cursor** — disabled on `(pointer: coarse)` and when `prefers-reduced-motion` is set.
* **Reduced motion** — all motion components already check `useReducedMotion()`; never add unconditional animations.
* **Gold accent** — use `--gold` (`#e8a317`) and `--gold-deep` (`#c47f0e`) consistently; do not introduce new accent colors without updating `globals.css` tokens.