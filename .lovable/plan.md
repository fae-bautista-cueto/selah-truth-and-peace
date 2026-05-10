# Selah — Premium Landing Page

A quiet, grounded, modern-spiritual landing page built on the project's existing TanStack Start + Tailwind v4 + shadcn stack, with Framer Motion for calm motion and Lovable Cloud storing waitlist emails.

## Scope

Single-route landing page at `/` with all sections from the brief, fully responsive (mobile-first), accessible (semantic HTML, focus states, aria labels), and SEO-ready (unique title, meta description, og tags on the root route).

## Tech mapping (Next.js spec → this project)

- Next.js App Router → TanStack Start file-based routes (`src/routes/index.tsx`)
- `app/globals.css` → existing `src/styles.css` (Tailwind v4, oklch tokens)
- `app/layout.tsx` → existing `src/routes/__root.tsx` (update head meta + Inter/Inter Tight fonts)
- shadcn UI components → already installed under `src/components/ui/*`
- Framer Motion → install `framer-motion`
- Lucide icons → already available via shadcn (`lucide-react`)
- Waitlist storage → Lovable Cloud (Supabase) `waitlist_signups` table

## Design tokens (added to `src/styles.css`)

Convert the spec's hex/rgba palette to oklch and register as semantic tokens:

```
--background        #FAF8F4   (warm off-white)
--foreground        #1F2937
--muted-foreground  #6B7280
--primary           #5B6CFF   (primary accent)
--primary-glow      rgba(91,108,255,0.15)
--prayer            #7C3AED
--truth             #2563EB
--journal           #F59E0B
--success           #10B981
--border            rgba(0,0,0,0.08)
--card              rgba(255,255,255,0.75)  (glass)
--gradient-hero     radial soft warm → primary glow
--shadow-elegant    0 10px 40px -10px color-mix(primary 25%, transparent)
```

Dark variant for the Context section only (locally scoped, not site-wide).

Typography: load Inter + Inter Tight from Google Fonts via `<link>` in `__root.tsx` head; map to Tailwind via `font-display` (Inter Tight) and default sans (Inter).

## File structure

```
src/
  routes/
    index.tsx                  (composes all sections, head meta)
  components/
    landing/
      navbar.tsx
      hero.tsx
      hero-mockup.tsx          (4-layer animated card stack)
      truth-search-demo.tsx
      context-layer.tsx
      prayer-map.tsx
      circles-section.tsx
      journal-section.tsx
      social-proof.tsx
      cta-section.tsx
      footer.tsx
    ui/                        (existing shadcn — reuse button/card/badge/input)
  lib/
    landing/
      animations.ts            (variants: fadeUp, stagger, springs)
      mock-data.ts             (verses, prayers, circles, stats)
      waitlist.functions.ts    (createServerFn → insert email)
  assets/
    hero-bible.jpg             (AI-generated, warm morning light)
    journal-bible.jpg          (AI-generated, journal + Bible)
```

Other sections use gradients/glassmorphism + product mockups — no stock photos (per your choice).

## Section-by-section

1. **Navbar** — sticky, transparent → glass+shadow on scroll (scrollY listener), slides down on mount. Links scroll to in-page sections (Truth, Prayer Map, Circles, Journal). CTA button scrolls to waitlist.
2. **Hero** — two columns. Left: micro-label badge, H1 (Inter Tight 72/42), sub, two CTAs, social proof line. Right: 4-layer animated mockup with timed reveals (typing → verses → context → prayer pulse) using Framer Motion `useEffect` timeouts. Background: radial gradient + subtle floating particle dots (CSS + motion). Hero photo softly blended behind right column at low opacity.
3. **Truth Layer** — clickable struggle tags (lust/fear/anger/anxiety/grief). Click crossfades a 3-stack card (verse → context → prayer). Uses mock-data.
4. **Context Layer** — locally dark section (`bg-[oklch(...)]` wrapper, not the global dark class). Three cards with staggered reveal on scroll, hover glow.
5. **Prayer Map** — full-width. SVG world map silhouette with absolutely-positioned glowing markers that pulse on a 3s loop, sized by cluster count. Click expands a floating prayer-card stack with category, anonymous text, Pray / Encourage buttons (counters increment locally).
6. **Circles** — 4-card grid (Family/Church/Bible Study/Friends) with member + active prayer counts, stagger reveal, hover lift. Becomes horizontal carousel on mobile (CSS scroll-snap).
7. **Journal** — split layout. Left: vertical timeline that grows on scroll using `useScroll` + `scaleY`, entries fade in. Right: copy + journal photo.
8. **Social Proof** — three stat cards with count-up on `whileInView` (custom hook with `requestAnimationFrame`).
9. **Final CTA** — centered glass card, gradient blur halo (soft pulse), email input + Join Waitlist button. Submits to server fn, success toast via `sonner`.
10. **Footer** — logo, links, tagline.

## Waitlist (Lovable Cloud)

- Enable Lovable Cloud.
- Migration: `waitlist_signups (id uuid pk default gen_random_uuid(), email text unique not null, created_at timestamptz default now())`. RLS enabled. Policy: allow `INSERT` to `anon` only (no select).
- `src/lib/landing/waitlist.functions.ts`: `joinWaitlist` server fn with Zod validation (`z.string().trim().email().max(255)`), inserts via `supabaseAdmin`, swallows duplicate-key as success.
- Form uses `useMutation`, shows toast on success/error.

## Animation system

`lib/landing/animations.ts` exports reusable Framer Motion variants:
- `fadeUp` (y:24→0, opacity, 0.6s spring)
- `stagger` (children 0.08s)
- `softGlowPulse` (CSS keyframe class in styles.css)
- `mapPulse` (3s loop scale+opacity)

All durations 0.4–1.2s, spring easing, `viewport={{ once: true, margin: "-80px" }}` for scroll reveals. Respect `prefers-reduced-motion` via a small wrapper.

## Responsive

- Hero stacks at `<lg`; H1 drops to 42px.
- Map markers scale down; prayer cards stack below map at `<md`.
- Circles → horizontal scroll-snap at `<md`.
- All sections: `px-6 md:px-10 lg:px-16`, max-w-6xl content, generous vertical padding (`py-24 md:py-32`).

## Accessibility & SEO

- Semantic landmarks: `<header> <main> <section aria-labelledby> <footer>`.
- All interactive elements keyboard reachable; visible `:focus-visible` ring using `--ring`.
- Alt text on both images.
- Single H1 in hero. Section H2s.
- Root route head: title "Selah — Biblical truth and prayer support", meta description (<160), og:title/description/type, twitter card. Canonical implicit.

## Images to generate

Two AI images only (per your choice):
1. `hero-bible.jpg` — person reading Bible alone in warm morning light, soft, cinematic, muted tones matching #FAF8F4 base. (1536×1024)
2. `journal-bible.jpg` — open journal beside Bible, warm desk light, top-down. (1280×960)

## Out of scope

- Real geolocation / live prayer feed (mock data only).
- Auth / user accounts.
- Multi-page routes (Privacy/Terms/About are footer links only — can be added later).

## Implementation order

1. Enable Lovable Cloud + create `waitlist_signups` migration.
2. Install `framer-motion`. Generate 2 images.
3. Add design tokens, fonts, and global animation utilities to `styles.css`.
4. Build `lib/landing/{animations,mock-data,waitlist.functions}`.
5. Build section components (navbar → hero → … → footer).
6. Compose in `src/routes/index.tsx` and update `__root.tsx` head meta.
7. QA: mobile 393px, tablet, desktop; keyboard nav; reduced motion.
