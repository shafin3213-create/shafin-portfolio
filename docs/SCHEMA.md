# Schema / Data Model — Shafin® Portfolio

## Database Technology

**None.**

The application is a static Next.js portfolio with no database, no API routes, no ORM, and no migrations. All runtime content is bundled from `components/data.js`.

## Data Model

The closest equivalent to a schema is the set of exported JavaScript objects in `components/data.js`. These objects are the single source of truth for all visible content.

### `site`

Purpose: global site identity and contact metadata.

Fields:
* `name` — string — brand name (`Shafin`).
* `legalName` — string — legal display name.
* `tagline` — string — footer tagline.
* `email` — string — contact email.
* `location` — string — location / availability text.
* `availability` — string — status label used in hero and contact page.
* `established` — string — year used in footer copyright and footer copy.
* `socials[]` — array of `{ label, href }` — social links.

### `hero`

Purpose: home hero content.

Fields:
* `metaLine` — string.
* `statusLabel` — string.
* `words[]` — array of `{ text, accent? }`.
* `tagline` — string.
* `primaryCta` — `{ label, href }`.
* `secondaryCta` — `{ label, href }`.
* `scrollLabel` — string.

### `projects`

Purpose: selected works rendered by `SelectedWorks.jsx`.

Fields:
* `id` — string — stable key.
* `title` — string.
* `category` — string.
* `year` — string.
* `description` — string.
* `art` — `{ from, to, glyph }` — gradient + decorative glyph used when no real image exists.
* `image` — string (optional) — public image path.
* `href` — string (optional) — external URL.
* `external` — boolean (optional) — if true and `href` is present, the card opens the external URL in a new tab.

### `principles`

Purpose: home/about principle cards.

Fields:
* `num` — string.
* `title` — string.
* `text` — string.

### `services`

Purpose: services/skills list.

Fields:
* `num` — string.
* `title` — string.
* `desc` — string.

### `tools`

Purpose: endless marquee items.

Fields:
* `name` — string.
* `serif` — boolean — whether to render the item in Fraunces italic.

### `liveByProof`

Purpose: horizontal video showcase items.

Fields:
* `id` — number.
* `videoSrc` — string — local MP4 path.
* `posterSrc` — string — local poster path.
* `caption` — string (optional).

### `faq`

Purpose: FAQ accordion items.

Fields:
* `q` — string.
* `a` — string.

### `about`

Purpose: about page and home about section.

Fields:
* `intro[]` — string array.
* `stats[]` — array of `{ value, suffix, label, showcaseKey? }`.
* `sscShowcase` — `{ value, title, label, bubbles[], image, alt }`.
* `topShowcase` — `{ value, title, label, bubbles[], image, alt }`.
* `credentials[]` — array of `{ name, role, initials, color }`.

### `interests`

Purpose: interests cards.

Fields:
* `num` — string.
* `title` — string.
* `text` — string.

### `meta`

Purpose: per-page SEO metadata.

Fields per page:
* `title` — string.
* `description` — string.
* `keywords` — string (optional).

## Data Flow

1. `components/data.js` exports all content objects.
2. Pages and components import the objects they need.
3. The Next.js build bundles the data into the client.
4. Components render the data directly; no fetch, no cache, no persistence.
5. User interactions only mutate local React state; they do not modify the source data.

## ER Diagram

No relational diagram is applicable because there is no database or runtime data store.

## Relationships

* `pages/*` → `components/data.js` (content dependency).
* `SelectedWorks.jsx` → `projects[]` (array render).
* `Stats.jsx` → `about.stats[]` (array render).
* `InteractiveStat.jsx` → `about.sscShowcase` / `about.topShowcase` (showcase object).
* `LiveByProof.jsx` → `liveByProof[]` (array render).
* `FAQ.jsx` → `faq[]` (array render).
* `Footer.jsx` → `site.socials[]` (array render).
* `Seo.jsx` → `meta.*` (per-page metadata).

## Security / Access Rules

* All data is public.
* No secrets or credentials are stored in `data.js`.
* Contact form data is not persisted; it is only used to construct a `mailto:` link.

## Migration Information

* No migrations exist.
* If a backend or CMS is introduced later, `components/data.js` should be treated as the migration source of truth for content fields.

## UNKNOWN

* Whether any hidden or external CMS is planned.
* Whether future projects will use a different data shape.
* Whether the current contact form will remain mailto-only.