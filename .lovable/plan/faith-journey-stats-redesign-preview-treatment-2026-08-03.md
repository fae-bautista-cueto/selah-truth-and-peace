# Faith journey stats redesign + preview treatment

## 1. "Your faith journey, in numbers"

Make the four stat cards clearly read as sample data, and give the two emotionally resonant stats more weight.

- Section header gains a small "Preview" tag next to the label, plus the existing "a glimpse of your dashboard" line.
- Cards get a preview treatment: dashed border, softened/muted surface, slightly reduced colour saturation on the icon chips.
- Hierarchy: "People praying for me" and "Day streak" become the featured pair — larger numbers, full-colour icon chip, subtle tinted glow. "Prayers requested" and "Prayers answered" stay smaller and quieter.
- Icons per stat: hand-heart (requested), check-circle (answered), users (people praying), flame (streak) — kept and made consistent in size.
- Layout: 2 columns on mobile, on desktop the two featured cards take wider columns so the emphasis is structural, not just typographic.

## 2. Rainbow / Shared Prayers wall

- Cap the visible wall at 6 cards instead of 8, so the 3-column grid renders as two clean rows.
- Add a "Show more" toggle under the grid to reveal the rest when a filter has more than 6 matches (no cards are lost, just collapsed).

## 3. Mobile responsiveness pass

Check and fix on a narrow viewport:
- Stat cards: no number/label clipping, featured cards still legible at 2-up.
- Wall grid: single column, action buttons wrap cleanly, legend cards stack.
- Filter pill rows scroll or wrap without overflow.
- Verified with a mobile-width browser capture after the edits.

## Technical notes

- `src/components/landing/prayer-map.tsx` — rewrite `StatCard` to accept an `emphasis` prop; add preview styling and tag.
- `src/components/landing/circles-section.tsx` — slice the filtered list to 6 with an expand toggle.
- No data or backend changes; presentation only.
