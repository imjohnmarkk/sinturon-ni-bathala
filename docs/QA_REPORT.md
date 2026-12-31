# QA report

Read the scores below. This file is the report, not a pointer, because deployment evidence is updated here.

Checked 31 Dec 2026.

| Check | Result | Evidence |
|---|---|---|
| Loads with title and hold control | PASS | In-app browser, no console errors on load. |
| Charge and early release | PASS | CHARGING at 30%, then IDLE at 0%. |
| Cinematic | PASS | IGNITING then BARANGAY_SHOW with the captain line. |
| Finale text | PASS | HAPPY NEW YEAR 2027 centered. |
| Unit tests | PASS | 12 passed. |
| Production build | PASS | `npm run build`. |
| Playwright | NOT VERIFIED | Spec exists. Package not installed. |
| Public URL | PASS | Opened https://imjohnmarkk.github.io/sinturon-ni-bathala/ — HTTP 200, title present, hold control visible, no console errors. Actions run 52963080182 succeeded. |
