# Ubersuggest-inspired homepage flow

## What changes
- Keep the approved spectrum hero, then add a large interactive campaign preview so the first screen leads directly into a product-style demonstration.
- Move client logos and Google reviews earlier, establishing trust before the detailed service story.
- Replace the single services list with three guided chapters: Get found, Get chosen, and Get leads. Each chapter has selectable services and an animated visual explanation.
- Keep Selected Work as the proof section, then add a simple three-step outreach process from the supplied PDF.
- Finish with Journal, FAQ and the existing final quote call-to-action.

## Motion and responsive behaviour
- Use staggered section entrances, tab transitions, subtle visual movement and the existing smooth scrolling.
- Keep interactions usable by touch and keyboard, with reduced-motion support.
- Preserve the current compact spacing rather than copying Ubersuggest's long gaps or visual branding.

## Technical notes
- Homepage only; other routes remain unchanged.
- Reuse verified copy from `src/data/brand.ts`, existing portfolio/testimonial hooks and current contact links.
- Update `SpectrumHero`, `ServicesSection`, `Index` and focused homepage components; no backend changes.
- Verify the full homepage in a real browser at desktop and mobile sizes, including service tabs, campaign tabs, carousel, FAQ and quote navigation.
