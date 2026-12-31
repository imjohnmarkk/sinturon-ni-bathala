# Architecture - subsystems, states, and where code goes

One experience controller coordinates the subsystems. Add an abstraction only when a file already needs it.

- ExperienceController owns StateMachine and MasterTimeline.
- RenderEngine owns scene, camera, assets, quality, and effects.
- AudioEngine, InputController, and UIController are peers. Sharing stays in UI until it needs its own file.

States, in order: LOADING, IDLE, CHARGING, IGNITING, BARANGAY_SHOW, DIVINE_ESCALATION, ASCENSION, COSMIC_FINALE, RESULTS. Early release from CHARGING returns to IDLE. Ignition and replay cannot overlap. A hidden tab or a cancelled touch must not stick the machine.

Intended app tree, created as files are needed, not in advance:

- `src/main.ts`
- `src/core/` — Application, ExperienceController, StateMachine, MasterTimeline
- `src/rendering/` — Renderer, SceneManager, CameraController, AssetManager, QualityManager
- `src/scenes/` — BarangayScene, AscensionScene, CosmicScene
- `src/effects/` — FireworkSystem, ParticlePool, SmokeSystem, GlowSystem, PatternGenerator
- `src/shaders/`, `src/audio/AudioEngine.ts`, `src/input/ChargeController.ts`
- `src/ui/`, `src/config/`, `src/utils/`, `src/styles/`
- `tests/unit/`, `tests/e2e/`

`01_foundation` may collapse scenes and effects into fewer files. Do not create this tree empty. A later stage splits a file when it does two jobs.

Config lives in `src/config/`. Replay resets subsystems. It must not leak GPU or audio resources.
