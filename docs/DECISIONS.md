# Decisions

Production uses the authorized TypeScript fallback, not Blood.

Blood 0.0.28 installed and ran a native hello-world test. blood-web `dev` at `d911f71ef4308dad524a250ea89bcdeea77603f5` pins that compiler and has a real WebGL2 command buffer. Building it still needs `wasm-ld`. The deadline is before 12:00 JST on 31 Dec 2026, and the clock was already 21:07 JST when that constraint arrived. A full cinematic rewrite in an experimental toolchain would miss a testable build.

The site must not be described as Blood-powered. Framework JavaScript is the Vite bundle, not the blood-web runtime.
