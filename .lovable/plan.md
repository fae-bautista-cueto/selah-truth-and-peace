## Replace "Private Circles" with "The Open Wall" (Shared Prayers)

### Why
Private circles imply gated religious groups and risk attracting agenda-pushing. Selah's posture is openness + truth in context. The replacement section makes that visible: anyone visiting Selah can *see* what others are carrying and pray with them — no logins to peek, no closed rooms.

The Prayer Map already shows the *geography* of prayer. This new section shows the *content* of prayer — real requests, browsable by theme, with one-tap "pray with them."

### The new section: "The Open Wall"

Replaces `src/components/landing/circles-section.tsx` (kept as same file, rewritten).

**Header**
- Eyebrow: "The Open Wall" (with a small rainbow arc icon)
- Headline: "Nothing hidden. Nothing gated."
- Subhead: "See what people are actually praying about — and pray with them. No accounts needed to witness. No agendas hiding in the background."
- A subtle quote line beneath, tying to Noah: *"I have set my rainbow in the clouds." — Genesis 9:13* — framed as Selah's promise of openness/truth, not religiosity.

**Rainbow visual (the Noah motif)**
- A soft watercolor rainbow arc rendered as a CSS/SVG gradient (no third-party image needed) sitting behind the headline at low opacity
- Subtle, painterly — not Pride-flag literal, more like atmospheric light through clouds
- Uses the project's existing token colors (truth, prayer, journal, success, primary) so it stays on-brand instead of generic rainbow stripes

**The wall itself**
- A masonry/grid of ~8 real-style prayer cards (reuse `samplePrayers` from `mock-data.ts`, extend by 3 more)
- Each card: category chip · short prayer body · "X praying" counter · "Pray" button (reuses existing `PrayerActions`)
- Top-row filter chips by theme: All · Anxiety · Grief · Healing · Provision · Faith · Family (reuse `categoryTone`)
- A live ticker strip above the grid: "Sarah in Brazil just prayed for someone in Nigeria…" cycling every few seconds — communicates that prayer is moving across the wall in real time
- Bottom CTA: "Add yours →" linking to the waitlist

**Background**
- Soft sky-and-dawn gradient using existing color tokens (no new image asset required for v1)
- Optional follow-up: generate one painterly sky/rainbow hero image and swap in — flagged as a follow-up, not blocking

### Cleanup
- Remove all references to `circles`, `circleMessages`, `circleTyping`, `circleTimeline` from `src/lib/landing/mock-data.ts`
- Keep `samplePrayers`, `categoryTone`, `prayerMarkers` (still used by Prayer Map)
- Navbar link `#circles` → rename to `#wall` and update label from "Circles" to "Shared Prayers" (check `navbar.tsx`)
- Section id changes from `circles` → `wall`

### Files touched
- `src/components/landing/circles-section.tsx` — rewritten as `OpenWall` (filename kept to avoid route changes; export renamed)
- `src/routes/index.tsx` — update import name only
- `src/components/landing/navbar.tsx` — update nav link label/anchor
- `src/lib/landing/mock-data.ts` — remove circles data, extend `samplePrayers` with 3 more, optionally add a `livePrayerTicker` array
- No new image assets in v1 (rainbow rendered in SVG/CSS)

### What stays out of scope
- The two existing images (`hero-bible.jpg`, `journal-bible.jpg`) are fine where they are; not swapping background imagery elsewhere in this pass. If you want richer backgrounds across other sections too, say so and I'll do that as a follow-up.