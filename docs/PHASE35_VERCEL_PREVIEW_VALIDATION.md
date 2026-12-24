# Phase 35 — Vercel Preview Validation

**Validation date:** 2026-12-22 (UTC)  
**Preview URL:** **BLOCKED — no deployment for this app was identified.**  
**Release status:** **NOT READY FOR PRODUCTION.**  
**Scope note:** No deploy, commit, push, or player-data operation was performed. Existing user changes were left untouched.

## Summary and evidence boundary

Vercel account discovery returned a project named `himorie` (project ID `prj_bHwIpL39kvLL5yHSx0fqi6kZRofc`), not `tach-tra-cuoi-cung`. Its listed latest deployments are production deployments; querying that project for Preview deployments returned an empty list. Its visible production aliases are `himorie.vercel.app` and `himorie-hieuleneliulius-projects.vercel.app`. The project is private and its project settings show deployment creation disabled. This does **not** establish whether another Vercel project or an independently shared Preview URL exists.

No URL that can be attributed to this app's Vercel Preview was available, so no hosted HTTP request, browser session, screenshot, header inspection, security review, or hosted gameplay test was performed. Accordingly, **no Vercel Preview result is marked PASS**. The Vercel lookup is recorded as a discovery result, not as proof that the app has no deployment anywhere.

## Build and deployment configuration (source review)

| Setting | Repository configuration | Result |
|---|---|---|
| Framework | Vercel config declares `vite` | Source reviewed; hosted behavior **BLOCKED** |
| Install command | `npm ci` | Source reviewed |
| Build command | `npm run build` | Local production build **PASS** |
| Output directory | `dist` | Source reviewed |
| Routes | No route-based game UI was identified in Phase 32; app is a Vite SPA rooted at `/` | Hosted root/direct-path behavior **BLOCKED**; do not infer route support |
| Index cache | `/index.html`: `no-cache, no-store, must-revalidate` | Config reviewed; response header **BLOCKED** |
| Fingerprinted asset cache | Matching hashed JS/CSS/WOFF2/JPG under `/assets/`: immutable, one year | Config reviewed; response headers **BLOCKED** |
| General response headers | `X-Content-Type-Options: nosniff`; strict-origin referrer policy; camera/microphone/geolocation disabled | Config reviewed; response headers **BLOCKED** |
| CSP | Not configured (as recorded in Phase 32) | Not assessed on a hosted response |
| Project association | No `.vercel` directory/link metadata in this checkout; account project found is named `himorie` | Correct project/deployment association **BLOCKED** |

Configuration review is not deployment validation. In particular, these settings do not prove that Vercel applied the rules to any live deployment.

## Validation results

| Area / check | Status | Result / limitation |
|---|---|---|
| Actual Preview URL, deployment identity, timestamped hosted run | **BLOCKED** | No attributable Preview URL or matching project/deployment found. |
| Landing page at `/` | **BLOCKED** | No hosted URL to load. |
| Refresh and direct non-root URL behavior | **BLOCKED** | No hosted URL; app routes are not established by the deployment config alone. |
| JS, CSS, fonts, images, audio; content types and 404 behavior | **BLOCKED** | No hosted requests or missing-asset probe performed. Local build output is not hosted evidence. |
| Browser console/runtime errors, failed requests, 404s | **BLOCKED** | No hosted browser session. |
| Security headers and exposed-secret inspection | **BLOCKED** | Config reviewed only; no response headers or deployed files inspected. |
| Continuous fresh-session gameplay | **NOT TESTED** | No hosted run. Phase 34's 40-assertion continuous journey is local production-preview evidence only. |
| Save persistence after reload | **NOT TESTED** | No disposable hosted browser profile used. |
| Seven valid Evidence Board links | **NOT TESTED** | No hosted gameplay performed. |
| Four deductions; correct accusation, ending and eligibility | **NOT TESTED** | No hosted gameplay performed. |
| Winner Claim copy and clipboard fallback | **NOT TESTED** | No hosted browser/clipboard test. Phase 34 fallback test was local only. |
| Print layout | **NOT TESTED** | No hosted print preview/PDF inspected. |
| Winner Claim data submission | **NOT TESTED (network observation)** | No hosted claim flow/network trace captured. The requirement remains that claim generation is local and must not send data to a server. |
| Playtest recording consent | **NOT TESTED (hosted)** | No hosted session. Recording must remain opt-in only; no participant data was collected. |
| Human playtest / 12–18 minute target / difficulty | **NOT TESTED** | No human session or real player data. These remain unvalidated. |
| Screenshots / hosted bugs | **NOT TESTED** | No Preview screenshots or hosted bug findings exist; none are fabricated. |

### Responsive results

The following required actual-Preview viewport checks are all **BLOCKED** (no hosted browser session):

| Width | Actual Preview result |
|---:|---|
| 1440 px | **BLOCKED** |
| 1280 px | **BLOCKED** |
| 1024 px | **BLOCKED** |
| 768 px | **BLOCKED** |
| 390 px | **BLOCKED** |
| 360 px | **BLOCKED** |

No continuous-run viewport should be inferred from Phase 34's isolated responsive fixtures. Phase 34 local responsive checks are fixture-only evidence and are not Vercel results.

## Local checks executed for this report

| Check | Status | Outcome |
|---|---|---|
| `npm run build` | **PASS** | Vite production build completed; emitted to `dist`. |
| `npm test` | **PASS** | 31 tests passed in the first suite; 1 test passed in the React store suite; 0 failures. |
| `npx tsc --noEmit` | **PASS** | Completed with no diagnostics. |
| `git diff --check` | **PASS** | Completed with no whitespace errors. This checks tracked diff content, not all untracked files. |
| `npm audit` | **PASS** | 0 vulnerabilities reported. |

These are local repository checks only. Phase 34 also documented a local production-preview continuous journey with 40 assertions and isolated fixture checks; neither substitutes for a hosted Preview or human playtest.

## Screenshots, bugs, and limits

- **Screenshots:** None. No actual Preview was available to capture.
- **Hosted bugs:** None assessed; absence of a hosted finding is not a pass.
- **Discovery limitation:** The connected Vercel account exposed a different-named project with production deployments only. No matching Preview deployment was returned. A separately shared URL or another project/account context may still exist.
- **Unresolved release gates:** Actual Preview routing/assets/headers/security and gameplay checks; hosted responsive matrix; human playtest; validated 12–18-minute duration and difficulty.

## Release decision

**Vercel Preview validation: BLOCKED. Production release: NOT READY.** No evidence justifies marking hosted checks PASS or promoting the app. To continue, provide an accessible Vercel Preview URL for this app (ideally with its deployment/commit identity), or identify the authorized Vercel project/account containing its Preview deployment. Once provided, validate the full checklist against that real deployment. Human playtesting remains a separate required gate.
