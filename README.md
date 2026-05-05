# Handoff: Holzhammer Grassau — Website Redesign

## Overview
A modern redesign concept for **Holzhammer Grassau**, a Bavarian household-goods family business (Küche · Tisch · Freizeit) in Grassau/Chiemgau, founded 1952. The site is a single long-form marketing page with sections for hero, sortiment (categories), story, opening hours, product showcase, news/events, contact, and newsletter.

## About the Design Files
The file in `reference/index.html` is a **design reference created in HTML/CSS/JS** — a prototype that shows intended look, layout, copy, and behavior. It is **not production code to copy directly**.

The task is to **recreate this design in an Astro + React codebase** using Astro's component model, partial hydration (`client:visible` / `client:idle`), and best practices. Use React only for genuinely interactive islands (live status badge, hours table, scroll-driven effects, marquee). Static layout, type, and structural sections should be plain `.astro` components for performance.

## Target Stack
- **Astro 4+** with the React integration (`@astrojs/react`)
- **TypeScript**
- **Tailwind CSS** (`@astrojs/tailwind`) — recommended for design tokens; alternatively use CSS variables in `src/styles/tokens.css` mirroring the values below
- **Fonts via `@fontsource`** packages (`@fontsource/playfair-display`, `@fontsource/manrope`, `@fontsource/jetbrains-mono`) — preferred over Google Fonts CDN for performance
- No external UI library required. Hand-build components.

## Suggested Project Structure
```
src/
  components/
    Nav.astro                  // top bar + sticky nav (uses NavBehavior.tsx island)
    NavBehavior.tsx            // scroll listeners, status dot
    Hero.astro                 // static hero markup
    HeroParallax.tsx           // requestAnimationFrame parallax on hero image
    Marquee.astro              // pure CSS marquee, no JS
    Sortiment.astro            // category grid (12-col asymmetric)
    Story.astro                // founder story + pull quote
    Hours.astro                // server-rendered table; HoursStatus.tsx hydrates today row
    HoursStatus.tsx            // computes today/open/next from `hoursData`
    Showcase.astro             // offset grid of product placeholders
    Events.astro               // 3-up news/events
    Contact.astro              // address block + illustrated map (pure CSS)
    Newsletter.astro
    Footer.astro
    primitives/
      Reveal.tsx               // IntersectionObserver wrapper, adds .in class
      ScrollProgress.tsx       // top progress bar + side-year label
  layouts/
    Base.astro                 // <html>, fonts, meta, ScrollProgress island
  pages/
    index.astro
  styles/
    tokens.css                 // CSS custom properties (see Design Tokens)
    global.css
  lib/
    hours.ts                   // hoursData + helpers (fmt, getTodayStatus)
```

## Fidelity
**High-fidelity.** Recreate pixel-perfect: exact colors (oklch), type scale, spacing, animations, and copy from the reference.

## Page Sections (top to bottom)

### 1. Top status bar (fixed, h ~38px)
- Background `oklch(0.22 0.015 60)` at 95% opacity, text cream `oklch(0.985 0.012 85)`
- Left: pulsing dot (green when open, terracotta when closed) + status text + phone number
- Right: address + email
- Hides on scroll-down (translateY(-100%)), shows on scroll-up
- Status text computed live from `hoursData` (see Interactions)

### 2. Sticky main nav (sits below topbar)
- Backdrop blur (14px) + saturate(1.3); transparent background that solidifies after 40px scroll
- Brand mark: 40×40 outlined square with italic Playfair "H", rotates -6° on hover
- Brand wordmark: "Holzhammer" Playfair 20px + "Grassau · seit 1952" JetBrains Mono 9px / 0.22em
- Links: Sortiment · Geschichte · Öffnungszeiten · Aktuelles · Kontakt — 14px, animated underline (terracotta) grows on hover
- CTA pill "Besuchen →": 1px outlined, fills dark on hover

### 3. Hero (full-viewport, 2-col grid 1.3fr/1fr)
- Left: eyebrow "Chiemgau · Bayern · seit 1952" with a 40px hairline before it
- Headline (Playfair 56–132px clamp): `Küche · Tisch & Freizeit — mit Herz geführt.` — "·" and italic words in terracotta/`ink-soft`
- Sub copy + meta row (Gegründet 1952 · ≈ 4 200 Artikel · Inh. Stefanie Kühberger), Playfair italic 22px values with mono labels
- Right: 3:4 frame with parallax inner div (`hero-img`) — currently a CSS-illustrated placeholder vessel; **replace with real photography** (a CMS slot or static `/public/hero.jpg`). Keep the parallax behavior and the small mono caption tag bottom-left.
- Rotating circular badge top-right ("Handverlesen im Chiemgau · Est. MCMLII") — 30s `@keyframes spin`
- Bottom-left scroll hint with animated arrow

