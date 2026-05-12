
# Make Selah more colorful, interactive, and unmistakably Christian

A focused pass on the landing page to bring more life, clearer Christian identity, and real interaction in place of static mocks.

---

## 1. Hero — swap the example struggle

In `hero-mockup.tsx`:
- Change `TYPED` from `"I'm struggling with lust."` to **`"I'm anxious about the future."`**
- Update the two verses shown to match anxiety:
  - **Philippians 4:6–7** — peace that guards your heart
  - **Matthew 6:34** — do not worry about tomorrow
- Update the Context blurb to reference Paul writing from prison to the Philippians about peace beyond understanding.
- Prayer count bubble stays.

## 2. New "John 3:16" verse band

New component `src/components/landing/verse-band.tsx`, inserted between `<Hero />` and `<TruthSearchDemo />` in `src/routes/index.tsx`.

Design:
- Full-width quiet band, warm off-white base with a soft animated radial wash using `--primary` and `--prayer` (low opacity).
- Centered, max-w-3xl, generous vertical padding (`py-20 md:py-28`).
- Small uppercase eyebrow: `The verse this is built on`.
- Large display verse:
  > "For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life."
- Reference line styled with `text-truth`: **John 3:16 · ESV**.
- Subtle scripture-icon flourish on either side; respects `prefers-reduced-motion`.

This makes the gospel anchor explicit without turning the hero religious.

## 3. More color across the page (richer accents, same palette)

Goal: keep warm off-white base, push existing tokens (`--primary`, `--prayer`, `--truth`, `--journal`, `--success`) harder. No new base colors.

Changes:
- **`src/styles.css`**: add two new gradient tokens
  - `--gradient-prayer`: prayer → primary
  - `--gradient-journal`: journal → primary-glow
  - Strengthen `--gradient-hero` slightly (raise the two stops from 0.18/0.12 to ~0.26/0.18).
- **Section eyebrows** become small gradient pills (bg-gradient + white text) instead of flat colored uppercase text, per section hue.
- **Truth Search Demo**: active struggle pill switches from black to `bg-gradient-to-r from-truth to-primary text-primary-foreground`. Each Layer card gets a thin left accent border in its tone color.
- **Prayer Map**: tint the map's background panel with a faint `--gradient-prayer` glow; markers get a soft outer halo.
- **Circles**: keep current per-circle hue chips, but add a faint tinted top border per card (`border-t-2` in the card's hue).
- **Journal**: timeline gradient line already uses primary→prayer→journal — extend it; add small colored dots behind each timeline icon.
- **CTA section**: ensure it uses `--gradient-cta` background prominently.

This is "richer accents only" — no saturated washes, no neon.

## 4. Make four sections interactive (replace static visuals)

### 4a. Truth Search Demo → live typed search
Already partially interactive (chips). Upgrade:
- Add a search input at the top with a typing animation cycling through 3 placeholders: *"I'm anxious…"*, *"I'm grieving…"*, *"I feel far from God…"* until the user types or clicks a chip.
- Typing into the input fuzzy-matches against the struggle keys and animates the matching Verse/Context/Prayer cards in.
- Keep the chips below as quick selects.

### 4b. Prayer Map → interactive prayer requests
Currently markers + 3 static cards. Upgrade:
- Clicking a marker filters the request feed to that country (data already keyed by `id`).
- Add a small "Submit a request" affordance: an inline form with a category dropdown + 1-line textarea + Post button. On submit it prepends a new card with a randomized country marker that pulses on the map for ~3 seconds. (Client-only mock, no DB — purely to demo the experience.)
- Each card already has Pray + Encourage; see §5.

### 4c. Prayer Circles → live circle preview
Replace static stat dl with a switchable preview:
- Cards stay as the row of 4 (Family / Church / Bible Study / Friends), but clicking one expands an inline preview panel below the grid showing:
  - 2–3 mock messages with avatars (different colored gradient rings per circle hue)
  - A typing indicator ("Sarah is typing…")
  - The 3 action chips from §5 (Pray · Encourage · Commit)
- Smooth height/opacity transition between selections via Framer Motion `layout`.

### 4d. Journal → interactive timeline
Replace the static `journal-bible.jpg` on the right with a phone-frame mockup that:
- Auto-advances through 4 entry types (verse → prayer → answered → reflection), each animating in like a real entry being added.
- Pauses on hover.
- Small tab row above the frame lets the user jump to a specific entry kind.
- The scroll-driven timeline on the left stays.

Image asset `journal-bible.jpg` can be removed from this section (still used elsewhere if referenced; if not, leave the file).

## 5. Prayer Circles — third action: "Commit to pray"

Across Prayer Map cards and the new Circles preview:
- Add a third chip next to **Pray** and **Encourage**: **Commit** (icon: `CalendarCheck`).
- Clicking opens a tiny popover: "Pray for this for ___ days" with quick options (1, 3, 7) and a confirm button.
- On confirm, the chip becomes filled (`bg-success/15 text-success`) with text **"Committed · 7d"**.
- Purely client state for the landing demo.

## 6. SEO / consistency

- No route changes. Index page metadata stays.
- New verse band uses a semantic `<section aria-labelledby>` with a visually-hidden h2 so the document outline stays clean.

---

## Technical notes

- New file: `src/components/landing/verse-band.tsx`.
- Edits: `hero-mockup.tsx`, `truth-search-demo.tsx`, `prayer-map.tsx`, `circles-section.tsx`, `journal-section.tsx`, `src/routes/index.tsx`, `src/styles.css`, `src/lib/landing/mock-data.ts` (add mock circle messages + commit state types).
- All animations gated by `prefers-reduced-motion` via existing utility in `styles.css`.
- No new dependencies. Reuse `framer-motion`, `lucide-react`, shadcn `Popover`, `Input`, `Textarea`, `Select`.
- No backend changes. Submitting on the prayer map is a local prepend only — explicit toast: *"Demo only — your real requests stay private."*

---

## Out of scope

- Real prayer-request persistence (deferred until auth + DB are wired for the app proper).
- Editing the Privacy / Terms / Contact / About pages.
- Color-scheme overhaul to a new palette (per your choice: richer accents only).
