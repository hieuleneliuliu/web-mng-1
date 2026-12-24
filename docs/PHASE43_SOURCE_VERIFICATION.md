# PHASE 43 — Source Verification & Vercel Integration Check

**Date:** 2026-12-22 (UTC)  
**Scope:** Read-only investigation and report. No deploy, project creation, domain/DNS change, GitHub connection, or gameplay/source-data edit was performed.

## Executive result

- **Game identity:** The current checkout has strong internal evidence that it contains the TÁCH TRÀ case/game described by the user, rather than the Ngõ 17 game. Its gameplay data and app structure can be inspected and it previously passed a production build and 32 tests in an isolated copy (see Phase 42 report).
- **Source provenance:** **Not proven.** The named ZIP was not found in the workspace paths or Google Drive searched. Git history is shallow and does not provide the project-development history needed to establish that this mixed, substantially modified checkout is the authoritative complete source. Phase 44 should not deploy until source provenance is established or the user explicitly designates this verified checkout as authoritative.
- **AI–Vercel integration:** **Connected and authenticated.** Read-only calls returned the user profile and team role `OWNER`, and read access to team deployment/domain listings. No login was requested. The local Vercel CLI remains logged out, but this does not negate the connected Vercel integration.
- **Direct local upload:** The integration documents a non-Git `files` deployment mode, but the exposed deployment tool accepts text inline or SHA/size references to files *already uploaded*. The available Vercel tool list does not expose a Vercel file-upload/staging operation. Since this app depends on local binary assets (images, fonts, audio), **the current connector surface does not establish a complete source-local upload path**. The create/deploy calls were deliberately not made in this phase.
- **Phase 43 outcome:** The source-identity + direct-upload readiness condition is **not met**. Nothing was deployed or created.

## Source examined

