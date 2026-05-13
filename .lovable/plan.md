# Fix unreadable section buttons/pills

## Problem

The landing page has a few small "section" pills and buttons that render **white text on a light background**, failing WCAG contrast:

1. **Journal section label pill** ("The Journal") — `src/components/landing/journal-section.tsx:131-136`
   - Uses `bg-[var(--gradient-journal)]` which goes amber `#F59E0B` → indigo. The amber half is bright/light, so the white `text-primary-foreground` is unreadable on the left side. This is the worst offender.

2. **Audit-flagged but currently OK (will reverify)** — pills in `truth-search-demo`, `circles-section`, `prayer-map` use `gradient-truth / gradient-cta / gradient-prayer` (all deep blue/purple), so white text passes. No change needed unless audit shows otherwise.

3. **Other small chips** in `prayer-actions`, `journal-section` mood filter, `prayer-map` legend, `truth-search-demo` filter chips — already use `text-foreground` / `text-muted-foreground` on light bg, or `text-primary-foreground` on saturated bg. They pass; will spot-check.

## Fix

**A. Journal section label pill**
Switch from the amber gradient to a contrast-safe treatment. Two options, will use option 1:
- Replace `bg-[var(--gradient-journal)] text-primary-foreground` with a soft amber tint pill: `border border-journal/30 bg-journal/12 text-journal-foreground` style (using `text-foreground` with amber accent dot) so the label reads as a tinted chip, matching the visual rhythm of other sections without sacrificing readability.

**B. Tighten `--gradient-journal`** so any future use stays readable
- Update token in `src/styles.css` from `linear-gradient(135deg, oklch(0.78 0.15 70), oklch(0.62 0.19 268))` to start from a darker amber/orange (`oklch(0.58 0.17 55)`) to indigo. This keeps the warm identity but ensures white text passes on the lightest stop. The `text-journal` token (used in icons/numbers on light bg) stays unchanged.

**C. Quick audit pass** for any remaining white-on-light:
- Re-check the journal phone-mockup chips (line ~196 `colorFor[active.kind]`) — those icons sit on tinted backgrounds; verify each tint is dark enough for the icon color it uses, adjust if needed.
- Confirm hero "Explore Truth" ghost button still reads on cream bg (already `text-foreground`, fine).
- Spot-check `assistant-panel` floating button (purple bg, white text — fine).

## Files to edit

- `src/components/landing/journal-section.tsx` — recolor "The Journal" pill (A)
- `src/styles.css` — darken `--gradient-journal` start stop (B)
- `src/components/landing/journal-section.tsx` — tweak any in-mockup chip whose icon/text fails (C)

No new dependencies, no backend changes, presentation-only.
