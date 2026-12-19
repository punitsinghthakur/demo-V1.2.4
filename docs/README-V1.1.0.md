# Untold Story V1.1.0 — Multi-mode Animation & Color Engine
Independent documentary animation engine. 19 December 2026 (India). The original V1.0.0 ZIP and other projects are not modified.

## Start on Windows (Node 22/24)
Extract the ZIP. Open PowerShell in the extracted project directory.
```powershell
npm ci
npm run typecheck
npm test
npm run validate -- stories/valley-v1.1.json
npm run preview
```
Remotion downloads Chrome Headless Shell on first render if needed. Keep concurrency at 1 on old computers. No paid API, AI inference service, or account required; dependency/browser download needs internet.

### Easiest animation controller
Open `tools/config-editor.html` directly in your browser. Load `stories/valley-v1.1.json`, pick 2D only, 3D only or Hybrid, choose your color palette/brightness/contrast/saturation and render quality. In Hybrid, choose a mode for each scene or leave Auto. Export the JSON into `stories/`. No server or install required for this editor. Then validate and render the exported filename:
```powershell
npm run validate -- stories/valley-v1.1-configured.json
npm run render -- stories/valley-v1.1-configured.json --preview
```
Or control the same neutral landscape story directly:
```powershell
npm run render -- stories/valley-v1.1.json --mode=2d --preview
npm run render -- stories/valley-v1.1.json --mode=3d --preview
npm run render -- stories/valley-v1.1.json --mode=hybrid --preview
npm run render -- stories/demo-hybrid.json --quality=high
```
`--preview` uses half resolution/every third frame (640×360, 8 fps for 1280×720/24 fps stories). `--smoke` takes the first three scenes at 2 seconds each, then uses the preview settings. Full render uses story FPS and dimensions except that Low renders at half resolution. Medium/high use full resolution; quality also changes forest density and 3D shadow resolution. Use preview on i3/iGPU; no performance guarantee. Render file names include animation mode.

## Strict modes
- **2d**: neutral `landscape` and legacy `world3d` routes to original Canvas 2D artwork, no WebGL scene created. `timeline2d` supported.
- **3d**: terrain, temple, village, trees, water and weather use Three.js; ordinary non-diegetic documentary captions remain 2D text for readability, not 2D story artwork. Timeline scenes rejected.
- **hybrid**: global capability to mix scenes. Neutral landscape defaults to actual 3D world with animated flat water-level explainer; choose scene `animationMode: "2d"`, `"3d"` or `"hybrid"`. A legacy `world3d` defaults to 3D and `timeline2d` defaults to 2D. Hybrid does not yet include 2D animated actors in 3D space.
- Strict modes reject incompatible explicit scene modes rather than silently render wrong content. The editor clears explicit scene modes when exporting strict mode; CLI reports conflicts. Per-scene `config.colors`, `config.environment`, `config.quality`, and `config.seed` are merged with story settings.

## Configuration
`config.json` defines defaults. Put overrides in each story's `config` to avoid changing source. Built-in palettes: auto (weather/time dependent), vibrant, warm, disaster, night. Color adjustment applies to visuals, not documentary caption legibility. Example:
```json
{
  "animationMode": "hybrid",
  "quality": "medium",
  "colors": {
    "palette": "vibrant",
    "saturation": 1.18,
    "brightness": 1,
    "contrast": 1.06,
    "custom": {"sky":"#6AC8EF","grass":"#528B43","water":"#3499AB","roof":["#BF634D","#39829C","#C5A951","#427E63"]}
  },
  "environment":{"shadows":true,"textures":true,"fog":true},
  "seed":291
}
```
Color factors 0.4–2. Custom hex colors optional: sky, horizon, far, mid, grass, leaf, water, stone, roof (exactly four hex colors). Some colors are stylized or lighting-modulated, and far/mid primarily affect 2D. Flood render intentionally uses muddy water. Shadows/textures toggle 3D material features; fog applies in both modes when applicable. Seed controls deterministic scene variation. Global settings can be overridden per scene.

## Story schema
See `stories/valley-v1.1.json`, `demo-2d.json`, `demo-3d.json`, `demo-hybrid.json` (24-second fictional examples), legacy `valley-demo.json` (30-second). 
- meta: title, kind (fictional_demo/documentary), disclaimer, sources [{title,url}], mandatory sources for documentary; these are not verified by the renderer.
- settings: width/height even integers 320–3840 / 240–2160, fps 12–60.
- landscape/world3d: duration 1–60, caption, environment mountain_valley, weather clear/rain/snow, lighting day/overcast/night, camera aerial/orbit/push/pan, flood 0–1, optional animationMode and config. Maximum 200 scenes and 1 hour.
- timeline2d: duration, caption, 2–5 text steps, optional note. Must be rendered 2D.
- Water level interpolates from previous landscape scene. Flood/foam/debris are illustrative, not physical simulation. 2D camera uses pan/scale rather than a physical camera.

## What's not implemented
Character rigs, vehicles, exact geography, real fluid simulation, collisions, lightning, physical cloud simulation, narration/music/SFX, automated evidence verification, full asset catalog, arbitrary camera keyframes/tracking, production-quality realism. Only mountain_valley supported. Actual examples are silent and visibly fictional, not real footage. GitHub workflow retained and not remotely run or published.
See TEST_REPORT.md for measured test status and CHANGELOG.md for release changes. docs/ keeps prior V1.0.0 copy of the original docs and preview.
