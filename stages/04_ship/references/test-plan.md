# Test plan - what ship has to run

Unit tests, started in `01`, must also cover particle lifetime, seeded variation, report generation, and display-name sanitization.

Browser tests, via Playwright, on the viewports you can actually launch:

- The page loads, with no critical console errors.
- Charge starts, early release works, a full charge reaches the cinematic, and results appear.
- Replay works twice.
- Mute, reduced motion, and skip work.
- A 320px layout does not overflow.
- The copy-link fallback works.
- The result card downloads, if that feature exists.

Do not claim a browser you did not run. Use the screenshots in `../02_spectacle/output/screenshots/` as evidence, and add a results screenshot beside the QA report.

Score every line in `_shared/acceptance.md`. A FAIL stops a "done" claim. Deploy only with real credentials. Never invent a URL. If deploy cannot be verified, write pending.

The submission note is short and humorous. Include a URL only after you have opened it. Do not post it.
