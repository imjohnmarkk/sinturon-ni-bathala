# Implementation plan - critical path

The path is the four stage contracts. Do not open a later stage early.

1. [`01_foundation`](../CONTEXT.md) — this slice. Blocker for everything else.
2. [`02_spectacle`](../../02_spectacle/CONTEXT.md) — replaces stand-ins. Blocked on this stage's check.
3. [`03_interface`](../../03_interface/CONTEXT.md) — report, access, share. P2 stays closed until P0 and P1 pass.
4. [`04_ship`](../../04_ship/CONTEXT.md) — evidence and hosting. A URL is written only after it is opened.

## Risks

- This machine had no Node.js. The install and the version belong in [`architecture.md`](architecture.md).
- WebGL may fail. The charge path stays on the HTML layer so a fallback still reaches RESULTS.
- Asset weight and the 30-second beats are not this stage's problem. Stub beat lengths live in `src/config/experience.ts` and must be replaced in `02`.

## Who owns the rest

- `02` owns art, particles, camera, audio, and the beats in [`cinematic.md`](../../../_shared/cinematic.md).
- `03` owns the incident report, skip, sharing, and any easter eggs.
- `04` owns Playwright, the QA scores, and deploy.
