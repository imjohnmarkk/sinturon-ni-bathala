# QA report

Read the scores below. This file is the report, not a pointer, because deployment evidence is updated here.

Checked 31 Dec 2026.

| Check | Result | Evidence |
|---|---|---|
| Loads with title and hold control | PASS | In-app browser, no console errors on load. |
| Charge and early release | PASS | CHARGING at 30%, then IDLE at 0%. |
| Cinematic | PASS | IGNITING then BARANGAY_SHOW with the captain line. |
| Finale text | PASS | After the glow cap, the live page showed HAPPY NEW YEAR 2027 centered on the nebula, not a white sheet. Bundle `index-B7_Guf9d.js`. |
| Unit tests | PASS | 16 passed after the glow cap. |
| Production build | PASS | GitHub Actions build on run 52969252729. |
| Playwright | PASS | `npx playwright test`: 1 passed in 4.8s. Covers load, overflow, and mute only. |
| Share honesty | PASS | Live click with no Web Share API said it could not share or copy, and printed the URL. It did not say cancelled. |
| Public URL | PASS | https://imjohnmarkk.github.io/sinturon-ni-bathala/ |
