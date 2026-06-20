## 1. Hero Section

**Background richness**
- Keep `hero-bible.jpg` but bump opacity from `0.18` → `~0.28` and shift `background-position` slightly.
- Layer a soft rainbow wash above the photo (below content) — a single low-opacity (≈8–12%) conic/linear gradient using the existing semantic tone tokens (`--truth`, `--primary`, `--prayer`, `--journal`, `--success`) so it ties to the brand and reads as the "rainbow after the storm" motif without becoming loud.
- Keep the existing `--gradient-hero` wash and top/bottom fades so text contrast holds.

**Live waitlist count**
- New server function `getWaitlistCount` in `src/lib/landing/waitlist.functions.ts` using the `supabaseAdmin` client (table denies SELECT to anon/authenticated) returning `{ count: number }` via `.select('*', { count: 'exact', head: true })`. Public (unauthenticated) read-only — only returns an aggregate count, no PII.
- In `Hero`, replace the hardcoded `1,200+` with a `useQuery` against `getWaitlistCount` (TanStack Query already in router context). While loading or if `count === 0`, show a graceful fallback copy: *"Be one of the first believers on the waitlist."* Otherwise: *"{count} {believer/believers} on the waitlist"* (singular/plural handled).
- After a successful submit in the existing waitlist form, call `queryClient.invalidateQueries({ queryKey: ['waitlist-count'] })` so the badge ticks up live. (Locate the waitlist form component — likely in `cta-section.tsx` — and wire the invalidation there.)

## 2. Truth Before Noise Section (`truth-search-demo.tsx`)

**Remove prescriptive content**
- Delete the "In plain English" `ContextCard` (the `prayer`-toned one).
- Delete the bottom Prayer `Layer` block (`HandHeart` + `entry.prayer`).
- The `ContextCard` grid becomes 2 columns: "About the book" and "Written to". `entry.plain` and `entry.prayer` fields stay in `mock-data.ts` (unused) — no data migration needed.

**Add an "Explore more" quick-jump array**
- Below the Verse `Layer`, add a horizontal scroll / wrap of small pill buttons grouped by Old/New Testament: a curated set of 10–14 commonly searched books (Genesis, Psalms, Proverbs, Isaiah, Matthew, John, Romans, 1 Corinthians, Philippians, James, 1 Peter, Revelation, etc.). These are visual-only on the landing page — `onClick` is a no-op with a subtle "Opens in the app" tooltip, matching the existing demo-only pattern (the verse search input also doesn't hit a backend).
- Also add a second row of pill buttons for a few additional struggles/themes ("Doubt", "Loneliness", "Forgiveness", "Hope") to telegraph breadth without implementing them.

**Card visual polish**
- Lift the remaining cards: stronger border (`border-border` → `border-border/80`), slightly larger radius, more padding, a tone-tinted top border accent (3px gradient using the card's tone token), and a hover lift (`-translate-y-0.5` + `--shadow-elegant`).
- Make the active struggle's verse `Layer` visually anchor: bigger reference text, scripture font weight bump, a subtle tone-tinted background instead of plain `bg-background/95`.

## 3. Prayer Map Section (`prayer-map.tsx` + `world-map.tsx`)

**Connection arcs between markers**
- Add an SVG overlay inside the map container (same `viewBox` as `WORLD_MAP_DIMENSIONS`) drawing curved great-circle-style arcs between a handful of marker pairs to suggest the global prayer network.
- Use the `project` function already passed via the `markers` render-prop — extend the prop to also expose a sibling render slot for "connections" (or simply render a second `<svg>` absolutely positioned over the map using the same projection: compute pairs in JS, draw quadratic Bézier `path`s with a control point lifted above the midpoint).
- Curate ~6–8 meaningful pairs (e.g. US↔Brazil, UK↔Nigeria, India↔Philippines, Korea↔Australia, US↔UK, Nigeria↔India) — not a full mesh, which would be visually noisy.
- Style: 1px stroke, dashed, low-opacity (~0.35) using `currentColor` so it inherits `text-foreground/40`. Animate with `stroke-dashoffset` so the arcs slowly "draw" on a loop (respects `prefers-reduced-motion`: static when reduced).
- Optional small "pulse" dot traveling along each arc (Framer Motion `motion.circle` animating `offsetDistance` or a keyframe along the path) to reinforce the "interconnected" idea. Keep it subtle — one dot per arc, slow.
- Z-order: arcs render BELOW marker buttons but ABOVE the country geographies, so connections don't visually swallow the markers.

**Out of scope:** no copy changes to the section header, no changes to legend, no changes to stat cards, no changes to Open Wall / other sections.

---

## Technical Notes

**Files touched:**
- `src/components/landing/hero.tsx` — bg layer, live count badge
- `src/lib/landing/waitlist.functions.ts` — add `getWaitlistCount` server fn
- `src/components/landing/cta-section.tsx` (or wherever the waitlist form lives) — invalidate count query on submit
- `src/components/landing/truth-search-demo.tsx` — remove prescriptive cards, add pill quick-jump, restyle cards
- `src/components/landing/prayer-map.tsx` — connection arcs overlay
- `src/components/landing/world-map.tsx` — optionally expose a `connections` render-prop alongside `markers`

**Risks / call-outs:**
- `getWaitlistCount` is a public unauthenticated server fn returning only an aggregate — safe by design (no row data), and `supabaseAdmin` is loaded inside the handler per the server-runtime rules.
- The waitlist form location needs a quick read before wiring invalidation; if it lives in a child of `cta-section.tsx` the same wiring applies.
- Arc projection uses the `geoEqualEarth` projection already in `world-map.tsx`; great-circles can be approximated with `d3-geo`'s `geoInterpolate` if a curved-on-globe feel is preferred over a simple Bézier.
