# Phase 27 · Deduction redesign, complete case reveal, winner claim

## Components and gameplay boundary

- `src/components/DeductionPanel.tsx` now renders a dedicated analysis console, data-driven stepper, editorial answer choices, direct confirmation and a supporting evidence rail. The stepper marks only IDs present in `state.deductionSolved` as confirmed; a wrong-answer review state uses the existing `deductionFeedback`. Existing select/submit/advance/navigate actions remain the only gameplay mutation path.
- `src/game/selectors.ts` now includes a question's evidence references only if the corresponding evidence is already collected. No additional evidence or question-answer mapping is created in the UI.
- `src/components/EndingPanel.tsx` now gates full reveal and claim preview on an ending state, non-null completion timestamp and every configured deduction being solved. It presents six navigable sections: truth/confession/outcome, all configured deduction explanations and their evidence references, evidence-based contradictions, culprit/motive/opportunity, the existing innocent-suspect records, and the exact ordered reconstruction supplied by `data.reveal.reconstruction`.
- `src/components/InvestigationNavigation.tsx` adds a return-to-ending route only for a state with `endedAt`, so the case reveal can be revisited after navigating back to investigate.
- `src/design/phase27-deduction-victory.css` contains responsive layouts for both experiences and print styles that isolate the claim certificate. Shared Phase 22 tokens and Phase 24 font variables are used; motion respects reduced-motion.

## Canon and uncertainty

All reveal copy comes from existing `data.reveal`, `data.confession`, `data.deductions`, `data.evidence`, `data.accusation`, and `data.timeline` records. The six-section reconstruction adds no new culprit, method, motive, testimony, evidence, or unlock logic. The timeline section preserves the order and text in the existing ending reconstruction and explicitly warns that the dates in parts of the case differ; it does not silently reconcile them. Uncollected evidence is not presented in the deduction evidence rail. Claim is unavailable before the game records a valid ending.

No game content, `assets/data.js`, deduction rules, accusation rules, hotspot/evidence/suspect/topic counts, board links, ending outcome, save namespace, or playtest storage was edited.

## Winner Claim

The optional, local-only form collects only a display name and Discord username (including legacy `username#0000` format). Browser form validation is applied. No server call is made; player fields remain component memory only, are not added to saves/logs, and disappear on unmount/reload. The generated `HMR-CASE-…` reference is random and unique within the current page session, not a server-issued identity or anti-fraud code. Certificate completion time is labeled as device time. No play-duration claim is included because elapsed wall time cannot reliably represent active play. The certificate includes the actual game/case label, actual accused suspect, ending status, count of configured deductions confirmed, and the device completion timestamp. It supports manual clipboard copy and browser print / Save as PDF. Browser verification by an admin remains necessary; no Discord URL or automatic submission is invented.

## Open-source references checked

- React Flow / xyflow repository README: [github.com/xyflow/xyflow](https://github.com/xyflow/xyflow) — nodes/positions and source-target edges are separate models; standard examples include canvas controls/background. Used as a high-level node-edge and toolbar reference.
- tldraw repository README: [github.com/tldraw/tldraw](https://github.com/tldraw/tldraw) — infinite canvas, selection, touch-device support and editor primitives. Used as a reference for separation of canvas interactions from content.
- Excalidraw repository README: [github.com/excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) — pan/zoom, selection and object-bound arrows. Used as a reference for navigable canvas and relationship affordances.

These were repository README feature/usage checks. No deep source-code port or dependency integration was performed.

## Screenshot and visual QA record

Pre-redesign session screenshots already present from Phase 24 (seeded gameplay):

- `docs/phase24-qa/before/deduction-1440.png`
- `docs/phase24-qa/before/ending-1440.png`

These show the prior experience and are not post-redesign captures. I inspected the existing deduction and ending screenshots during this turn. No new post-redesign screenshots or requested 1440/1280/1024/768/390/360 viewport interaction matrix could be produced: the available Playwright Chromium fails at startup because `libnspr4.so` is unavailable, and a search found no system Chromium executable. Therefore selected-answer, correct/wrong feedback, victory section navigation, claim generation, clipboard, print output, mobile overflow and live claim-gate checks remain unverified in a real browser. A Vite preview is running for manual inspection.

## Automated validation

- `npx tsc --noEmit` — passed.
- `npm run build` — passed.
- `npm test` — passed: 30 domain/QA tests and 1 React store test.
- `git diff --check` — passed.

Existing domain tests cover deduction correct/wrong decisions, gates, and accusation/ending unlock behavior; no new automated UI interaction test was added in this phase.
