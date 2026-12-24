# Phase 23 — Premium Motion Design

## Scope and audit

Kept the Phase 22 palette, layout, game state and button primitive. Audited CSS motion declarations across `src/design`, legacy `src/phase*.css`, scene transitions, and React reveal/parallax hooks. Existing motion included duplicated reveal rules (Phase 17 + `motion.css`), mixed timings/eases, older modal/archive/chat entrances, CSS wire draw and scene zoom, plus an intended recurring atmospheric layer. Some interactive controls had only color changes. `motion.css` remains the compatibility/reduced-motion layer; Phase 23 motion overrides are isolated in `phase23-motion.css` and imported last.

### Shared tokens

`phase23-motion.css`: micro 120ms, button 170ms, hover 200ms, popover 190ms, modal 280ms, drawer 320ms, section reveal 480ms, cinematic 560ms. Eases: out `cubic-bezier(.16,1,.3,1)`, in-out `cubic-bezier(.65,0,.35,1)`, restrained spring `cubic-bezier(.22,.8,.25,1)`, cinematic `cubic-bezier(.76,0,.18,1)`. Uses transform/opacity/color/border; no large-area blur animation or infinite ambient movement added.

## Implemented motion

- Landing: ordered hero content entrance with short line-level stagger, independent image reveal, one-shot edge-light glint, restrained pointer parallax already guarded for mouse/reduced-motion, and modest image hover scale. Scroll reveals run once via IntersectionObserver; character gallery is now observed too. Existing feature cards remain legible, with subtle hover elevation.
- Buttons: finite surface highlight sweep on hover, physical small press/elevation; icon arrow response preserved. Secondary/ghost/glass states share transitions, glass hover gets low edge reflection. Loading spinner is existing stateful button behavior, not a new fake success state.
- Surfaces: archive backdrop/drawer, modal backdrop/card, utility popover and view entrance receive consistent fade/scale/slide timings. Character cards lift subtly. Scene zoom remains existing zoom; hotspot hit-target position is unchanged, with focus/hover emphasis and inspector entrance. Evidence board existing SVG stroke draw remains, normalized to 520ms; no game rules altered. Existing chat bubble animation gets consistent short timing.
- Showcase `/?ui=buttons` now has replayable section reveal, card hover, page step, chat message, and modal demos. It remains guarded by `import.meta.env.DEV` and is not linked into production navigation.
- `prefers-reduced-motion` disables entrances, parallax, smooth scrolling and showcase effects; content stays visible. Touch removes image parallax/hover transforms. No audio behavior was added; existing explicit audio controls/events are untouched.

## Effects audited / intentionally omitted

No typewriter-by-character, persistent neon/particle layer, pointer-follow spotlight, hover-only essential content, extra sound, artificial loading delay, or strong spring/bounce added. Existing ambience is retained as prior game atmosphere, not expanded. Avoided adding dependencies. Animation duration on existing SVG wire draw shortened; not all historical legacy CSS keyframes were deleted because some remain attached to gameplay feedback and other historic surfaces. Report does not claim every legacy declaration was removed.

## Browser QA

Preview was available on port 5181 and Chromium/Playwright in `/tmp/p22-qa` was used. Fresh Chromium screenshots at 1440, 1280, 1024, 768, 390 and 360px are in `docs/phase23-qa/landing-*.png`; all reported no horizontal overflow. `landing-scroll-reveal.png`, `motion-showcase-modal.png`, `character-profile.png`, and `scene-inspector.png` capture representative states. Browser interactions: hovered hero image, navigated to gallery, opened/closed native character dialog, opened utility details dropdown, clicked scene hotspot and confirmed inspector became visible, replayed reveal/page showcase, opened/closed showcase modal, exercised keyboard focus, emulated reduced-motion (hero animation computed as none), and checked console/page errors (none). Showcase modal open/close confirmed. Phase 22 screenshots are historical baselines only, not proof of Phase 23 effects. No video capture has been completed. Not verified in this pass: all investigation stages, successful board connect/unlink visual states, full length of every scroll reveal, tab-hidden animation pausing, a physical touch device, frame-time/CLS measurements, and reduced-motion screenshots. CSS content visibility and keyboard interactions remain available; focus return in the demo modal is not implemented (demo only).

## Verification

`npm run build`, `npm test` (30 domain/QA tests + 1 React store test), and `npx tsc --noEmit` pass after integration. Game canon/data/logic/storage intentionally untouched; `assets/data.js` is not edited. No commit/push/deploy.
