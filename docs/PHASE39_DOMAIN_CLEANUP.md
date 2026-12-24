# Phase 39 — Domain Cleanup & Preview Access

**Date:** 2026-12-22 (UTC)  
**Project:** `himorie-minigame` (`prj_uxeYu0v3i3iceyjXZswAcUiPvNQS`)  
**Outcome:** **DOMAIN ASSIGNMENT VERIFIED; PUBLIC SITE ACCESS BLOCKED / NOT VERIFIED.**  
**Changes made:** None. No project settings, domains, deployments, repository, branch, or gameplay were changed.

## Domains inventory

Vercel `list_project_domains` returned exactly one domain record for this project:

| Domain | Verified | DNS/config status | Git branch mapping | Decision |
|---|---:|---|---|---|
| `himorie-minigame.vercel.app` | **Yes** | `get_domain_config`: `misconfigured: false`; `configured_by: A`; no conflicts reported | `null` | Official domain; keep assigned |

There were **no other project domain records** to review or remove. The add-domain request previously attempted in Phase 38 returned “already assigned to this project”; no duplicate or other project's domain was created.

### Automatic deployment aliases (not removable domain records)

The ready non-production deployment advertises Vercel-generated aliases:

- `himorie-minigame-hieuleneliulius-projects.vercel.app`
- `himorie-minigame-git-master-hieuleneliulius-projects.vercel.app`

These are automatic deployment URLs, not additional rows from the project Domains inventory. Per instruction, they were not deleted or modified.

## HTTPS, routing, and landing access

| Check | Status | Evidence / explanation |
|---|---|---|
| Official domain assigned to correct project | **PASS** | Vercel domain record's `projectId` is `prj_uxeYu0v3i3iceyjXZswAcUiPvNQS`. |
| Vercel domain verification | **PASS** | Domain listing reports `verified: true`. |
| Vercel DNS config | **PASS (configuration only)** | `misconfigured: false`, no conflicts. This does not prove the game is serving at the URL. |
| HTTPS transport/certificate for official URL | **BLOCKED / NOT VERIFIED** | An HTTPS page fetch to `https://himorie-minigame.vercel.app` failed without a response. The domain record/DNS check is not a TLS certificate or successful HTTPS response test. |
| Official domain serves the intended project content | **BLOCKED / NOT VERIFIED** | No successful landing HTML response from the exact official domain was observed. The domain record points to this project, but assignment alone is not proof of the served page. |
| Landing page visible | **BLOCKED** | Fetch of the exact official domain failed. Fetch of the ready deployment URL instead returned Vercel's “Log in to Vercel” page. No game landing content was inspected. |
| Preview URL HTTPS | **BLOCKED for game content** | The preview deployment URL is HTTPS; fetching it redirected to Vercel login, so the deployed site's response, certificate details, and app content could not be inspected in this context. |
| SPA refresh / assets / runtime | **NOT TESTED** | The auth wall / fetch failure prevents verifying CSS, JS, fonts, images, audio, refresh behavior, and console/network errors. |

## Vercel Authentication Protection

Phase 38's project detail returned `ssoProtection.deploymentType: all_except_custom_domains`. In this environment, requesting the deployment-specific HTTPS URL redirected to a Vercel login page. This is consistent with the project's deployment protection; it is not evidence that the game itself loaded. No attempt was made to disable or bypass protection, and no bypass token or secret was requested or exposed.

The exact `himorie-minigame.vercel.app` URL did not return page content in the available fetch tool. Therefore its observed failure cannot be conclusively attributed to the same SSO flow. The current ready deployment is Vercel target `staging` / environment `preview`; the official domain record has `git_branch: null`, and there is no successful Production deployment. Do not assume the official root domain is currently aliased to that staged Preview.

A separate `get_domain` detail request returned an access-denied error for the current Vercel token/scope. This was not retried. Domain verification/config findings above come from the successful project-domain list and DNS-config responses.

## Deployment context

- Ready non-production deployment from the prior phase: `dpl_Asb4RCy4dQyypuWovbxsq6AsvQqc`
- Deployment URL: `https://himorie-minigame-7edzek8u2-hieuleneliulius-projects.vercel.app`
- Git source: `hieuleneliuliu/himorie-game`, branch `master`, commit `57dbca754bdeed66e734089f95170cb7e818c43b`
- Vercel state: `READY`, `STAGED`; environment is `preview`.
- A previous Production-target attempt was canceled before READY and alias assignment in Phase 38. No Production deploy was performed in Phase 39.

## Cleanup decision and remaining blockers

**Official domain:** `himorie-minigame.vercel.app` — assigned to the intended project and Vercel-verified. **No secondary project domains need cleanup.** Keep the automatically generated deployment aliases for Vercel deployment management.

**Access result:** the Vercel deployment protection blocks unauthenticated inspection of the Preview URL, and the exact official domain did not yield page content through the available fetch tool. Thus the domain is **not PASS as a working website**. Do not disable the protection without explicit authorization.

To complete the requested content/HTTPS check, the user can open the staged URL while signed in to Vercel and verify the landing page, or authorize a safe access arrangement for a tester. The official domain's routing to a successful deployment also remains to be verified. No Production deployment should be used merely to work around the current Preview access block.
