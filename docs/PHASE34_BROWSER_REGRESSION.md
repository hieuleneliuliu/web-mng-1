# Phase 34 — Browser Regression Stabilization

**Project:** TÁCH TRÀ CUỐI CÙNG — VỤ ÁN NHÀ THUỐC PHÚC THỌ  
**Test target:** isolated local Vite production build/preview (`127.0.0.1:5192`), not Vercel.  
**Vercel Preview:** PENDING. **Human playtest:** PENDING. No Vercel account action, commit, push, deploy, player data, or participant log was used.

## Outcome

The Phase 33 automation failures were test timing/interaction issues, not confirmed application defects. A stable harness was added under `test/browser/`; gameplay source was not changed. A continuous, unseeded gameplay journey now passes against a fresh browser context and isolated local production build. Independent seeded-fixture viewport and negative-gate tests are reported separately rather than presented as part of that same save.

## Investigation: cause classification

### 1. Hotspot pointer timeouts

- **Application:** scene zoom is intentional. Selecting a hotspot animates a scale/transform centered on that marker; other markers can then be offscreen or moving. The player must use the visible “Toàn cảnh” reset before selecting another distant hotspot. No persistent overlay or `pointer-events` defect was reproduced.
- **Selector:** `.hotspot` remained present and enabled; named buttons expose `aria-label="Khám: …"`. The earlier test tried to continue clicking without waiting for the camera transform to return to identity. Playwright then reported the `.hotspots` layer/parent as the hit target while the transformed target was unstable or outside the visible frame. After reset and a condition-based transform wait, ordinary pointer clicks selected all ten hotspots.
- **Overlay/pointer-events:** a production hit-test with the button in-frame resolved to the hotspot's inner `<span>` and then the click succeeded. CSS confirms only decorative caption/camera overlays have passive pointer handling; no application hit-block was found in the stable state.
- **Classification:** **automation/timing + expected zoom state**, not a confirmed gameplay bug. Do not remove the zoom or bypass user interaction just to satisfy a test.

### 2. Clipboard assertion failure

- **Application:** the Copy handler updates success state asynchronously after awaiting the Clipboard API and catches denial/unavailability to show a manual-copy textarea.
- **Test timing:** the old flow clicked and immediately inspected button text. It did not wait for the state transition/fallback DOM. The repaired harness waits for either “Đã sao chép” or the complete fallback text before asserting.
- **Browser permission:** test contexts explicitly grant `clipboard-read` and `clipboard-write`. In the real-copy run, `navigator.clipboard.readText()` confirmed the copied display name, Discord test value and actual generated reference. A separate deliberately unavailable Clipboard API run confirmed the fallback textarea includes the full reference and disclaimer. Thus permission worked in the real-copy case; the original failure was not reproduced as a permission defect.
- **Classification:** **test race/timing**, with the denied-API path separately passing through documented fallback.

### 3. Selector/setup corrections

- `getByRole('button', {name:'Cách chơi'})` was ambiguous: it matched both the header “Cách chơi” and landing “Xem cách chơi”. The new continuous test uses exact accessible name for the header control.
- New browser contexts are isolated for each test. The continuous run writes a fresh save once, never reseeds during reload, and verifies the actual restored state. Responsive fixtures are each isolated and seeded once; they are not claimed as a single save progression.
- Waits now use visible/attached state, generated replies, modal detachment, transform identity, ledger count, and print/copy state. No fixed sleeps are used in the continuous journey.

## Continuous gameplay run — same fresh save, no stage shortcuts

`test/browser/continuous-gameplay.mjs` completed all **40 assertions** in one clean browser context against the local production preview. The sequence was actual UI interaction from fresh landing through the claim; no gameplay state was seeded at intermediate stages.

| Step | Result | Evidence |
|---|---|---|
| Landing and title | PASS | Screenshot captured. |
| Guide open, all 8 chapters, Escape close | PASS | Guide is opened from its accessible header control. |
| Start → Investigation | PASS | All 10 real hotspot buttons found and clicked; zoom reset and transform settling precede each next click. |
| Evidence inspection | PASS | Evidence inspector opened and closed for the items discovered; visible detail text was checked. |
| Investigation save/reload | PASS | All 10 discovered hotspots restored after actual reload; same browser storage. |
| Interrogation | PASS | Four suspects listed. Valid topics used: Mai tea sequence; Linh hospital shift; Bảo memo and camera confrontations; Tuấn alibi and invoice confrontation. Reply queue drained via “Hỏi tiếp”. Required gate flags and shift/cafe evidence checked in the real stored save. |
| Evidence Board | PASS | 13 collected evidence nodes rendered; each of the 7 data-defined valid pairs was selected via the UI and accepted by gameplay. Seven links remained after reload. |
| Deduction | PASS | All 4 actual correct options selected through the UI and confirmed. |
| Accusation | PASS | Correct current data-defined combination selected through UI; Ending opened only after proper progression. |
| Winner Claim | PASS | Reference format, clipboard content, print CSS visibility and print action checked. |
| Win-save recovery | PASS | Reload retained ending/`endedAt`; transient claim certificate did not reappear. Final saved state: 10 scenes, 13 evidence, 4 solved deductions and a valid ending. |
| Browser/runtime/network | PASS | Zero page errors, console errors, failed requests, HTTP failures, or aborted requests in the completed run. |

