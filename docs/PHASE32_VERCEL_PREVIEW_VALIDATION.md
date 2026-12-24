# Phase 32 — Vercel Preview Validation & Release Candidate

**Project:** TÁCH TRÀ CUỐI CÙNG — VỤ ÁN NHÀ THUỐC PHÚC THỌ  
**Vercel Preview URL:** **PENDING — no Preview URL was supplied.**  
**Vercel account access/deployment:** none. No commit, push, deploy, account action, or player-data mutation was performed.

## Executive status

No Vercel-hosted result is claimed. Configuration and application source were reviewed locally; Vercel Preview checklist is prepared for a user-created Preview deployment. A successful local build is not evidence that Vercel routing, response headers, production assets, print output, or end-to-end Winner Claim work in the hosted environment.

**Conclusion: NOT READY FOR PRODUCTION** until the actual Preview checklist—especially Vercel headers/missing-asset routing, gameplay persistence, and Winner Claim copy/print—has been executed and reviewed. The project is prepared for a controlled Preview validation, not release promotion.

## Configuration review

| File/area | Finding |
|---|---|
| `vercel.json` | Configures framework `vite`, install `npm ci`, build `npm run build`, output `dist`; sets three headers; no catch-all rewrite. JSON parses locally. Effective Vercel interpretation is unverified. |
| `vite.config.ts` | Vite builds the React app and copies the legacy `assets/` tree to `dist/assets`; default root base. Server/preview host settings do not affect deployment routing. |
| `package.json` | Production build script is `vite build`; no environment variables required by application source. |
| `.gitignore` | Ignores `dist/`, `.vercel/`, `.env`, `.env.*` (except `.env.example`), `.vite/`, and `node_modules/`. |
| Phase 31 report | Correctly records deployment as not done and flags actual Vercel behavior as unverified. This report supplements, not replaces, Phase 31's controlled deployment and rollback instructions. |
| URL routing | Game stages are application state; no URL-based client router was found. Entry route is `/`. No SPA catch-all rewrite is configured to avoid returning HTML for missing assets. Direct refresh on non-root paths is not a supported game route and must be checked against Vercel's intended behavior. |
| Cache/security headers | Config requests no-store for `/index.html`, immutable one-year cache for matching fingerprinted `/assets/` JS/CSS/WOFF2/JPG files, plus `nosniff`, strict-origin referrer policy, and disabled camera/microphone/geolocation. Actual response headers are **PENDING** Preview. CSP intentionally absent. |

## Preview checklist — all hosted results pending

No Preview URL was available; every item below is **PENDING**, not passed. Run against the actual Vercel Preview URL and record browser, date, URL, console/network evidence, and outcome.

| Check | Status | Acceptance / notes |
|---|---|---|
| Landing opens at `/` | PENDING | Correct Vietnamese title/content, no JS errors. |
| Root hard refresh | PENDING | Reload `/` with no 404; state behaves as expected. |
| Direct non-root URL / route refresh | PENDING | There is no route-based game UI; `/investigation/ending` is not currently an app route. Confirm expected Vercel behavior; do not mistake generic index fallback for route support. |
| Missing asset | PENDING | A deliberately nonexistent `/assets/...` URL should be 404, not HTML with status 200. |
| All asset requests | PENDING | No asset 404; verify correct content type for JS, CSS, WOFF2, images and WAV audio. |
| JavaScript console/runtime | PENDING | No uncaught errors or failed requests. |
| Fonts and images | PENDING | Check landing portraits/hero, scene, evidence, tutorial images and font loading. |
| Audio | PENDING | Initiate through intended user gesture; verify sound resources and retry after blocked/rejected startup. |
| Save/reload/restore | PENDING | Create a save in a disposable browser profile, reload same origin/profile, and confirm the saved game resumes. Never clear or alter player storage. |
| Utility Center | PENDING | Open/close, keyboard dismissal, controls and focus behavior. |
| Guide | PENDING | Open and navigate tutorial steps; verify illustration resources. |
| Interrogation | PENDING | Enter stage, navigate suspects/topics, inspect evidence presentation. |
| Evidence Board | PENDING | Open board, add/remove supported links; verify evidence imagery. |
| Deduction | PENDING | Complete verified deductions and confirm progression gates. |
| Accusation | PENDING | Verify wrong/correct paths and ending gate. |
| Ending | PENDING | Confirm only valid win reaches full ending and saved win survives reload. |
| Winner Claim gates | PENDING | Ensure claim UI is available only after valid ending. |
| Display name / Discord | PENDING | Validate required fields/limits; check only entered display name and username appear in the preview. Do not use real personal information for test fixtures. |
| Reference code | PENDING | Generate a reference; confirm format, visible copy and no server submission. |
| Copy complete claim | PENDING | Use clipboard on secure Preview origin; compare copied text with certificate fields, reference and disclaimer. Exercise manual fallback if clipboard denied. |
| Print certificate | PENDING | Browser print preview/PDF: certificate only, legible, no unrelated UI; verify page breaks and colors. Do not assert physical printer output unless actually printed. |
| Claim reload behavior | PENDING | Reload: persisted won/ending state must remain; volatile claim form/reference should not be mistaken for a server-submitted or persistent claim. No fake claim should appear. |
| Mobile horizontal overflow | PENDING | No document-level horizontal overflow at 390 and 360 px, including ending/claim and print controls. |
| Viewport matrix | PENDING | Test 1440, 1280, 1024, 768, 390 and 360 px; record actual Preview observations individually. |
| Security/cache headers | PENDING | Inspect actual response headers for HTML, hashed bundle, un-hashed media, and missing asset. |

