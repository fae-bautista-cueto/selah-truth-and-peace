## Polish pass + chatbot + map upgrade

All client-only landing changes, plus one new Lovable AI–backed chat assistant.

### 1. Readability & contrast pass

Audit + fix every place where text fails contrast in light mode:

- Hero/CTA buttons that currently render as white/light backgrounds with low-contrast text — switch to `bg-primary text-primary-foreground` or a clearly-toned variant. The "white button" on the hero gets a defined token instead of relying on translucency.
- Verse band / gradient sections: ensure overlay text uses `text-primary-foreground` or `text-foreground` over a checked background.
- Tooltips, mood chips, pills, and gradient eyebrows reviewed for foreground contrast on hover and active states.
- Sweep for any `text-white`, raw `text-muted-foreground` on tinted-glass surfaces, etc.

### 2. Button/label layout fixes

- Truth Search context cards ("About the book", "Written to", "In plain English"): make the label pill a single line (`whitespace-nowrap`, smaller text, looser padding, two-line stack — icon row above label, body below). Equalize card heights with `h-full` + flex column.
- Verify all chip buttons (struggle pills, mood pills, prayer-actions chips) don't wrap awkwardly at the current viewport.

### 3. Truth Search — actual search bar affordance

- Already has a `Search` icon on the left but it's visually subtle. Strengthen: thicker border, slight shadow, `kbd` hint on the right (e.g. `⌘K`), and a subtle `bg-background` over the gradient so it reads as an input, not a label.

### 4. Prayer Map — real-looking globe + heatmap-style colors

- Replace `world-map.tsx` low-poly continent paths with a higher-fidelity simplified vector world map. Use a public-domain world map SVG path data (TopoJSON-derived simplified outline embedded inline). Single muted fill, but with finer-grained continent silhouettes so it actually reads as Earth, not abstract polygons.
- Color markers **by category** instead of all `bg-prayer`. Each category gets a distinct token (Anxiety → primary, Family → journal, Faith → truth, Healing → success, Provision → prayer, Direction → muted-foreground tint). The cluster of varied colors makes the map feel like a heatmap.
- Marker size still scales with `count`; add a soft radial glow under each marker tinted by its category for the heatmap feel.
- Add a small **category legend** under the map (color swatch + label, 6 chips, clickable to filter — reuses existing `active`/filter logic).
- **Dropdown fix:** Replace native `<select>` in the submit form with shadcn `Select` (already installed) for a sleeker, more intuitive look matching the rest of the UI. Add a category icon inside the trigger.

### 5. Prayer Map — left/right layout balance

- Current grid is `lg:grid-cols-[1.4fr_1fr]`. The map column is much taller (map + form) than the right card column, so right side feels cramped. Change to `lg:grid-cols-[1fr_1fr]` (or `1.2fr_1fr`) and right column gets a `max-h` + scroll OR rendered count limited to 3 + a "View more" pill that reveals the rest. Right column header gets a small filter chip showing active country.

### 6. "Your faith journey, in numbers" → personal stats

Rewrite the tally to be **the user's own**, not global aggregates:

- Prayers requested → "My prayers requested"
- Prayers answered → "My prayers answered"
- Countries praying → "People praying for me" (with `Users` icon)
- Praying right now → "My current streak" (days, with `Flame` icon, no "Live" pulse)

Update `prayerStats` mock values to feel personal (e.g. 47 requested, 18 answered, 134 praying for me, 12-day streak). Rename the section heading to "Your faith journey, in numbers" (kept) with a sub-line clarifying these are the user's own stats.

### 7. Circles — header casing + 2-column layout

- Fix `"{active} circle"` → `"{active} Circle"` (always capitalize the type label).
- Restructure the inline preview panel from a single column to a 2-column layout on `md+`:
  - **Left:** chat messages list + typing indicator (the conversation).
  - **Right:** "Recent activity" feed (compact log) + "Pray together" buttons grouped under a clearly-labeled "Quick actions" subheading. The activity feed reads as a side panel, not a confused log below chat.
- On mobile, stack with chat first, then activity, then actions.

### 8. Prayer actions visual feedback

Make the Pray/Encourage/Commit/Share/Comment buttons feel like they affect something:

- Each chip already toggles state — add a subtle count badge appearance shift (scale + color pulse) when toggled.
- "Pray · N" count increments visibly tied to the chat panel: show a small `+1` flying-up animation when Pray is hit, and append a tiny "You prayed" entry to the right-side activity feed in real time so the user sees the action register in the demo.

