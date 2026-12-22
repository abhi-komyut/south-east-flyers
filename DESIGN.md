# South East Flyers: DESIGN.md

The visual system for southeastflyers.com.au (December 2026 redesign). Read with `PRODUCT.md`.
Tokens live in `app/globals.css`, shared blocks in `app/components/landing.tsx`.

## Feel

Confident local operator, premium and direct. Full-width photography fading into deep teal, big tight
headings, generous space, one accent colour. Never SaaS, never a bargain courier, no cartoon illustration.

## Colour tokens

| Token | Value | Use |
|---|---|---|
| `teal-deep` | `#053F3F` | Header, heroes, GPS and suburb bands, lead review, footer |
| `navy` (historical name) | `#046B6B` | Links, big numbers, quote band, step lines |
| `ink` / `body` / `muted` | `#10302F` / `#3E5251` / `#4B5E5D` | Headings / paragraphs / captions |
| `cream` (historical name) | `#EEF3F2` | Section tint, callouts, small review cards. Not beige any more |
| `cta` / `cta-hover` | `#E97B1F` / `#F2913F` | Quote buttons, review stars, flyer marks on the map. Nothing else |
| `field-border` / `line` | `#A9B5B4` / 12% ink | Inputs / hairlines |

CTA text is always `ink` on orange, never white (white fails WCAG AA).

## Typography

Archivo for everything (`--font-archivo`). `.font-display` sets weight 650 and -0.028em tracking.
Sentence case, no uppercase labels above headings. One role ladder, applied by role not by page:

| Role | Size | Use |
|---|---|---|
| `display` | `clamp(42px, 6.6vw, 96px)`, hero up to `clamp(52px, 9vw, 136px)` | Homepage and inner-page hero H1s |
| `h1` | `clamp(38px, 4.7vw, 68px)` | Standard page H1 |
| `h2` | `clamp(34px, 4.3vw, 60px)`, editorial up to 42px | Section headings |
| `lead` | 17px to `clamp(17px, 1.45vw, 21px)`, LH 1.55–1.65 | Intro paragraph under a heading |
| `body` | **17px, LH 1.65** (dense tables may floor at 16px) | All reading copy: paragraphs, FAQ answers, use-case notes |
| `label` | 15px, weight 600 | Form labels, nav, buttons, review source |
| `caption` | 14px | Figure captions, map disclaimers |
| `micro` | 13px | Footer legal, breadcrumbs, "no spam" microcopy |

Body is one size everywhere (17px) — never drop reading prose to `text-base`/16px or 15px. Measure stays 62–72ch.

## Space and shape

- Content width 1248px, gutter `clamp(20px, 4vw, 48px)`.
- `.section-pad` (76 to 124px top and bottom) on every full-width section. Sections must never feel cramped.
- Radius: 6px cards and images, 4px buttons and inputs. No pills.
- Shadow only on panels that overlap a hero, a teal band or a photo.

## Components

`PageHero` (photo, `rightSlot`, or text only), `QuoteBar` (home), `FactsStrip`, `LogoWall` + `LogoSlider`,
`Reviews`, `Section` (heading left, copy right), `Callout`, `StepsBand`, `HowItWorks`,
`RouteMap`, `SuburbFinder` (search, map and list in step; data in `suburbMapData.ts`), `QuickQuoteForm`, `FAQSection`, `MobileCallBar`.

## Motion

Hero settles on load, logos loop with a pause button, photos wipe open, the GPS route draws as you scroll,
step lines draw in order. Scroll effects use CSS view timelines inside `@supports`, so other browsers
get the finished state. Everything stops under `prefers-reduced-motion`.

## Photos to replace

AI-made stand-ins: `hero-street`, `ebike-lg`, `letterbox-close`, `letterbox-hand`, `walker-*`, `ind-*`. Swap for a real shoot and keep
the file names. `delivery-real.jpg` is the real one. Do not bring back `gps-strava.jpg` (it shows San Francisco).

## Bans

Em dashes in copy, gradient text, glassmorphism, side-stripe borders, counters that render "0" to crawlers,
invented stats, edited review quotes, national or Sydney wording, any GST mention.


## Inner page layouts

- `PageHero` has four treatments: `wide` (homepage photo), `map` (suburb pages: the page's own suburb lit on `SuburbHeroMap`), `image` (oversized headline above a photo and route map) and text or `rightSlot`.
- Wrap runs of `Section` in `SectionGroup`. The first opens large beside a photo, checklists (`Bullets`) go full width, and the rest pair into light and dark panels. Use `lead={false}` for a run that is not the page opening.
- `FactsStrip` is a ruled row, not a floating card. `Callout` sits on the Melbourne map. `StepsBand` strings steps along a dotted walking route beside a photo; only the homepage uses `layout="row"`.
- Layout only: never change page copy to suit a layout.
