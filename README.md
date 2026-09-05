# Selah Landing Page

Build a premium production-ready landing page for a Christian app called Selah.

Selah is a spiritually grounded biblical truth and prayer support platform.

Core product promise:

People searching for God in moments of weakness need truth, context, and community—not noise.

Selah helps users:

- search spiritual struggles

- find biblical truth

- understand scripture in context

- avoid harmful verse misinterpretation

- receive prayer support from believers worldwide

Build this as a complete responsive web experience.

Tech stack:

Next.js 15 (App Router)

TypeScript

Tailwind CSS

Framer Motion

Shadcn UI

Lucide Icons

Use clean scalable architecture.

---

PROJECT STRUCTURE:

app/

  layout.tsx

  page.tsx

  globals.css

components/

  navbar.tsx

  hero.tsx

  truth-search-demo.tsx

  prayer-map.tsx

  context-layer.tsx

  circles-section.tsx

  journal-section.tsx

  social-proof.tsx

  cta-section.tsx

  footer.tsx

components/ui/

  button.tsx

  card.tsx

  badge.tsx

  input.tsx

lib/

  constants.ts

  animations.ts

  mock-data.ts

public/

  images/

    hero-map.jpg

    prayer-card.jpg

    scripture-reading.jpg

    community-prayer.jpg

    journal.jpg

styles/

  animations.css

---

DESIGN SYSTEM:

Aesthetic:

modern spiritual minimalism

Reference feel:

Calm app

Notion

Apple

Arc browser

Avoid:

church clichés

cross graphics

overly religious branding

gold decorative aesthetics

Feel:

quiet

safe

grounded

warm

intelligent

---

COLOR SYSTEM:

Background:

#FAF8F4

Primary text:

#1F2937

Secondary text:

#6B7280

Primary accent:

#5B6CFF

Prayer accent:

#7C3AED

Truth accent:

#2563EB

Journal accent:

#F59E0B

Success accent:

#10B981

Soft glow:

rgba(91,108,255,0.15)

Border:

rgba(0,0,0,0.08)

Cards:

rgba(255,255,255,0.75)

Use glassmorphism lightly.

Do not overdo blur.

---

TYPOGRAPHY:

Font pairing:

Headings:

Inter Tight

Body:

Inter

Fallback:

system-ui

Typography hierarchy:

Hero H1:

72px desktop

42px mobile

Section headings:

42px desktop

28px mobile

Body:

18px

Micro labels:

14px

Use strong whitespace.

Premium spacing.

---

GLOBAL ANIMATIONS:

Use Framer Motion.

Animation philosophy:

slow

calm

breathing

natural

No aggressive motion.

Global animations:

fade up on scroll

soft stagger reveal

parallax backgrounds

hover glow

card lift

map pulse animation

Timing:

0.4s–1.2s

Use spring easing.

---

NAVBAR SECTION:

Sticky transparent navbar.

Contains:

Logo:

Selah

Links:

Truth

Prayer Map

Circles

Journal

CTA button:

Join Waitlist

Behavior:

transparent initially

on scroll:

white blurred background

subtle shadow

Animation:

slide down on page load

---

HERO SECTION:

Full viewport.

Two-column layout.

LEFT:

Micro label:

Biblical truth for real struggles

Headline:

Find biblical truth when you need it most.

Subheadline:

Search your struggle, understand scripture in context, and receive prayer support from believers around the world.

CTA primary:

Join Waitlist

CTA secondary:

Explore Truth

Social proof:

10,000+ prayers shared

RIGHT:

Interactive layered UI mockup:

Layer 1:

search card

Input example:

“I’m struggling with lust.”

Animation:

typing effect

After 1.5s:

Layer 2 appears:

Verse recommendation card

Shows:

1 Corinthians 10:13

Psalm 119:9

Fade upward.

After 2.5s:

Layer 3 appears:

Context explanation card

Shows:

Who wrote this

What it means

How to apply it

Slide from right.

After 3.5s:

Layer 4 appears:

Prayer support card

Shows:

127 believers praying

Pulse animation.

Background:

soft radial gradient

floating particles

subtle moving light

Stock image:

person reading Bible alone in warm morning light

blend softly into background.

---

SECTION 2: TRUTH LAYER

Layout:

left content

right interactive demo

Heading:

Truth before noise.

Body:

Find biblical truth for lust, fear, grief, anxiety, anger, and more—with context that keeps truth grounded.

Interactive search demo:

search tags:

lust

fear

anger

anxiety

grief

On click:

show matching verse card

animate:

crossfade content

Card layers:

verse

context

prayer guidance

Visual hierarchy:

truth first

context second

prayer third

Stock image:

open Bible on wooden desk

---

SECTION 3: CONTEXT LAYER

Dark background.

Purpose:

emphasize biblical context.

Heading:

Scripture with context.

Three cards:

Who wrote it

Who it was written to

What it means

Animation:

cards reveal one by one.

Background:

subtle moving gradient.

Hover:

slight glow.

---

SECTION 4: PRAYER MAP

Full-width section.

Interactive world map mockup.

Map behavior:

animated prayer clusters pulse.

Cluster sizes vary.

When cluster clicked:

expand nearby prayer cards.

Prayer cards:

anonymous request

category

pray button

encouragement button

Animate:

cluster pulse every 3s

floating prayer cards

Use glowing location markers.

Heading:

Prayer around the world.

Body:

See what believers are carrying and pray for someone today.

Stock image:

none

Use product visual only.

---

SECTION 5: PRIVATE CIRCLES

Grid layout.

Show:

Family

Church

Bible Study

Friends

Each card:

members count

active prayers

Animation:

stagger reveal

Hover:

elevation lift

Heading:

You are not alone.

Body:

Create private prayer circles for trusted community.

Stock image:

small group prayer photo

warm tones.

---

SECTION 6: JOURNAL

Split layout.

Left:

journal timeline visual

Saved prayers

Saved verses

Answered prayers

Animation:

timeline line grows downward

Entries fade in.

Right:

copy.

Heading:

Keep your spiritual journey.

Body:

Save prayers, reflections, scripture, and answered prayers in one private place.

Stock image:

journal notebook beside Bible

---

SECTION 7: SOCIAL PROOF

Large stat cards.

Stats:

10,000+ prayers shared

120+ countries represented

5,000+ prayers answered

Animation:

count up on scroll.

---

SECTION 8: FINAL CTA

Centered.

Large card.

Heading:

Be among the first to build a prayerful world.

Body:

Join the waitlist for Selah.

Input:

email

Button:

Join Waitlist

Animation:

soft glow pulse.

Background:

gradient blur.

---

FOOTER:

Logo

Links:

About

Privacy

Terms

Contact

Small note:

Built for truth, prayer, and community.

---

RESPONSIVENESS:

Mobile-first.

Tablet optimized.

Desktop optimized.

Proper spacing across all breakpoints.

Map collapses vertically on mobile.

Hero stacks vertically.

Cards become carousel on mobile.

---

ACCESSIBILITY:

semantic HTML

keyboard navigation

aria labels

contrast compliance

focus states

---

PERFORMANCE:

optimize images

lazy load sections

reduce animation overhead

server components where possible

---

DELIVERABLE:

Generate all files.

Generate reusable components.

Generate mock data.

Generate animation config.

Generate responsive layouts.

Code should be production-ready.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://selah-truth-and-peace.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2a3db6c7-1439-4d20-86d2-9f1ae240fe87).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
