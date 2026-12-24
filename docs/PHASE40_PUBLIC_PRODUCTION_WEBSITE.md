# Phase 40 — Public Production Website

**Date:** 2026-12-22 (UTC)  
**Project:** `himorie-minigame` (`prj_uxeYu0v3i3iceyjXZswAcUiPvNQS`)  
**Official URL:** https://himorie-minigame.vercel.app  
**Status:** **PUBLIC PRODUCTION LANDING VERIFIED; INTERACTIVE GAMEPLAY REGRESSION PARTIALLY BLOCKED.**  
**Older project `himorie`:** Not modified.

## Deployment Protection and public access

Vercel project settings report `ssoProtection.deploymentType: all_except_custom_domains`. No protection setting was disabled or edited. The production domain `himorie-minigame.vercel.app` is assigned to this project and excluded from the observed login wall: an unauthenticated page fetch to its HTTPS URL returned the HIMORIE landing page directly, rather than a Vercel login page. The deployment-specific aliases may remain protected by SSO; public access is verified for the official domain requested by the user.

This confirms a public response from the official URL in the available unauthenticated fetch context. No login, account, or bypass token was used or included.

## Source and pre-deploy validation

- Repository: `https://github.com/hieuleneliuliu/himorie-game`
- Branch: `master`
- Commit pinned and verified against the live branch: `57dbca754bdeed66e734089f95170cb7e818c43b`
- Independent source clone: `/tmp/himorie-game-phase38`; its origin, branch, HEAD, and `git ls-remote origin refs/heads/master` matched the requested repository/ref/SHA.
- Working tree in that isolated clone was clean before and after build.
- Latest production preflight `npm run build`: **PASS** (`tsc -b && vite build`, 55 modules transformed; Vite output in `dist`).
- `node test/logic-audit.mjs`: **PASS**, `AUDIT PASS (0 lỗi)`.
- Official package has no generic `npm test` script. Browser persistence test previously could not start because Chromium is unavailable in this sandbox. No full browser gameplay regression is claimed.

## Vercel project/domain configuration

| Setting | Verified value |
|---|---|
| Project | `himorie-minigame` |
| Project ID | `prj_uxeYu0v3i3iceyjXZswAcUiPvNQS` |
| Git repository link | `hieuleneliuliu/himorie-game` (repository ID `1506653748`) |
| Production branch | `master` |
| Framework | Vite |
| Root directory | Repository root (Vercel `null` / default) |
| Install command | `npm ci` |
| Build command | `npm run build` → `tsc -b && vite build` |
| Output directory | `dist` |
| User environment variables | None required by source review; none added |
| Deployment protection | `all_except_custom_domains`; left unchanged |
| Official domain | `himorie-minigame.vercel.app`, `verified: true`, assigned to this project's ID |
| Other project domains | None listed |
| DNS config | `misconfigured: false`, no conflicts reported |

## Production deployment

- Deployment ID: `dpl_6QmRhvHgKMuJen1scY1MHpLSHMcm`
- Git source: `hieuleneliuliu/himorie-game`, `master`, SHA `57dbca754bdeed66e734089f95170cb7e818c43b`
- Explicit Vercel target: `production`
- State: **READY / PROMOTED**
- Production alias assignment: **PASS**; Vercel assigned `himorie-minigame.vercel.app` to this deployment.
- Deployment URL: https://himorie-minigame-gtqmjqdtt-hieuleneliulius-projects.vercel.app
- Build log confirms Vercel cloned the specified repository/commit, ran `npm ci`, executed `tsc -b && vite build`, built `dist`, and deployed the outputs.

## Anonymous website checks

| Check | Result | Evidence / scope |
|---|---|---|
| Official HTTPS landing URL | **PASS** | `fetch_page` successfully loaded `https://himorie-minigame.vercel.app/`; returned title `HIMORIE · HỒ SƠ MẬT` and landing copy. No Vercel sign-in wall was returned. |
| Project identity behind official domain | **PASS** | Vercel Production alias list shows the exact domain on the deployment in project `himorie-minigame`. |
| CSS request | **PASS** | Hashed CSS path from the successful production build was retrieved from the official domain. |
| JavaScript request | **PASS** | Hashed JS path from the successful production build was retrieved from the official domain. |
| Font request | **PASS** | A referenced Vietnamese WOFF2 font was retrieved from the official domain. |
| Hero image | **PARTIAL / NOT FULLY VERIFIED** | Landing content includes the hero image URL; direct binary `fetch_page` attempt returned a tool-side HTTP 500, so successful image response/decode was not established. |
| Audio | **NOT VERIFIED** | Direct OGG fetch through the available page-reading tool returned HTTP 500; tool limitations prevent distinguishing parser failure from an origin response. No successful audio response or playback observed. |
| Interactive start / gameplay | **NOT TESTED** | No browser automation binary is available here. The landing renders, but no click-through, game state, or first gameplay action was exercised. |
| Runtime console / request failures | **NOT TESTED** | No authenticated browser/DevTools or browser session available. |
| Responsive behavior | **NOT TESTED** | No viewport-capable browser run performed. |

The landing response is therefore **verified public**, but do not interpret this as a full gameplay, media, or responsive PASS. Static bundle success and source logic audit do not replace interactive browser testing.

## Changes and protection decisions

- Created a Production deployment only in `himorie-minigame`, from the verified official repository and pinned SHA.
- Production alias was assigned to the official domain.
- No Vercel authentication/protection settings were changed. SSO protection remains in place for protected deployment URLs; the official assigned production domain was independently fetchable without a Vercel login.
- No source, repository, branch, or gameplay files were changed. No commit or push was made.
- Project `himorie` was not changed.

## Conclusion

**Public website access: PASS for the official HTTPS landing page.** The request returned the HIMORIE page without a Vercel login prompt, and Vercel reports the exact official domain assigned to the READY/PROMOTED Production deployment from the verified `master` commit.

**Full Phase 40 playability condition: PARTIAL, not fully verified.** Interactive gameplay, successful direct image/audio responses, browser runtime, and responsive behavior remain untested because a browser is unavailable and the page-fetch tool errored on binary media. Do not claim complete gameplay PASS until those checks are run in a real browser (including an incognito session on the official URL).