### 4. Marquee (h ~64px)
- Pure CSS `@keyframes marquee` translating a flex track 50% over 50s
- Content: Porzellan · Pfannen · Kaffeemaschinen · Gläser · Besteck · Gartenmöbel · Grills · Kerzen · Brotdosen · Raclette · Stabmixer · Wohnaccessoires (× 2 for seamless loop)
- Playfair italic 32px, dot separators in accent color
- Don't animate from JS; CSS-only.

### 5. Sortiment (categories grid)
- Section header: 1fr/2fr two-col, mono "§ 01 — Sortiment" + lead copy + huge italic h2
- Asymmetric 12-col grid with 2px gap on a `--line-soft` background:
  - **01 Küche** — `tall` (col span 4, row span 2) — terracotta visual orb
  - **02 Tisch** — `wide` (col span 8) — sage visual orb
  - **03 Grill & Garten** — col span 4
  - **04 Geschenkideen** — col span 4 — terracotta orb
  - **05 Kinder** — `full` (col span 12), inverted dark (ink bg + cream text), horizontal layout
- Each card: number "01 / Küche" mono · Playfair title 38px · description · tag pills · arrow link
- Hover: background lightens, decorative orb scales 1.15 + offsets, arrow icon translates +6px

### 6. Geschichte (story)
- 2-col 1fr/1fr, gap 80px
- Left: 4:5 portrait placeholder with diagonal hatch pattern + giant year "1952" in italic
- Right: Playfair h3, body paragraphs (Manrope 16/1.75, max-width 520px), pull quote (italic 24px, 2px terracotta left border), signature row with hand-italic name + meta
- Body copy:
  > "Wir verkaufen keine Trends. Wir verkaufen Dinge, die man behält."

### 7. Öffnungszeiten (full-bleed dark section)
- Background `--ink`, text cream
- 2-col layout: left = eyebrow + title + status card; right = day rows
- Status card: 1px hairline border, big dot + label + italic value
- Day rows: grid `120px 1fr auto`, italic day name + mono times + note
- Today row: highlighted in terracotta-tinted text, padded-left + `→ ` prefix; on hover any row pads-left 12px (transition 400ms)
- Hours data:
  ```ts
  Mo–Fr: 08:30–12:30 · 14:00–18:00
  Sa:    08:30–12:30
  So:    Ruhetag
  ```

### 8. Showcase (offset product grid)
- 12-col grid, 24px gap
- 7 items with intentional vertical offsets (`margin-top: 0/80/40/0/-40/60/120px`) to create rhythm
- Each item: 4:5 placeholder with radial gradient + diagonal hatch + small mono caption tag, then below: Playfair italic title + mono category + small description
- Hover: card translateY(-8px), 600ms ease

### 9. Aktuelles (3-up events)
- Single row of 3 cards inside a 1px-border container with vertical dividers
- Mono date in terracotta, Playfair title 28px, body copy, "Mehr erfahren →" link with translating arrow on hover
- Hover: bg shifts to `--bg-soft`

### 10. Kontakt
- 2-col card, 1px border, min-height 560px
- Left: address h3 (Playfair 52px), 2×2 info grid (Telefon, E-Mail, Fax, Anfahrt), CTA buttons "Route planen" (filled dark, terracotta on hover) + "Anrufen" (ghost outline)
- Right: **CSS-illustrated map** (gradient sage background, grid lines, three rotated road bars, several block rectangles, a pulsing pin with ring animation, compass "N" badge). For production, **replace with an embedded Google Map / Mapbox** or keep as decorative + link to Maps.

### 11. Newsletter
- Soft card (bg `--bg-soft`), 2-col
- Playfair h3 with italic emphasis, paragraph, then minimal email field with bottom border + italic "Anmelden →" submit
- Tiny mono fine print

### 12. Footer
- Dark `--ink` bg
- 4-col: brand block (Playfair "Holzhammer." with terracotta period, mono tagline, paragraph) + 3 link columns (Sortiment, Geschäft, Rechtliches)
- Bottom row: 1px top divider, 3-up mono small print

## Interactions & Behavior

### Scroll effects (in `ScrollProgress.tsx` / `NavBehavior.tsx`)
- **Progress bar**: 2px terracotta strip at top, width = `scrollY / (body.scrollHeight - innerHeight) * 100%`
- **Nav scrolled state**: toggle `.scrolled` after 40px (adds bg + 1px border)
- **Topbar hide**: when `y > 140 && y > lastY` → `translateY(-100%)`; else show. Nav `top` shifts 0 ↔ 38px in step.
- **Side year**: fixed left:20px, mid-y, rotated -90°. Visible when `y > 0.6 * vh && y < scrollHeight - 400`. Text: "SEIT 1952 · GRASSAU · CHIEMGAU".
- **Hero parallax**: `hero-img` `translateY(scrollY * 0.18) scale(1.05)` while `y < vh * 1.2`. Use rAF, not direct scroll handler.

