# Untold Story V1.2.4 — Industrial Disaster Engine / Bhopal 1984
Independent, versioned source release based on V1.1.1. Earlier releases remain separate. This is the first researched episode, not exact historical footage or a physically accurate gas simulation.
## Start here
- WINDOWS-SETUP-HINDI.md, COMMANDS.md, TIMED-ACTION-GUIDE.md: inherited setup and editing instructions, with V1.2.0 additions.
- SETUP-WINDOWS.cmd → install Node dependencies and test; OPEN-SETTINGS.cmd → offline story editor; RENDER-WINDOWS.cmd → interactive story chooser.
- stories/bhopal-1984.json: complete 17-scene hybrid episode, 16 Hindi neural narration clips + source slate.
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
## Local narration regeneration
See NATIVE-HINDI-VOICE.md for the current neural narration workflow. Never use legacy eSpeak audio for a new Hindi story.
## Important limitations
Visuals remain low-poly illustrative, not exact real factory, city or hospital. Narration uses neural Hindi speech that still needs human review for natural pronunciation and rhythm. Source-backed historical claims only; no survivor voices. A long render was verified at draft/review settings as documented in QA; other environments and full 24fps Windows production render untested. No GitHub publication.

## V1.2.1 — native Hindi neural voice upgrade (replaces old synthesis)
See NATIVE-HINDI-VOICE.md. Default is Kokoro Hindi male voice, with 4 selectable Hindi profiles and speed. The previous eSpeak WAVs/story and V1.2.0 preview are kept for comparison only. The current generator uses bundled Kokoro neural audio, never eSpeak waveform or English fallback. Rebuilt timestamps and subtitles. Run npm run narration:setup then npm run narration:sample, npm run bhopal:narration, npm run bhopal:review. Initial npm installation required; offline synthesis. Native human review is still required.

## V1.2.3 — mandatory opening + natural storytelling (takes precedence)
Every newly authored video should have a 2–5 second subject introduction with Hindi narration, title, optional original music bed and configurable animation mode; explicit OFF and legacy compatibility allowed. Use story.intro schema and STORYTELLING-AND-INTRO.md. Generate audio first; reject overflow rather than clip or rush speech. Write natural spoken Hindi in thought groups, use narration.config.json delivery profile and optional per-phrase delivery (speed, pauseAfter, gain), and regenerate action cue offsets after audio changes. Punit approved the 34-second V1.2.3 sample; default narration speed is 1.08 (increased from 1.00). Keep the Hindi voice, phrase-level variations, and pauses; regenerate timing from PCM. Full-documentary regeneration remains to be run. Existing V1.2.1 body/review remain unchanged until full regeneration.

## V1.2.4 — preferred single JSON authoring (takes precedence)
Use autoNarration:true, intro.text, scenes[].narration.lines and optional narration.actions (zero-based lineIndex and duration). No WAV path, manual timestamp or scene duration required. The renderer compiles local Hindi speech at approved speed 1.08 and starts actions only after the narrated line ends. See AUTO-NARRATION-GITHUB.md and the three new stories/bhopal-part-*.json. Old pre-rendered JSON still accepted with its referenced audio files. GitHub workflow automatically triggers for new/modified stories/*.json, generates audio on runner, renders full settings and uploads MP4. No paid API.
