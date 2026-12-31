
# PROJECT: SINTURON NI BATHALA

## 1. Your role

Act as the lead creative developer, technical architect, graphics programmer, UI/UX designer, and quality assurance engineer responsible for delivering a production-ready interactive web experience.

You are building a competition entry for a Filipino developer community's New Year online paputok giveaway.

The judging criteria are creativity, originality, visual execution, and the name of the virtual firecracker.

Do not build a generic fireworks simulator. Build an unforgettable cinematic experience.

## 2. Project identity

- Project name: Sinturon ni Bathala
- Repository name: sinturon-ni-bathala
- Tagline: Isang sindi. Buong barangay, damay.
- Alternative tagline: Hindi pang-barangay. Pangkalawakan.
- Creator: John Mark Hernandez
- Theme: Filipino New Year celebrations meets supernatural cosmic spectacle.
- Visual direction: realistic Filipino barangay with cinematic lighting.
- Humor: Filipino neighborhood culture combined with developer jokes.
- Interaction: press and hold to charge divine power.
- Finale: cosmic fireworks revealing HAPPY NEW YEAR 2027.

This is an entirely fictional, digital fireworks experience. Do not include real-world firecracker construction instructions.

## 3. Product vision

Create an experience that begins in a peaceful, familiar Filipino neighborhood during New Year's Eve and gradually escalates into an absurd, spectacular cosmic event.

The user should experience:

1. Curiosity.
2. Anticipation.
3. Surprise.
4. Visual amazement.
5. Laughter.
6. A desire to replay or share the website.

The experience must communicate its concept immediately.

## 4. Non-negotiable requirements

- Fully browser-based.
- Frontend only.
- No authentication, backend, database, or paid APIs.
- Responsive on Android, iOS, and desktop.
- Original visual identity.
- Cinematic particle effects and camera movement.
- Synchronized sound effects.
- Touch, mouse, and keyboard interaction.
- Fast loading.
- Replayable experience.
- Public static hosting compatibility.
- No unnecessary frameworks or dependencies.
- No unfinished placeholder interactions.
- No fake functionality.
- No copyrighted artwork, recognizable protected music, or unlicensed assets.

## 5. Technology stack

Use:

- Vite
- TypeScript with strict mode
- Three.js
- GSAP
- GLSL shaders where beneficial
- Native HTML and CSS
- Web Audio API
- Vitest
- Playwright
- GitHub Pages-compatible static hosting

Do not introduce React unless there is a demonstrated technical requirement.

Use the package manager already available in the environment. Prefer npm for compatibility.

Use stable, mutually compatible dependency versions.

Verify the relevant official documentation before relying on unfamiliar library APIs.

## 6. Execution strategy

Complete the project autonomously, but prioritize the core competition experience.

Implement work in the following priority order:

### P0 — Essential experience

- Initial barangay scene.
- Original virtual firecracker design.
- Charge interaction.
- Firework particle system.
- Cinematic progression.
- Cosmic finale.
- Replay.
- Responsive layout.
- Functional production build.

### P1 — Competition quality

- Original environment assets.
- Layered parallax.
- Advanced particle patterns.
- Camera choreography.
- Sound effects.
- Filipino and developer humor.
- Barangay Incident Report.
- Adaptive rendering.
- Accessibility settings.
- Cross-device testing.
- Social sharing metadata.
- Public deployment.

### P2 — Maximum ambition

- Discoverable Easter eggs.
- Additional fireworks variations.
- Personalized incident reports.
- Shareable result cards.
- Hidden developer mode.
- Cinematic polish enhancements.
- Additional environmental reactions.

Do not start P2 until all P0 and P1 acceptance criteria have been met.

If deadline or resource constraints arise, finish and stabilize the highest completed priority tier first.

## 7. Architecture

Use independent subsystems coordinated by a central experience controller.

```text
Application
├── ExperienceController
│   ├── StateMachine
│   └── MasterTimeline
├── RenderEngine
│   ├── SceneManager
│   ├── CameraController
│   ├── AssetManager
│   ├── QualityManager
│   └── EffectsManager
├── AudioEngine
├── InputController
├── UIController
└── ShareController
```

Requirements:

- One central animation loop.
- Explicit state transitions.
- Delta-time-based animation.
- Reusable particle pools.
- No uncontrolled timers.
- No duplicate event listeners.
- No unnecessarily expensive per-frame allocations.
- Clean resource lifecycle management.
- Proper disposal of geometries, materials, textures, and audio nodes.
- Replay must restore the initial experience without accumulating resources.
- Configuration values must be centralized.
- Rendering, application state, audio, and UI must remain appropriately separated.

