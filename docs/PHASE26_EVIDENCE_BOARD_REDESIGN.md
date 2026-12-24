# Phase 26 · Evidence Board redesign

## What changed

Rebuilt the board presentation and interaction layer in `src/components/EvidenceBoard.tsx`, scoped styles in `src/design/phase26-evidence-board.css`, and removed the duplicate generic board `StageHeading` from `src/main.tsx` so the board owns its single clear header. Domain rules and state continue through the existing selectors, `resolveBoardPair`, `gameplay.linkBoard`, `rejectBoardPair`, and `removeBoardLink` APIs.

- Header now presents the board title, short task, collected count (against the actual 13 evidence records), verified-link count (against configured links), and a back action.
- Dedicated grouped toolbar supports selection clearing, link-mode status, zoom controls, and fit-to-view. Canvas supports desktop drag-to-pan, zoom scale, keyboard-accessible nodes, and native touch scrolling on narrow screens.
- Evidence nodes are consistent photo-led cards with project thumbnails, canonical evidence code, category, title, and concise description. Text is left aligned and clamped consistently; the selected-node inspector shows detail and opens the existing full evidence record. Selected/linked states are differentiated without spilling effects onto the board.
- Connections render as low-contrast curved SVG paths behind cards, with endpoints and short stroke reveal. The existing game resolver remains authoritative for correct/incorrect pairs and all saved relationship state.
- Verified links are listed in a separate case-notes ledger; removal remains available there. Empty state explains how to collect and compare evidence without giving away answers.
- Responsive rules move from four to three columns on tablet and use a two-column, horizontally pannable evidence canvas with compact controls and a sticky selected-evidence inspector on phones. Reduced-motion preferences disable board motion.

The canonical 13 evidence records and seven configured links were not modified. `assets/data.js`, save namespaces, playtest storage, answer rules, unlock gates, and case content were not edited.

## Open-source references actually checked

- [xyflow / React Flow repository](https://github.com/xyflow/xyflow): repository README's basic usage documents separately modeled node positions and source/target edges, plus controls and background layers. The redesign follows that separation for visual node and edge rendering, without adding a graph package.
- [tldraw repository](https://github.com/tldraw/tldraw): README feature overview describes an infinite canvas, editor API, selection, and touch/tablet support. Used as a high-level interaction reference for a distinct canvas area and pan/zoom affordances.
- [Excalidraw repository](https://github.com/excalidraw/excalidraw): README documents infinite-canvas pan/zoom, selectable objects, and arrows bound to shapes. Used as a reference for keeping relationship lines behind/readable relative to selectable content.

These were repository/README-level checks, not a source-code port or dependency integration. No new package was installed.

## Verification

- `npx tsc --noEmit` — passed.
- `npm run build` — passed.
- `npm test` — passed: 30 domain/QA tests plus 1 React store test.
- `git diff --check` — passed.
- Gameplay domain tests already exercise accepted/rejected board pairs and evidence collection constraints; the component still delegates to those existing rules.

## Visual QA limitations

A real-browser viewport/screenshot pass could not be completed in this environment. The previously available Playwright Chromium binary fails on startup because `libnspr4.so` is absent, and there is no system Chromium executable. Therefore the requested 1440, 1280, 1024, 768, 390, and 360px visual checks, plus live selection/connection/inspector/mobile pan inspection, remain unverified. No before/after screenshots are claimed. The Vite preview is running for manual inspection.
