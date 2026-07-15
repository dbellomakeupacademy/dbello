# TODO - WorkShowcase.jsx Styling Pass

## Plan Recap (approved)
- Re-style `WorkShowcase.jsx` to match premium makeup design system.
- No behavior changes: keep data fetching, props/logic, routing, and rendering map intact.

## Steps
- [x] Update fonts to required Google Fonts (Fraunces for headings, Manrope for body/UI) via component `<style>` import.
- [ ] Replace all existing non-token colors with provided design tokens.
- [ ] Implement required `heroFade` entrance animation with `prefers-reduced-motion` handling.
- [ ] Rework background atmosphere: rose-gold radial glows + faint accent grid texture at ~3% opacity.
- [ ] Convert cards to the required `glass-card` effect (backdrop blur 18px + rgba(247,239,230,0.05) + 1px border rgba(247,239,230,0.08)).
- [ ] Restyle hover states to use rose-gold accent hover token.
- [ ] Add the “shade trail” motif using the provided shade swatch tones, placed naturally in the section.
- [ ] Add visible keyboard focus states (`focus-visible`) using rose-gold.
- [ ] Sanity check: ensure JSX compiles and no runtime/ESLint issues from styling changes.



