# Sinturon ni Bathala

A one-run pipeline that builds a browser-only Filipino New Year fireworks experience. What leaves: a static site, its docs, a QA report, and a submission note.

## Where things live

| Folder | What it holds |
|---|---|
| `stages/` | the build, in order: foundation, spectacle, interface, ship |
| `_shared/` | factory: rules that do not change per stage |
| `_tools/` | `links.py`; run `python3 -I _tools/links.py` from the root |
| `src/`, `public/` | the app, created by `01_foundation` and extended later |
| `docs/` | one-line pointers, written when a stage lands its doc |
| `_archive/` | the ingested source brief; do not load it |

This folder is `sintron_ni_bathala`. The project and repo name are Sinturon ni Bathala / `sinturon-ni-bathala`. Do not rename this folder.

## Route by what just happened

| If | Go to | Then stop at |
|---|---|---|
| no `stages/01_foundation/output/check.md` | [01_foundation](stages/01_foundation/CONTEXT.md) | its check |
| `01` passed, `02` has not | [02_spectacle](stages/02_spectacle/CONTEXT.md) | its check |
| `02` passed, `03` has not | [03_interface](stages/03_interface/CONTEXT.md) | its check |
| `03` passed, `04` has not | [04_ship](stages/04_ship/CONTEXT.md) | its check |
| asked for status | read each `stages/*/output/check.md` | report pass, fail, or missing |

## The one rule

Nothing moves to the next stage until the last `output/check.md` starts with `pass`. P2 waits until every P0 and P1 line in [`acceptance.md`](_shared/acceptance.md) passes.
