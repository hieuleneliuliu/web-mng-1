# Upstream source inspection

- Repository: `https://github.com/hieuleneliuliu/himorie-game`
- Inspected commit: `57dbca754bdeed66e734089f95170cb7e818c43b`
- Entry point: `src/App.tsx`; React component modules are under `src/components/`, source data under `src/data/`.
- Package manifest: Vite + React/TypeScript application; `deploy/` contains a production bundle and local art/fonts.
- Reference deployment checked: `https://himorie.vercel.app/`; the text/image landing could be reviewed, but subsequent interactive screens could not be reached with the available browserless page-fetch environment.

This repository already contains a separate Tách Trà implementation. It is not a source-code port of the upstream React application: it uses a standalone HTML/CSS/vanilla JS architecture and independently authored pharmacy assets and case narrative. The upstream's HS-001 artwork and story are intentionally not copied. Shared reference points are visual/aesthetic observations and interaction patterns described in `HIMORIE_REFERENCE_AUDIT.md`; internal reference components that were not accessible are explicitly not represented as verified transfers.

## Remaining verification limits

No real browser is installed in this sandbox, so no live screenshot capture, viewport inspection, console QA, or user-paced playthrough was performed. Automated checks are static data/asset/syntax checks only. Do not treat the documented playthrough sequence in prior design notes as verified in this environment.