### Reveal animations
- `IntersectionObserver` (threshold 0.12, rootMargin `0px 0px -60px 0px`)
- Element starts at `opacity:0; translateY(30px)`; on intersect adds `.in` → `opacity:1; transform:none`
- Transition: `0.9s cubic-bezier(.2,.7,.2,1)`
- Stagger via classes `.d1 .. .d5` adding 80–400ms delay

### Live opening status
Implement in `lib/hours.ts`:
```ts
export type DayHours = { day: string; open: [number, number][] };
export const hoursData: DayHours[] = [
  { day: 'Montag',     open: [[8.5,12.5],[14,18]] },
  { day: 'Dienstag',   open: [[8.5,12.5],[14,18]] },
  { day: 'Mittwoch',   open: [[8.5,12.5],[14,18]] },
  { day: 'Donnerstag', open: [[8.5,12.5],[14,18]] },
  { day: 'Freitag',    open: [[8.5,12.5],[14,18]] },
  { day: 'Samstag',    open: [[8.5,12.5]] },
  { day: 'Sonntag',    open: [] },
];
export const fmt = (h: number) => {
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;
};
export function currentStatus(now = new Date()) {
  const idx = now.getDay() === 0 ? 6 : now.getDay() - 1;
  const h = now.getHours() + now.getMinutes() / 60;
  const slots = hoursData[idx].open;
  const cur = slots.find(([a,b]) => h>=a && h<b);
  const next = slots.find(([a]) => a > h);
  if (cur)  return { open: true,  label: 'Jetzt geöffnet', detail: `schließt um ${fmt(cur[1])}` };
  if (next) return { open: false, label: 'Derzeit geschlossen', detail: `öffnet um ${fmt(next[0])}` };
  return { open: false, label: 'Heute geschlossen', detail: 'morgen wieder für Sie da' };
}
```
Render the hours table on the server (Astro), then hydrate a small `HoursStatus.tsx` for the live dot/text using `client:idle`. Avoid hydration mismatch — render the static "—" until mount, then swap in the computed status.

### Newsletter form
- Native `<form>` with `onSubmit` preventing default; show a non-blocking confirmation (toast or inline). Wire to provider later.

## Design Tokens

### Colors (oklch)
```css
--bg:         oklch(0.972 0.012 82);   /* warm cream page bg */
--bg-soft:    oklch(0.945 0.018 78);
--bg-warm:    oklch(0.91  0.028 72);
--ink:        oklch(0.22  0.015 60);   /* near-black warm */
--ink-soft:   oklch(0.42  0.018 60);
--ink-mute:   oklch(0.58  0.015 60);
--line:       oklch(0.85  0.02  72);
--line-soft:  oklch(0.90  0.015 72);
--accent:     oklch(0.58  0.12  45);   /* terracotta */
--accent-deep:oklch(0.48  0.11  42);
--sage:       oklch(0.52  0.045 140);
--cream:      oklch(0.985 0.012 85);
--stone:      oklch(0.32  0.018 60);
--status-open:   #6bcf8e;
--status-closed: #d97757;
```

### Typography
| Role     | Family             | Notes |
|----------|--------------------|-------|
| Display  | Playfair Display 400/500/italic | Hero, h2/h3, pull quote, signature |
| Body     | Manrope 300–700    | Default sans |
| Mono     | JetBrains Mono 400/500 | Eyebrows, labels, mono captions, fine print |

Type scale (clamp where shown):
- Hero h1: `clamp(56px, 9vw, 132px)` / line-height 0.95 / tracking -0.025em
- Section h2: `clamp(42px, 5.4vw, 76px)` / 1.02 / -0.02em
- Story h3: 48px / 1.1 / -0.015em
- Cat title: 38px / 1.05
- Body: 16px / 1.65
- Eyebrow / mono labels: 11px / tracking 0.22em / uppercase

### Spacing & layout
- Section padding: `140px 32px` desktop · `96px 20px` mobile (<960px)
- Container: `max-width: 1440px; margin: 0 auto`
- Section header grid: `1fr 2fr; gap: 56px; margin-bottom: 80px`
- Section gap (between adjacent sections): inherent via section padding

### Radii
- Almost everything is square (`--radius: 2px`)
- Pills: `999px` (nav CTA, contact buttons)
- Decorative orbs: `50%`

