# Vertical slice - what this stage must prove

Must work:

- The page loads, with WebGL or a documented fallback.
- IDLE shows the title, the tagline, and a hold control.
- Charge follows `_shared/interaction.md`.
- Early release returns to IDLE and drains.
- A full charge runs a stub timeline through the six states into RESULTS.
- Replay returns to IDLE without a second listener or a growing timer.
- Mute and reduced-motion toggles exist, even if this slice has almost no sound or motion.

Must not be built here: final art, the particle vocabulary, incident-report comedy, sharing, easter eggs, the GitHub Pages workflow.

Stand-in art is allowed. Name each stand-in in `output/architecture.md` so `02_spectacle` knows what to replace.
