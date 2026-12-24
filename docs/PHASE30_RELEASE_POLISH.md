# Phase 30 — Final Release Polish & Production Hardening

**Project:** TÁCH TRÀ CUỐI CÙNG — VỤ ÁN NHÀ THUỐC PHÚC THỌ  
**Scope:** final, targeted audit of the existing experience; no broad refactor or canon changes.

## Summary

The targeted source, automated, browser, production-build, dependency and data-integrity checks completed with no release-blocking defect found in the examined paths. Two verifiable defects were repaired:

1. Audio engine initialization cached a rejected promise after a failed startup, preventing later explicit initialization from retrying. Failure cleanup now closes the partial audio context and clears the cached task; a regression test confirms the second initialization makes a fresh attempt.
2. In the Utility Center destructive confirmation dialog, Escape previously closed the whole Utility Center instead of dismissing only the confirmation. It now dismisses the confirmation, restores focus to its invoking control, and keeps the Utility Center open. Confirmation state is kept current for the keyboard handler; cancel and Escape share focus restoration.

Neither repair changes story canon, answers, evidence relationships, unlock conditions, storage namespaces, Winner Claim, or credits. `assets/data.js` was not changed.

## Audit scope and checks

Reviewed relevant source and prior QA reports, including Phase 28 responsive/gameplay QA, Phase 28.1 mobile fix, Phase 29 playtest protocol, gameplay state/persistence, playtest consent/log controls, ending/claim flow, audio startup and Utility Center keyboard handling. Audited representative UI states rather than every possible state or interaction.

| Check | Result |
|---|---|
| `npm run build` | Pass. Production bundle: JS 437.91 kB (131.41 kB gzip), CSS 213.46 kB (41.61 kB gzip); copied build output about 12 MB including case assets. |
| `npm test` | Pass: 31 domain/QA tests and 1 React store test; zero failures. Includes the new audio retry regression. |
| `npx tsc --noEmit` | Pass. |
| `npm audit` | Pass: 0 vulnerabilities (176 dependency entries reported). |
| `git diff --check` | Pass. |
| Development-browser viewport audit | 36 representative cases: 6 widths × 6 screens; zero observed page/console errors, failed requests, document overflow, broken images, unnamed enabled buttons, or warnings. |
| Production-browser smoke | 1440 px and 390 px: correct title, no observed JavaScript errors, failed requests, broken images, or horizontal overflow. |
| Audio retry browser experiment | After an injected first music request failure, retry generated a second request as expected. |
| Utility confirmation keyboard smoke | Restart confirmation opened; Escape dismissed the confirmation and left the Utility Center open. |

The six-width matrix was performed against the development server with representative seeded states. The production build was smoke-tested only at the two listed widths. Seeded states are test fixtures, not human participant data.

## Viewport audit

| CSS viewport width | Representative development-browser screens |
|---:|---|
| 1440 | Scene, interrogation, board, deduction, accusation, ending |
| 1280 | Scene, interrogation, board, deduction, accusation, ending |
| 1024 | Scene, interrogation, board, deduction, accusation, ending |
| 768 | Scene, interrogation, board, deduction, accusation, ending |
| 390 | Scene, interrogation, board, deduction, accusation, ending |
| 360 | Scene, interrogation, board, deduction, accusation, ending |

All 36 representative checks reported no page-level horizontal overflow. Intentional horizontal stage-navigation scrolling was not counted as document overflow. Production preview smoke screenshots are retained at `docs/phase30-production-1440.png` and `docs/phase30-production-390.png`.

## Accessibility and UX consistency

The representative browser audit found no unnamed enabled buttons in the audited states. The Utility Center and its destructive confirmation expose dialog semantics and labels, trap keyboard focus within the active layer, and now dismiss/restore focus correctly on Escape. Source review found component event cleanup patterns and reduced-motion awareness in existing UI. These are targeted findings, not a complete assistive-technology evaluation.

No full WCAG conformance audit, exhaustive keyboard traversal, screen-reader testing, complete contrast evaluation, or operating-system print/PDF verification was performed. No claim of WCAG compliance is made. UI behavior and text were checked only in representative flows; comprehensive UX consistency and comprehension remain subject to human review.

## Performance

The successful production build and emitted bundle sizes above are reproducible build facts. Earlier development-server DCL/load timings were approximately 240 ms for scene and 188/328 ms for landing DCL/load, but development timings and zero transfer-size readings do not represent production field performance. No Lighthouse, Core Web Vitals, device/network matrix, memory profiling, or production performance score was collected. Therefore no user-perceived performance target is certified.

## Persistence, recovery, ending, claim and playtest-data integrity

- Existing gameplay persistence namespace `tach-tra-cuoi-cung-v1` and playtest namespace `tach-tra-playtest-v1` remain unchanged. Automated React store coverage exercises action updates, subscription cleanup, and restoration from storage.
- No migration, reset, or existing save data was manually erased or rewritten during this audit. The restart control remains a separate, explicit destructive action with confirmation.
- Playtest remains opt-in; stopping playtest is separately confirmed and does not invoke gameplay reset. Existing opt-out/log behavior was reviewed, not reworked in this phase.
- Ending/claim gates and credits were audited in representative source/browser states; no canon or claim/unlock logic was changed. No payment, claim submission, or external fulfillment was performed.
- No human sessions or participant logs were fabricated or simulated. Phase 29 records zero verified human sessions.

## Limitations and remaining release tasks

- Run the documented Phase 29 human playtest with informed consent and genuine participant observations. The 12–18-minute completion target, difficulty, clue sufficiency, and comprehension remain **unvalidated**; do not infer them from seeded browser QA.
- Complete full assistive-technology and accessibility review (keyboard-only, screen readers, contrast, zoom/reflow, reduced motion), and review print/PDF behavior if those are supported release paths.
- Run production performance measurement on representative real devices and network conditions, with an agreed performance budget.
- Expand production-browser checks to the full six-width matrix and end-to-end interactions, including save/restore, playtest opt-in/export/withdrawal, ending and Winner Claim paths.
- Review the shipped content and release configuration with the project owner before deployment; no deployment was performed in Phase 30.

## Release conclusion

**TECHNICAL STATUS:** Targeted hardening complete; build, automated tests, TypeScript, dependency audit, diff whitespace check, representative viewport audit and production smoke passed. Two focused defects were fixed and regression/smoke checked.

**UX STATUS:** Representative UI and keyboard confirmation behavior passed the checks described above. Full accessibility and real-player UX validation remain incomplete; no WCAG claim is made.

**RELEASE STATUS:** **Not yet validated for final release.** Human playtesting and production accessibility/performance review remain outstanding. The 12–18-minute target and suitable difficulty are not validated.
