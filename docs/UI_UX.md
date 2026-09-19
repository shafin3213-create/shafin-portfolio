# UI/UX Requirements Document — Shafin® Portfolio

## Overall Design Language

* **Warm editorial paper** — ivory background with near‑black text, gold accent, serif‑italic emphasis, and strong uppercase typography.
* **Typography‑led** — DM Mono headings/logo/stat numbers/index numbers; Inter body/navigation/buttons; Fraunces italic gold accents.
* **Premium portfolio feel** — large type scale, generous spacing, subtle borders, soft shadows, and restrained motion.
* **No heavy UI chrome** — fixed nav, single column content, generous section padding, and clear CTAs.

## Visual Style

* **Palette** — warm ivory paper (`#faf9f6`), white surfaces, near‑black ink, soft ink, faint ink, subtle lines, gold accent.
* **Typography** — DM Mono headings/logo/stat numbers/index numbers; Inter body/navigation/buttons; Fraunces italic gold accents.
* **Spacing** — fluid `clamp()` values for sections and container widths.
* **Border radius** — mostly 20px cards and 24px modal; buttons fully rounded (`999px`); small form fields 12px.
* **Shadows** — two levels: subtle `--shadow-sm` and deeper `--shadow-md`.
* **Accent** — gold used for emphasis, hover, and selection.

## Color System

