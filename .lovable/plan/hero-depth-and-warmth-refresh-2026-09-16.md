# Hero depth and warmth refresh

## Visual treatment

- Preserve the hero’s current two-column layout and every existing content element exactly: headline, subhead, both CTA buttons, avatar stack and waitlist count, search bar, verses card, context card, and “Join believers praying” card.
- Increase the visibility and warmth of the existing open-Bible photograph so it reads as a real photographic backdrop while maintaining strong text contrast.
- Replace the current pale wash with layered warm parchment-to-muted-violet overlays, using controlled edge fades so the hero still transitions cleanly into the next section.
- Keep the ambient effect restrained: sparse, slow-moving particles and soft light drift behind the content, with reduced-motion support.

## Typography and entrance motion

- Introduce an elegant scripture/editorial serif display font for the hero headline only; retain the current sans-serif body typography everywhere else.
- Load the font through the page head and register it as a dedicated hero/display treatment without changing unrelated headings.
- Add gentle fade-and-rise reveals to the headline and CTA group, preserving the existing timing and behavior of the right-side preview.

## Preview card differentiation

- Give the verses, context, and prayer cards distinct translucent tints rather than identical white surfaces.
- Use coordinated warm-gold, violet, and soft teal/blue accents so each card communicates a separate information type.
- Add more color to the verses and context icons and supporting markers while keeping text contrast accessible.
- Retain every card’s current position, dimensions, copy, and reveal sequence.

## Verification

- Check the finished hero at desktop and mobile widths for readable text, stable card stacking, clean transitions, and no content or layout changes.
- Confirm ambient motion stops or becomes effectively static when reduced motion is enabled.

## Technical notes

- Changes are limited to the hero presentation, its preview-card styling, the display-font registration, and any hero-specific semantic color/motion tokens required in the global stylesheet.
- No waitlist logic, content, data, navigation, or other landing-page sections will change.
