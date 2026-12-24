# Phase 42 — Direct Vercel Deployment (No GitHub)

**Status: blocked; not deployed.** No Vercel project was created and there is no Production URL for this phase. Exact authoritative source identity could not be proven, and the available Vercel CLI was logged out. The deployment gate was therefore not passed.

## Source inspected

- Inspected the current working tree at `/home/user/web-mng-1` on branch `arena/c4841580-web-mng-1`, based on `bc117d0708efe971de13231a05cc1ccf3bc0c401`. The checkout had 93 changed/untracked entries at the start of this phase; none were reset, overwritten, or cleaned up.
- The working tree does contain several consistent TÁCH TRÀ indicators: `package.json` names `tach-tra-cuoi-cung`; `index.html` has the title “Tách Trà Cuối Cùng — Vụ án nhà thuốc Phúc Thọ”; `src/components/LandingPage.tsx` describes the Phúc Thọ case; `src/game/state.ts` defines `tach-tra-cuoi-cung-v1`; `src/game/playtestStorage.ts` defines `tach-tra-playtest-v1`; and `assets/data.js` contains the case evidence and named suspects (including Nguyễn Thu Mai, Đỗ Khánh Linh, Trần Quốc Bảo and other case references).
- The source also intentionally retains HIMORIE presentation/credits in several locations, including the footer in `index.html` and case completion branding. This may be compatible with the requested game, but makes these strings alone insufficient to establish that this mixed, heavily modified checkout is the authoritative source directory requested by the user.
- The specifically named archive `workspace-01a29647-84b1-7d39-9c35-2e34d80e86ec.zip` was not found in the searched `/home/user`, `/tmp`, or `/mnt/data` paths (search depth up to six). No independent source copy or provenance record was found to compare against. The active checkout's markers do not prove that it is the intended complete source.
- No existing `.vercel` project link was present in the checkout. No GitHub connection/import was used.

## Build, tests, and asset inspection

To avoid altering or building inside the user's changed checkout, a temporary copy was made at `/tmp/phase42-source-check`, excluding Git metadata, dependencies, prior build output, Vercel link data, and caches. The copy was not used for deployment.

- Framework/build: React 19 + Vite 6; `npm run build` uses `vite build` and emits `dist/`.
- Output: production build succeeded. `vite.config.ts` copies the established `assets/` tree into `dist/assets`; the build emitted the entry HTML, hashed JS/CSS, locally hosted fonts, and hero image.
- Tests: `npm test` passed all 32 tests (31 domain/QA tests and 1 React store test), including case content, local asset references, TÁCH TRÀ branding/storage, and legacy data syntax checks.
- TypeScript: `npx tsc --noEmit` completed successfully.
- The exact original `assets/data.js` and all gameplay/story/answer data were left unchanged; no source edits were made during Phase 42.
- These checks establish that this checkout can build and pass its tests, not that it is the authoritative source requested, nor that a deployed site is playable or public.

## Vercel and deployment identity

- The Vercel CLI was obtained ephemerally via npm for a read-only authentication check; it reported `Logged out`. No Vercel token was present in the environment, and no existing CLI auth file was found at the checked standard paths.
- No project was created, no deployment was submitted, no domain was changed, and no production URL, public-access check, deployed-asset check, or old-game absence check can be reported.
- The separate historical `himorie-minigame` production deployment is the Ngõ 17 game and is not a valid substitute. It was not changed for this phase.

## Gate to resume

First supply or locate the named source archive (or another independently verifiable authoritative source) and establish its provenance and identity against the case, storage namespaces, character/case data, and complete assets. Then obtain an authenticated Vercel CLI session. Only after source identity is established should a single dedicated TÁCH TRÀ project be created and a direct CLI deployment attempted. Verify the Production deployment, public access, served assets, and that the old Ngõ 17 game is absent before calling the task complete.
