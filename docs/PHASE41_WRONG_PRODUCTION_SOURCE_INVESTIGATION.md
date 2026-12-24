# Phase 41 — Wrong Production Source Investigation

**Date:** 2026-12-22 (UTC)  
**Production URL:** https://himorie-minigame.vercel.app  
**Investigation-only:** No deployment, project, domain, DNS, repository, branch, build, or gameplay changes were made. No data or deployments were deleted.

## Finding

**The domain is not mapped to the old Vercel project or to an unrelated deployment. It is mapped to the Production deployment in the intended new project `himorie-minigame`. That deployment was built from the specified repository, branch, and commit. The actual source at that commit is the HIMORIE · HỒ SƠ MẬT game about “Người biến mất ở ngõ 17,” not “TÁCH TRÀ CUỐI CÙNG — VỤ ÁN NHÀ THUỐC PHÚC THỌ.”**

Therefore the leading cause is **the selected source repository/commit contains the other game** (the requested `himorie-game` source is the older/different HIMORIE experience). It is not supported by the evidence that the domain points to a wrong project, the Vercel build used the wrong branch/commit, or cache/rewrite delivered a different page. Production was left unchanged.

## Production routing and deployment identity

| Field | Observed evidence |
|---|---|
| Vercel Project name | `himorie-minigame` |
| Vercel Project ID | `prj_uxeYu0v3i3iceyjXZswAcUiPvNQS` |
| Git repository connected to project | `hieuleneliuliu/himorie-game` (GitHub repository ID `1506653748`) |
| Project Production Branch | `master` |
| Production deployment ID | `dpl_6QmRhvHgKMuJen1scY1MHpLSHMcm` |
| Deployment status / target | `READY`, `PROMOTED`, target `production` |
| Deployment's Git ref / SHA | `master` / `57dbca754bdeed66e734089f95170cb7e818c43b` |
| Deployment Git repository metadata | `githubOrg: hieuleneliuliu`, `githubRepo: himorie-game`, repo ID `1506653748` |
| Deployment URL | `https://himorie-minigame-gtqmjqdtt-hieuleneliulius-projects.vercel.app` |
| Alias list on the Production deployment | Includes `himorie-minigame.vercel.app`; `aliasAssigned: true` |
| Project domain record | `himorie-minigame.vercel.app`, `verified: true`, `projectId` matches the project above; no other domain records listed |
| Branch mapping on domain record | `git_branch: null` (project Production/default mapping) |

The exact official domain is therefore attached to the exact project's currently promoted Production deployment. The API detail response also reports this same deployment as the project's latest/production target.

## Live page identity

An unauthenticated fetch of the production URL returned page title **“HIMORIE · HỒ SƠ MẬT”** and landing copy including:

- “Himorie · Hồ sơ mật”
- “Người biến mất ở ngõ 17”
- “Ngõ 17 Tân Hòa · Hai Bà Trưng”
- a description of Nguyễn Minh Khải's disappearance and a locked room

This is direct content evidence for the current production page, not an assumption based on project name. The title/text describe a different case than the requested TÁCH TRÀ / Nhà thuốc Phúc Thọ game.

## Official source and build-output comparison

The independent official-repository clone at `/tmp/himorie-game-phase38` was used only for read-only verification (not the modified `web-mng-1` checkout). It was clean and identified as:

- origin `https://github.com/hieuleneliuliu/himorie-game.git`
- branch `master`
- HEAD `57dbca754bdeed66e734089f95170cb7e818c43b`

At that exact commit:

- root `index.html` declares `<title>HIMORIE · HỒ SƠ MẬT</title>` and a HIMORIE description;
- `src/components/Landing.tsx` includes “Himorie · Hồ sơ mật,” “Người biến mất,” and “Hồ sơ 001 · Ngõ 17”;
- `src/data/cases.ts` describes the one case as HIMORIE / HS-001;
- `src/data/case001/index.ts` names the case “Người biến mất ở ngõ 17”;
- searching tracked non-doc source for `TÁCH TRÀ CUỐI CÙNG` and `NHÀ THUỐC PHÚC THỌ` found no matching game identity strings.

The source's `npm run build` (run before the Production deploy and re-run read-only in the independent clone for this investigation) generated `dist/index.html` with the same HIMORIE title and the same hashed entry names recorded in the Vercel build output: `assets/index-Ca3Qzc12.js` and `assets/index-DCJ-yB-g.css`. Vercel's Production build log reports it cloned `hieuleneliuliu/himorie-game` on `master` at `57dbca7…`, ran `npm ci`, ran `tsc -b && vite build`, emitted those CSS/JS assets, and completed the deployment.

This connects the observed live HIMORIE landing to the declared official source and the built output. It does not rely on the previous Phase 40 report's conclusion alone.

## Cause classification

| Candidate | Finding |
|---|---|
| Domain points to wrong Vercel project/deployment | **Not supported.** The exact domain is an alias on the promoted Production deployment in `himorie-minigame`, project ID `prj_uxeYu0v3i3iceyjXZswAcUiPvNQS`. |
| Vercel built wrong repository | **No, relative to Phase 38's requested source.** Vercel metadata and build log identify `hieuleneliuliu/himorie-game`. But that repository is not the TÁCH TRÀ game source. |
| Vercel built wrong branch | **No evidence.** Project Production Branch and deployment metadata both say `master`. |
| Wrong commit deployed | **No evidence.** Deployment SHA equals the specified `57dbca754bdeed66e734089f95170cb7e818c43b`. |
| Build output contains the old/different project | **YES — primary cause.** The exact source commit and its generated Vite output identify HIMORIE / Hồ sơ mật / Ngõ 17. |
| Cache / rewrite / redirect showing another app | **No evidence.** The fetched page is HIMORIE and its identity matches the source/build artifacts; the Vercel alias record points directly at that deployment. No redirect was observed by the page fetch. A low-level cache-bypass/header audit was not possible, so cache behavior is not absolutely ruled out, but it does not explain the source/page match. |

## Exact limitation / reconciliation

There are two materially different source identities in the history:

1. The requested TÁCH TRÀ case, formerly present in the Arena `web-mng-1` worktree; that worktree has many uncommitted/untracked changes and was explicitly not used for this investigation or deploy.
2. The user-designated official GitHub repository `hieuleneliuliu/himorie-game`, whose verified `master` commit is the HIMORIE / Hồ sơ mật / Ngõ 17 game.

The Vercel deploy followed the second instruction accurately, but that repo does not contain the first game's identity. No merge, source transplant, or branch alteration is safe to infer from this mismatch.

## Safe next phase recommendation (not performed)

Before any correction or new deployment:

1. Decide which game is intended for the official public URL: the HIMORIE / Ngõ 17 game in `himorie-game`, or TÁCH TRÀ / Nhà thuốc Phúc Thọ.
2. If TÁCH TRÀ is intended, identify and approve its authoritative Git repository and exact branch/commit. Do not use the existing `web-mng-1` worktree as deploy input while its changes are unresolved, and do not overwrite it.
3. Verify the approved source's game title/case data and build in an isolated clean checkout, then create a Preview and validate it before considering a Production change.
4. Only after source identity is resolved, explicitly approve any domain reassignment or new Production deployment. Keep project `himorie` untouched unless separately authorized.

**Phase 41 conclusion:** **Wrong game content is in the selected production source, not a demonstrated alias/build-routing mix-up.** The actual domain/project/repository/branch/commit/deployment chain is verified; the user's expected TÁCH TRÀ source is not present at that verified commit.
