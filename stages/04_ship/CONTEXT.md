# 04_ship - test, build, score, and host

One job: prove the acceptance lines with evidence, and ship only what that evidence supports.

## Inputs

- Working (this run): `../03_interface/output/check.md`
- Working (this run): `../03_interface/output/scope.md`
- Working (this run): `../02_spectacle/output/assets.md`
- Reference (every run): `../../_shared/acceptance.md`
- Reference (every run): `../../_shared/constraints.md`
- Reference (every run): `references/test-plan.md`

Do NOT load: `_archive/`, `_shared/cinematic.md`, `_shared/art-direction.md`.

## Process

1. If a working input is missing, empty, or `check.md` does not start with `pass`, stop.
2. Extend the unit tests and add the browser tests in `references/test-plan.md`. Run them. Run `npm run build`.
3. Score every line in `_shared/acceptance.md` as PASS, FAIL, or NOT VERIFIED. Attach the command, the screenshot, or the reason.
4. Deploy only if GitHub credentials are actually available. Verify the URL by opening it. If you cannot, write pending. Never invent a URL.
5. Add the deployment status and a short submission note to `README.md`. Do not post the note.

## Outputs

- `output/qa-report.md`
- `output/submission.md` — the note, with a URL only if step 4 verified one
- `output/check.md` — first line `pass` or `fail: <why>`
- Pointer, one line: `docs/QA_REPORT.md`

## Check

`output/check.md` starts with `pass` only when `qa-report.md` has a score for every acceptance line, no line is an unscored blank, FAIL lines are fixed or the first line is `fail:`, and the build command succeeded. A pending deploy does not fail the check if it is marked pending. Write the file after the commands, not before.
