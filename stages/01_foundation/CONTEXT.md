# 01_foundation - slice that charges to results

One job: a running app that loads, charges, and reaches a plain results screen, plus the decisions later stages build on.

## Inputs

- Reference (every run): `../../_shared/identity.md`
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `../../_shared/architecture.md`
- Reference (every run): `../../_shared/interaction.md`
- Reference (every run): `../../_shared/acceptance.md`
- Reference (every run): `references/vertical-slice.md`

Do NOT load: `_archive/`, `_shared/cinematic.md`, `_shared/art-direction.md`, other stages.

## Process

1. If an input is missing or empty, stop and say which.
2. Write the three planning docs named under Outputs. Record decisions. Do not restate the factory files. The plan points at the stage contracts; it does not copy them.
3. Initialize the Vite + TypeScript app at the repo root with npm. Strict TypeScript. Add only the dependencies this slice needs.
4. Implement the state machine, one loop, and a charge control that reaches a plain RESULTS screen. Art may be a colored scene and a stand-in artifact.
5. Add unit tests for legal transitions, rejected illegal transitions, charge progress, and early release.
6. From the repo root, run the typecheck, the unit tests, and `npm run build`. Fix failures before the check.

## Outputs

- `output/prd.md` — what ships, shorter than the archive
- `output/architecture.md` — versions, and what this slice deferred
- `output/implementation-plan.md` — critical path, and what `02`, `03`, and `04` still own
- `output/check.md` — first line `pass` or `fail: <why>`
- Repo root: the app, configs, and a setup section in `README.md`
- Pointers, one line each, and nothing else: `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION_PLAN.md`

## Check

A person loads the dev server, completes one full charge into RESULTS and one early release, and writes `output/check.md`. Do this only after typecheck, unit tests, and `npm run build` have succeeded. If those failed, the first line is `fail:` and names the command.
