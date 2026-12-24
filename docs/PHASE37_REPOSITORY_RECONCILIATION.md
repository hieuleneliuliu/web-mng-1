# Phase 37 — Repository Identity Reconciliation

**Date:** 2026-12-22 (UTC)  
**Outcome:** **BLOCKED — do not deploy from this checkout.**  
**Production:** Not touched.  
**Git operations:** Read-only remote inspection only; no fetch into this checkout, reset, clean, checkout, merge, commit, push, remote change, or deploy.

## Executive decision

- **Official repository to deploy:** `https://github.com/hieuleneliuliu/himorie-game` (user-designated; GitHub access verified).
- **Official repo's latest default-branch revision:** `master` at `57dbca754bdeed66e734089f95170cb7e818c43b` (API and `git ls-remote` agreed; commit timestamp 2026-12-22 06:12:41 UTC, message `himiri web`).
- **Is this checkout the official source?** **No—not as a repository identity.** Its `origin` is `https://github.com/hieuleneliuliu/web-mng-1.git`. It is an Arena working branch rooted at `bc117d0708efe971de13231a05cc1ccf3bc0c401`, not the `himorie-game` default branch.
- **Can this checkout be used to create the requested deployment?** **No.** This checkout is not linked by its Git remote to the requested repository, has 88 existing working-tree changes, and its HEAD is not the official repository's latest commit. A direct Git-backed deployment from this checkout would not safely prove it deploys the requested official repository; deploying its current local state would also require publishing uncommitted work.
- **Should work move to a separate official-repository checkout?** **Yes, if a deployment from the official repo is intended.** Use an independently obtained checkout of `himorie-game` at a user-approved commit/branch; do not replace or overwrite this Arena checkout. Any subsequent push/commit still requires explicit approval.
- **Is Vercel `himorie`'s Git connection verified?** **No.** The connected Vercel project detail does not expose a Git repository, repository ID, or production branch. No project changes were made.

## 1. Arena checkout inspection

| Field | Observed |
|---|---|
| `git remote -v` | `origin` fetch/push both point to `https://github.com/hieuleneliuliu/web-mng-1.git` |
| Current branch | `arena/c4841580-web-mng-1` |
| HEAD | `bc117d0708efe971de13231a05cc1ccf3bc0c401` |
| HEAD timestamp / subject | 2026-12-21 23:37:39 +07:00 / `Merge pull request #1 from hieuleneliuliu/arena/b6f0aaf9-web-mng-1` |
| Existing working-tree state | **88 paths reported by `git status --porcelain`: 10 modified tracked paths and 78 untracked paths.** This includes game source/assets and many reports/tests. Nothing was discarded or overwritten. |
| Phase reports | `docs/PHASE34_BROWSER_REGRESSION.md`, `docs/PHASE35_VERCEL_PREVIEW_VALIDATION.md`, and `docs/PHASE36_VERCEL_PROJECT_CONNECTION.md` are present in the working tree. |
| Phase 36/37 report tracking | These phase reports are untracked in this checkout; they are preserved local files, not commits in HEAD. |

The workspace contains substantial local work that is not represented by the current HEAD. It is at risk if this checkout is reset, cleaned, replaced, or its branch is switched. Avoid destructive operations; preserve this workspace as-is.

## 2. Official repository access and comparison

GitHub API access to the specified public repository succeeded. The API identified `hieuleneliuliu/himorie-game` as non-private, not archived, with default branch `master`. The API's latest `master` commit SHA matched `git ls-remote` for both `HEAD` and `refs/heads/master`:

`57dbca754bdeed66e734089f95170cb7e818c43b`

A temporary archive of that revision was inspected outside the checkout, without changing this repository. It differs materially from this worktree and its HEAD:

- Official root `package.json` identifies the package as `himorie`; it builds with `tsc -b && vite build` and contains its own `deploy:prepare` and deploy-check scripts. The checkout's untracked root package is `tach-tra-cuoi-cung` and runs `vite build` without that official build pipeline.
- Official root app is HIMORIE / Hồ sơ mật, with `src/App.tsx`, `src/data/cases.ts`, official `src/state` and component modules. The checkout's working tree contains a different application organization (`src/game`, `src/components`, and legacy-style `assets/app.js`, `assets/data.js`, `assets/style.css`). The file hashes for matching root files such as `package.json`, `package-lock.json`, `README.md`, `index.html`, and `src/main.tsx` differ.
- Official repository has deployment output/config under `deploy/` (including `deploy/vercel.json`); there is no root `vercel.json` in the official `master` archive. The checkout has a root `vercel.json` with a separate Vite build/output/header configuration. These settings must not be substituted for the official deployment configuration without review.
- The official repository includes files and directories absent from the checkout (for example `deploy/`, `scripts/`, official case data and artwork); the checkout has many different app assets, test files and phase reports absent from the official archive.
- Official `docs/DEPLOY-VERCEL.md` describes the current HIMORIE production deployment and `deploy/` pipeline. That document is repository content; the statement was not independently verified as live in this phase. No production endpoint was tested.

This is not a clean same-commit comparison: the working tree has extensive uncommitted changes, and its `origin` points to a different repository. The meaningful conclusion is repository identity and source-structure mismatch, not an attempted merge. No source was copied between repositories, and no content was reconciled or overwritten.

## 3. Vercel project verification

The connected account returns the exact existing project `himorie` (`prj_bHwIpL39kvLL5yHSx0fqi6kZRofc`) under the team already observed in Phase 36. Its project detail response reports `framework`, `buildCommand`, `installCommand`, `outputDirectory`, and `rootDirectory` as null, and does not include a Git repository or production branch. Its listed deployments are production-target deployments; querying Preview-target deployments returned none.

Therefore:

- Project identity: **verified**.
- Linked Git repository: **unverified**; do not infer it from project name, aliases, or docs.
- Production branch: **unverified**.
- Saved Vercel build/root settings: **not configured/reported in returned project fields**; do not assume the checkout's root `vercel.json` governs the official repo deployment.
- Project config was not changed, and no deployment operation was attempted.

## 4. Decisions and next safe steps

1. Preserve the current Arena checkout and its 88 reported working-tree paths. Do not reset, clean, replace, merge, or switch its branch.
2. Use the user-designated `himorie-game` repository as the intended deploy source, not `web-mng-1`.
3. Have the user verify in Vercel project settings which Git repository is connected and what the Production Branch is (or confirm that Git is intentionally unlinked). The connected-app response does not provide this information.
4. If the Vercel project is linked to a different repository, stop before changing linkage. If it is unlinked, obtain confirmation before attaching `himorie-game` or changing any settings.
5. Prepare the next deployment from an isolated checkout of the official repository at an explicitly approved branch/commit. Review its own root/deploy build configuration first. Do not publish or deploy the 88-path Arena worktree as a substitute.
6. If creating a Git Preview requires a commit or push, present the exact branch/commit and ask permission before doing it. Keep Production target unset/Preview-only; do not change or promote Production.

**Phase 37 status: BLOCKED.** Repository identity mismatch and incomplete Vercel Git-linkage evidence prevent declaring a safe Preview plan ready. **No Preview URL exists from this phase.**
