# Handoff — Sinturon ni Bathala

Pick up here. Do not restart the product. Do not switch the production site back to Blood unless a new feasibility pass actually runs in the browser.

## Where it lives

- Repo: https://github.com/imjohnmarkk/sinturon-ni-bathala
- Live site, opened and verified: https://imjohnmarkk.github.io/sinturon-ni-bathala/
- Deploy workflow: `.github/workflows/pages.yml`
- Last successful Actions run: https://github.com/imjohnmarkk/sinturon-ni-bathala/actions/runs/52963080182
- Local folder: `/Users/johnmark/Documents/Projects/sintron_ni_bathala`
- Branch: `main`
- Stack: Vite, TypeScript strict, Three.js 0.188.0. Not Blood. Decision: `docs/DECISIONS.md`. Feasibility: `docs/FEASIBILITY.md`.

`npm run dev` serves the local slice. `npm test` is Vitest. `npx playwright test` is the browser smoke test. Do not start a second Vite process while one is already bound to this project; Vite 8 refuses it.

## What already works

Verified on the public URL in a browser, 31 Dec 2026:

- Page loads. HTTP 200. Title `Sinturon ni Bathala`. No console errors on load.
- Barangay photo is on screen: concrete houses, banderitas, wires, tricycle, lanterns. Red-and-gold artifact. Hold control is clear.
- One-second hold: `CHARGING`, `Power 34%, divine energy awakening`. Release returned to `IDLE`.
- Full hold: `Power 100%, ignition`, state `IGNITING`, then the show ran to `RESULTS`.
- Results showed BARANGAY INCIDENT REPORT, Case No. 2027-3615, Certified Production Destroyer, Divine power 3742% marked fictional, replay, share, download card.
- Replay returned to `IDLE` with the hold control visible.
- Skip from `IGNITING` reached `RESULTS` and the report.
- Finale overlay became visible in `COSMIC_FINALE` with the exact text `HAPPY NEW YEAR 2027`, centered. The year is readable. The lower half of that frame is still a white glow. That is the next visual fix.
- Playwright smoke passed locally: `1 passed (4.8s)` in `tests/e2e/smoke.spec.ts`. It checks title, hold button, no horizontal overflow, and mute toggling to Sound off.

Unit tests before the Playwright install: `npm test`, 3 files, 12 passed. `npm run build` succeeded.

## Do this next

The glow cap and the honest share message are on `main` at `24fa060` and were checked on the live site. Do not redo them.

1. If a culture note lands in `docs/culture-guide.md`, fold two or three of its lines into the captions in `src/config/show.ts`. Do not add copyrighted jokes.
2. Share still cannot complete in a browser with no Web Share API and a blocked clipboard. The page now says it failed and prints the URL. A later pass can add a selectable link only. Do not claim a copy that did not happen.
3. Optional: run the 26-second show in Playwright. The smoke test does not cover it.

## Do not redo

- Do not reinstall Blood to replace this site unless the user asks. Blood 0.0.28 is installed at `~/.blood`. Native hello-world passed. WASM was not verified before the deadline forced the TypeScript fallback.
- Do not rename the folder `sintron_ni_bathala`. The project name is Sinturon ni Bathala.
- Do not invent a second URL. The verified one is above.
- Do not post the giveaway submission. A short note the owner can post: `Isang sindi. Buong barangay, damay. https://imjohnmarkk.github.io/sinturon-ni-bathala/`

## Known limits

- The artifact is a simple red-and-gold mesh, not a carved relic.
- Playwright covers load, layout, and mute only. It does not drive the 26-second show.
- GSAP is not installed. Camera motion is in the one render loop.
- Audio is synthesized in `src/audio/AudioEngine.ts`. No music files.
- Environment images are local originals in `public/assets/environments/`. Provenance is in `stages/02_spectacle/output/assets.md`.
