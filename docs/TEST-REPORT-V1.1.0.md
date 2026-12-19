# Untold Story V1.1.0 — QA
Date: 19 December 2026 IST. Tests run locally on the ChatGPT execution environment, Linux, Node 24.24.0, software GL. Original project ZIP was materialized and extracted into a separate directory; the original archive was not written to. No GitHub push or paid APIs.

## Automated checks
- `npm ci`: installed 278 packages successfully; npm warned esbuild and msedge-tts install scripts not approved. Bundler and renderer nevertheless ran successfully. Chrome Headless Shell downloaded successfully.
- `npm run typecheck`: pass (final source).
- `npm test`: 16/16 pass (six legacy plus ten new mode/config cases, including strict mode conflicts, timeline guard, custom color validation/merging).
- `npm run validate`: all six included stories passed, including legacy 30-second JSON.
- Offline editor tested through Playwright with real downloaded Chromium: file import, strict 2D mode, warm palette, JSON export, exported file validation, and incompatible 3D/timeline export guard passed. Retest confirmed custom color preservation and clearing explicit scene modes under strict export; exported custom story validated.

## Actual renders
All three 24-second fictional samples rendered as H.264 MP4, 640×360, 8 fps, 192 video frames each; duration ~24.043 seconds including encoder audio/container padding. No spoken voice or soundtrack (AAC stream may be silent).
- 2D only: Canvas landscape, varied palettes, animated river/wood, rain and night.
- 3D only: actual Three.js world, textured temple/houses, colored roofs, trees, weather, flood and night lighting.
- Hybrid: first scene Canvas 2D, second 3D only, third/fourth Three.js with animated flat water-level overlay.
- Additional 2-second QA sample (qa-custom.json): 320×180, 4 fps, actual 2D and 3D frames, custom purple sky/green grass, warm roof palette, low quality, snow and pan, 3D shadows/textures disabled, fog disabled. Inspected frames at 0.5/1.5 seconds.
- Inspect each 24-second sample at 2/8/14/21 seconds for composition, readability and expected mode/weather. Contact sheets included under docs/. 2D initial render had a visible sharp fog band; gradient softened and final render re-run.
- Remotion originally failed with `uv_interface_addresses returned Unknown system error 1` due to sandbox network-interface enumeration. A temporary Node preload exposed loopback only when that OS API threw, allowing local software rendering. This sandbox-only shim is **not** included in production project or required on normal systems.
- Samples are procedural and stylized, not photorealistic or matched to the reference. 3D day scene is greener and roof colors richer; overcast/night intentionally darker. 2D illustration remains simplified. Water is a visual approximation; actual currents, submerged geometry, destruction and collisions are not modeled. Hybrid currently mixes 2D illustration with 3D scenes/flat data overlay, not animated character compositing.

## Untested/remaining
- High-resolution full-quality renders (720p/1080p, 24/30 FPS), high quality profile visual output, low-end Windows/iGPU performance, long videos, GitHub Actions remote workflow, every custom color/scene override combination, custom portrait aspect ratios, every legacy timeline frame under V1.1, and production audio/voice. No claim they have been tested.
- No real event research, no paid API, no publication. Characters, vehicles, advanced physics, accurate geospatial map and narration remain future work. User visual approval required before research/real episodes.
