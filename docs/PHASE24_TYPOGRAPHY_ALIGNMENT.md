# Phase 24 — Typography & Layout Precision

## Font audit and selection

The current app had self-hosted Be Vietnam Pro (400–800), Playfair Display (600–900) and IBM Plex Mono (400–600), plus CSS still asking for `Literata` in board styles. The base alias used Playfair Display, but many components requested 400/500 while only 600+ Playfair faces were registered. The requested 400/500 italic display styles were therefore not actual faces (the browser selected nearest weights and could synthesize style); Literata CSS requests silently fell back because its face was not registered. Many declarations were explicit 8–12px for useful role/body text, several long prose blocks were too wide/centered, and inherited Phase 15/17 typography rules mixed with later overrides.

Selected two primary faces plus one metadata face:

- **Literata** — editorial heading and selected evidence titles. Existing local static subset includes real weights 400/500/600 in Latin and Vietnamese. `font-display:swap`, no CDN. License: SIL Open Font License 1.1, Copyright 2017 The Literata Project Authors. Source/license: [Google Fonts Literata OFL](https://github.com/google/fonts/blob/main/ofl/literata/OFL.txt).
- **Be Vietnam Pro** — interface/body, local Latin/Vietnamese 400/500/600/700/800 faces, `font-display:swap`. These face weights match the CSS calls (no synthetic bold). License: SIL OFL 1.1, Copyright 2021 The Be Vietnam Pro Project Authors. [OFL](https://github.com/google/fonts/blob/main/ofl/bevietnampro/OFL.txt).
- **IBM Plex Mono** — compact metadata/codes only, local Latin/Vietnamese 400/500/600 faces. License: SIL OFL 1.1, Copyright © 2017 IBM Corp. [OFL](https://github.com/google/fonts/blob/main/ofl/ibmplexmono/OFL.txt).

All existing binary fonts were already local; Literata files were present but not registered, so no font download/dependency was added. `assets/fonts/OFL-LICENSES.txt` carries copyright notices and the license text. Removed unused Playfair Display `@font-face` declarations after migrating display tokens to Literata. Its existing font files were not deleted. `font-synthesis:none` prevents browser-made styles. Emphasis no longer depends on fake italic. Latin/Vietnamese faces use Unicode ranges for Vietnamese precomposed and combining marks; browser FontFaceSet reports the families and requested weights loaded and `document.fonts.check` passes for Literata 400/500/600 and Be Vietnam Pro 400/500/600. Rare symbols beyond this language set and non-Chromium font rasterization were not exhaustively tested.

## Typography scale and rhythm

Tokens in `src/design/phase24-typography.css`:

| Role | Desktop | Mobile | Leading / weight |
|---|---:|---:|---|
| Hero | 56–76px fluid | 38–46px fluid | 1.04–1.07 / Literata 500 |
| Section heading | 34–48px fluid | 28–34px fluid | 1.18–1.20 / Literata 500 |
| Subheading | 20–28px fluid | 20–24px fluid | about 1.28 / Literata 500 |
| Card heading | 17–22px fluid | 15–17px | 1.30 / Literata 500 |
| Body | 16px | 15px | 1.68–1.72 / Be Vietnam Pro 400 |
| Caption | 13px | 12px | 1.45–1.5 |
| Metadata | 12px | 12px | 1.4–1.5 / IBM Plex Mono 500 |

Body reading measures are capped at ~58–68 characters on Landing/gameplay copy and ~68ch in longer reference text. Long prose defaults to left alignment; center is retained for intentional end CTA, empty states and short system notes. Chat bubbles remain left-aligned internally and retain their role-specific player/suspect placement.

## Alignment and component fixes

- Landing hero: cap heading width, fluid 56–76px scale, remove faux italic from the second title line, align subtitle/body/CTA/save note on the copy rail, tune body to max 58ch, and keep the image in its independent grid column. Desktop hero line and CTA hierarchy remain intact. On 390/360px header, restructured the topbar as a wrapped flex row with a four-column nav; every nav item now fits, no clipped/truncated trailing links.
- Landing sections: shared 1180px content rail, consistent section heading scale/line-height, body max measures, left aligned paragraphs, feature/steps copy measures. The terminal CTA is intentionally centered. No palette or motion changes.
- Character gallery: card captions use consistent grid rows and minimum height; title/category/role/action align at identical rails regardless of role length. Role line-clamps at two lines without overlapping portrait faces. Gallery cards stretch to equal row height.
- Game screens: stage heading and description share a left content axis; modal/inspector/guide and deduction/accusation copy are left aligned and measured. Chat messages/options are readable, bubble text remains left aligned. Evidence labels use mono; board titles use Literata; body copy uses Be Vietnam Pro.
- Buttons: explicit inline-flex centering, common Be Vietnam Pro, controlled label line-height, fixed icon/spinner slots; no tracking that displaces Vietnamese labels. Browser check shows 54px primary CTA at desktop and stable 50px on mobile; showcase/loading preserves existing behavior.
- Alignment audit found two locked-state CTA rows centered against left-aligned locked-panel copy, and one centered evidence-ref label. Removed those incidental inline alignment overrides in `AccusationPanel.tsx` and `DeductionPanel.tsx`; no gameplay handlers/state changed.

## Legacy CSS review

`--display`, `--font-display`, and `--font-body` now resolve to the new font stack, so historic selectors using shared tokens migrate without component-specific duplicated font declarations. Removed eight unused Playfair `@font-face` rules, and registered existing Literata Latin/Vietnamese faces instead of relying on silent system fallback. Key Phase 20 typography declarations were updated in a later imported typography layer because multiple legacy CSS files are intentionally retained for non-typography behavior. Existing screen geometry, palette, Phase 23 motion, and game state remain. This is a targeted cascade repair, not wholesale deletion of historic screen CSS; other older non-typographic `!important` rules remain and should not be claimed as removed.

## Before / after visuals

- Same-run, pre-change landing comparison for six widths: `docs/phase24-qa/before/landing-{1440,1280,1024,768,390,360}.png`.
- Before game-state references copied from the earlier Phase 22 QA, taken before this typography work: `docs/phase24-qa/before/{scene,interrogation,board,deduction,accuse,ending,evidence-modal,archive-drawer}-1440.png`. These are historical reference captures (not same-session screenshots) and reflect the state before Phase 24.
- After landing viewports: `docs/phase24-qa/after/landing-{1440,1280,1024,768,390,360}.png`; `header-{390,360}.png`.
- After landing sections: `docs/phase24-qa/after/states/landing-{brief,method,scene,feature,cta}-1440.png` and `character-gallery-1440.png`.
- After game states: `docs/phase24-qa/after/states/{scene,interrogate,question-picker,board,deduction,accuse,ending}-1440.png`, plus `evidence-modal-1440.png`, `archive-drawer-1440.png`, `character-modal-1440.png`, `tutorial-1440.png`.

Chromium screenshots were read directly to check real font rendering, Vietnamese marks, line breaks, mobile header/nav, card captions, text alignment and controls. The mobile nav was found clipped in the initial post-change check, fixed by changing the header’s small-screen layout, then rechecked: all four labels fit at both 390 and 360px. Locked-state action rows were found visually centered against left copy, moved back to the content rail, and screenshots regenerated.

## Browser QA summary

Real Chromium + Playwright against the Vite preview; no browser console/page errors. At 1440, 1280, 1024, 768, 390 and 360px, document width equals viewport width (no horizontal overflow). At those widths the landing hero primary buttons measured 54px desktop and 50px mobile. Gameplay view widths 390px and 360px were also smoke-checked for scene, interrogation, board, deduction, accusation and ending; no document overflow or button-label overflow was found. At 360px, all visible landing nav labels fit their nav rail. Browser loaded Literata 400/500/600, Be Vietnam Pro 400/500/600/700 in relevant views, IBM Plex Mono 500 metadata. `document.fonts.check` passed Vietnamese sample strings for Literata 500, Be Vietnam Pro 400 and IBM Plex Mono 500. Landing, gallery, tutorial, scene, interrogation, board, deduction, accusation, ending, evidence modal and archive drawer screenshots reviewed. Header/nav controls and gallery profile were opened through real interaction; scene state generated via isolated QA save was used only for visual rendering. App canonical data was not written by the QA scripts. No screenshot-based verification can guarantee every possible maximum-length user-entered string; app content is fixed/local.

## Build, tests, preservation and limits

- `npm run build`: pass.
- `npm test`: pass (30 domain/QA tests and 1 React store test).
- `npx tsc --noEmit`: pass.
- No dependency or remote font CDN added; no animation or palette edits in this phase.
- `assets/data.js`, canon, save/playtest namespaces, game logic, progression gates and existing local data were not changed. No commit, push, reset or deploy.
- Font rendering was inspected in headless Chromium on this Linux sandbox, not on physical iOS/Android/Windows devices. Screen-reader pronunciation, OS-specific rasterization, Lighthouse CLS, and truly extreme text lengths remain unverified. Browser's CSS font coverage was checked for normal Vietnamese text, not every Unicode character.
