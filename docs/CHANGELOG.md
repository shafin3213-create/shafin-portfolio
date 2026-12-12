# Changelog — Shafin® Portfolio

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

* Documentation system (`docs/PRD.md`, `docs/TRD.md`, `docs/UI_UX.md`, `docs/SCHEMA.md`, `docs/AI_RULES.md`, `docs/TASKS.md`, `docs/CHANGELOG.md`, `CLAUDE.md`).
* "Cozy Amber" video project card replacing "Chemistry Practical #26" in Selected Works — warm amber variant (glow frame, gold Watch badge, duration pill) styled after the Local Voice Agent card; reel at `public/videos/cozy-amber-final.mp4` (1080×1920, 00:38) with cover `public/images/cozy-amber-cover.png`. `ProjectVideoModal` is now data-driven (`highlights`, `durationLabel`, `videoMeta`, `variant`) and shows a storefront link (`https://cozy-amber-store.myshopify.com/`) in the Project Overview when `href` is set.

* Sitemap (`public/sitemap.xml`) and `public/robots.txt` for `https://shafinsport.vercel.app/` and `/get-started`.
* `public/favicon.ico` (16/32/48/64, gold "S" monogram rasterized from the existing `favicon.svg`) linked alongside the SVG icon in `pages/_app.jsx`, so `/favicon.ico` no longer returns the 404 page.

### Changed

* Footer socials in `components/data.js` (`site.socials`) now point to real profiles: Instagram `https://www.instagram.com/shafin___17/` and LinkedIn `https://www.linkedin.com/in/sha-fin-2a36a7455/`. The placeholder X / Twitter and Dribbble entries (bare `https://x.com` / `https://dribbble.com`) were removed rather than guessed.
* `components/Seo.jsx` now emits canonical/OG/Twitter URLs on the real domain `https://shafinsport.vercel.app` (previously `https://shafin.design`), plus `og:type`, `og:image` and `twitter:image` (`/images/cozy-amber-cover.png` by default); homepage meta/OG descriptions updated per the SEO audit.

### Fixed

* Skills rows: `.service-row__title` / `.service-row__desc` are now `display: block`, so the description's existing top margin applies and the heading no longer runs straight into its description text.
* Project card images (`ProjectVisual`) no longer use `loading="lazy"` (the large BookFlow/ClimaxVault covers appeared as empty grey boxes in audits captured before lazy-load triggered); files and paths were verified present, tracked, and serving HTTP 200.
* LiveByProof showcase videos use `preload="metadata"` instead of `preload="none"` so duration/controls are available instead of a stuck `0:00`.
* Removed the unused `canvas` npm dependency (35 transitive packages) from the application.
* Disabled debug logging in `InteractiveStat.jsx` by setting `DEBUG = false`.
* None.

### Technical

* M3 documentation sync confirmed LiveByProof SectionHeading removal was intentional (part of commit f29addf scroll refactor); updated PRODUCTION_READINESS_REPORT.md to mark M3 RESOLVED with explanation.

## 2026-09-05

### Added

* Top 3 and SSC 2026 stat cards are now clickable and open an animated result modal.
* Sequential one-at-a-time bubble animation on interactive stat hover/focus (replaces previous simultaneous bubbles).

### Changed

* `InteractiveStat.jsx` refactored to use `AnimatePresence` with `mode="wait"` for sequential bubble enter/exit.
* `ResultModal.jsx` added with grow-from-card animation, focus trap, Escape close, backdrop click close, and body scroll lock.

### Fixed

* Bubbles now animate one after another with a configurable hold/exit/gap timeline instead of all at once.

### Technical

* Added debug logging (`DEBUG = true`) in `InteractiveStat.jsx` — should be removed before production.

## 2026-09-02

### Added

* Drag-to-scroll on Live By Proof video showcase with momentum glide.
* Click vs drag classification so clicks still reach the play control.
* Arrow button scrolling with disabled state at edges.
* Keyboard arrow navigation on the scroll region.
* Overscroll resistance with spring-back animation.

### Changed

* Replaced simplified scroll with native touch scrolling + mouse drag + momentum.
* Video controls are restored on native video element.

### Fixed

* Click events no longer fire after a drag (`swallowIfDragged` capture-phase listener).

### Technical

* `LiveByProof.jsx` now uses custom momentum loop with iOS-style exponential decay (`RATE = 0.998`).
* Added `dampOverscroll` for iOS-style rubber-band resistance.

## 2026-08-30

### Added

* Checkpoint commit before scroll simplification.

### Changed

* Simplified scroll: native touch scrolling + basic mouse drag.
* Restored video controls on native video elements.

### Technical

* Removed previous complex scroll implementation.

---

## Older History

Detailed history prior to 2026-08-30 is not available in the current repository. The project appears to have been developed iteratively with the above commits representing the recent refinement phase.