Avoid overengineering. Introduce abstractions only when they solve a demonstrated need.

## 8. Project structure

```text
sinturon-ni-bathala/
├── public/
│   ├── assets/
│   │   ├── environments/
│   │   ├── textures/
│   │   ├── models/
│   │   ├── audio/
│   │   └── fonts/
│   ├── favicon.svg
│   └── og-image.webp
├── src/
│   ├── main.ts
│   ├── core/
│   │   ├── Application.ts
│   │   ├── ExperienceController.ts
│   │   ├── StateMachine.ts
│   │   └── MasterTimeline.ts
│   ├── rendering/
│   │   ├── Renderer.ts
│   │   ├── SceneManager.ts
│   │   ├── CameraController.ts
│   │   ├── AssetManager.ts
│   │   └── QualityManager.ts
│   ├── scenes/
│   │   ├── BarangayScene.ts
│   │   ├── AscensionScene.ts
│   │   └── CosmicScene.ts
│   ├── effects/
│   │   ├── FireworkSystem.ts
│   │   ├── ParticlePool.ts
│   │   ├── SmokeSystem.ts
│   │   ├── GlowSystem.ts
│   │   └── PatternGenerator.ts
│   ├── shaders/
│   ├── audio/
│   │   └── AudioEngine.ts
│   ├── input/
│   │   └── ChargeController.ts
│   ├── ui/
│   ├── sharing/
│   ├── config/
│   ├── utils/
│   └── styles/
├── tests/
│   ├── unit/
│   └── e2e/
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── ASSETS.md
│   └── QA_REPORT.md
├── .github/workflows/
├── index.html
├── AGENTS.md
├── README.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Adjust the structure if necessary, but preserve the architectural boundaries.

## 9. Art direction

The environment must feel authentically Filipino.

Include details such as:

- Modest concrete residential houses.
- Metal gates.
- Overhead electrical wires.
- Colorful banderitas.
- Warm porch lighting.
- Sari-sari store details.
- Parked tricycles where appropriate.
- Tropical plants.
- Festive New Year decorations.
- Deep blue nighttime sky.

Avoid generic American suburban streets, medieval fantasy villages, or neon cyberpunk aesthetics.

The initial environment should feel intimate and nostalgic.

Use a restrained palette of midnight blue, warm amber, deep shadows, and occasional festive colors.

As the experience escalates, introduce gold, orange, white, purple, and cosmic blue.

The hero virtual firecracker must be an original fictional artifact with recognizable red and gold ornamentation, dramatic glowing details, and supernatural energy.

Do not make the interface look like a SaaS dashboard.

## 10. Hybrid rendering pipeline

Use a 2.5D environment with full 3D particle effects.

Rendering layers:

1. Distant sky.
2. Background neighborhood artwork.
3. Midground houses.
4. Foreground objects.
5. Dynamic lighting overlays.
6. Three.js particles and fireworks.
7. Cinematic post-processing.
8. Accessible HTML interface.

Use layered textured planes and camera parallax to create depth.

Use realistic, original generated artwork when an authorized image generation capability is available.

If image generation is unavailable, create an original stylized environment using procedural geometry, appropriately licensed assets, or other available techniques.

Do not fabricate image download URLs or depend on unavailable external assets.

Store assets locally and document their sources.

Optimize textures using WebP or another suitable compressed format.

## 11. Initial screen

The experience begins at night in the Filipino barangay.

Display:

- SINTURON NI BATHALA
- Isang sindi. Buong barangay, damay.
- The hero artifact.
- One prominent ignition control.
- Minimal sound and reduced-motion controls.

Avoid long introductions, excessive instructions, unnecessary badges, and clutter.

The user must immediately understand that they need to hold the ignition control.

Ambient effects should include:

- Subtle environmental motion.
- Floating embers.
- Soft lighting variation.
- Gentle camera movement.
- Neighborhood ambience after the user's audio-enabling interaction.

## 12. Charge interaction

Implement a press-and-hold mechanic.

Features:

- Mouse support.
- Touch support.
- Keyboard support.
- Approximately three seconds to full charge.
- Smooth visual progress.
- Early release drains stored power.
- Automatic ignition at maximum charge.
- Prevent duplicate activation.
- Visual and audio feedback throughout charging.

Charging stages:

- 0–30%: dormant.
- 30–60%: divine energy awakening.
- 60–85%: neighborhood alert.
- 85–100%: celestial power unstable.
- 100%: ignition.

The interface may display fictional power levels beyond 100% as a theatrical effect after the actual charge threshold has been reached.

Use dramatic but controlled visual feedback.

Do not force intense flashing or prolonged camera shaking.

## 13. Experience state machine

Implement explicit states:

```text
LOADING
IDLE
CHARGING
IGNITING
BARANGAY_SHOW
DIVINE_ESCALATION
ASCENSION
COSMIC_FINALE
RESULTS
```

Handle transitions safely.

Ensure early charge cancellation returns to an appropriate state.

Prevent replay and ignition controls from triggering overlapping cinematic sequences.

Ensure page visibility changes and unexpected touch cancellations do not leave the application in a broken state.

## 14. Cinematic progression

Use one master timeline coordinating rendering, camera motion, sound effects, captions, and scene transitions.

### Scene A — Ignition

Time: 0–3 seconds after charging completes.

- The artifact glows intensely.
- Golden sparks surround it.
- Dramatic sound builds.
- Camera gently moves toward the artifact.
- The neighborhood becomes illuminated.

Dialogue:

“Kapitbahay: HOY! ANO 'YON?!”

### Scene B — Barangay spectacle

Time: 3–10 seconds.

- Virtual fireworks rise above the houses.
- Multiple colorful patterns illuminate the sky.
- Smoke and trails add depth.
- Reflected lighting affects the environment.
- Humorous neighborhood reactions appear briefly.

Possible dialogue:

- “Barangay Captain: Sino na naman 'yan?”
- “Marites network: Connected.”
- “Gising na ang buong barangay!”

### Scene C — Divine escalation

Time: 10–15 seconds.

- The fireworks become unusually spectacular.
- Golden ring patterns and supernatural energy fill the sky.
- Developer warnings appear unobtrusively.

Possible messages:

- “WARNING: Divine power exceeded.”
- “Production environment detected.”
- “Rollback unavailable.”
- “Error 500: Reality overloaded.”

### Scene D — Ascension

Time: 15–20 seconds.

- Camera shifts upward.
- The barangay transitions into the atmosphere.
- Light trails lead toward the stars.
- The environment transforms into a cosmic starfield.

The transition must feel cinematic rather than an abrupt webpage change.

### Scene E — Cosmic finale

Time: 20–26 seconds.

- Large-scale cosmic fireworks unfold.
- Gold and multicolored particles form celestial patterns.
- The sky reveals:

HAPPY NEW YEAR 2027

- The message must remain readable and visually centered.
- End with a spectacular final burst, followed by a peaceful cosmic scene.

### Scene F — Results

Time: 26–30 seconds.

Transition to the comedic Barangay Incident Report.

Allow the user to replay or share.

## 15. Advanced particle system

Develop a reusable GPU-friendly particle system.

Support:

- Spherical bursts.
- Chrysanthemum patterns.
- Golden willow trails.
- Ring formations.
- Spiral patterns.
- Heart-shaped patterns.
- Celestial halo patterns.
- Multi-stage decorative bursts.
- Cosmic nebula formations.

Use BufferGeometry, point rendering, instancing, or other efficient approaches as appropriate.

Implement configurable:

- Particle lifespan.
- Velocity.
- Gravity.
- Drag.
- Color.
- Size.
- Opacity.
- Shape.
- Glow.
- Trail behavior.
- Spawn count.

Use additive blending selectively.

Avoid excessive transparent overdraw.

Pool reusable objects and particle buffers.

The effects must feel rich, organic, and cinematic rather than resembling simple circles expanding on a canvas.

## 16. Audio design

Use original generated sound effects or locally synthesized non-musical audio.

Sound categories:

- Barangay ambience.
- Supernatural charging.
- Spark effects.
- Cinematic impacts.
- Decorative fireworks bursts.
- Crackling.
- Atmospheric transition.
- Notification sounds.

Audio requirements:

- Respect browser autoplay restrictions.
- Initialize or resume audio following a user gesture.
- Provide persistent mute control.
- Synchronize audio with the master timeline.
- Prevent clipping.
- Use conservative default volume.
- Stop or suspend audio when appropriate.
- Reset correctly during replay.

Do not use copyrighted songs.

## 17. Barangay Incident Report

Create a polished fictional results report with humorous metrics.

Example:

BARANGAY INCIDENT REPORT

Case No. 2027-0001

- Kapitbahay: Gising lahat.
- Barangay Wi-Fi: Disconnected.
- Marites Network: 100% operational.
- Production Server: RIP.
- Universe: Restart required.
- Claude Pro: Manifesting.

Footer:

“Zero actual injuries. 100% digital kalokohan.”

Display a personalized virtual power rating and a humorous randomized achievement.

Possible achievements:

- Bathala Certified.
- Barangay Menace.
- Certified Production Destroyer.
- Cosmic Tambay.
- Marites Network Administrator.

All statistics must clearly be fictional entertainment.

## 18. Maximum ambition features

### Easter eggs

Implement a small number of discoverable interactions that do not interfere with the primary experience.

Examples:

- Clicking the sari-sari store reveals a humorous message.
- Clicking the Marites network message reveals additional fictional neighborhood gossip.
- Completing repeated experiences unlocks an alternate cosmetic fireworks pattern.

### Fireworks variations

Support seeded variation in decorative particle patterns and selected humorous messages.

Preserve the core cinematic narrative.

### Personalized result cards

Allow users to enter an optional display name after completing the experience.

Generate a locally rendered shareable image containing:

- Sinturon ni Bathala branding.
- Display name.
- Achievement.
- Fictional divine power rating.
- New Year 2027.
- Website URL.

Enable image download.

Escape and safely render all user input.

Do not send names or other user data to a server.

### Developer mode

Add a hidden developer Easter egg that reveals humorous simulated diagnostics and additional cosmetic effects.

Clearly distinguish simulated messages from actual browser or operating system warnings.

### Sharing

Implement:

- Native Web Share API when supported.
- Copy-link fallback.
- Downloadable result card.

Only report successful sharing or copying after the corresponding operation succeeds.

## 19. Accessibility

- Semantic controls.
- Keyboard navigation.
- Visible focus indicators.
- Descriptive accessible labels.
- Screen-reader-friendly status updates.
- Sufficient contrast.
- Mute control.
- Reduced-motion setting.
- Respect system prefers-reduced-motion settings.
- Avoid high-frequency flashing.
- Provide an option to skip the cinematic sequence and view the results.
- Ensure core functionality remains usable without audio.

Do not rely exclusively on color to communicate progress.

## 20. Performance

Target:

- 60 FPS on capable desktop hardware.
- At least 30 FPS on representative mobile hardware.
- Approximately 3 MB or less for initial essential assets where practical.
- No unbounded particle growth.
- No progressive replay-related memory leaks.

Initial quality profiles:

LOW:
- Approximately 2,000 active particles.
- Pixel ratio cap of 1.
- Disabled or minimal bloom.
- Reduced smoke and motion.

MEDIUM:
- Approximately 6,000 active particles.
- Pixel ratio cap of 1.5.
- Moderate bloom.

HIGH:
- Approximately 15,000 active particles.
- Pixel ratio cap of 2.
- Detailed effects and bloom.

Treat these as starting values, not fixed guarantees.

Benchmark the implementation and tune budgets accordingly.

Use frame-rate-based adaptation with hysteresis to prevent rapid switching.

Support a reduced-effects fallback when WebGL is unavailable or initialization fails.

Handle browser resizing, background tabs, device orientation changes, and context loss appropriately.

## 21. UI and responsive design

Use a full-screen cinematic layout.

Design language:

- Dark cinematic surfaces.
- Elegant gold accents.
- Minimal permanent controls.
- Strong title typography.
- Carefully timed captions.
- Large, comfortable mobile hit targets.

Support:

- 320px-wide mobile screens.
- Typical Android and iPhone portrait layouts.
- Mobile landscape.
- Tablet layouts.
- Desktop widescreen.

Avoid:

- Horizontal overflow.
- Tiny controls.
- Excessively small text.
- Unnecessary scrolling during the cinematic experience.
- Generic card-heavy dashboard layouts.
- Interfaces that obscure the fireworks.

Use mobile viewport units and safe-area insets where appropriate.

## 22. Agent coordination

If the execution environment supports delegated agents, use a coordinator and specialized workers.

Coordinator:

- Own architecture.
- Define contracts.
- Assign exclusive file areas.
- Integrate changes.
- Resolve conflicts.
- Run final verification.

Graphics specialist:

- Scenes.
- Effects.
- Shaders.
- Camera behavior.
- Rendering performance.

Interface specialist:

- Charging interaction.
- Responsive interface.
- Results.
- Accessibility.
- Sharing.

Audio specialist:

- Audio engine.
- Original sound effects.
- Timeline synchronization.

QA specialist:

- Automated tests.
- Browser validation.
- Regression detection.
- Performance checks.

If parallel agents are unavailable, execute these responsibilities sequentially.

Do not simulate delegation or claim work was performed by nonexistent agents.

## 23. Implementation phases

### Phase 1 — Preparation

- Inspect the current working directory.
- Preserve unrelated existing files.
- Verify available development tools.
- Create the PRD.
- Create architecture documentation.
- Create the implementation plan.
- Create AGENTS.md with project-specific constraints.
- Record explicit design decisions.
- Identify the critical path.

### Phase 2 — Foundation

- Initialize project.
- Configure TypeScript and Vite.
- Establish the renderer.
- Establish application lifecycle.
- Implement state machine.
- Implement a minimal working charge-to-results sequence.

Verify the complete vertical slice before adding complex graphics.

### Phase 3 — Environment

- Produce or obtain authorized original assets.
- Implement the layered barangay scene.
- Add dramatic lighting and parallax.
- Implement hero artifact presentation.

### Phase 4 — Effects

- Build particle pool.
- Implement fireworks patterns.
- Implement cosmic effects.
- Integrate camera choreography.
- Optimize rendering.

### Phase 5 — Cinematic and audio

- Create the master timeline.
- Synchronize all cues.
- Add dialogue.
- Implement scene transitions.
- Polish the finale.

### Phase 6 — Interface

- Complete charging controls.
- Add settings.
- Add results.
- Implement replay.
- Implement accessibility support.

### Phase 7 — Maximum scope

Only after the essential experience is stable:

- Easter eggs.
- Additional cosmetic effects.
- Personalized result cards.
- Sharing.
- Developer mode.

### Phase 8 — Verification

- Type-check.
- Lint.
- Unit test.
- End-to-end test.
- Production build.
- Desktop and mobile browser verification.
- Performance profiling.
- Replay regression testing.
- Fix discovered issues.

### Phase 9 — Deployment

- Prepare public static hosting.
- Configure repository-relative asset paths.
- Configure GitHub Pages deployment workflow.
- Set metadata and social preview.
- Deploy if authorized GitHub credentials and permissions are available.
- Verify the publicly accessible URL.

Never invent a deployment URL or report successful deployment when it has not been verified.

If authentication is required, ask the user to complete that step.

## 24. Testing requirements

Unit tests:

- Legal state transitions.
- Illegal transition rejection.
- Charging progression.
- Early release behavior.
- Particle lifetime handling.
- Seeded variation.
- Report generation.
- Input sanitization.

Browser tests:

- Page loads successfully.
- No critical console errors.
- Charge starts.
- Early release works.
- Full charge begins the cinematic sequence.
- Results appear correctly.
- Replay works repeatedly.
- Mute toggles.
- Reduced-motion mode functions.
- Skip functionality works.
- Mobile layout does not overflow.
- Sharing fallback works.
- Result card downloads.

Test representative browsers and viewport sizes using available tooling.

Do not describe browser coverage as complete if a particular browser was not available.

Capture screenshots of the initial state, charging, active spectacle, cosmic finale, and results.

Visually inspect screenshots before declaring completion.

## 25. Production acceptance criteria

The project is complete only when:

- The initial experience is visually memorable.
- The Filipino barangay setting is recognizable.
- The core interaction is immediately understandable.
- The entire cinematic sequence works.
- Fireworks are visually rich.
- The cosmic finale displays HAPPY NEW YEAR 2027 clearly.
- The humor enhances rather than interrupts the experience.
- Audio is synchronized and controllable.
- Replay is stable.
- Mobile controls are functional.
- The production build succeeds.
- Automated tests pass.
- Critical bugs are resolved.
- Asset licenses and sources are documented.
- Hosting configuration is correct.
- Deployment status is verified or explicitly marked pending.

For each criterion, report PASS, FAIL, or NOT VERIFIED with relevant evidence.

## 26. Final deliverables

Deliver:

1. Complete source code.
2. Original or properly licensed assets.
3. README containing setup and development instructions.
4. PRD and architecture documentation.
5. Implementation plan.
6. QA report with actual test results.
7. Production build.
8. Public URL if deployment succeeds.
9. Screenshots of the finished experience.
10. Suggested Facebook giveaway submission message.

The submission message should be short, humorous, and include the verified URL.

Do not post the submission or react to the giveaway automatically.

## 27. Completion behavior

Work systematically until the project meets its acceptance criteria or a genuine blocker requires user intervention.

Do not stop after generating a plan.

Do not declare success based only on source code creation.

Run the application, inspect it, test it, fix problems, and verify the production build.

Provide a final report containing:

- What was implemented.
- What was tested.
- Actual results.
- Known limitations.
- Any incomplete maximum-scope features.
- Deployment status.
- The verified public website URL, if available.

Quality is more important than feature count.

Make Sinturon ni Bathala the online paputok that people remember after seeing every other giveaway entry.

Begin implementation.