### Shadows
- Hero placeholder vessel: `inset -20px -30px 60px oklch(0.55 0.05 50 / .3), inset 15px 20px 40px oklch(0.99 0 0 / .6), 0 40px 80px oklch(0.3 0.05 50 / .2)`
- Map pin: `0 6px 20px oklch(0.3 0.1 45 / .4)`
- Status dot pulse: `0 0 0 4px <color>/25%`

### Easing
- Standard: `cubic-bezier(.2, .7, .2, 1)`
- Hover transitions: 300–600ms
- Reveal: 900ms

## Animations to keep
- Status dot pulse — 2.2s infinite
- Spinning hero badge — 30s linear infinite (counter-rotated inner content for legibility)
- Marquee — 50s linear infinite, translate -50%
- Map pin bob — 3s ease-in-out
- Map pin ring — 2s ease-out (scale 1 → 2.2, opacity 0.5 → 0)
- Scroll-hint arrow translate — 2s ease-in-out

## Responsive behavior
Single breakpoint at `max-width: 960px`:
- Topbar right + nav links → hidden (add a hamburger menu in production)
- Hero → single column
- Section header → single column
- Cats → all 12-col span, min-height 260px
- Story / Hours / Contact / Newsletter → single column
- Showcase → 6-col grid, all items span 6, no offsets
- Events → stacked, dividers become bottom borders
- Footer → 2×2

In production add 1280px and 600px breakpoints for finer control.

## Content (German, copy verbatim)

### Business facts
- **Name**: Holzhammer
- **Tagline**: Küche · Tisch · Freizeit
- **Address**: Rottauer Straße 9, 83224 Grassau, Bayern
- **Phone**: +49 (0) 8641 · 22 42
- **Fax**: 08641 · 95 50 09
- **Email**: info@holzhammer-grassau.de
- **Founded**: 1952
- **Owner**: Stefanie Kühberger (3rd generation)
- **Inventory size**: ≈ 4 200 Artikel
- **Status note**: address, owner name, and SKU count are placeholders/best-guesses pulled from the reference HTML — verify against the real business before publishing.

### Section copy
All headings, body, and event content lives in `reference/index.html`. **Move strings into a typed `src/content/` collection (Astro Content Collections)** so non-devs can edit later. Suggest schemas:
- `categories` (slug, number, title, italic, description, tags[], variant: 'tall'|'wide'|'default'|'full')
- `events` (date, title, body, link)
- `showcase` (title, category, description)

## Assets
- **No real photography in the reference** — all hero/story/showcase images are CSS gradients with a "Platzhalter" caption. The dev will need real photos. Suggested slots:
  - `/public/photos/hero.jpg` (3:4)
  - `/public/photos/story-1952.jpg` (4:5, sepia/archive feel)
  - `/public/photos/showcase-{1..7}.jpg` (4:5)
- **Map**: replace illustrated map with a real embed. Coordinates for Rottauer Straße 9, Grassau: approximately `47.7763° N, 12.4503° E`.
- **Favicon / OG image**: not designed; produce alongside.

## Accessibility checklist
- All interactive elements need visible `:focus-visible` rings (the reference omits these — add them in production)
- Marquee should `aria-hidden="true"` (already set) and respect `prefers-reduced-motion: reduce` → pause it; also disable hero parallax + reveal transforms under reduced motion
- Color contrast: terracotta on cream passes AA for large text only; keep terracotta off body copy
- Status dot communicates open/closed via color only — also expose via `aria-label` on the status text
- Form: associate label with input, even if visually hidden

## Files in this bundle
- `reference/index.html` — full HTML/CSS/JS prototype, single file. Reference for visuals, animations, copy, hours data, and section structure.
- `scaffold/` — starter Astro + React + Tailwind project with design tokens wired up, three fully-built sections (Nav, Hero, Hours, Marquee), shared interaction logic (`NavBehavior.tsx`), and stubs for the remaining sections. See `scaffold/README.md` for setup.

## Suggested implementation order
1. Scaffold Astro + React + Tailwind, set up fonts via `@fontsource`, drop tokens into `tailwind.config` (extend `colors`, `fontFamily`) or a `tokens.css`.
2. Build `Base.astro` layout with global styles, fonts, and `<ScrollProgress client:idle />`.
3. Static sections first as `.astro`: Hero, Marquee, Sortiment, Story, Showcase, Events, Contact, Newsletter, Footer.
4. Add interactive islands: `NavBehavior.tsx`, `HoursStatus.tsx`, `HeroParallax.tsx`, `Reveal.tsx`.
5. Wire content collections + replace inline strings.
6. Swap CSS-illustrated placeholders for real photography & a real map.
7. Lighthouse pass — should hit 95+ across the board with this stack.
