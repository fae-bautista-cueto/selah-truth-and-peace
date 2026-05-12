## 1. Waitlist signup form (CTA card)

The form already submits to `joinWaitlist` (server fn → `waitlist_signups` table, treats duplicates as success). Polish only:

- Add zod-based client validation before submit (mirror server schema) so the user gets an inline error instead of a toast for bad emails.
- Add a real **success state inline** (replace form with a "You're on the list" panel: check icon, confirmation copy, "Add another email" link) instead of just toast + reset.
- Wire `aria-live="polite"` on the status region; add `aria-invalid` + inline error text under the input.
- Loading button keeps spinner + `aria-busy`.
- Persist a `selah-waitlist-joined` flag in localStorage so returning visitors see the success state directly.

## 2. SEO + sitemap-ready structure

Per-route `head()` already exists on `/`. Tighten and extend:

- **Root `__root.tsx`**: remove `og:image` (overrides leaf images per TanStack rule), keep only neutral defaults; add `theme-color`, `apple-mobile-web-app-title`, canonical link helper.
- **Per-route `head()`** with unique title/description/og:title/og:description/canonical for: `/`, `/about`, `/contact`, `/privacy`, `/terms`. Home keeps og:image (hero share image).
- Add **JSON-LD** on `/`: `Organization` + `WebSite` (with `SearchAction` pointing at the truth-search anchor).
- Add **`/sitemap.xml`** server route enumerating the 5 routes with `<lastmod>`.
- Add **`/robots.txt`** server route allowing all + pointing at the sitemap.
- Set `<html lang="en">` (already set) and add `dir="ltr"`.

## 3. Accessibility & contrast audit

Sweep every landing component for: white-on-light fills, missing focus rings, non-semantic buttons, missing alt/aria-label, low-contrast muted text on tinted backgrounds. Concrete fixes expected:

- Add visible `:focus-visible` ring to all custom buttons (assistant FAB, prayer-action chips, navbar links, suggestion chips inside Ask Selah).
- Verse band, social-proof number cards, prayer-map markers, journal mood chips: verify ≥4.5:1 (body) / 3:1 (large). Bump `text-muted-foreground` → `text-foreground/75` where it sits on `bg-muted`.
- Truth-search "⌘ K" hint pill, category dropdown trigger, and Circles "Recent activity" timestamps re-checked.
- Add `aria-label` to icon-only buttons (close, refresh, send, prayer-map filter).
- Ensure all interactive elements are real `<button>`/`<a>` (no clickable divs).
- Skip-to-content link in navbar.
- Add `prefers-reduced-motion` guard to framer-motion variants and `animate-glow-pulse`.

## 4. New "Other pages" work

Per your direction, **don't add new pages** — review and refine existing About / Privacy / Terms / Contact so they match the landing page's tone and design system:

- **About**: rewrite around "built by a small team of believers" (anonymous), mission, why Selah exists, what's coming. Use same gradient/typography vocabulary as landing. Add Q4 2026 launch mention + iOS/Android/Web platforms.
- **Contact**: replace any mailto with a **contact form** (name, email, message; zod validation; new `contact_messages` table with insert-only RLS; server fn). Success state similar to waitlist.
- **Privacy & Terms**: refresh copy for waitlist-stage app — clarify only email is collected, no app data yet, plans for journal/prayer privacy at launch. Match typography + spacing.
- All four pages get unique `head()` metadata (Section 2).

## 5. Chatbot → Waitlist FAQ concierge

Refocus Ask Selah from pastoral companion to a waitlist/product FAQ assistant.

- **System prompt** rewritten: "You are Selah's waitlist concierge. Answer questions about what Selah is, what's coming, the waitlist, launch plans (Q4 2026), platforms (iOS/Android/Web), and how features will work (Truth Search, Prayer Circles, Prayer Map, Journal). If asked something off-topic or for personal pastoral counsel, gently redirect: 'Selah isn't live yet — once it launches, you'll be able to do that inside the app. In the meantime, join the waitlist.' Never invent pricing, dates, or features."
- **Knowledge base** embedded in the prompt as canned facts:
  - Product summary (one paragraph from landing copy)
  - Launch: **Q4 2026**
  - Platforms: **iOS, Android, Web/PWA**
  - Pricing: not yet decided — say so honestly
  - Founder: small team of believers (anonymous for now)
  - Contact: link to `/contact` form
  - Community features explained in plain terms: Prayer Circles (small private groups to pray + encourage together), Prayer Map (see what believers worldwide are praying through, anonymized), Truth Search (struggle → scripture in context), Journal (private reflections + saved prayers)
- **Suggestion chips** replaced:
  - "When does Selah launch?"
  - "What's a Prayer Circle?"
  - "How does the Prayer Map work?"
  - "Is my journal private?"
- Keep the "Join the waitlist" CTA in the assistant footer linking to `#waitlist`.
- Header label updated: "Ask Selah — your waitlist guide".
- Onboarding empty-state copy updated to match.

## 6. Technical notes

- New table `contact_messages` (id, name, email, message, created_at) + insert-only RLS for anon/authenticated. Migration needed.
- New server functions: `submitContact`, plus existing `joinWaitlist` unchanged.
- New server routes: `/sitemap.xml`, `/robots.txt` under `src/routes/`.
- Chatbot stays on `google/gemini-3-flash-preview`; only system prompt changes (in `src/routes/api/chat.ts`).
- No new dependencies.

## Files

**New**: `src/routes/sitemap[.]xml.ts`, `src/routes/robots[.]txt.ts`, `src/lib/landing/contact.functions.ts`

**Edited**: `src/components/landing/cta-section.tsx`, `src/components/landing/assistant-panel.tsx`, `src/routes/api/chat.ts`, `src/routes/__root.tsx`, `src/routes/about.tsx`, `src/routes/contact.tsx`, `src/routes/privacy.tsx`, `src/routes/terms.tsx`, `src/routes/index.tsx`, plus targeted contrast/focus tweaks across landing components.

**Migration**: create `contact_messages` table + RLS.
