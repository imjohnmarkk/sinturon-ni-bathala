# 03_interface - controls, report, access, and share

One job: make the hold, the report, the replay, and the access controls finish the piece a person can hand to someone else.

## Inputs

- Working (this run): `../02_spectacle/output/check.md`
- Reference (every run): `../../_shared/interaction.md`
- Reference (every run): `../../_shared/art-direction.md`
- Reference (every run): `../../_shared/acceptance.md`
- Reference (every run): `references/incident-report.md`

Do NOT load: `_archive/`, `_shared/cinematic.md`, other stages' references.

## Process

1. If the working input is missing, empty, or does not start with `pass`, stop.
2. Finish charge feedback, skip, replay, mute, reduced motion, keyboard path, and focus. No horizontal overflow at 320px.
3. Build the incident report from `references/incident-report.md`.
4. Read every P0 and P1 line in `_shared/acceptance.md`. If any is still open, do not start P2. Write which lines are still open into `output/scope.md`.
5. Only if every P0 and P1 line passes, add the P2 items that reference allows. Skip the rest rather than fake them.

## Outputs

- `output/scope.md` — P0, P1, and P2, each line open or met
- `output/check.md` — first line `pass` or `fail: <why>`

## Check

A person, at 320px and on a desktop width, holds to charge, skips, replays twice, mutes, and toggles reduced motion. The report is readable, nothing scrolls sideways, and replay does not stack listeners. If P2 was started while a P1 line was open, the check fails. Write `output/check.md`.
