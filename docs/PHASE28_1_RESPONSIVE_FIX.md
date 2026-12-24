# Phase 28.1 — Winner Claim Mobile Fix & Responsive Final QA

**Status: overflow fixed and verified at 390px and 360px; requested responsive matrix passed.** No canon/gameplay/claim eligibility changes, dependencies, or `assets/data.js` edits.

## Root-cause investigation (before fix)

Reproduced the issue with Chromium at 390px using a valid winning save, opening Winner Claim, and entering a valid 32-character Discord username. The pre-fix DOM measurements were:

- `document.documentElement.clientWidth`: **390px**
- `document.documentElement.scrollWidth`: **505px**
- `.ending-experience.getBoundingClientRect()`: `left 23px`, `width 481.89px`, `right 504.89px`
- Its containing `#endingView` was only **364px** wide.
- Computed `.ending-experience` `min-width` was `auto`; it is a flex item under `.view` (`display:flex; flex-direction:column`). Its automatic min-content sizing retained an inner intrinsic width and prevented it from shrinking to the stage.
- The child `.ending-hero-victory` and grid track expanded to ~480px. The board/card inputs and reference were not the initial cause. Top navigation and the horizontal ending chapter rail have intentionally offscreen child buttons inside their own scrollers; those are not the document-width source.

The determination was confirmed experimentally: applying only a mobile width/min-width constraint to that one flex item changed document width from 505px to 390px at 390px, and to 360px at 360px. No root/body overflow clipping was used.

## Fix

At `max-width:680px`, constrain `#endingView > .ending-experience` with `width:100%; min-width:0`. This restores normal flex-item shrinking and lets the certificate and data fields wrap within the stage. Desktop styles remain untouched. Existing `overflow-wrap:anywhere` on certificate field values preserves reference/Discord wrapping; no content is cropped.

## Before/after evidence

Captured and actually viewed:

- Before: `docs/phase28-1-qa/winner-claim-before-390.png` — 390px viewport, document wider than viewport, 505px measured.
- After: `docs/phase28-1-qa/winner-claim-after-390.png` — 390px viewport, document 390px; full certificate visible in the page flow.
- After: `docs/phase28-1-qa/winner-claim-after-360.png` — 360px viewport, document 360px.

After-fix valid long-username test confirmed the complete 32-character Discord value and `HMR-CASE-…` reference are present in the rendered certificate. No certificate child exceeded the viewport.

## Responsive matrix

Chromium Playwright ran **48 state/viewport checks** (six views × six widths plus guide/utility open states):

| Width | Landing (prior Phase 28 check) | Scene, Interrogation, Board, Deduction, Accusation, Ending | Guide open | Utility Center open |
|---:|---|---|---|---|
| 1440 | no overflow | no overflow | no overflow | no overflow |
| 1280 | no overflow | no overflow | no overflow | no overflow |
| 1024 | no overflow | no overflow | no overflow | no overflow |
| 768 | no overflow | no overflow | no overflow | no overflow |
| 390 | no overflow | no overflow | no overflow | no overflow |
| 360 | no overflow | no overflow | no overflow | no overflow |

A further **24 open-panel checks** (investigation evidence modal, interrogation picker, full Board evidence modal, Utility Center) passed across the same six widths without document overflow. The Ending/Claim valid form was specifically measured at 390px and 360px. Board viewport remains an intentional pannable canvas; this check is for page-level overflow, not all nodes fitting simultaneously in a tiny viewport.

The earlier Phase 28 capture set also includes responsive 390px guide, interrogation and board screens at `docs/phase28-qa/`; landing screenshots at 1440/1280/1024/768/390/360 are also retained there.

## Claim function and accessibility spot checks

At 390px in Chromium with a valid ending fixture and a 32-character Discord username:

- Claim form submitted using keyboard focus/Tab/Enter and generated a certificate.
- Full Discord username and generated reference remained visible/readable in the DOM; document width stayed 390px.
- Clipboard copy succeeded; clipboard text included both username and reference.
- Print action invoked `window.print()` once. Emulated print CSS showed certificate `display:block`, claim workflow `display:block`, contact-entry form `display:none`; certificate measured 344px wide on a 390px print-emulation viewport.
- Reload restored the valid `ending` state, but claim form/certificate were absent because entered contact and preview are session-memory only. This is expected and no claim data is added to gameplay save.
- Reduced-motion browser preference was enabled during the functional spot-check. The app reported no page errors/console errors in that run and no completed broken images on the tested page.
- Print-preview action and print CSS visibility/layout were exercised; a full OS print dialog/PDF paper-output inspection was not performed.

Claim remains browser-local, not server-side anti-cheat verification. No credentials are sent or persisted.

## Remaining limits

- This responsive pass does not replace a human end-to-end playtest, full screen-reader/contrast audit, actual print-to-PDF inspection, Lighthouse/Core Web Vitals measurement, or exhaustive browser console/network inspection under all scenarios.
- The page-state matrix covers representative real screens with a seeded valid state; it is not a fabricated human playtest.
- No changes were made to canon, gameplay APIs/rules, eligibility gates, save namespaces, or playtest storage.