Screenshots from the continuous run: `docs/phase34-browser/continuous-landing-1440.png`, `continuous-investigation-1440.png`, `continuous-interrogation-1440.png`, `continuous-evidence-board-1440.png`, `continuous-deduction-1440.png`, `continuous-ending-1440.png`, and `continuous-winner-claim-1440.png`.

This verifies a complete **local production-preview** sequence in a browser fixture. It does not verify Vercel hosting or a human player's independent solve.

## Separate focused checks (not merged into the continuous journey)

- **Responsive matrix:** `test/browser/responsive-matrix.mjs` ran 48 isolated states: six stages (scene, interrogation, board, deduction, accusation, ending) at 1440, 1280, 1024, 768, 390 and 360 px, plus Guide and Utility Center open at each width. All reported document width equal to viewport; zero broken completed images and zero page errors. These are representative seeded saves, separate from the continuous save.
- **Claim width:** dedicated valid-win fixture at 390 and 360 px with a long display name and 32-character Discord username. Certificate/reference wrapped without document overflow. Screenshots: `docs/phase34-browser/winner-claim-390.png` and `winner-claim-360.png`.
- **Real clipboard:** full continuous run and a focused 390 px browser run granted Clipboard permissions and verified actual clipboard text contains the entered QA values/reference.
- **Clipboard fallback:** separate run removed `navigator.clipboard`; fallback text area included full claim, generated reference and manual-verification disclaimer at 360 px without horizontal overflow.
- **Print:** print-media emulation confirmed certificate visible and entry form hidden; stubbed `window.print()` was called once and did not discard the claim. **Actual OS print dialog, PDF output, paper layout and user cancellation were not exercised.**
- **Eligibility:** a separate negative fixture with an ending view but incomplete deductions stayed locked and did not expose claim creation. This check is not substituted for the continuous valid-win path.

Other responsive screenshots from local fixture checks remain in `docs/phase34-browser/`. All test fixture values are artificial QA values, not player/participant data.

## Harness files and execution

Added optional scripts:

- `test/browser/continuous-gameplay.mjs` — one-save end-to-end journey; role labels, condition waits, assertions and screenshots.
- `test/browser/release-regression.mjs` — focused independent state/gate checks including copy/manual fallback and print styles.
- `test/browser/responsive-matrix.mjs` — 48 isolated viewport/stage/panel states.
- `test/browser/clipboard-fallback.mjs` — 360 px test with Clipboard API unavailable and verified manual-copy text.

Browser tooling is not part of project dependencies. To run with local `playwright-core` and Chromium already available, set `PLAYWRIGHT_MODULE`, optional `CHROMIUM_MODULE` or `CHROMIUM_PATH`, `QA_BASE_URL`, and optional `QA_SCREENSHOT_DIR`, then run `node test/browser/continuous-gameplay.mjs` and `node test/browser/responsive-matrix.mjs`. Use an isolated production build/preview and throwaway browser context. Do not point scripts at a player's active origin or real storage. No dependency was added.

## Checks

- `npm run build` — PASS in temporary source copy to preserve workspace `dist/`.
- `npm test` — PASS (31 domain/QA tests and one React store test).
- `npx tsc --noEmit` — PASS.
- `git diff --check` — PASS.
- `npm audit` — PASS, 0 vulnerabilities.
- Local production preview continuous flow — PASS as listed above.
- Vercel Preview — **PENDING**, no URL supplied; this phase did not access Vercel.
- Human playtest — **PENDING**, not performed. The 12–18-minute target and difficulty are not validated.

## Remaining limits

1. Validate actual Vercel Preview routing, headers, caching, missing asset 404, audio and reload behavior using the Phase 32 checklist.
2. Exercise real browser print dialog/PDF and cancellation in a supported browser.
3. Complete a full screen-reader, keyboard, contrast and accessibility audit; no WCAG claim.
4. Conduct a real consented player study before asserting completion time, difficulty or clue sufficiency.

**TEST HARNESS:** Stabilized and checked in; unambiguous guide selector, explicit zoom-reset/settle, event-driven waits, single seed per context, real clipboard permission context, fallback and responsive harness.  
**FULL GAMEPLAY REGRESSION:** **PASS locally** — one fresh persistent save traversed Landing → Guide → Investigation → Interrogation → Evidence Board → Deduction → Accusation → Ending → Winner Claim, all 40 assertions passed with no HTTP/runtime/request failures. This is not hosted or human validation.  
**CLIPBOARD:** **PASS locally** — actual clipboard and unavailable-API fallback separately verified.  
**PRINT:** **PASS local print CSS and API invocation; actual print/PDF/cancel PENDING.**  
**RESPONSIVE:** **PASS sampled matrix** — 48 isolated stage/panel states across six target widths; long Claim checked at 390/360.  
**RELEASE STATUS:** **NOT READY FOR PRODUCTION.** Vercel Preview and human playtesting remain pending; the 12–18-minute target and difficulty are not validated.
