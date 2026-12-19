# Untold Story V1.1.1 — All-in-One Enhanced Animation & Sync Engine
Independent documentary animation project. Prior V1.0.0 and V1.1.0 releases remain separate and unchanged.
## Start here
- WINDOWS-SETUP-HINDI.md — complete setup and troubleshooting for Windows PC.
- COMMANDS.md — all copy-ready commands.
- TIMED-ACTION-GUIDE.md — narration-to-action cue workflow, JSON example.
- SETUP-WINDOWS.cmd → first setup; OPEN-SETTINGS.cmd → browser-based story editor; RENDER-WINDOWS.cmd → interactive render wizard.
- previews/ → three V1.1.0 previews and three new V1.1.1 previews; docs/ → contact sheets and historical reports.
- prompts/ → previous and current handoff/compact prompts, reference quality and scene authoring prompts. Root HANDOFF_PROMPT.md and COMPACT_AI_STORY_PROMPT.md are current.
- TEST_REPORT.md and CHANGELOG.md → actual checks and release history.
## Quick setup
```cmd
npm ci
npm run typecheck
npm test
npx remotion browser ensure
npm run wizard
```
Node 22/24 recommended. First installation requires internet; rendering is local, no mandatory paid API. ZIP doesn't include node_modules or Chrome binaries. Use low quality and preview on old i3/iGPU; actual Windows performance untested.
## Flexible mode and quality
Choose strict 2d, strict 3d, or hybrid. Neutral landscape works in all modes. 3d rejects timeline2d; Hybrid can mix scene modes and overlay flat water indicator. Strict modes normally reject conflicting scene override; CLI --override-scenes explicitly clears those overrides only in render copy. Captions remain flat readable Hindi in both modes. 
```cmd
npm run render -- stories/enhanced-demo.json --mode=2d --override-scenes --quality=low --preview
npm run render -- stories/enhanced-demo.json --mode=3d --override-scenes --preview
npm run render -- stories/enhanced-demo.json --mode=hybrid --smooth-preview
```
Fast preview half resolution, every third frame; smooth preview half resolution every second frame. Full uses input FPS and resolution, except low quality halves resolution. Existing MP4 names are not overwritten. Outputs in out/.
## Central configuration
See config.json, story.config and optional per-scene config. Keys animationMode, quality low/medium/high, colors:{palette:"auto"|"vibrant"|"warm"|"disaster"|"night",saturation,brightness,contrast,custom?}, environment:{shadows,textures,fog}, seed. Color factors 0.4–2; optional hex overrides sky,horizon,far,mid,grass,leaf,water,stone,roof (four hex strings). Full schema in COMPACT_AI_STORY_PROMPT.md.
## Current visual engine
Original stylized Canvas 2D and Three.js mountains, temple, houses, vegetation, river, foam, rain/snow, light/shadows, day/night, four camera modes. New optional assets people/car/train/helicopter in both 2D and 3D; simple movement, no collisions or detailed rig. Improved gradients, terrain color and water tint. Only mountain_valley supported. 
## Audio and timed action
Bundled synthetic nature/rain/river ambience; local WAV/MP3/M4A narration file from public/audio. Optional Windows Hindi System.Speech voice helper requires already installed Hindi voice (not Windows-tested). Scene.cues lets actions hold until narration timestamp, trigger at scene-local seconds, animate for duration, and hold final state. Actions person_fall, people_walk, car_move, train_move, helicopter_move, flood_rise. Caption changes with cue and persists. Use measured actual speech timestamps or cue-local trimmed recordings. No auto TTS/forced alignment/lip sync; QA audio marker is synthetic tone, not Hindi speech. See timing guide. 
## Current limitations
Still simplified low-poly/faceted 2D/3D, not reference-quality realism. Road/train/asset framing and interactions can be imperfect; no geographic maps, collision, advanced fluid or terrain physics, natural speech synthesis, motion capture, high-resolution long-video benchmark or remote workflow test. Short full-HD test only. Real event research requires source verification and approval; samples fictional. No GitHub publishing.
