# Release Notes — TÁCH TRÀ CUỐI CÙNG

## Current candidate: Phase 33 (local verification only)

- Production build, automated domain/QA tests, React store test, TypeScript check, diff check, and dependency audit passed locally.
- Local production-preview Winner Claim spot checks covered valid-win gating fixture, reference generation, long Discord username, full clipboard text, clipboard-unavailable manual fallback, certificate print CSS visibility, mobile width, and ending-state reload behavior.
- No case canon, answers, gameplay rules, save namespaces, playtest namespace, Evidence Board, Interrogation, Deduction, Ending eligibility, or Winner Claim submission behavior was changed in Phase 33.
- No backend, analytics, tracking, or claim network submission was added.
- No Vercel Preview or production deployment has been performed. Release remains **NOT READY FOR PRODUCTION** pending hosted checks, a clean complete browser regression, and human playtesting.

## User-facing notes

- Game saves remain browser-local and origin-specific. Changing domain/origin may make an existing save appear absent; do not clear player storage.
- Winner Claim preview is optional and client-local. Reference code is not server verification; claim must be sent by the player for manual review. Claim contact fields are not stored in the gameplay save or playtest log.
- Human completion time, 12–18-minute target, and difficulty have not been validated.
