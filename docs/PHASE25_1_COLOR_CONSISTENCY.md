# Phase 25.1 · Utility Center color consistency

## Scope
Color-only alignment in `src/design/phase25-guide.css`. Utility Center structure and component behavior in `UtilityCenter.tsx` / `HeaderControls.tsx` were not edited. No data, audio APIs, storage namespaces, guide content, or button system changes.

## Audit and changes

The original Utility Center already referenced the Phase 22 tokens for much of its typography, borders, and panel colors, but its utility groups had no distinct Steel card surface; active-state status used the generic Success green; shortcut tiles used near-black Midnight surfaces; and several custom translucent values did not consistently follow the shared surfaces. These made its grouped panel feel less like the investigation panels and the Electric Teal identity less clear.

Updated the existing Phase 25 stylesheet (no new stylesheet or private palette):

- Main utility panel uses `--midnight`; title/footer layers use `--graphite`; group surfaces use `--steel`; shortcut tiles use `--graphite` and hover uses `--steel-hover`.
- Text uses `--text-primary` and `--mist`; icons, active status, range controls and selection accents use `--electric` / `--electric-hover`.
- Borders, focus, shadow and floating surfaces reference the existing `--border-*`, `--focus-ring` (through existing shared focus rules), and `--shadow-floating` tokens.
- Danger actions remain `--danger`; amber remains limited to small overline accents. Teal translucent switch and dark overlay treatments use rgba values derived from the existing token hexes, not additional palette colors.
- Preserved desktop anchored panel and mobile bottom sheet geometry, controls, and content order. Kept shared Phase 22 button hover language; no new glow treatment.

Legacy rules in Phase 15/17/22 that target `.utility-menu` / `.audio-panel` remain in the repository for older selectors but are not used by the current Utility Center markup. They were not broadly deleted as unrelated historical styles.

## Screenshots and visual comparison

No trustworthy before/after screenshots could be generated in this turn. The available Playwright Chromium previously failed to launch due to missing `libnspr4.so`, and no system Chromium executable is installed. Accordingly, desktop/mobile visual comparisons, open panel, toggled switch, and active slider states remain **unverified**. No screenshot paths are claimed here.

## Verification

- `npx tsc --noEmit` — passed.
- `npm run build` — passed.
- `npm test` — passed (30 domain/QA tests and 1 React store test).
- CSS audit: Utility Center color rules were reviewed for hardcoded hex palette values and non-token hues. Remaining rgba colors are derived from Midnight, Electric Teal and Coral tokens for overlays, toggle translucency and danger treatment.
- Responsive QA and visual checks — not run; blocked by browser runtime issue above.

No commit, push, deployment, repository reset, or data-file edit was performed.
