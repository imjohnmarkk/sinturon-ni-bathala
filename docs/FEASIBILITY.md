# Feasibility

Deadline: before 12:00 JST, 31 Dec 2026. Checked at 21:07 JST.

| Test | Status | Evidence |
|---|---|---|
| A Compiler | PASS | `blood 0.0.28 (#43475fb3)` installed to `~/.blood`. `blood test` and `blood run` in `/tmp/blood-hello` printed `hello from hello`. |
| B Browser WASM | NOT VERIFIED | `blood build --target wasm32-unknown-unknown` needs `wasm-ld`. It was not on PATH when the deadline forced the fallback. |
| C Static site | NOT VERIFIED | blood-web `web.build.Site` is documented. No static page was built. |
| D WebGL2 | NOT VERIFIED | `pkg/web/gpu.blood` defines a BWGL v1 buffer. It was not run in a browser. |
| E Input | NOT VERIFIED | Not run under Blood. |
| F Audio | NOT VERIFIED | `AudioBuffer` exists in the pinned framework. Not run. |
| G Deploy paths | NOT VERIFIED | No Blood static output. |

Commands: `sh /tmp/blood-install.sh --version 0.0.28`, `blood --version`, `blood new hello && blood test && blood run`. Installer SHA-256 `aa370ee4ec5204e7c76273840e27af55ca55a72f8171f29de323aae0ad6a2a6e`.
