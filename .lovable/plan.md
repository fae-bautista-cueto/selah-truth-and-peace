## Fix: Replace fabricated stats + Truth Layer contrast

### Problem
The Social Proof section shows fabricated numbers (1,200+ waitlist, 48 countries, 2026 launch) on a pre-launch page. The Truth Layer section also has unreadable white/light text against a light gradient background.

### Changes

**1. Social Proof stats (mock-data.ts + social-proof.tsx)**
Replace the three fabricated stats with honest feature counts:
- "66 books covered" (the Bible has 66 books)
- "5 struggles searchable" (anxiety, fear, grief, anger, temptation)
- "1 mission: truth in context" (brand promise, rendered as text not number)

The third card will switch from a count-up number to a text-based value card so it doesn't look like a fake metric.

**2. Truth Layer contrast fix (truth-search-demo.tsx)**
The right-side content cards sit on a light gradient background (`bg-[var(--gradient-hero)] blur-2xl`) which washes out the white text inside the cards. Fix:
- Add a subtle dark scrim/overlay or increase card background opacity
- Ensure all text inside cards meets WCAG contrast against the card surface
- The `glass` class may need a stronger background when positioned over the hero gradient

### Files to edit
- `src/lib/landing/mock-data.ts` — update `stats` array
- `src/components/landing/social-proof.tsx` — handle text-based third stat
- `src/components/landing/truth-search-demo.tsx` — fix contrast on right-side cards