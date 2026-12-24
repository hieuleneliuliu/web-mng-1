# Phase 25.2 · Utility header trigger

## Change

Styled only `.topbar .top-actions > .utility-trigger` in `src/design/phase25-guide.css`; no component markup or event/ARIA behavior was changed. The selector is intentionally scoped to the topbar action group and more specific than legacy header button rules.

- Default: translucent `--surface-glass`, `--border-dark`, `--radius-sm`, `--text-primary`; minimum 44px touch target.
- Command icon and chevron: `--mist`; label: `--text-primary`; icon/label/chevron switch to `--electric` on hover and expanded state.
- Hover uses `--steel-hover` and `--border-accent`, with no glow. Active uses a token-derived subtle teal tint; chevron rotates 180 degrees without affecting layout dimensions. Focus-visible has a teal outline. Disabled colors are defined for completeness.
- Inline-flex alignment, even gaps, explicit icon width and line heights align the three existing children without changing markup. Mobile preserves a 44px minimum target.

## Cascade audit

The trigger had no dedicated selector in the existing component styles. Legacy `.guide-launch` and `.utility-menu > summary` rules in `phase13/15/17` (and shared system rules for the guide) target different classes; they do not match `.utility-trigger`. The new, topbar-scoped rule is loaded from the existing Phase 25 stylesheet and follows those design imports, so its intended properties win without editing shared button rules or legacy selectors. Existing `.nav-btn` palette rules remain untouched.

## QA

- `npx tsc --noEmit` — passed.
- `npm run build` — passed.
- `npm test` — passed (30 domain/QA tests, 1 React store test).
- `git diff --check` — passed.
- Desktop/mobile screenshot comparison and actual default/hover/pressed/expanded/focus states — not verified in a browser this turn. Available Playwright Chromium fails at startup because `libnspr4.so` is missing; no system Chromium executable is present. No before/after screenshots are claimed.

No changes to `HeaderControls.tsx`, Utility Center internals, Guide, button system, storage keys, gameplay data, or `assets/data.js`. No commit, push, or deploy.
