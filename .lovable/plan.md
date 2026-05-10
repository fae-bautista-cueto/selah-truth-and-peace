## About page upgrade

Rebuild `/about` as a premium, SEO-rich About page that matches the landing system. Keep it text-first but add visual rhythm through dividers, glass cards, and a 3-pillar feature row. About link stays in footer only — remove from navbar.

### SEO

Update `src/routes/about.tsx` head:
- title: `About Selah – Biblical Truth & Prayer Support Platform`
- description: `Selah helps people find biblical truth in context, understand scripture correctly, and receive prayer support during life's hardest moments.`
- mirror to `og:title`, `og:description`, `twitter:title`, `twitter:description`
- keep `og:type=website`, `twitter:card=summary_large_image`

Naturally weave keywords into copy: "biblical truth in context", "Christian prayer support platform", "understanding scripture correctly", "faith during difficult moments", "spiritual guidance and prayer".

### Page structure (`src/components/about/about-page.tsx`)

```text
[Hero]            label · h1 · subhead · radial gradient · floating particles
[Story]           5 parts, max-w-3xl, paragraphs + dividers + emphasis
  Part 1  Moments of weakness — distance, struggle, seeking
  Part 2  Prayer connection — short, two lines
  Part 3  Pain point — verse-without-context vs verse-with-context cards
  Part 4  The shift — emphasized line (larger, darker, generous spacing)
  Part 5  Product connection — inline glass feature mini-cards
[Pillars]         3-col cards: Truth · Context · Prayer (BookOpen, Compass, HandHeart)
[Why Selah]       divider, soft tinted background, pause/reflect/breathe, italic close
[Final close]     pull-quote w/ left border: "You don't need more noise..."
[Signature]       "Built from prayer, across distance."
```

### Verse-context cards (Part 3)

Two side-by-side glass cards (stack on mobile). Real verse: **Jeremiah 29:11**.

- Card A — `Without context → confusion`
  - Quote: "For I know the plans I have for you… plans to prosper you and not to harm you."
  - Caption: Read alone, often used as a personal success promise.
- Card B — `With context → clarity`
  - Same verse with surrounding context noted: a letter to Israelites in Babylonian exile, a 70-year promise to a nation, not an individual prosperity guarantee.
  - Caption: In context, it becomes a promise of God's faithfulness through long suffering.

Each card: glass utility, soft border, small label chip, subtle hover lift.

### Pillar cards

Three glass cards with Lucide icons:
- **Truth** — `BookOpen` — Scripture, sourced and contextualized.
- **Context** — `Compass` — Understand each passage in its setting.
- **Prayer** — `HandHeart` — Real prayer support from believers worldwide.

Subtle hover glow using `--primary-glow`.

### Animation

Reuse `fadeUp`, `stagger`, `viewportOnce` from `@/lib/landing/animations`. Reuse the `FloatingParticles` pattern from `hero.tsx` (extract a tiny local copy or inline same logic). No new motion primitives.

### Navbar / Footer

- `src/components/landing/navbar.tsx` — remove the "About" entry from nav links (revert internal `route: true` handling for that item). Other Link/anchor changes stay.
- `src/components/landing/footer.tsx` — keep `/about` link as is.

### Out of scope

- No new design tokens, no new deps, no DB or backend changes.
- Landing sections, waitlist flow, and existing routes unchanged.
- No images generated; pure CSS/SVG visuals.

### Accessibility

`section aria-labelledby`, semantic h1/h2, `leading-relaxed`, `max-w-3xl` for readable measure, strong contrast via existing tokens, `prefers-reduced-motion` already handled globally in `styles.css`.
