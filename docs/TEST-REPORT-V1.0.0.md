# Untold Story V1.0.0 — Actual QA report

19 Dec 2026, IST. This is a starter release.

- Ran TypeScript typecheck successfully.
- Ran 6 Node validation tests successfully (30-second demo; invalid environment, flood, missing documentary sources, invalid duration and invalid scene type rejected).
- Ran JSON validator on the complete 30-second demo successfully.
- Actually rendered three 2-second scenes through Remotion + Three.js in headless Chrome using software GL (swangle). MP4: H.264, 640x360, 8 fps, approximately 6.06 sec. Preview in docs/V1.0.0-Smoke-Preview.mp4. Inspected actual frames at 1.1, 3.5 and 5.8s: textured rainy village, visually raised water, readable Hindi 2D timeline. Corrected roof geometry during testing and re-rendered.
- Smoke is silent (no voice or music; encoder may include silent AAC). It is a fictional illustrative animation, not a factual depiction of a real place or physical simulation.
- Full 30-second scene list was validated, not rendered end-to-end. Day/night, snow and other camera options are implemented but not individually rendered in this smoke test. Install was not repeated with a clean dependency download; reused existing local installed versions corresponding to package-lock.json. Render used a sandbox-only network-interface shim not part of production code. Remote GitHub workflow not executed. No publishing performed.
- No character system, real map or narrative TTS/physics engine is claimed. Water is procedural, not physically simulated. Visual quality is an initial low-poly prototype. This is not the final reference quality.

Commands:
```bash
npm run typecheck
npm test
npm run validate
npm run smoke
```
