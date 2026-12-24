# Phase 31 — Production Deployment Preparation

**Project:** TÁCH TRÀ CUỐI CÙNG — VỤ ÁN NHÀ THUỐC PHÚC THỌ  
**Hosting target:** Vercel static hosting, built by Vite  
**Scope:** configuration and production-readiness checks only. No deployment, push, commit, or player-data mutation was performed.

## Deployment configuration

Added `vercel.json` for Vercel's Vite framework, `npm ci` install, `npm run build` build, and `dist` output. Added conservative response headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a Permissions Policy that disables camera, microphone, and geolocation (none are used by this app). `/index.html` is instructed not to be cached; fingerprinted Vite bundle/font/hero files under `/assets/` receive a one-year immutable cache policy. Non-fingerprinted case media is not assigned immutable caching.

There is no URL-based React router in this game: gameplay stage changes are application state, and supported entry is `/`. Therefore no catch-all SPA rewrite was added. A blanket fallback risks returning HTML with status 200 for missing asset URLs. Vercel's actual static-file routing and cache headers must still be confirmed on the first deployment; Vite preview's own fallback is not evidence of Vercel routing behavior.

| Setting | Value |
|---|---|
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None required or referenced by application source (`import.meta.env.DEV` is only used to hide a development showcase in production). |
| Base path | `/` (root domain deployment expected) |
| Vercel config | `vercel.json`; valid JSON checked locally. |

`vite.config.ts` uses Vite's default root-relative base and copies legacy case assets into `dist/assets` after bundling. Production `index.html` emitted by Vite references fingerprinted `/assets/index-…js` and `/assets/index-…css`; React CSS font/hero references are bundled/fingerprinted. Legacy scene, evidence, character, tutorial, audio, data and infrastructure URLs use the root `/assets/…` space and are copied by the existing Vite plugin. Do not set a non-root Vercel project base path without changing and retesting these URL assumptions.

## Security review

- Searched app/source/config files for localhost, loopback, workstation paths, file URLs, and likely hard-coded credentials: no matches. No `.env` file, backup, or log artifact was found at the inspected project depth. No credentials are needed for the static game.
- `.gitignore` now excludes `.vercel/`, `.env`, and `.env.*` (while allowing `.env.example`), in addition to `node_modules/`, `dist/`, and `.vite/`. No `.vercelignore` was added: the output directory is the only deployed artifact; source files are needed to build remotely.
- The emitted HTML/bundle has no analytics or added tracking. Playtest logging remains consent-gated and local; no playtest log or participant data is copied into the build. Existing gameplay and playtest storage keys are preserved.
- No CSP was added: applying a restrictive CSP without a deployed-header browser test could break the app's module/style/font/media loading. The app needs same-origin JavaScript, CSS, fonts, images, and user-initiated audio. Consider CSP only after staging validation and a complete source audit. `X-Frame-Options` was not added to avoid breaking cross-origin preview embedding; framing policy can be decided for the actual production domain.
- The response headers listed above are configuration intent. They were not observed from Vercel because no deployment was made.

## Asset and cache review

Source inventory found local scene and closeup photography, five character portraits, evidence images, tutorial illustrations, local WOFF2 fonts, and seven WAV audio assets. Automated QA checks that referenced local resources exist. Asset paths use root-relative `/assets/…` references in production CSS and JavaScript; no localhost or personal filesystem paths were found. The build copied the legacy `assets/` tree and emitted hashed Vite bundles. Audio files are served as same-origin legacy assets and are not immutable-cached by the added fingerprint rule. No asset was recompressed or replaced in this phase.

A request to a nonexistent asset in Vite preview returned the preview server's SPA fallback HTML (200), illustrating why that result cannot certify Vercel 404 behavior. The catch-all rewrite was intentionally omitted. Verify a deliberately missing `/assets/...` URL returns 404 on Vercel before release.

## Production build and smoke verification

To avoid overwriting the workspace's existing ignored `dist/` output, production build ran in a temporary source copy with the installed dependencies linked read-only-by-convention from the workspace. The user workspace's existing `dist/` was not deleted or replaced.

