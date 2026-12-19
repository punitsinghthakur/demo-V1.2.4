# Untold Story V1.2.0 — Industrial Disaster Engine / Bhopal 1984
Independent, versioned source release based on V1.1.1. Earlier releases remain separate. This is the first researched episode, not exact historical footage or a physically accurate gas simulation.
## Start here
- WINDOWS-SETUP-HINDI.md, COMMANDS.md, TIMED-ACTION-GUIDE.md: inherited setup and editing instructions, with V1.2.0 additions.
- SETUP-WINDOWS.cmd → install Node dependencies and test; OPEN-SETTINGS.cmd → offline story editor; RENDER-WINDOWS.cmd → interactive story chooser.
- stories/bhopal-1984.json: complete 17-scene hybrid episode, 16 original synthetic Hindi audio clips + source slate.
- documentary/: original Hindi script, measured timing, source dossier, draft subtitles. Source slate shown in video.
- previews/: earlier V1.1.0/V1.1.1 samples plus this release's new video preview(s) where included.
- TEST_REPORT.md, CHANGELOG.md; prompts/ and current root handoff/compact prompt.
## Quick start
Install Node 22/24, extract ZIP, run:
```cmd
npm ci
npm run typecheck
npm test
npm run bhopal:draft
```
Initial network required for packages and Chrome. No paid API needed; all Bhopal speech files already included. The package does not contain node_modules or browser binaries. The default full draft uses 640×360 and 4fps with original audio. 
```cmd
npm run bhopal:review
npm run bhopal:full
```
Review uses 1280×720 and 12fps. Full uses 1280×720 at 24fps from story JSON (long full production render not verified). Slow/old computers should use the draft first; do not promise consistent iGPU performance. Keep old releases separately.
## Industrial engine
Generic city, factory, hospital, memorial views in both Canvas 2D and Three.js 3D. Set type landscape, environment industrial_city, industrialView city/factory/hospital/memorial, weather clear, lighting day/night/overcast, camera pan, flood 0. Industrial assets supports people; generic ambulance shown in hospital mode; no detailed plant equipment or geographically accurate trajectories. Info cards (heading, stat, detail, items) shown in 2D/hybrid; strict 3D omits flat cards except required captions. Source card uses timeline2d (so entire episode cannot be rendered strict 3D without replacing the source slate). Source labels, generic original illustrations, procedural textures, camera and timed symbolic haze. Mountain valley original scenes/assets work as before.
## Action synchronization
Scene-local audio and cue times are generated from actual synthesized segments, not guessed whole-scene durations. gas_visual is a symbolic haze reveal (not real gas dynamics), people_walk gates explicit movement, ambulance_move operates in hospital view; existing mountain cues unaffected. Cue starts at measured phrase segment boundary, frame-sampled. Subtitle timing inside each phrase is proportional approximation; check before publication. Do not add operational plant details, harmful chemical recipes, exact dispersal model, fabricated survivor testimony or sensationalized injuries.
## Optional local narration regeneration
Already bundled; only if replacing/regenerating audio:
```cmd
npm install --no-save --package-lock=false espeak-ng@1.0.2
npm run bhopal:narration
```
eSpeak NG wasm generate locally, no network inference and no mandatory paid API. It makes a robotic Hindi voice, not natural speech; do replace with your own human/native TTS recordings for production and remeasure cues. eSpeak NG is GPL-3.0-or-later; optional dependency fetched separately from npm, its binary not included here. See package repository https://github.com/ianmarmour/espeak-ng.js and license. 
## Important limitations
Visuals remain low-poly illustrative, not exact real factory, city or hospital. Narration is synthetic Hindi and may have unnatural pronunciation and rhythm. Source-backed historical claims only; no survivor voices. A long render was verified at draft/review settings as documented in QA; other environments and full 24fps Windows production render untested. No GitHub publication.
