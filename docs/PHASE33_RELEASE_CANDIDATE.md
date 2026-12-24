# Phase 33 — Release Candidate Hardening

**Project:** TÁCH TRÀ CUỐI CÙNG — VỤ ÁN NHÀ THUỐC PHÚC THỌ  
**Scope:** source audit and local production build/preview only. No Vercel access/deployment, commit, push, dependency install, or player data was used.

## Executive decision

**NOT READY FOR PRODUCTION.** Local code/build checks are green and selected local production-preview checks passed, but the complete regression run did not finish cleanly, accessibility/contrast and runtime performance audits are partial, and actual Vercel Preview and real-player validation remain pending. No claim is made that hosted production works.

No canon, `assets/data.js`, gameplay rules, ending eligibility, save key, playtest key, or gameplay source was changed in Phase 33. Existing Phase 28 reports and screenshots remain the historical full-flow evidence for their tested revision; Phase 33 separately exercised a clean isolated build and focused local browser checks.

## Verified in this phase

### Gameplay/recovery

- Existing domain/QA suite passed: 31 domain/QA cases and one React store case, including gate rules, invalid/incomplete save preservation, migration/backup, separate gameplay/playtest namespaces, consent-off default, and no contact details in gameplay save/playtest logging.
- Production browser fixture checks reached real investigation, interrogation, board, deduction, accusation and ending screens, and navigated through the six ending sections. The broader inherited browser script then stopped at a Winner Claim copy assertion; it did not complete as a clean full-flow run. The exact limitation is disclosed below.
- Source review confirms `canNavigate`/service rules gate deduction, accusation and ending; repeated completed topics have an `already-complete` result; chat uses a lock and one queued response at a time. Existing component timers/listeners are cleaned up in the inspected effects.
- Full prior flow coverage is documented in `docs/PHASE28_FULL_GAMEPLAY_QA.md`: the hotspot/interrogation/board/deduction/accusation/ending sequence, save/reload and responsive checks passed on that phase's run. Do not treat that historical report as fresh Vercel evidence.

### Winner Claim (local Vite production preview, seeded valid-win fixture)

- Valid win fixture displays Ending and makes the optional claim flow available; source eligibility requires `endedAt`, ending view, and every deduction solved. Existing automated domain/source coverage refuses invalid or incomplete ending states.
- At 390 px, a 32-character valid Discord username fit without document overflow; claim generated a reference, copied content included username/reference, print action called `window.print`, and reload retained the ending save while the volatile claim certificate did not reappear.
- Print media emulation showed the certificate visible, form hidden and certificate width contained at 390 px. This is CSS/layout evidence, **not** actual OS print/PDF output.
- Clipboard-unavailable simulation displayed the manual-copy textarea with complete reference/disclaimer text; 360 px page width did not overflow.
- Long display name and reference wrapping were reviewed through the certificate's `overflow-wrap:anywhere` styling and the mobile long-username fixture. A separately generated reference is random; duplicate collision prevention is scoped to the current module/session set.
- Print dialog cancellation was not simulated as a real browser dialog. The local mocked print call did not mutate claim/win state; real print/cancel flow remains a manual Preview check.
- Contact input and claim reference are component memory and not sent to a server. No automatic submission was found in Winner Claim source. Do not enter real personal data during QA.

### Browser/a11y spot audit

A local custom DOM audit ran on production-preview landing, scene, interrogation, board, deduction, accusation and ending fixtures: no visible unnamed buttons, no visible unlabelled form controls, no detected heading level skips, no completed broken image, page overflow, or page exception in these sampled states. Reduced-motion context was enabled for this DOM pass. Utility/Guide focus trap, Escape and focus restoration are implemented and had prior local QA spot checks; Phase 33 source review confirmed cleanup behavior.

No axe-core/Lighthouse/other accessibility scanner is present in project dependencies, and none was installed. The custom check is not an accessibility conformance audit. Contrast calculations, screen reader semantics/announcements, exhaustive keyboard flow, 200% zoom, and OS-level high contrast remain unverified. No WCAG claim is made.

### Build/assets/performance/safety

