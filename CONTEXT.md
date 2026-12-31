# Sinturon ni Bathala - the pipeline

The flow in one line: lock the slice, make the spectacle, finish the interface, then prove it ships.

| Stage | Job |
|---|---|
| `01_foundation` | slice that charges to results |
| `02_spectacle` | barangay, fireworks, finale |
| `03_interface` | controls, report, access, share |
| `04_ship` | test, build, score, host |

Each stage's own `CONTEXT.md` holds its inputs, outputs, and check.

Factory (stable): `_shared/`. Product: the app at the repo root, plus each stage's `output/`.

Status is whatever exists. A stage is complete only when `output/check.md` starts with `pass`. A missing check is not a pass.

## Breaks, on purpose

1. **One run, not a weekly factory.** The pauses were already in the source brief. That brief is too large to load whole, so it was split into `_shared/` and archived at `_archive/source-brief.md`. Do not load the archive.
2. **App code is not stage output.** Vite and GitHub Pages need `src/`, `public/`, and config at the repo root. Stage `output/` holds the phase record and `check.md` only.
3. **`docs/*.md` are pointers, not copies.** The canonical file is the one named in the stage contract. `01` and `04` write the pointers when they write the docs.
4. **`README.md` has two editors.** `01` writes setup. `04` writes the URL and the submission note. One file.
5. **The link checker is `python3`**, not `python`, on this machine.
