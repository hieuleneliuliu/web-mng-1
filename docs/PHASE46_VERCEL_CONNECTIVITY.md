# PHASE 46 — Vercel CLI connectivity

**Status: blocked at TLS/network egress; no login URL was produced.** This phase did not deploy, create a project, connect GitHub, or change source/game data. No network-wide settings were modified.

## Environment and CLI

- Workspace: `/home/user/web-mng-1` (current checkout, active branch `arena/c4841580-web-mng-1`).
- Node.js: `v22.22.3`.
- npm: `10.9.8`.
- Vercel CLI: `69.10.0` via `npx`; it is not installed on the global `PATH`.
- `npx vercel login --help` works locally. No graphical browser launcher (`xdg-open`, `open`, `gio`) is installed in this execution environment.

## Network diagnostics (unauthenticated tests)

| Test | Result | Meaning |
|---|---|---|
| DNS lookup for `api.vercel.com` (`getent ahosts`) | Resolved to `76.76.21.21`. | DNS is working; this is not a DNS resolution error. |
| TCP/TLS to `https://api.vercel.com/` (`curl -v`) | TCP connection to port 443 succeeded, ClientHello was sent, then OpenSSL returned `SSL_ERROR_SYSCALL`; curl exit 35. No HTTP status/response was received. | Failure is during the TLS handshake, before HTTP authentication. It is not evidence of invalid Vercel credentials. |
| npm registry (`https://registry.npmjs.org/vercel`) | HTTPS succeeded, HTTP 200, TLS verification result 0. | npm registry works; this does not imply other hosts are allowed. |
| Proxy environment variables | HTTP(S)/ALL proxy and NO_PROXY variables were unset (values were not read or logged). | No configured environment proxy is available to route Vercel API traffic. |
| Firewall/system network settings | Not modified. Host-level firewall or upstream egress policy cannot be inspected from this sandbox. | Exact network enforcement point is not observable here. |

The practical diagnosis is: name resolution and initial TCP connection work, but the TLS session to the Vercel API is reset before an HTTP response. This points to an egress/upstream TLS-path restriction or failure, not a CLI credential rejection. The exact firewall responsible cannot be determined from the available environment.

## Login and authentication

- The Phase 45 `vercel login` attempt failed with `Couldn't reach api.vercel.com. The connection was reset.` before an interactive/browser confirmation step and before any URL/code was shown.
- Current TLS diagnostics reproduce the same class of failure at the API handshake. No browser login URL can be generated offline by this CLI flow; there is no URL in its output to relay for user confirmation.
- Phase 45's `vercel whoami` returned `Logged out`. In Phase 46, `whoami` was **not rerun** because the Vercel API connection test failed first, as required by the task. No assumption of an authenticated CLI session is made.
- No credential/token/key was requested, accessed, or extracted. No Vercel integration credential was used as a CLI credential.

## Actions deliberately not taken

- No global or workspace network configuration was changed.
- No project was created or linked; no deployment was attempted.
- No GitHub source or other project/source directory was used.
- No source, assets, gameplay, `assets/data.js`, save namespace, or playtest namespace was edited.
- No reset, clean, checkout, or destructive operation was run.

## Next step

A workspace/operator with network administration capability must permit HTTPS/TLS access from this execution environment to `api.vercel.com:443` (or repair the upstream TLS egress path). Do not change global network policy without the user's approval. Once that path is confirmed, retry the browser-oriented `npx vercel login` flow; if it provides a confirmation URL, present that exact URL to the user and wait for their confirmation. Only after TLS succeeds and user-initiated browser authorization completes, run `npx vercel whoami` to verify the CLI session. Then Phase 47 can prepare a direct Production deployment of the unchanged current workspace.
