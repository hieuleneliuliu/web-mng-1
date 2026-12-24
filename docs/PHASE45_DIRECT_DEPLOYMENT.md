# PHASE 45 — Direct Deployment from Current Workspace

**Status: blocked before project linking/deployment.** The source workspace was identified and the Vercel CLI authentication check was run as requested. CLI reports logged out; an attempt to start `vercel login` then failed because the sandbox could not reach `api.vercel.com` (connection reset). No project was created, no workspace link was written, and no deployment was submitted. No production URL exists from this phase.

## Workspace and source

- Actual workspace: `/home/user/web-mng-1`.
- Active branch: `arena/c4841580-web-mng-1`, base commit `bc117d0708efe971de13231a05cc1ccf3bc0c401`.
- Deployment source selected: this entire current workspace, not a different clone, ZIP, Drive file, or GitHub repository.
- At the Phase 45 check, `git status --short` showed 96 changed/untracked entries. They were preserved. No reset, clean, checkout, overwrite, or deletion was run.
- No edits to gameplay, story, answers, evidence, `assets/data.js`, or save namespace were made.
- Source identity markers in this workspace include the TÁCH TRÀ / Phúc Thọ title and landing content, `tach-tra-cuoi-cung-v1`, `tach-tra-playtest-v1`, and the case material in `assets/data.js`.

## CLI and login attempt

- `vercel` was not installed on `PATH`.
- Used the npm-provided Vercel CLI 69.10.0 for the requested authentication check; `vercel whoami` returned `Logged out` (exit code 1).
- Ran `npm exec --yes --package=vercel -- vercel login` once. It exited with `Couldn't reach api.vercel.com. The connection was reset.` It did not reach an interactive browser-confirmation stage.
- No token, password, API key, or integration credentials were requested, read, or extracted.
- The Vercel connector had separately authenticated in Phase 43, but its exposed deployment operation does not provide a workspace/binary upload step. Its authenticated integration session is not available to the local CLI as a credential, and it cannot be repurposed to extract one.

## Project and Vercel configuration

- Desired project: `tach-tra-cuoi-cung`. It was not created or linked because CLI authentication was unavailable.
- No `.vercelignore` file exists in the workspace, so no custom Vercel ignore rules were found that would exclude assets.
- `vercel.json` configures Vite, `npm ci`, `npm run build`, and output directory `dist`.
- `vite.config.ts` copies the established `assets/` tree into `dist/assets`, preserving the legacy case data and static assets in the build output.
- No GitHub connection or import was attempted.

## Build, deployment, URL, and post-deployment verification

| Check | Result |
|---|---|
| Authentication | CLI is logged out; login failed before browser confirmation because `api.vercel.com` was unreachable from this sandbox. |
| Project | Not created; no existing `tach-tra-cuoi-cung` project was linked. |
| Local production build this phase | Not run; no deployment could be started. Previous isolated-copy build/test results are in `docs/PHASE42_DIRECT_VERCEL_DEPLOYMENT.md` and do not substitute for a Phase 45 deployment. |
| Vercel build/deployment | Not started; no status to report. |
| Production URL | None from this phase. |
| Page/runtime/game flow/assets/save-load | Not testable against production without a deployment. |

## Blocker and minimum next step

The immediate blocker is network access from this execution environment to Vercel's API: the CLI login request to `api.vercel.com` was reset. The user does **not** need to send secrets in chat. The minimal remedy is to make Vercel API access available to the CLI execution environment (or provide an approved browser-based Vercel CLI sign-in flow that can complete from this environment). After that, rerun `vercel whoami`; only if authenticated, verify/create the dedicated project, link the current workspace, build, and run `vercel deploy --prod` from `/home/user/web-mng-1`. Then verify the actual public production URL, local images/fonts/audio, core game flow, and save/load in a browser. Do not claim deployment success until those checks pass.

No project, deployment, domain, or DNS setting changed during Phase 45. The only intentional workspace addition is this report.
