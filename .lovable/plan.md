## About page for Selah

Create a new route at `/about` that delivers a calm, text-driven origin story. Wire it into the existing navbar and footer. Match the landing page's design system (tokens in `src/styles.css`, Inter / Inter Tight, framer-motion, `fadeUp` + `stagger` from `src/lib/landing/animations.ts`).

### New file: `src/routes/about.tsx`

- TanStack route with `head()` setting unique title/description/og tags ("About — Selah", "A quieter place to seek truth").
- Renders `<Navbar />` + `<AboutPage />` + `<Footer />` to match `/`.
- Single `<main>` with `max-w-3xl mx-auto px-6` and large vertical rhythm (`py-24 md:py-32`, `space-y-16`).

### New file: `src/components/about/about-page.tsx`

Sections, all using `motion` + `fadeUp` + `viewportOnce`:

1. **Hero**
   - Eyebrow label `About Selah` (uppercase, tracking-wider, `text-muted-foreground`).
   - H1 `font-display`, ~text-5xl: "A quieter place to seek truth."
   - Sub: "Selah was built for moments when faith feels fragile—and truth matters most."
   - Centered, no CTA. Soft `var(--gradient-hero)` radial behind hero only.

2. **Story** — single column, `prose`-like spacing, `text-lg leading-relaxed text-foreground/85`, paragraphs revealed with `stagger`. Five parts in the exact order from the brief:
   - Origin in prayer (opens with "Selah didn't start as a product. It started in prayer.")
   - Connection (one short paragraph, understated)
   - The realization (shared problem: truth hard to find, scripture out of context, noisy advice → insight pull-quote)
   - Product origin ("Selah was built from that realization." + 4-bullet list: search your struggle / find biblical truth / understand scripture in context / receive prayer support)
   - What Selah is (contrast: not a social platform, not built for attention → quiet space for truth, prayer, reflection, community)
   - One pull-quote styled with left border + italic for the key insight line.

3. **Divider** — thin centered hairline (`w-16 h-px bg-border`).

4. **Why "Selah"**
   - H2 "Why 'Selah'".
   - Short paragraph on the Psalms meaning: pause, reflect, breathe.
   - Closing line styled larger/italic: "Selah is a pause in the noise."

5. **Signature**
   - Small centered muted line: "Built from prayer, across distance."

### Edit: `src/components/landing/navbar.tsx`

- Add an "About" link using `<Link to="/about">` from `@tanstack/react-router` (place alongside existing nav items). Keep existing styles.

### Edit: `src/components/landing/footer.tsx`

- Add an About link in the footer nav for parity.

### Design + accessibility

- All colors via existing tokens (`--foreground`, `--muted-foreground`, `--border`, `--gradient-hero`). No raw hex.
- Semantic `<section aria-labelledby>` per block, single `<h1>`, `<h2>` for "Why Selah".
- `prefers-reduced-motion` already handled globally in `styles.css`.
- Line length capped by `max-w-3xl`; `leading-relaxed`; high-contrast body text.

### Out of scope

- No images, no new tokens, no DB changes, no new dependencies.
- No changes to landing sections or waitlist flow.
