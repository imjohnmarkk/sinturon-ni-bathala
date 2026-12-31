# Architecture decisions - foundation

Narrows [`architecture.md`](../../../_shared/architecture.md). Does not replace it.

## Chosen here

- The app lives at the repo root. npm. Vite `base` is `./`, so a project-site host does not need a later path rewrite.
- The state machine is a pure module. An illegal transition throws and is not applied.
- Charge math is a pure module. The page only sends hold and release.
- One render loop. Listeners bind once. Replay resets state. It does not add listeners or allocate a new renderer.
- GSAP, Playwright, and GLSL are not installed. Nothing in this slice needs them.

## Stand-ins `02` must replace

- A red and gold box stands in for the artifact.
- The scene is a night color and one warm light. There is no barangay.
- Beat lengths in `src/config/experience.ts` are a stub, not the cinematic table.
- RESULTS is a plain status line, not the incident report.
- Mute stores a flag. There is no audio graph yet.

## Versions

Installed on this machine, which had no Node until this stage:

- Node.js 26.15.1, npm 11.21.3, via Homebrew
- three 0.188.0, types from `@types/three` 0.188.0 (r188 does not ship its own declarations)
- vite 8.4.6, TypeScript 7.1.2, vitest 5.1.2

The production bundle is about 545 kB minified, 135 kB gzip, mostly Three. That is inside the asset budget. `02` should not add a second copy of the library.
