# Phase 28 — Full Gameplay QA / Release Readiness

**Status: responsive Claim blocker fixed and retested; full release-readiness criteria are not all verified.** See `docs/PHASE28_1_RESPONSIVE_FIX.md` for the exact DOM diagnosis, fix, screenshots and responsive matrix. Chromium was available using `LD_LIBRARY_PATH=/tmp/al2023/lib`; no application dependencies were changed for browser setup.

## Main integration flows exercised

- Landing loaded with expected title and artwork; landing viewport checks at 1440/1280/1024/768/390/360 passed.
- Game Guide: opened; all eight chapters present; Quick Start, chapter navigation and Escape close exercised; 390px capture/check.
- Utility Center: trigger opens and sets `aria-expanded`; ambient toggle persists; volume slider updates; Escape closes. Responsive open state measured at all six widths.
- Investigation: ten hotspots examined; inspector and evidence modal opened/closed; found state restored after reload.
- Interrogation: four suspects listed; search filter; one-question→one-reply then explicit follow-up; suspect switching; 390px capture/check.
- Evidence Board: 13 nodes rendered from a collected-evidence fixture; node inspector/full record; valid pair linked by gameplay API; reload restores link; unlink and invalid-pair feedback checked; zoom/fit controls; 390px capture/check. A prior apparent reload failure was caused by the test harness reseeding localStorage on every navigation. The harness now seeds only if the key is absent; no product persistence defect was found.
- Deduction: incorrect response showed review and did not mark complete; reload preserved feedback; all four configured correct options confirmed; proceeded to Accusation.
- Accusation: wrong combination did not unlock ending; correct combination opened ending; six reconstruction sections navigated.
- Winner Claim: valid ending gate, fields, reference, preview, copy and print action exercised; no claim contact in localStorage. Reload preserves ending state while transient claim form/preview are not restored, as expected. Browser-local claim is not server anti-cheat verification.
- Detailed responsive rerun: 48 representative stage/viewport cases plus 24 open-panel checks passed without page-level horizontal overflow. Claim specifically measured at 390 and 360 after fix. Details/table: `docs/PHASE28_1_RESPONSIVE_FIX.md`.

## Browser findings and fixes

1. **Scene hotspot click target obstruction — fixed in Phase 28.** Passive caption/camera overlay layers no longer intercept hotspot clicks; camera controls retain pointer events.
2. **Winner Claim mobile page overflow — fixed in Phase 28.1.** `#endingView > .ending-experience` had automatic flex-item min-content sizing and expanded the page to 505px at 390px. Mobile-only `width:100%; min-width:0` constrains the actual flex child. Verified 390/390 and 360/360, with long valid Discord username and reference visible; no overflow clipping added.
3. **Board persistence concern — test harness error, not product issue.** The browser fixture used to reseed storage on reload. After fixing fixture setup, a validated link round-tripped correctly.

## Screenshots actually captured and reviewed

- Phase 28: `docs/phase28-qa/01-landing-desktop.png`, `02-guide-desktop.png`, `03-investigation-desktop.png`, `04-interrogation-desktop.png`, `05-board-desktop.png`, `06-deduction-desktop.png`, `07-ending-hero.png`, `08-claim-desktop.png`; selected responsive captures plus landing screenshots at six widths.
- Phase 28.1 before/after: `docs/phase28-1-qa/winner-claim-before-390.png`, `winner-claim-after-390.png`, `winner-claim-after-360.png`. Before/after Claim screenshots were opened and inspected; after layout keeps the whole long username/reference readable without page cropping.

## Responsive results

All six target widths (1440, 1280, 1024, 768, 390, 360) passed page-level overflow checks on the representative game stages; guide and Utility Center open states; and investigation/board/interrogation open panels. Winner Claim passed at 390 and 360 after applying the mobile min-width correction. This verifies tested states, not every possible content combination. The Board canvas itself is pannable by design; page-level overflow was checked rather than requiring all 13 nodes to fit on screen simultaneously.

## Save, migration and playtest

- Domain tests passed migration/backup, malformed-save protection, save namespace, consent-off default, storage isolation, opt-out and one-question/one-reply queue behavior.
- Browser verified investigation reload, board-link roundtrip, and ending reload with valid winner state.
- Namespaces remain `tach-tra-cuoi-cung-v1` and `tach-tra-playtest-v1`; no claim contact is put in gameplay save or playtest logs. Claim inputs and preview are browser-session state; reload retains victory but not the transient form.
- Playtest remains opt-in and off by default. `docs/PLAYTEST.md` contains consent, anonymized procedure and blank result form. No human session/data was fabricated. The 12–18 minute target and unaided new-player usability remain unverified.

## Automated checks

After Phase 28.1 changes:

- `npm run build` — passed.
- `npm test` — passed (31 tests: 30 domain/QA + 1 React store).
- `npx tsc --noEmit` — passed.
- `git diff --check` — passed.

## Accessibility, performance and limits

- Keyboard spot checks: Escape closes Guide/Utility; Claim fields reached by Tab and submitted with Enter; evidence modal implementation handles Escape and focus trapping (responsive opening/closing was exercised). Reduced-motion preference was enabled for Claim functional spot-check.
- Claim copy, print action and print CSS visibility/layout verified. Real OS print dialog/PDF paper output was not inspected.
- No page errors/console errors and no completed broken images were observed during the focused Claim functional run; no exhaustive console/network audit was performed across every path.
- No full screen-reader audit, contrast measurement, exhaustive keyboard-only test, CLS capture, Lighthouse or Core Web Vitals test was run. Build output is not a runtime performance score.
- No human playtest was performed. A full blind new-player session, duration measurement, completion-rate and confusion notes are still pending.

**Conclusion:** the verified responsive blocker is resolved and the required code checks pass. The full Phase 28 release criterion is not yet proven because human playtest and exhaustive accessibility/performance/console audits remain incomplete; do not claim the 12–18 minute target or complete release certification.
