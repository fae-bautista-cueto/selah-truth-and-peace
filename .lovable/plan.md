## Goal
Make the Prayer Map section feel like one strong landing-page visual: a detailed world map, glowing prayer markers, and the personal stats teaser. Remove everything the Open Wall already covers.

## What gets removed from `src/components/landing/prayer-map.tsx`
- Right column with `PrayerCard` list, "Recent prayers" header, clear button, "View N more" toggle — duplicates Open Wall.
- Submit form (category select + input + Post button) — duplicates Open Wall's "Add yours" flow.
- `PrayerCard` component, `CountUp` is kept (used by stats), `Card` type, `cards`/`filtered`/`visible`/`showAll`/`body`/`category`/`pulseId`/`extraMarker` state, the `submit` handler — all deleted.
- Unused imports: `Send`, `samplePrayers`, `PrayerActions`, the `Select*` components, `toast`, `AnimatePresence`, `useMemo`.

## What stays / changes
- Section header unchanged.
- Map container becomes full-width (no more `lg:grid-cols-[1.15fr_1fr]`), wider aspect ratio (`aspect-[2/1]`) so the new map breathes.
- Marker click still toggles `active` for hover/tooltip + dimming, but no longer filters a card list. Keep tooltips and the heatmap glow — that's the storytelling.
- Category legend below the map stays as a visual key (color → category). It still toggles `categoryFilter` to dim non-matching markers on the map.
- Personal stats grid (4 cards) stays exactly as-is.

## New world map
Replace the hand-drawn polygons in `src/components/landing/world-map.tsx` with a real geographic map using `react-simple-maps` + a topojson world atlas.

- `bun add react-simple-maps d3-geo` and `@types/react-simple-maps` (dev).
- Add `world-atlas` (npm package, public-domain Natural Earth data) for the topojson — use the 110m countries file for crisp landing-page performance.
- New `WorldMap` renders a `ComposableMap` with `projection="geoEqualEarth"` (better than Mercator for a "whole world" feel), a `Geographies` loop drawing each country as a `Geography` with `fill="currentColor"`, `stroke="currentColor"`, low opacity fill (~0.18) and slightly darker stroke (~0.35) so borders read.
- Keep the `text-foreground/30` parent control by using `currentColor` everywhere — no API change for the parent.
- Recalibrate `prayerMarkers` in `src/lib/landing/mock-data.ts`: current markers use raw `x%/y%` over the old SVG's bounding box. Convert each to `[longitude, latitude]` and project through the same `geoEqualEarth` projection inside the map, then render markers as absolutely-positioned glow buttons in a wrapper div using the projected pixel coords. Wrapper uses `ResizeObserver` (or fixed viewBox + percentage math) so markers stay aligned on resize.

### Marker rendering detail
- `WorldMap` accepts an optional `markers` render-prop that receives `(project: (lonLat) => [x, y])`. The Prayer Map passes a function that renders the existing button JSX positioned with the projected coordinates. This keeps all marker styling/animations in `prayer-map.tsx` and the map component pure-visual.

## Files touched
- `src/components/landing/prayer-map.tsx` — large simplification.
- `src/components/landing/world-map.tsx` — full rewrite using `react-simple-maps`.
- `src/lib/landing/mock-data.ts` — change `prayerMarkers` from `{x, y}` percentages to `{coordinates: [lon, lat]}` (keep `country`, `category`, `count`, `id`).
- `package.json` / `bun.lock` — add `react-simple-maps`, `d3-geo`, `world-atlas`, `@types/react-simple-maps`.

## Out of scope
- No changes to Open Wall, Hero, navbar, or any other section.
- No backend, no copy rewrites beyond removing the now-orphaned right-column header text.
- Country borders only — no terrain, no labels, no zoom/pan controls (this is a landing visual, not an interactive globe).

## Risk / fallback
If `react-simple-maps` causes SSR issues under TanStack Start (it uses d3 which is ESM-only), wrap the map render in a `useEffect`-gated mounted flag and render a static placeholder during SSR. Verified at build time.
