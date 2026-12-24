# Production Checklist — Controlled Release

**Current state: NOT READY FOR PRODUCTION.** All Vercel-hosted checks below are pending; this checklist is not a record of deployment or user testing. Follow `docs/PHASE31_DEPLOYMENT_PREPARATION.md` for deployment/rollback procedure and `docs/PHASE32_VERCEL_PREVIEW_VALIDATION.md` for the complete Preview worksheet.

## Before making a Preview deployment

- [ ] Review current branch changes and confirm owner authorization to create a Vercel Preview.
- [ ] Verify Vercel root directory, Vite framework, `npm ci`, `npm run build`, and `dist` output.
- [ ] Confirm no environment variables are needed; do not add secret values.
- [ ] Keep existing LocalStorage names `tach-tra-cuoi-cung-v1` and `tach-tra-playtest-v1`; do not ask players to clear storage.

## Actual Vercel Preview — fill this out, do not infer

Preview URL: **PENDING**  
Date/browser/operator: **PENDING**

- [ ] Landing loads at `/`; no JS errors, failed requests, or unexpected tracking.
- [ ] Root refresh works. Test any documented deep link directly; the app currently has no URL-based game router.
- [ ] Existing asset URLs load with correct MIME types; deliberately missing `/assets/...` returns 404, not HTML/200.
- [ ] Inspect HTML, hashed bundles, non-hashed media, security and caching headers.
- [ ] Check fonts, character/evidence/scene/guide images, and all required WAV files.
- [ ] Start fresh only in a disposable browser profile; verify save creation, reload/recovery and migration fixture behavior without touching player data.
- [ ] Guide and Utility Center open, work with keyboard, close, restore focus, and preserve intended preferences.
- [ ] Interrogation/topics and evidence attachments behave; Evidence Board valid/invalid links and reload behave.
- [ ] Deduction wrong/correct feedback and gates behave; wrong accusation does not unlock Ending.
- [ ] Correct accusation opens Ending; all six sections function.
- [ ] Winner Claim is gated behind valid win; valid local reference, name/Discord display, full clipboard copy and manual fallback work.
- [ ] Print preview shows only the certificate; inspect page break, long field wrapping and canceled print state.
- [ ] Reload preserves valid ending/gameplay save without inventing a claim or persisting contact details.
- [ ] Guide/dialog/drawer focus, Escape, reduced motion and accessible names spot-tested.
- [ ] No page-level horizontal overflow at 1440, 1280, 1024, 768, 390 and 360 px, including ending/claim.
- [ ] Record screenshot/error/network evidence per viewport and record any failed result. Do not promote a failed Preview.

## Human-player validation (separate gate)

- [ ] Obtain informed consent and run the Phase 29 protocol with real participants; playtest logging stays opt-in.
- [ ] Record observed completion time, stuck points, clue sufficiency, comprehension and difficulty without inventing or simulating participant data.
- [ ] Do not claim the 12–18-minute target or suitable difficulty until supported by valid human evidence.

## Promotion and rollback

- [ ] Owner approves Preview results and release notes.
- [ ] Promote only the verified Preview; record deployment URL/identifier.
- [ ] Smoke-test production URL, security/cache headers, assets and game start after promotion.
- [ ] If broken, roll back to last known-good deployment; do not delete deployment or clear player data. Investigate and retest through a new Preview.
- [ ] Account for origin-scoped LocalStorage if domain changes; never imply server-side migration exists.