- `npm run build`: **PASS** in temporary copy (Vite 6.4.6; 78 modules). Vite output reported JS 438.17 kB (131.49 kB gzip), CSS 213.46 kB (41.61 kB gzip); complete copied output about 12 MB.
- Production preview at 1440 px and 390 px: correct title, no JavaScript/page errors, failed network requests, HTTP error responses, broken document images, or horizontal overflow.
- Start flow wrote the existing `tach-tra-cuoi-cung-v1` gameplay save; reload returned to the saved in-progress state, confirming a browser persistence/reload smoke path.
- Browser observed root-relative bundles, fonts, and case assets. Preview direct path `/investigation/ending` served the HTML fallback, but that is Vite preview behavior only; the game does not use that URL route.
- Existing QA covers audio retry after failed initialization (Phase 30 regression and browser experiment); Phase 31 did not attempt to induce an autoplay restriction in this production-preview run.
- Winner Claim was not newly exercised end-to-end in this phase; rely on the existing gameplay QA report and verify it during deployment staging.

## Required checks

| Command | Result |
|---|---|
| `npm run build` | Pass in isolated temporary copy to preserve existing `dist/`. |
| `npm test` | Pass (see final run). |
| `npx tsc --noEmit` | Pass (see final run). |
| `git diff --check` | Pass (see final run). |
| `npm audit` | Pass, zero reported vulnerabilities (see final run). |

## Controlled deployment and verification guide

Deployment was not performed. When authorized, deploy from the current reviewed branch/project using Vercel's normal project flow; confirm the project root is this repository, framework is Vite, install is `npm ci`, build is `npm run build`, and output is `dist`. Do not add environment variables unless a separately reviewed feature requires them. First use a Preview deployment; do not promote it until checks below pass.

1. Open `/` at desktop and mobile widths. Check browser console and Network for errors, missing local resources, and unexpected third-party requests.
2. Confirm `/` and a hard reload work, and that stage navigation works. Verify the three configured security headers, HTML cache policy, and immutable caching only for fingerprinted assets.
3. Request a known bundle, an image, an audio file, and a deliberately nonexistent `/assets/...` file. Confirm correct content types, cache headers, and a real 404 for the missing file (not HTML with 200).
4. Start the game, collect/advance enough state to create a save, reload, and confirm the same browser profile resumes. Test migration using a disposable browser profile/fixture only; never reset or overwrite a player's actual browser storage.
5. In staging, complete the normal gameplay gates and verify ending, Winner Claim presentation/flow, and credits. Verify audio can initialize after a rejected initial attempt and retry after a user gesture.
6. Check 1440/1280/1024/768/390/360 px layouts and consent-on/off playtest behavior. Do not export or retain real participant logs without the documented consent and handling process.
7. Only after approval, promote the verified Preview to Production. Save the deployment URL and Vercel deployment identifier for rollback.

## Rollback and recovery

- If the new deployment is faulty, use Vercel's deployment history to promote/rollback to the last known-good deployment; do not delete deployments as a first response. Confirm the restored URL serves its matching hashed bundle and assets.
- If assets or routing fail, roll back first, preserve request/console evidence, inspect output paths and cache headers, then make a corrected Preview and repeat the checks. Avoid broad cache purges unless stale caching is evidenced; immutable URLs are content-fingerprinted.
- This is a static client game: deployment rollback does not migrate or rewrite browser LocalStorage. Player saves live in each player's browser under `tach-tra-cuoi-cung-v1`; do not ask players to clear storage. Preserve the playtest namespace `tach-tra-playtest-v1` separately. A domain/origin change can make localStorage appear absent because storage is origin-scoped; restore the prior origin or provide a carefully tested, explicit player-facing export/import path rather than erasing data.
- No deployment deletion, player-data change, or migration was performed for this preparation.

## Limits and conclusions

No Vercel deployment was made, so Vercel's config interpretation, actual headers, static 404 behavior, domain/origin storage continuity, and rollback operation remain unverified. No CSP, complete accessibility audit, production performance profiling, full ending/claim run, or human playtest was done. The Phase 30 human playtest and unvalidated completion-time/difficulty goals remain outstanding.

**DEPLOYMENT CONFIGURATION: READY** — Vercel build/output settings and conservative headers are prepared for a root-hosted static Vite app; validate their effective behavior in Preview before promotion.

**PRODUCTION BUILD: PASS** — isolated production build and two-width preview smoke passed; full Vercel-hosted validation remains pending.

**SECURITY REVIEW: PASS** — targeted source/config/secret and data-inclusion review found no issue; this is not a penetration test or complete CSP/accessibility audit.

**DEPLOYMENT STATUS: NOT DEPLOYED** — no push, commit, or deployment was performed.
