# 02_spectacle - barangay, fireworks, and the finale

One job: replace the stand-ins with the cinematic, from the quiet street through HAPPY NEW YEAR 2027.

## Inputs

- Working (this run): `../01_foundation/output/check.md`
- Working (this run): `../01_foundation/output/architecture.md`
- Reference (every run): `../../_shared/art-direction.md`
- Reference (every run): `../../_shared/cinematic.md`
- Reference (every run): `../../_shared/architecture.md`
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `references/look.md`

Do NOT load: `_archive/`, `_shared/acceptance.md`, `03` or `04` references, the incident-report copy.

## Process

1. If a working input is missing, empty, or `check.md` does not start with `pass`, stop.
2. Replace every stand-in named in the architecture note. Keep the state machine and the charge control.
3. Build the six beats in `_shared/cinematic.md` on one timeline, with sound that starts only after a gesture.
4. Capture the five screenshots named in `references/look.md`. Inspect them.
5. Write `output/assets.md` with a source line for every asset, including audio synthesized in code.

## Outputs

- `output/assets.md`
- `output/screenshots/` — idle, charging, barangay, finale, afterglow
- `output/check.md` — first line `pass` or `fail: <why>`
- Pointer, one line: `docs/ASSETS.md`

## Check

A person watches one full ignition and looks at the five screenshots. The check passes only if the barangay reads as Filipino without a caption saying so, the artifact reads as red and gold at thumbnail size, and HAPPY NEW YEAR 2027 is centered and readable. Write `output/check.md`.
