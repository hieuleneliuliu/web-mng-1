# Phase 38 — HIMORIE Minigame Vercel Deployment

**Date:** 2026-12-22 (UTC)  
**Outcome:** **PARTIAL / BLOCKED — project and non-production deployment are ready, but public landing/domain checks are blocked by Vercel deployment protection. No production release performed.**  
**Existing Vercel project `himorie`:** Not modified.  
**Arena checkout with existing local changes:** Not reset, cleaned, switched, pushed, or overwritten.

## Requested source and isolated checkout

- **Repository:** `https://github.com/hieuleneliuliu/himorie-game`
- **Branch:** `master`
- **Verified commit:** `57dbca754bdeed66e734089f95170cb7e818c43b`
- **Independent clone:** `/tmp/himorie-game-phase38` (outside the Arena checkout)
- Clone `origin`, current branch, and `HEAD` all matched the specified official source and commit. No edits were made to the cloned repository. The Arena checkout had 89 status paths before this report was added (the 88 pre-existing work paths plus the Phase 37 report); it now has 90 including this report. Clone/build/deploy actions did not modify those existing paths.

## Vercel project and domain

| Item | Result |
|---|---|
| New project | `himorie-minigame` |
| Project ID | `prj_uxeYu0v3i3iceyjXZswAcUiPvNQS` |
| Git connection | **Verified:** GitHub `hieuleneliuliu/himorie-game`, repository ID `1506653748` |
| Production branch | `master` |
| Root directory | Repository root (`null` / Vercel default) |
| Framework | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` (`tsc -b && vite build`) |
| Output directory | `dist` |
| Environment variables | None required by source review; no user-defined variables added. Vercel injects its standard system variables. |
| Requested domain | `himorie-minigame.vercel.app` is listed on the new project, `verified: true`; DNS config reports `misconfigured: false`. It was already assigned by project creation; add-domain returned “already assigned to this project.” |
| Exact-domain HTTPS/app response | **NOT VERIFIED:** fetching `https://himorie-minigame.vercel.app` failed in the available page fetch. A deployment must be accessible to verify content, not just domain assignment. |

The source build supports static assets under Vite's `dist`. App asset paths are root-relative (e.g. `/art/`, `/audio/`, `/fonts/`), so project root is appropriate. The repository has no root `vercel.json`; its checked-in `deploy/vercel.json` is generated/deployment output configuration under `deploy/`. The project is configured to run the documented root build (`npm ci`, `npm run build`, `dist`) rather than treating `deploy/` as the project root. The app is a client-side single-page application without a router. Vercel SPA refresh behavior has not been independently tested on a browser-accessible deployment.

## Build and source checks

| Check | Status | Detail |
|---|---|---|
| Clone / branch / commit | **PASS** | The isolated clone is official `master` at the exact requested SHA. |
| `npm ci` | **PASS** | Installed 228 packages. npm reported 6 high-severity audit findings in the full dependency tree; no automatic fixes were applied. |
| `npm run build` | **PASS** | `tsc -b && vite build`; 55 modules transformed; output created in `dist` (HTML, CSS, JS). |
| `npm run lint` | **PASS WITH WARNINGS** | 0 errors, 36 warnings. No source changes made. |
| `node test/logic-audit.mjs` | **PASS** | `AUDIT PASS (0 lỗi)`; content/inference consistency audit. |
| `npm audit --omit=dev` | **PASS** | 0 production dependency vulnerabilities reported. |
| `npm run test:persist` | **BLOCKED** | Test did not start because Playwright's Chromium executable is absent in the sandbox. No browser was downloaded; no false test pass claimed. |

There is no generic `npm test` script in the official repository. Browser-driven tests (including persistence, mobile, and deploy checks) require Playwright Chromium, which is unavailable here.

## Vercel deployment history and status

### Non-production deployment

A Git-backed deployment was created from the verified source and pinned commit:

- **Deployment ID:** `dpl_Asb4RCy4dQyypuWovbxsq6AsvQqc`
- **Deployment URL:** `https://himorie-minigame-7edzek8u2-hieuleneliulius-projects.vercel.app`
- **Branch / SHA:** `master` / `57dbca754bdeed66e734089f95170cb7e818c43b`
- **Repository metadata:** `hieuleneliuliu/himorie-game`, repo ID `1506653748`
- **Vercel state:** `READY`, `readySubstate: STAGED`, target field `staging`; deployment OIDC environment is `preview`.
- **Build:** Vercel build log shows clone of the exact repository/commit, `npm ci`, `tsc -b && vite build`, Vite build complete, and `Deploying outputs...`.
- **Preview aliases:** `himorie-minigame-hieuleneliulius-projects.vercel.app` and `himorie-minigame-git-master-hieuleneliulius-projects.vercel.app` were assigned.