| Token | Value | Use |
|-------|-------|-----|
| `--paper` | `#faf9f6` | page background |
| `--surface` | `#ffffff` | cards, form fields, modal |
| `--ink` | `#0c0c0c` | primary text |
| `--ink-soft` | `#4c4c47` | secondary text |
| `--ink-faint` | `#8d8d86` | muted/meta text |
| `--line` | `#e7e4dc` | subtle dividers |
| `--line-strong` | `#d8d4c9` | stronger borders |
| `--gold` | `#e8a317` | primary accent |
| `--gold-soft` | `#f3d28f` | light gold |
| `--gold-deep` | `#c47f0e` | hover/active gold |
| `--ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | motion easing |
| `--container` | `1240px` | max content width |
| `--section-pad` | `clamp(4.5rem, 9vw, 8rem)` | section vertical padding |
| `--shadow-sm` | `0 1px 2px rgba(12,12,12,0.05)` | subtle shadow |
| `--shadow-md` | `0 20px 50px -20px rgba(12,12,12,0.25)` | deeper shadow |

## Typography

* **Base body**: 1.0625rem, line-height 1.6.
* **DM Mono headings**: 300–500 weights; used for logo, section headings, section index numbers, stat numbers, and index numbers.
* **Inter body**: 400–700 weights; used for navigation, buttons, card descriptions, and general copy.
* **Fraunces italic**: used for gold emphasis inside headings and section labels.
* **Fluid sizing**: most headings and section titles use `clamp()` for responsiveness.

## Spacing System

* **Container**: `min(100% - clamp(2.5rem, 8vw, 5rem), 1240px)` with horizontal centering.
* **Section padding**: `clamp(4.5rem, 9vw, 8rem)` vertical.
* **Hero padding**: `140px 0 clamp(3rem, 6vw, 4.5rem)`.
* **Card padding**: `clamp(1.6rem, 2.5vw, 2.2rem)`.
* **Section gap**: `clamp(1rem, 2vw, 1.5rem)` to `clamp(1.5rem, 5vw, 5rem)` depending on section.

## Border Radius

* **Buttons**: `999px` (fully rounded pill buttons).
* **Cards**: `20px` for project/principle/service/interest/credential cards.
* **Modal**: `24px`.
* **Form fields**: `12px`.
* **Stat cards**: `20px` on desktop; 19px corner radius adjustments on mobile.

## Shadows

* **Subtle**: `--shadow-sm` for project card visuals and proof cards.
* **Elevated**: `--shadow-md` for hover states, modal, bubbles, and active cards.
* **No heavy drop shadows** on the base layout; the design relies on borders and subtle elevation.

## Buttons

### `.btn`

* Pill shape, uppercase, letterspaced, 600 weight.
* Transparent base with ink border; gold variant with gold background.
* Hover fills from bottom via pseudo-element.
* Arrow icon translates diagonally on hover.
* Active state scales down slightly.
* Gold variant fills with `--gold-deep` on hover.

### `.nav__cta`

* Dark pill button with gold hover state.

### `.proof-arrow`

* Circular 56px buttons with border; hover fills with ink and lifts.

## Inputs

* **Form fields**: white surface, 1px line border, 12px radius, 0.9rem padding.
* **Focus**: gold border + soft gold ring.
* **Textarea**: vertical resize, minimum height 140px.
* **Select**: budget range with four options.
* **Required fields**: name, email, message.

## Cards

### Project Cards

* Two-column grid on desktop, one-column on mobile.
* Visual area is 4:3 with rounded corners, border, and shadow.
* Gradient placeholder art for projects without real images; real image for BookFlow.
* Hover lifts the card and raises the glyph.
* External icon appears on hover for external links.

### Principle / Interest / Credential Cards

* White surface, 1px border, 20px radius.
* Hover lift + gold top border scale-in.
* Credential cards use circular initials avatars.

### Stat Cards

* 2×2 grid on desktop, 1×1 on mobile.
* Large numeric values with serif italic suffix.
* Interactive stat cards open a result modal.

### Proof Cards

* Horizontal scroll row of portrait videos (9:16).
* Poster image, video, placeholder, play overlay, caption, and veil.
* Active/playing cards scale up; inactive cards scale down and dim.

## Modals

* **Result modal**: fixed backdrop with blur, white modal, 24px radius.
* Opens from card position with spring animation.
* Focus trap, Escape close, backdrop click close, body scroll lock.
* Contains title, close button, and image.

## Navigation

* Fixed top nav with logo, links, CTA, and burger on mobile.
* Scrolled state adds translucent ivory background + blur + border.
* Active link underlines with gold.
* Mobile menu is full-screen overlay with large links and footer email/location.

## Headers

* **Hero**: identity, status, animated headline, portrait, tagline, dual CTAs, scroll indicator.
* **Page Hero**: serif italic label, large title, intro, divider rule.

## Footers

* Dark ink background, 3-column grid (brand, Explore, Contact), watermark text, bottom copyright + legal links.

## Icons

* Lucide React inline SVGs (arrows, chevron, film, close).
* No external icon font.
* Icons are decorative where aria-hidden is set.

## Component Patterns

* **Reveal wrapper** — every major section can be wrapped in `Reveal` for scroll animation.
* **Section heading pattern** — index number + serif italic emphasis + uppercase title.
* **Card hover system** — lift + shadow + gold border/top accent.
* **Button system** — pill buttons with bottom fill and arrow micro-interaction.
* **Marquee** — CSS-only infinite translate, hover pause.
* **FAQ accordion** — height animation via `AnimatePresence`.
* **Data-driven grid** — projects, services, tools, FAQ, credentials, interests all rendered from arrays in `data.js`.

## Animations

* Hero ink splatter: scale/rotate keyframes with looping.
* Hero portrait: subtle rotate/scale/y keyframes.
* Hero words: staggered y-in reveal.
* Page hero: staggered fade/slide.
* Reveal: fade + slide up on viewport entry.
* Mobile menu: staggered slide-up.
* FAQ: height animate.
* Result modal: spring grow from card position.
* LiveByProof: overscroll spring back, momentum glide, active card scale.
* Bubbles: sequential one-at-a-time animation.

## Transitions

* **Ease**: `cubic-bezier(0.22, 1, 0.36, 1)` everywhere.
* **Hover durations**: 0.35–0.5s.
* **Button fill**: 0.4s.
* **Marquee**: 32s linear infinite.
* **Reduced motion**: all animations reduced to 0.01ms or disabled.

## Responsive Behavior

### Desktop (≥901px)

* 1240px content width.
* Two-column project grid.
* Three-column principles/interests/credentials grids.
* Horizontal video showcase with sticky arrows.
* Two-column hero bottom (tagline + actions).
* Desktop nav visible.

### Tablet (≤900px)

* Nav collapses to burger.
* Hero bottom becomes one column.
* Project grid becomes one column.
* Principles/interests/team grids become one column.
* About/contact grids become one column.
* Footer becomes one column.
* Service rows switch to grid areas.
* Proof arrows shrink and wrap above the scroll row.

### Mobile (≤560px)

* Hero scroll indicator hidden.
* Stats grid becomes one column.
* Project meta hidden.
* Service rows keep grid areas but tighter.
* Footer stacks.
* Modal max-height 90vh.

## Accessibility Patterns

* Skip link.
* Semantic sections, main, header, footer, nav.
* `aria-expanded` on nav burger and FAQ buttons.
* `aria-controls` on FAQ.
* `role="img"` on project visuals.
* `role="button"` on interactive stat content.
* `role="dialog"`, `aria-modal`, `aria-labelledby` on result modal.
* Focus-visible gold outlines.
* Reduced motion respected globally.
* Touch-friendly controls and disabled custom cursor on coarse pointers.

## Loading States

* No explicit loading states in the current UI.
* Fonts use `display: "swap"`.
* Images use native lazy loading where appropriate.

## Empty States

* Proof cards render a “Coming soon” placeholder only when `posterSrc` is absent.
* No empty states exist for projects/services/FAQ because the current data is non-empty.

## Error States

* Contact form: browser validation.
* Video cards: poster/video error fallback.
* 404 page: branded not-found.
* No global error boundary.

## Major Screen Documentation

### Home (`/`)

* **Purpose**: introduce Shafin and drive visitors to projects/contact.
* **Layout**: full-screen hero → about → principles → live proof → services → tools marquee → selected works → credentials → interests → CTA.
* **Components**: Hero, HomeAbout, Principles, LiveByProof, Services, ClientsMarquee, SelectedWorks, Credentials, Interests, CTA.
* **Interactions**: scroll reveal, hero animation, live video drag/play, marquee, hover cards, CTA links.
* **Responsive**: hero bottom stacks; grids collapse; mobile menu replaces desktop nav.
* **Visual rules**: ivory paper, gold accent, serif italic emphasis, ink splatter, portrait mask, large DM Mono type.

### Projects (`/projects`)

* **Purpose**: showcase selected work.
* **Layout**: page hero → selected works grid → FAQ → CTA.
* **Components**: PageHero, SelectedWorks, FAQ, CTA.
* **Interactions**: project cards link externally or to `/get-started`; FAQ accordion; CTA.
* **Responsive**: two-column → one-column grid; FAQ/CTA stack.
* **Visual rules**: same project card system as home.

### About (`/about`)

* **Purpose**: explain the person behind the work.
* **Layout**: page hero → about intro + stats → principles → services → credentials → FAQ → CTA.
* **Components**: PageHero, Stats, InteractiveStat, ResultModal, Principles, Services, Credentials, FAQ, CTA.
* **Interactions**: interactive stat cards open result modal; bubbles on hover/focus; FAQ accordion.
* **Responsive**: about grid stacks; stats become 1 column; grids collapse.
* **Visual rules**: stats grid with corner radius adjustments; result modal with grow-from-card animation.

### Get Started (`/get-started`)

* **Purpose**: lead capture.
* **Layout**: page hero → contact info + form → FAQ → CTA.
* **Components**: PageHero, ContactForm, FAQ, CTA.
* **Interactions**: form validation, submit → confirmation + mailto fallback.
* **Responsive**: contact grid stacks.
* **Visual rules**: form fields with gold focus ring; contact lines with arrow markers.

### Privacy Policy (`/privacy-policy`)

* **Purpose**: legal transparency.
* **Layout**: page hero → legal blocks.
* **Components**: PageHero, legal blocks.
* **Interactions**: none beyond reading.
* **Responsive**: legal blocks stack.
* **Visual rules**: restrained legal page with gold bullets and serif emphasis.

### Terms & Conditions (`/terms-conditions`)

* **Purpose**: terms of use and work agreement.
* **Layout**: page hero → legal blocks.
* **Components**: PageHero, legal blocks.
* **Interactions**: none beyond reading.
* **Responsive**: legal blocks stack.
* **Visual rules**: same legal page system as privacy.

### 404 (`/404`)

* **Purpose**: branded error page.
* **Layout**: page hero → back-to-home button.
* **Components**: PageHero, button.
* **Interactions**: back to home.
* **Responsive**: same as other pages.
* **Visual rules**: same page hero system.

## UNKNOWN

* Whether the current visual system is final or still in iteration.
* Whether all placeholder project artworks are acceptable for production.
* Whether the hero portrait is the final approved asset.
* Whether the legal copy has been reviewed by counsel.
* Whether the contact email/social URLs are final.