- Checkout: `/home/user/web-mng-1`
- Branch/base: `arena/c4841580-web-mng-1` / `bc117d0708efe971de13231a05cc1ccf3bc0c401`.
- `git status --short` currently reports **94** entries: the 93 pre-existing changed/untracked entries plus the Phase 42 report created in the previous phase. The changed case file and untracked application, tests, design assets, and phase reports remain intact. No reset, checkout, clean, overwrite, or deletion was done.
- Git log exposes only the grafted base commit (`bc117d0`, merge #1), not a locally available multi-phase source history. The repository `hieuleneliuliu/himorie-game` is not being used as the TÁCH TRÀ source.
- `docs/PHASE42_DIRECT_VERCEL_DEPLOYMENT.md` records prior isolated build/test checks and the then-current source uncertainty.
- `docs/PHASE41_WRONG_PRODUCTION_SOURCE_INVESTIGATION.md` records why the historical `himorie-minigame` / Ngõ 17 production content is not a valid substitute.

## Identity and case-data cross-check

| Requirement | Evidence in current checkout | Assessment |
|---|---|---|
| Game title | `index.html` title is “Tách Trà Cuối Cùng — Vụ án nhà thuốc Phúc Thọ”; `src/components/LandingPage.tsx` renders “Tách Trà Cuối Cùng”. | Match |
| Case | Landing page describes the death of Đỗ Trọng Phúc in the Phúc Thọ herbal pharmacy; case evidence in `assets/data.js` references Nhà thuốc Phúc Thọ. | Match |
| Save namespace | `src/game/state.ts`: `SAVE_NAMESPACE = 'tach-tra-cuoi-cung-v1'`. | Exact match |
| Playtest namespace | `src/game/playtestStorage.ts`: `PLAYTEST_STORAGE_KEY='tach-tra-playtest-v1'`. | Exact match |
| Characters | `assets/data.js` includes suspects Nguyễn Thu Mai, Đỗ Khánh Linh, Trần Quốc Bảo and others; the landing page includes victim Đỗ Trọng Phúc. | Case-consistent |
| Evidence and dialogue | `assets/data.js` contains the pharmacy murder evidence, scene records, suspect interview topics/dialogue, and deductions. Examples include arsenic in only Phúc’s cup, ledger shortage of 182 million, camera interval 20:24–20:31, and the false-invoice motive. | Case-consistent; not external provenance proof |
| Answer/correct solution | `assets/data.js` defines correct killer `bao`, method `teaDrop`, motive `theft`, and correct deduction explanations. | Present and coherent with case clues |
| Gameplay architecture | `src/main.tsx` mounts the React game shell and providers; `src/game` contains the state/store and persistence/playtest logic; components cover scene exploration, interrogation, evidence board, deduction, accusation, and ending. Legacy case content remains in `assets/data.js`. | Structural match |
| Mixed HIMORIE references | Footer and some completion/certificate/visual branding still say HIMORIE. | Not the Ngõ 17 story, but a mixed-branding caveat and another reason identity alone cannot establish authoritative source |

The current tree is therefore a **strong match for the requested game content**, not proof that it is the exact intended authoritative source distribution. No expected answer or game data was modified for this phase.

## Backups and archive search

- Searched accessible local paths `/home/user`, `/tmp`, `/mnt/data`, and `/workspace` for the named archive and likely TÁCH TRÀ ZIP/backup filenames (up to depth seven); no match was found.
- Searched connected Google Drive for the exact ZIP name/ID and for likely `tach-tra` / `Tách Trà` filenames; each search returned zero files.
- No independently verifiable backup or source archive was found in the searched locations. This does not rule out an archive in an inaccessible location or under a different name.
- No source directory was overwritten or changed in these searches.

## AI–Vercel account and permission checks

Read-only Vercel connector operations (no credentials exposed in this report):

- `get_authenticated_user`: succeeded. Authenticated Vercel username is `hieuleneliuliu`; default team is the user's projects team.
- `list_teams`: succeeded. Returned team membership role **OWNER** for the default team.
- `list_deployments` scoped to that team: succeeded and returned deployment records, including the historical Ngõ 17 deployment. This proves deployment-list read access; it does not prove permission to create a deployment from source files.
- `list_domains`: succeeded and returned the account/team domain listing. This proves domain-list read access; this phase did not inspect, modify, or attach any domain.
- `list_projects` (both name-filtered and unfiltered, team-scoped): returned an empty project list even though deployments were returned. Project enumeration therefore remains anomalous/unverified in this connector response; do not infer a complete project permission check from it.
- Tool discovery exposed `create_project` and `create_deployment` operations. Their existence shows the integration API offers project creation and deployments as operations, **not** that they were invoked or that their write permissions/upload pathway have been validated.
- `list_user_events` exposed a historical Vercel activity event. It was read-only; no Phase 43 deployment/project/domain change was made.
- Earlier local check: `vercel whoami` reported `Logged out`, and no CLI token was present. The connected integration independently authenticated successfully, so CLI logout is not a reason to ask the user to reauthenticate the integration.

## Can this connector deploy a local source tree?

The discovered Vercel `create_deployment` contract permits `files` for non-Git deployments, separately from `git_source`. It describes file entries as either inline text `{file, data}` for small text files or `{file, sha, size}` for files already uploaded to Vercel. There is no separate Vercel upload/staging tool in the exposed connector tool set. This checkout contains binary assets that are part of the app (images, fonts, audio); they cannot be faithfully represented as inline text, and no Vercel-uploaded hashes are available.

Thus, **the connector indicates Vercel's API can deploy a supplied file set without Git, but the currently exposed integration tools do not provide a complete proven way to transfer this local source/build and its binary assets to Vercel.** Direct local upload and a resulting production URL are unverified and should be treated as blocked. No unsupported substitute method was attempted.

## Blockers before Phase 44

1. **Provenance:** Find the expected source ZIP/backup, or obtain an explicit user confirmation that this exact checkout is authoritative. If there is another source, compare it without replacing the current changed files.
2. **Vercel transfer path:** Obtain a supported Vercel direct-upload/staging mechanism that handles binary files through the connected integration, or use a Vercel-supported direct CLI upload path only if the user authorizes it and the CLI can be authenticated without sharing credentials in chat. Do not connect/import GitHub.
3. **Project/write path:** Resolve why team-scoped project listing returned no projects and verify the relevant project-creation/deployment write capability through a documented, non-mutating check if available. No project creation is authorized in Phase 43.
4. **Build source consistency:** The previously successful Phase 42 build/tests came from a temporary isolated copy of this checkout. They validate package/build/test compatibility, not provenance or cloud upload readiness.

## Phase 44 procedure (only after blockers are cleared)

1. Preserve this checkout and its changes; capture a read-only source manifest/checksums and compare it with the user-designated authoritative source. Confirm game/case title, both namespace strings, character/dialogue/evidence/correct solution, gameplay architecture, and full binary asset set.
2. Run the production build and all existing tests against the exact source selected for deployment; inspect generated output and asset URLs. Do not alter gameplay, `assets/data.js`, answers, or namespaces.
3. Confirm the authenticated Vercel account/team and project permissions with the connected integration. Ensure the chosen project is dedicated to TÁCH TRÀ; do not reuse or alter domains/projects of other games.
4. Use only the approved Vercel direct-file path (no GitHub). Transfer all required text and binary output files; set the documented framework/build/output configuration. Stop if the connector still cannot upload all required files.
5. After explicit deployment authorization for Phase 44, create the dedicated `tach-tra-cuoi-cung` project if it does not already exist, build/deploy to Production, and record deployment identity and URL.
6. Verify unauthenticated public access, the title and case content, critical JS/CSS and local images/audio/fonts, game flow, and that no Ngõ 17 content is served. Record checks and remaining limitations. Do not claim public playability without those checks.

## Phase 43 change/deployment declaration

No Vercel project/deployment was created; no Production deployment or URL exists from Phase 43. No domain/DNS was changed. No GitHub repository was used or connected. No gameplay, `assets/data.js`, save namespace, or playtest namespace was changed. The report itself is the only intentional source-tree addition in this phase.
