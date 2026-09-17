# Remove the Journal section from the landing page

## What changes

1. **`src/routes/index.tsx`** — remove the `JournalSection` import and the `<JournalSection />` element from the page, so the landing flow goes: Hero → Verse Band → Truth Search → Context Layer → Prayer Map → Open Wall → Social Proof → CTA.
2. **Delete `src/components/landing/journal-section.tsx`** — the section component (timeline, mood filter, phone mockup) is no longer used anywhere.
3. **`src/components/landing/navbar.tsx`** — remove the "Journal" nav link (it points to the removed `/#journal` anchor and would scroll nowhere).
4. **`src/lib/landing/mock-data.ts`** — remove the journal-only exports (`journalTimeline`, `JournalKind`, and the journal entry mood list) that only the deleted section consumed. Shared exports used by other sections (theme colors, prayer map data, Open Wall data) stay untouched.

## What stays

- The amber `journal` color token in `src/styles.css` — other sections (Truth Search pills, Open Wall, CTA, hero glow) use it as a palette color, not as a section reference.
- Everything else on the page: copy, sections, SEO metadata, and the chatbot (its FAQ mentions the journal as a planned app feature, which is still accurate for the future product).
- The unused `src/assets/journal-bible.jpg` file is left in place; it is not served anywhere and removing it has no effect.
