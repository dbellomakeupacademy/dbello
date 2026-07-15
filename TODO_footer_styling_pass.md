# TODO: Footer styling pass (design system tokens)

- [ ] Update `advanceindiait/component/Footer.jsx` to use provided design tokens (background deep, glass elevated, rose-gold accents, text colors)
- [ ] Replace font imports in component to load **Fraunces** (headings) and **Manrope** (body/UI), matching hero section usage
- [ ] Replace existing radial glow + grid texture colors with token-based rose-gold glows and accent grid texture (~3% opacity)
- [ ] Apply glass-card effect (backdrop-blur(18px), translucent elevated background + 1px border) to footer column panels
- [ ] Restyle verification CTA to match hero-btn style (solid rose-gold, hover accent, rose-gold glow on hover)
- [ ] Add shade-trail motif using only provided shade swatch tones list
- [ ] Ensure keyboard focus-visible states are visible on links/buttons
- [ ] Respect `prefers-reduced-motion` for GSAP entrance animations without changing fetching/routing/logic
- [ ] Lint/build verification (e.g., `npm run lint`)