This is a ready non-production deployment that Vercel associates with the `preview` environment, despite the API's target field reading `staging`. It is not a Production deployment.

### Canceled Production-target attempt — important disclosure

The deployment API call with target omitted (the connector's documented way to let Vercel choose) was classified by Vercel as `target: production` because `master` is the Production Branch. This was contrary to the required Preview-first gate. The response showed it still initializing/building, with `aliasAssigned: false`; it was immediately canceled before reaching READY or assigning a Production alias.

- **Canceled deployment ID:** `dpl_AvW4S4cRJdmxWZt6VRtKzua1odSb`
- **State:** `CANCELED`
- **Production alias assignment:** `false` / none
- No `himorie` project was involved. No successful or live Production deployment was made in the new project.

To avoid repeating this, subsequent deployment used `target: staging`, which Vercel staged in the preview environment. No further Production deployment will be created in this phase.

## Post-deployment checks and limits

| Check | Status | Evidence / limitation |
|---|---|---|
| Project/repository/branch/SHA match | **PASS** | Vercel project link and deployment Git metadata both match official repo, `master`, and exact SHA. |
| Vercel build completion | **PASS** | Deployment state `READY`; build log includes Vite output and “Build Completed.” |
| Preview URL | **PASS (deployment exists)** | Exact URL is listed above. |
| Landing page content | **BLOCKED** | Fetching the deployment URL redirected to Vercel's “Log in to Vercel” page (SSO/deployment protection). Game HTML was not observable. |
| CSS/JS/font/image/audio over hosted HTTP | **NOT TESTED** | Protected page prevented inspection of app requests. Build output contains HTML, CSS, JS; this does not verify hosted assets. |
| Browser runtime/console/request failures | **NOT TESTED** | No accessible browser session; Playwright Chromium missing. |
| SPA direct path / refresh | **NOT TESTED** | No hosted browser test. |
| Gameplay startup / full regression | **NOT TESTED** | Only static logic audit and build passed; no playable hosted session. |
| Responsive desktop/mobile | **NOT TESTED** | No hosted browser test. |
| HTTPS | **PARTIAL** | The Preview URL is an HTTPS URL and page fetch reached Vercel SSO over HTTPS, but this did not verify the game's response or exact requested custom project alias. No TLS/browser certificate inspector was available. |
| Desired domain assignment | **PASS (assignment only)** | Domain list says verified and Vercel DNS config is not misconfigured. Content reachability is not established. |
| Exact domain serving game | **BLOCKED** | Fetch of `https://himorie-minigame.vercel.app` failed; no app response verified. |

Vercel project settings report deployment protection `all_except_custom_domains`; the Preview URL is SSO-protected from this browser-fetch context. No protection setting was changed. The browser tests therefore require either the user to access the Preview while authenticated and report results, or an explicitly approved safe access configuration for testing. Do not expose a bypass secret in this report or source.

## Changes made

- Created the new Vercel project `himorie-minigame`, linked to the exact official GitHub repo.
- Set its framework/build settings from the official root `package.json` and Vite build (`Vite`, root directory, `npm ci`, `npm run build`, `dist`).
- The requested `himorie-minigame.vercel.app` domain was already assigned during project creation; no settings were changed on project `himorie`.
- Created one ready non-production staging/preview-environment deployment at the pinned official commit.
- Canceled the accidental Production-target deployment described above before readiness/alias assignment.
- No source/config files in the official repository were changed. No commit or push was made. No gameplay changes were made.

## Release decision / next step

**Phase 38 is not SUCCESS yet.** The new project, correct repository link, build, staged deployment, and domain assignment are confirmed; however, the game could not be reached through the SSO-protected Preview page for content checks, and the exact requested domain's app response/HTTPS was not verified. No Production deployment was created.

Please open the Preview URL while signed into the Vercel account, or authorize an appropriate non-secret access path for a tester, then verify landing/assets/runtime/basic play. After those checks pass, a Production deployment may be explicitly considered for the new project only. The `himorie` project and the Arena checkout remain untouched.
