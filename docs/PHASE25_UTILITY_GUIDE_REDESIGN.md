# Phase 25 · Utility Center and investigation handbook

## Implementation

- Replaced the header utility dropdown with a grouped Utility Center dialog: existing audio master/music/ambience/SFX ranges and mute, ambient layer, system reduced-motion status, handbook/archive/scene shortcuts, confirmed restart, and consent-gated playtest stop/delete.
- Rebuilt the tutorial as an eight-chapter Vietnamese investigation handbook with Quick Start, chapter navigation, read progress saved independently in `tach-tra-guide-v1`, genuine local browser screenshots, keyboard dialog handling, freely available return/start controls, and spoiler-conscious explanations.
- Added responsive handbook styling in `src/design/phase25-guide.css`, using the existing design tokens and button primitives. Desktop uses a three-column reading layout; narrow screens use a horizontal chapter strip and one-column article. Phase 22 palette, Phase 23 motion, and Phase 24 type rules remain in place.
- Existing game save namespaces and data are not changed by the handbook. Ambient preference uses `tach-tra-ambient-v1`.

## Verification performed

- `npm run build` — passed.
- `npm test` — passed, 30 domain/QA tests and 1 React store test.
- `npx tsc --noEmit` — passed.
- Local genuine app captures are included under `assets/images/guide/` for opening, scene, inspector, question selection, attachment selection, board, deduction and accusation. Gameplay screenshots were captured with seeded progress where needed; they are interface illustrations, not evidence of unseeded progression testing.

## Limitations / not yet verified

- The eight screenshots had earlier visual inspection of the evidence inspector, question picker, attachment picker and board only. The complete Phase 25 screens have not yet been visually inspected as a set.
- Attempted a fresh Playwright browser QA run, but the available bundled Chromium could not launch in this environment (`libnspr4.so` missing). Therefore this turn did not execute live Utility Center actions, verify audio initialization/persistence, ambient persistence, restart error handling, playtest-stop behavior, focus restoration, mobile sheet geometry, or handbook overflow.
- No current responsive viewport matrix or automated accessibility audit has been completed. The mobile bottom-sheet Utility Center and handbook overflow must be checked in a working browser before claiming those acceptance criteria verified.
- Earlier session captures were visually inspected for the evidence inspector, question picker, attachment picker and board; those checks predate this handbook implementation. No screenshots of the current handbook or Utility Center were produced in this turn.
- The guide explains existing game flow without providing answer examples or solution evidence. Actual game content, unlock conditions and canonical counts remain unchanged.
