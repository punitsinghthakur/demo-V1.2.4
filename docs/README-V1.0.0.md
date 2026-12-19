# Untold Story V1.0.0 — independent documentary animation starter

Date: 19 December 2026 (India). This is a NEW project, not an update to Horror Video Generator or AI Video Studio. The original artwork, source and version history of those projects are untouched.

## Implemented in V1.0

- JSON story schema and fail-fast validation (including source references for documentaries).
- True Three.js perspective 3D with deterministic terrain, procedural ground/stone/roof textures, fictional mountain village, temple, houses and rocks, day/overcast/night lighting, rain/snow particles, aerial/orbit/push cameras.
- Illustrative growing/waving water mesh (not a physical fluid simulation or geographically accurate reconstruction).
- 2D timeline scene, Hindi captions, explicit reconstruction/fictional labels, 16:9 by default; custom even resolution supported.
- Remotion MP4 output at the story's FPS and resolution. Preview modes lower resolution/FPS.
- GitHub Actions manual-render workflow, pending remote verification.
- No external graphics, AI or voice API required by the implemented renderer. Dependency installation and GitHub runner require network. Font is packaged under its license.

## Not yet implemented

A full character rig and crowds, detailed real-world maps, exact historical assets, collision/destruction, true fluid dynamics, reliable native Hindi narration, audio/subtitle alignment, citation discovery or automatic fact verification. Source URLs are validated structurally, not fact-checked. No production-ready claim; use the handoff prompt to continue.

## Run

Node 22 or 24, npm, browser dependencies and enough free disk/RAM are needed. On Windows use PowerShell or CMD. Remotion may download a headless browser on first use.

```bash
npm ci
npm run typecheck
npm test
npm run validate
npm run studio
npm run smoke
npm run preview
npm run render -- stories/valley-demo.json
```

Default demo: 30 seconds in 1280x720 at 24fps, fictional. The smoke command renders a 6-second excerpt (640x360, 8fps). It intentionally has no speech or soundtrack. Use the full command for full demo output. Copy a story file and change only supported scene fields; test with `npm run validate -- stories/my-story.json` before rendering.

On constrained hardware start with preview, and limit concurrency. Environment variables: RENDER_GL (default swiftshader), RENDER_CONCURRENCY (default 2). On Linux alternative `RENDER_GL=swangle npm run smoke`. On Windows `$env:RENDER_GL="swangle"; npm run smoke` is PowerShell syntax.

## Architecture
- `stories/` — complete story JSON input.
- `src/types.ts` — renderer input types, `src/root.tsx` — Remotion timeline/sequence layout, `src/world.ts` — procedural 3D environment, lighting, camera, water, textures and weather.
- `scripts/validate.mjs` — input validation; `scripts/render.mjs` — render pipeline.
- `tests/` — automated regression tests.
- `.github/workflows/render.yml` — manually triggered GitHub Actions workflow; renders and uploads artifacts.
- `public/fonts/` — packaged Noto Devanagari Bold font plus matching license.
- `HANDOFF_PROMPT.md` — copy/paste into a new AI chat, upload this ZIP, and continue from the current code.

## Version roadmap (planned, not implemented)
- V1.1: modular asset catalog, better PBR-style materials and terrain; authoring prompt/schema, improved water/clouds and camera.
- V1.2: 2D/3D actors, vehicles, infrastructure, geographic maps and timelines.
- V1.3: native Hindi narration, audio and timed subtitles, source/evidence metadata.
- V1.4: robust scripted physics/destruction, configurable cinematography, multi-episode GitHub automation and QA.
- V2.0: stable production release after actual render quality checks. The exact next-version scope is decided with the user.

For real events verify each meaningful factual claim from trustworthy sources; mark uncertain details and avoid fabricated quotes, exact unsupported details or misleading realistic reconstructions. Mythology/folklore should be separately labeled. The fictional demo makes no historical claim.
