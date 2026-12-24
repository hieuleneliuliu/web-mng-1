# Phase 36 — Vercel Project Connection & Preview Deployment

**Date:** 2026-12-22 (UTC)  
**Outcome:** **BLOCKED — no deployment created.**  
**Production:** Not deployed or changed.  
**Project settings:** Not modified.  
**Repository changes:** This report only; no commit or push.

## Verification

| Item | Finding | Status |
|---|---|---|
| Existing Vercel project | Exact project `himorie`, ID `prj_bHwIpL39kvLL5yHSx0fqi6kZRofc`, found in the connected account/team | **PASS — project identity** |
| Vercel Git repository association | Project detail response did not expose a Git repository/repository ID. Deployment metadata returned no source repository/commit information. | **BLOCKED — cannot verify association** |
| Deployments | The project lists READY deployments whose target is `production`; Preview-target query returned none. | **PASS — no listed Preview; Production untouched** |
| Vercel project config | Framework, build command, install command, and output directory are null; root directory is null (Vercel root). Production branch was not exposed by available project details. | **BLOCKED — saved settings/production branch not verified** |
| Local checkout remote | `origin` is `https://github.com/hieuleneliuliu/web-mng-1.git`, which differs from the user-provided `https://github.com/hieuleneliuliu/himorie-game`. | **MISMATCH — stop condition** |
| Local package root | Repository root contains `package.json`; package name is `tach-tra-cuoi-cung`. | **PASS — local root identified** |
| Current branch and commit | `arena/c4841580-web-mng-1` at `bc117d0708efe971de13231a05cc1ccf3bc0c401`; extensive existing uncommitted/untracked work is present. | **INFO — source is not pushed by this phase** |

## Repository build and routing configuration review

- `package.json` is at the checkout root. `npm run build` runs `vite build`; `npm run preview` runs Vite preview.
- `vercel.json` declares Vite, `npm ci`, `npm run build`, and `dist` output. It also defines general security headers, no-store HTML caching, and long-lived caching for matching fingerprinted JS/CSS/WOFF2/JPG asset names.
- The source is a Vite app served from the root. No independent route rewrite/fallback was established from the deployment configuration reviewed. Direct-path behavior still needs hosted verification.
- The local package/build configuration is evidence about this checkout only; it does not prove that it matches the repository configured on Vercel.

## Stop decision and actions not taken

The supplied repository URL and this checkout's `origin` disagree. Also, the Vercel project response did not reveal the project's linked repository, production branch, or enough Git source metadata to confirm that `himorie` is linked to the requested repository. This phase therefore stops before any project update or deployment, per the instruction to stop if the project is linked elsewhere and to avoid altering an existing project without verified need.

No Vercel deployment API was called. No project settings or Git linkage were changed. No Production deployment was created, redeployed, or promoted. No source commit was created and no branch was pushed. The existing user changes—including gameplay/data/save/playtest work—were preserved.

## Deployment result

| Requested field | Result |
|---|---|
| Vercel project | `himorie` (`prj_bHwIpL39kvLL5yHSx0fqi6kZRofc`) |
| Confirmed linked repository | **Not available from connected Vercel project detail** |
| Requested repository | `https://github.com/hieuleneliuliu/himorie-game` |
| Checkout `origin` | `https://github.com/hieuleneliuliu/web-mng-1` — does not match |
| Branch / commit | `arena/c4841580-web-mng-1` / `bc117d0708efe971de13231a05cc1ccf3bc0c401` |
| Build config | Local source: `npm ci`, `npm run build`, `dist`; Vercel project saved settings are null/unverified |
| Preview URL / status | **None — deployment not attempted** |
| Configuration changes | None |
| Phase 36 | **BLOCKED; completion condition not met** |

## Required next input

Before continuing, resolve the repository identity mismatch: confirm whether this Arena checkout should be associated with `web-mng-1` or whether work should be supplied from `himorie-game`, and provide/enable a Vercel view that exposes the `himorie` project's Git connection and production branch (or confirm that project is deliberately unlinked). If Vercel then requires a push or commit to create a Git-backed Preview, report the exact requirement and obtain approval before doing it. Do not change project settings or create a deployment until repository ownership/source and project linkage are verified.

Once a Preview deployment is legitimately created, record its exact URL and identity here, then stop for Phase 35 validation. No gameplay Preview PASS is claimed.
