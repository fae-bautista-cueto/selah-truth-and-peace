# Plan: Contrast audit, Ask Selah fix, CTA polish, Circles rework

## 1. Landing-wide contrast audit

Walk every landing component (`hero`, `verse-band`, `truth-search-demo`, `prayer-map`, `circles-section`, `prayer-actions`, `journal-section`, `social-proof`, `cta-section`, `assistant-panel`, `hero-mockup`) and fix any white/near-white text on light surfaces or low-contrast accent combinations.

Known offenders to fix:
- Hero "Explore Truth" ghost button: `text-foreground hover:bg-foreground/5` is fine on the light bg; verify on the gradient zone — may need a subtle `bg-background/60 backdrop-blur` chip.
- Verse band: confirm body text uses `text-foreground` over the gradient, not `text-primary-foreground` over a near-transparent fill.
- Tooltips / map markers: numeric labels on light bubbles must use `text-foreground`, not white.
- Mood chips (journal) and category chips (prayer map) on `bg-muted` / `bg-secondary` — switch any white text to `text-foreground`.
- Social-proof number cards — ensure values are `text-foreground` not `text-primary-foreground`.

Method: load each section, screenshot, and check WCAG AA (4.5:1 body, 3:1 large) for the foreground/background pair. Adjust by either:
- swapping `text-primary-foreground` → `text-foreground` on light fills, or
- swapping the fill to `bg-primary` / `bg-[var(--gradient-cta)]` when the white text must stay (badges, primary buttons).

## 2. Hero & CTA button recolor (carry-over)

- Hero primary button stays `bg-primary text-primary-foreground` — already AA. Audit its disabled/hover states for contrast.
- Replace any remaining "white button on light bg" instance (hero secondary CTA, verse band CTA, social-proof links) with one of:
  - solid `bg-primary text-primary-foreground` (primary action), or
  - outlined `border border-border bg-background text-foreground` (secondary).
- The "About the book" / Truth Search context chip buttons: enforce single-line label with `whitespace-nowrap`, equal heights, and `text-foreground` on `bg-muted`.

## 3. Ask Selah floating button (unreadable)

Current: `bg-[var(--gradient-cta)]` with `text-primary-foreground`. The gradient renders, but on some viewports the button blends with the page gradient and the icon+label fades.

Fix in `src/components/landing/assistant-panel.tsx`:
- Add an explicit solid fallback: `bg-primary` underneath the gradient.
- Boost contrast: stronger ring (`ring-2 ring-background`), beefier shadow, and slightly larger size (`px-5 py-3` → `px-5 py-3.5`, icon `h-4 w-4` → `h-[18px] w-[18px]`).
- Force `text-white` is fine since `--primary-foreground` is near-white; ensure no transparency on the text. Use `drop-shadow` on the icon for legibility over light areas.
- Add `aria-label` already present; keep.

## 4. CTA card — more colorful + contrast check

In `cta-section.tsx`, the card is `bg-background/80` with faint radial tints. Make it more vivid while keeping text AA:

- Swap the wrapper to a layered look:
  - Outer: rounded `border border-primary/20` + `bg-background/85 backdrop-blur` (kept light so dark text stays readable).
  - Add a stronger top-edge gradient stripe (4–6px) using `--gradient-cta`.
  - Increase the existing radial-gradient opacity from `0.25 / 0.18` → `0.38 / 0.28`.
  - Add a subtle `--gradient-journal` warm glow in the opposite corner for a tri-tone feel.
- Headline gets a gradient text treatment: `bg-clip-text text-transparent bg-[var(--gradient-cta)]` for the words "prayerful world" only (keep the rest `text-foreground` to preserve contrast).
- Globe icon badge: keep `bg-[var(--gradient-cta)] text-primary-foreground` (AA OK).
- Audit: body text remains `text-muted-foreground` on light card — verify ≥4.5:1. If borderline after the richer tints, bump body to `text-foreground/80`.

## 5. Circles — full two-column responsive rework

Restructure `circles-section.tsx` so the inline preview is a clean two-column layout on `md+`:

```text
md+ :
+-------------------+--------------------+
| Circle messages   | Recent activity    |
| (chat thread)     | + Pray together    |
+-------------------+--------------------+
mobile (<md):
[Circle messages]
[Recent activity]
[Pray together]
```

Changes:
- The 4 circle cards row stays as-is (already responsive `grid sm:grid-cols-2 lg:grid-cols-4`), but tighten card heights so all 4 align: add `flex flex-col` and push the dl to `mt-auto`.
- The preview panel becomes `grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6`:
  - **Left column**: header (`Inside / {name} Circle / X active now`) + messages list + typing indicator.
  - **Right column**: "Recent activity" timeline + "Pray together" actions, stacked, with their own subtle divider.
- Ensure both columns have equal vertical rhythm; cap message list with `max-h-[360px] overflow-y-auto` on `md+` so the right column doesn't get dwarfed by long threads.
- Re-check all text colors inside (author labels, timeline `text-foreground/80`, "X active now" `text-muted-foreground`) for AA.

## 6. Pending follow-ups from previous turn

- **+1 flying pray animation** in `prayer-actions.tsx`: on first prayed click, render a transient `+1` badge that floats up + fades using `motion.span` with `initial={{ y: 0, opacity: 1 }} animate={{ y: -28, opacity: 0 }}` over 800ms. Also bump the count badge with a subtle `scale: [1, 1.15, 1]` pulse.
- Confirm hero "white button" recolor (covered in section 2).

## Technical details

Files to edit:
- `src/components/landing/assistant-panel.tsx` — solid `bg-primary`, ring/shadow, sizing.
- `src/components/landing/cta-section.tsx` — richer gradients, gradient-text headline, stronger border.
- `src/components/landing/circles-section.tsx` — two-column inline preview grid; card flex alignment.
- `src/components/landing/prayer-actions.tsx` — +1 floating animation and count pulse.
- `src/components/landing/hero.tsx` — verify secondary button contrast; minor tweak if needed.
- Light touch-ups in `verse-band.tsx`, `truth-search-demo.tsx`, `journal-section.tsx`, `social-proof.tsx`, `prayer-map.tsx` based on the audit pass.

No backend, schema, route, or dependency changes. Pure presentation/animation.

## Out of scope

- No new sections or copy rewrites beyond the CTA gradient-text accent.
- No real persistence for prayer actions.
- No automated a11y testing harness — manual audit + screenshot verification.
