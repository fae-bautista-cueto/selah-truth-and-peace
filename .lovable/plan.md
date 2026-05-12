
# Landing page upgrades: real world map, journal mood/tags, richer circle actions, scripture context cards, prayer stats

All client-only landing demos — no backend or auth changes.

## 1. Prayer Map — real world map + dashboard tally

**Component:** `src/components/landing/prayer-map.tsx`

- Replace the abstract dot grid with a real world map SVG: add `src/components/landing/world-map.tsx` rendering a low-poly geographic outline of continents (inline SVG paths, single muted fill from `--muted-foreground`, no external map lib, ~10KB). All existing country markers (`prayerMarkers`) stay positioned over it via `%` coordinates that I'll re-tune to land on the right continents.
- Marker hover shows a small tooltip with country + top struggle category.
- Add a **prayer dashboard tally** below the map: 4 stat cards in a responsive grid showing:
  - Prayers requested (animated counter, e.g. 10,482)
  - Prayers answered (e.g. 3,217)
  - Countries praying (e.g. 124)
  - Currently praying now (live pulse dot, e.g. 87)
- Stat cards use existing `glass` style + per-hue accents (`--prayer`, `--success`, `--truth`, `--primary`) and `CountUp`-style animation via `framer-motion` `useMotionValue` + `animate` (no new deps).

## 2. Truth Search — scripture context cards

**Component:** `src/components/landing/truth-search-demo.tsx` + `src/lib/landing/mock-data.ts`

- Extend each entry in `truthEntries` with three context fields:
  - `book` — one-line description of the book/author
  - `audience` — who it was originally written to
  - `plain` — plain-English explanation of what the verse actually says
- Replace the single Context layer card with a **3-card context strip** below the Verse card:
  - "About the book" (BookOpen icon, truth tone)
  - "Who it was written to" (Users icon, primary tone)
  - "In plain English" (Sparkles icon, prayer tone)
- Each card links the struggle to the right passage with a small **"Read full passage →"** link (anchor only for demo, no navigation).
- Prayer card stays at the bottom.

## 3. Journal — mood + tags, saved entries you can revisit

**Component:** `src/components/landing/journal-section.tsx` + `src/lib/landing/mock-data.ts`

- Extend `journalTimeline` entries with `mood` (one of: peaceful, anxious, grateful, hopeful, weary, joyful) and `tags` (string[], e.g. ["family", "work", "scripture"]).
- Inside the phone-frame mockup:
  - Add a **mood chip** at the top of each entry with a small emoji + label (peaceful 🕊, anxious 😟, grateful 🙏, hopeful ✨, weary 😔, joyful 🌿) and tinted background per mood.
  - Add a **tags row** under the body (small rounded pill tags).
  - Add a **"Continue reflection →"** button at the bottom (purely visual — sets a `continued: true` local state that morphs the button to "Continued ✓ · saved to your journal").
- Above the phone frame, add a **filter bar**: "All · Peaceful · Anxious · Grateful · Hopeful" mood pills. Selecting one filters which entries the auto-advance rotates through. "All" cycles through everything.
- The timeline column on the left also surfaces the mood emoji next to each entry's label.

## 4. Prayer Circles — share, comment, timeline updates

**Component:** `src/components/landing/circles-section.tsx` + `src/components/landing/prayer-actions.tsx` + `src/lib/landing/mock-data.ts`

- Extend `PrayerActions` with two new chips:
  - **Share** (`Share2` icon) — opens a small popover with 3 share targets ("Copy link", "Share to a circle", "Share verse with note"). Selecting any one toggles the chip to filled state with "Shared ✓".
  - **Comment** (`MessageSquare` icon) — opens an inline expanding comment composer (textarea + Post button). On Post, the comment appends below as a small reply bubble; multiple comments stack. Purely client state.
- In the Circles preview panel, add a **timeline update strip** below the messages list: chronological activity items like:
  - "Sarah shared a verse · 2m ago"
  - "Daniel committed to pray for 7 days · 15m ago"
  - "Rachel's prayer was marked Answered 🎉 · 1h ago"
  - "New member: Priya joined · 3h ago"
  Each item gets a small colored dot + relative timestamp, styled like a feed. Data lives in `circleTimeline: Record<string, TimelineItem[]>` in `mock-data.ts`.
- The 3 existing action chips (Pray · Encourage · Commit) stay; Share + Comment slot in after them, wrapping on small screens.

## 5. Mock data additions (single file edit)

`src/lib/landing/mock-data.ts`:
- Extend `truthEntries[*]` with `book`, `audience`, `plain`.
- Extend `journalTimeline[*]` with `mood`, `tags`, and richer body text.
- Add `prayerStats` (requested, answered, countries, prayingNow).
- Add `circleTimeline` per circle name.

## 6. SEO / consistency

- No new routes. No metadata changes. No new dependencies.
- All animations respect `prefers-reduced-motion`.
- All new colors come from existing tokens (`--prayer`, `--truth`, `--success`, `--journal`, `--primary`).

## Out of scope

- Persisting journal entries, comments, shares, or stats to the database — landing demos remain client-only. (Real persistence will be wired with auth in a later pass.)
- Real interactive globe / pan + zoom map — we ship a static styled world map SVG only.
- Mood analytics or charts beyond the 4-card dashboard tally.

## Files touched

- new: `src/components/landing/world-map.tsx`
- edit: `src/components/landing/prayer-map.tsx`
- edit: `src/components/landing/truth-search-demo.tsx`
- edit: `src/components/landing/journal-section.tsx`
- edit: `src/components/landing/circles-section.tsx`
- edit: `src/components/landing/prayer-actions.tsx`
- edit: `src/lib/landing/mock-data.ts`
