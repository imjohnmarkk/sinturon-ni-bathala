# Constraints - stack, runtime, access, and budgets

## Product

- Browser only. Frontend only. No auth, backend, database, or paid APIs.
- Responsive from 320px through desktop widescreen, including mobile landscape and safe areas.
- Touch, mouse, and keyboard. Fast load. Replayable. Static hosting (GitHub Pages).
- No unfinished placeholders, no fake controls, no SaaS-dashboard UI.
- No copyrighted art, music, or unlicensed assets. The stage that adds an asset documents its source.
- No real-world fireworks construction.

## Stack

Vite, TypeScript strict, Three.js, GSAP, GLSL where it earns its place, native HTML and CSS, Web Audio API, Vitest, Playwright. npm. No React unless a stage check records why it is required. Verify unfamiliar APIs against current docs before use. Pin stable, compatible versions.

## Runtime

- One animation loop. Delta time. Explicit state transitions. No stray timers. No duplicate listeners.
- Pool particles and buffers. Do not allocate per frame in a way that grows. Dispose geometries, materials, textures, and audio on replay.
- Config in one module. Rendering, state, audio, and UI stay separated.
- Audio starts only after a gesture. Persistent mute. Conservative volume. No clipping. No copyrighted music. Synthesized or original local audio only.
- Honor `prefers-reduced-motion` and a user toggle. No high-frequency flashing. Skip-to-results must exist. The piece must work with sound off.
- Semantic controls, visible focus, labels, and status updates for assistive tech. Do not use color alone for charge progress.

## Performance starting points

Tune from measurement. These are not guarantees.

- Desktop target 60 FPS. Mobile at least 30 FPS. Initial essential assets about 3 MB where practical.
- LOW: about 2,000 particles, pixel ratio cap 1, minimal bloom.
- MEDIUM: about 6,000, cap 1.5, moderate bloom.
- HIGH: about 15,000, cap 2, bloom on.
- Adapt quality from frame time, with hysteresis. Fallback if WebGL fails.
- Handle resize, hidden tabs, orientation change, and context loss.