### 9. Journal — background imagery + timeline alignment

- Add a subtle, relevant background to each saved entry card in the right-side phone mockup, tinted by kind:
  - verse → soft parchment/scripture wash
  - prayer → soft cloud / sunrise tint
  - answered → soft sunbeam
  - reflection → soft botanical green
  Implemented as a `radial-gradient` per-kind in CSS (no images needed) so it stays light + on-token.
- **Timeline line vs icon overlap (left column):** the vertical line currently runs through the icon centers. Fix by moving the line to `left-5` while keeping icons at `left-0` with `w-10`. Currently the icon bullet sits at left-0 but the line is at left-5 = same as icon right edge, causing overlap. Move line to `left-[19px]` (icon center) AND add a `ring-4 ring-background` already present — verify the ring covers the line cleanly. Also lift icons above line with `z-10`.

### 10. Spacing/section consistency

- Audit all section paddings: currently `py-24 md:py-32` everywhere. Reduce hero→verse-band→truth and circles→journal→social-proof transitions to `py-20 md:py-24` to lessen perceived gaps without breaking rhythm.
- Standardize the eyebrow chip pattern across sections (same height, font-size, icon-size).

### 11. CTA — globe icon + less salesy waitlist copy

- Add a `Globe` (or `Network`) icon inside the heading area (above the H2 in a circular gradient badge) so the section reads as connection, not sales.
- Rewrite copy:
  - H2: "Build a more prayerful world — together."
  - Sub: "Selah is being built right now. Join the waitlist to help shape it and get early access when we launch."

### 12. Social proof — reframe waitlist stats

Current section claims "10,000+ prayers shared, 120+ countries, 5,000+ prayers answered" — misleading on a waitlist. Reframe to waitlist-appropriate counters:

- "1,200+ believers on the waitlist"
- "48 countries represented"
- "Launching 2026"

Or, replace the numbers entirely with three **vision/promise cards** ("Anchored in Scripture", "Private by default", "Global prayer community") — small icon + heading + 1-line body. Decision: ship the reframed counters because they keep the animated CountUp effect, but use waitlist-honest values.

### 13. Chatbot assistant (new)

Add a floating chat assistant ("Ask Selah") so visitors can interact with the app's spirit immediately, even pre-launch.

- New floating button bottom-right on every page (`src/components/landing/assistant-fab.tsx`): gradient circular button with a `MessageCircle` icon and small "Ask Selah" label.
- Click opens a slide-in panel (`assistant-panel.tsx`) with an AI Elements–style chat UI:
  - Conversation: stream assistant replies using `useChat` from `@ai-sdk/react`.
  - Composer: textarea + send button.
  - Empty state with 3 suggestion chips: "I'm anxious about the future", "Pray with me", "What does the Bible say about grief?"
- Conversation is **one conversation, localStorage-persisted** (per the chat-agent-ui-contract default for landing demos). No threads, no DB. Clears on "New conversation" button.
- Server route `src/routes/api/chat.ts` using TanStack `createFileRoute` server handlers + AI SDK `streamText` against Lovable AI Gateway (`google/gemini-3-flash-preview`). System prompt frames Selah as a gentle, scripture-grounded companion — never moralizing, always pointing to Christ.
- Render `message.parts`, markdown via `react-markdown`, focus management on the textarea.
- Errors (402/429) surfaced as toasts.

### Files touched

- new: `src/components/landing/assistant-fab.tsx`, `src/components/landing/assistant-panel.tsx`, `src/routes/api/chat.ts`, `src/lib/ai-gateway.ts`
- edit: `src/components/landing/prayer-map.tsx`, `src/components/landing/world-map.tsx`, `src/components/landing/truth-search-demo.tsx`, `src/components/landing/journal-section.tsx`, `src/components/landing/circles-section.tsx`, `src/components/landing/prayer-actions.tsx`, `src/components/landing/social-proof.tsx`, `src/components/landing/cta-section.tsx`, `src/components/landing/hero.tsx` (button contrast), `src/lib/landing/mock-data.ts` (personal stats, social-proof reframing), `src/routes/index.tsx` (mount assistant), `src/styles.css` (journal entry background tokens)

### Out of scope

- Real persistence of prayers/journal/circles to the database (still client demos).
- Full interactive globe with pan/zoom (still static SVG, just more realistic).
- Threaded chat history or DB-backed assistant memory (single-session, localStorage).