### Viewport result table

| Width | Vercel Preview result |
|---:|---|
| 1440 | PENDING — no Preview URL |
| 1280 | PENDING — no Preview URL |
| 1024 | PENDING — no Preview URL |
| 768 | PENDING — no Preview URL |
| 390 | PENDING — no Preview URL |
| 360 | PENDING — no Preview URL |

No Phase 32 screenshots were captured. Phase 30 production screenshots are local build smoke artifacts and are not Vercel Preview evidence.

## Winner Claim source review (not hosted end-to-end validation)

Source inspection of `src/components/EndingPanel.tsx` found:

- Rendering is gated by `state.endedAt`, ending view, and all configured deductions solved (`won`); otherwise it renders the locked message.
- The claim workflow asks for display name and Discord username, constrains input lengths/pattern, and is optional. The form handler checks `won` and nonempty input before generating a reference.
- Reference code is generated locally using browser crypto when available (random fallback otherwise), kept in component/session memory, and described as a reference rather than server verification.
- Copy content includes name, Discord username, case/result/suspect/deduction, device completion time, reference and explicit manual-review/not-server-verification language. Clipboard failure shows a manual copy textarea.
- The print button invokes `window.print()`; `@media print` in `src/design/phase27-deduction-victory.css` hides surrounding game UI and styles the certificate.
- Claim/contact/reference state is React component memory, not gameplay save or playtest log. The game ending state is stored via the gameplay store; actual Preview reload persistence is still pending.
- No network submission is present in the inspected Winner Claim component. No claim submission or external contact occurs automatically.

These source findings do not prove browser clipboard permissions, reference generation, print stylesheet output, win-state reload, or end-to-end behavior on Vercel. All such browser checks remain PENDING. Do not submit genuine personal data during validation.

## Blockers and release work

| Category | Item | Release effect |
|---|---|---|
| **Mandatory blocker** | Obtain a real Vercel Preview URL and run the hosted checklist; record actual responses, network failures, cache/security headers, and six-width matrix. | Blocks production readiness. |
| **Mandatory blocker** | Validate valid ending and Winner Claim end-to-end on Preview, including clipboard text, certificate print preview, reload state, and no server submission. | Blocks release sign-off for claim flow. |
| **Mandatory blocker** | Verify asset URLs/content types and missing-asset 404; determine whether any intended non-root deep links exist and configure routing only if an actual supported route requires it. | Blocks routing/asset confidence. |
| **Non-blocking UX issue / release follow-up** | Human playtest remains unperformed. Completion time target (12–18 minutes), difficulty, clue sufficiency and comprehension are not validated. | Do not market as validated; conduct consented real-player study separately. |
| **Non-blocking UX issue / release follow-up** | Complete assistive technology and accessibility evaluation, including keyboard, screen readers, contrast, zoom/reflow, and reduced motion. | No WCAG conformance claim. |
| **Post-deploy verification** | Confirm Vercel headers/caching, deployment URL, domain/origin behavior, real missing-asset 404, and saved browser game recovery. | Must be recorded after Preview; repeat relevant smoke after promotion. |
| **Unverified limitation** | Vercel routing/header semantics, CSP, production performance, cross-origin embedding, browser print/PDF behavior and physical print are not validated here. | Explicitly unresolved. |

## Checks run in this phase

The final requested commands are recorded below. Build uses an isolated temporary copy so the existing ignored workspace `dist/` is not overwritten. No dependencies were installed and no player data was used.

| Command | Result |
|---|---|
| `npm run build` | PASS in isolated temporary copy; output verification only, not Vercel verification. |
| `npm test` | PASS; 31 domain/QA tests and 1 React store test. |
| `npx tsc --noEmit` | PASS. |
| `git diff --check` | PASS. |
| `npm audit` | PASS; 0 vulnerabilities reported. |

## Final conclusion

**PREVIEW VALIDATION:** **PENDING** — no Preview URL was provided, and no Vercel account/deployment action was taken.

**WINNER CLAIM:** **SOURCE REVIEWED; END-TO-END PENDING** — gating, local reference generation, local-only fields, copy fallback, and print CSS are present in source; hosted behavior is not claimed as verified.

**TECHNICAL STATUS:** Local configuration and automated checks pass. Actual Vercel route, headers, cache, asset 404 and six-viewport behavior remain unverified.

**PRODUCTION STATUS:** **NOT READY FOR PRODUCTION** pending real Preview validation. Human playtesting remains unperformed; the 12–18-minute target and difficulty are not validated.