- Clean production build passed in a temporary workspace copy so the existing ignored `dist/` was not overwritten. Vite 6.4.6; 78 modules; JS 438.17 kB raw / 131.49 kB gzip; CSS 213.46 kB raw / 41.61 kB gzip; copied output about 12 MB.
- Local production preview at 1440/390 in Phase 31 smoke showed no failed requests, JavaScript errors, broken visible images or horizontal document overflow. Phase 33 claim preview at 390 and 360 also had no horizontal overflow.
- Largest source assets include 921,673-byte Mai portrait, 751,713-byte scene tutorial image, 705,644-byte music WAV, 664,318-byte Linh portrait, 663,388-byte board tutorial image, and 611,129-byte start guide image. Several images are lazy-loaded; landing hero and scene primary image use high fetch priority. No asset recompression performed.
- Local fonts are bundled/fingerprinted by Vite; legacy audio is fetched from the same-origin `/assets/audio/` path when the existing engine initializes. Audio retry after startup rejection has the Phase 30 regression test and browser retry experiment; no fresh Phase 33 autoplay failure was injected.
- Source review found explicit cleanup for Guide/Utility/modal/interrogation effects and IntersectionObserver disconnect. Legacy audio event listeners are installed once for the page lifetime. Scene zoom uses CSS transform and `will-change`; no heap profile, CLS, Lighthouse, Web Vitals, long-session memory test or unnecessary-render profiling was performed.
- Targeted build-output scan found no local loopback/workstation URL or obvious secret-bearing environment file. No backup/log/participant file appeared in the built output inventory. This is a source/output scan, not secret scanning certification.
- `vercel.json` static settings remain as Phase 31; Vercel rules/headers are not tested in local Vite preview. Actual hosted checks remain pending.

## Incomplete/failed check and handling

The inherited full production-preview browser workflow was run against an isolated production build. Its first pointer-based run timed out during repeated hotspot interaction (the browser reported hit-testing against the `.hotspots` parent during the scripted pointer action). A keyboard/reduced-motion variant progressed through the investigation, interrogation, board, all four deductions, correct accusation, ending, six ending sections, and generated a claim. It then failed the script assertion that the clipboard button changed to its success label; a separate focused claim run with granted clipboard permissions **did** copy and verify the entire text, and an explicit no-clipboard run verified manual fallback. No reproducible source defect was established, but the complete script is not a clean pass. This difference may be environment/clipboard timing or harness-specific; retest the complete sequence with a normal browser before release. No product code was changed to mask the test issue.

The scripted fixture writes test-only saves into disposable browser contexts. It is not human playtest data and is not evidence of player completion/difficulty.

## Check results

- `npm run build` — PASS in temporary copy (preserves existing workspace `dist/`).
- `npm test` — PASS (31 domain/QA + 1 React store test).
- `npx tsc --noEmit` — PASS.
- `git diff --check` — PASS.
- `npm audit` — PASS, zero vulnerabilities.
- Local preview — partial PASS as described; broader full-flow script did not finish cleanly.
- Vercel Preview — NOT RUN; no URL supplied and no Vercel account action performed.
- Human playtest — NOT RUN.

## Release blockers / next gates

1. Rerun complete gameplay and Winner Claim in a normal browser, including pointer interaction, clipboard denied/granted, real print preview/cancel, save reload and all six viewport sizes.
2. Obtain the user's actual Vercel Preview URL and execute `docs/PHASE32_VERCEL_PREVIEW_VALIDATION.md`; confirm assets, 404 behavior, headers/cache, refresh and winning save on actual Vercel.
3. Perform a consented real-player study. Completion-time goal 12–18 minutes, clue sufficiency and difficulty remain unverified.
4. Perform full accessibility and representative device/network performance reviews.

**GAMEPLAY REGRESSION:** Automated domain gates pass; historical Phase 28 browser flow passed; Phase 33 production preview covered important states but the inherited full browser run did not complete cleanly.  
**ACCESSIBILITY:** Partial custom DOM audit and source review pass in sampled states; full audit pending.  
**PERFORMANCE:** Build/bundle and asset sizes recorded; no field score/profile.  
**PRODUCTION SAFETY:** Local source/build checks pass; Vercel-specific routing, headers and cache remain pending.  
**RELEASE STATUS:** **NOT READY FOR PRODUCTION.** Vercel Preview and human playtesting remain pending; 12–18-minute target and difficulty are not validated.
