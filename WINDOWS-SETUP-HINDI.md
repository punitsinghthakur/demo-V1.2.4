# Untold Story V1.2.4 — Windows PC setup (Hindi/Hinglish)
## 1. Software
- Windows 10/11, Node.js 22/24 (64-bit), VS Code optional, Chrome/browser optional for editor. Node installer: https://nodejs.org/
- Old Intel i3, 8/16 GB RAM, integrated GPU: use Low + Fast Preview, close heavy apps, and keep concurrency 1. No guarantee on particular hardware; software WebGL and browser render can take minutes or longer.
- Initial internet connection required for npm packages and Remotion browser download. Source, fonts, procedural assets, ambience, sample videos all included. node_modules and browser binaries are not included. No paid API or mandatory cloud GPU.
## 2. Extract
Right-click ZIP → Extract All. Prefer short folder e.g. C:\UntoldStory\V1.2.0 (not the ZIP itself). Keep old versions separate.
## 3. One-click first setup
Double-click SETUP-WINDOWS.cmd. It checks Node, installs dependencies, runs typecheck/tests and ensures browser. If Windows warns about a downloaded script, inspect the readable CMD source before running. No administrator or execution-policy weakening required.
Manual equivalent (VS Code terminal/CMD):
```cmd
node -v
npm -v
npm ci
npm run typecheck
npm test
npx remotion browser ensure
```
## 4. Make a video
Double-click RENDER-WINDOWS.cmd. Choose story, global mode, quality and Fast/Smooth/Full render. Files written under out/; existing videos never overwritten.
Or double-click OPEN-SETTINGS.cmd: open a story JSON (stories/enhanced-demo.json is example), choose global 2D/3D/Hybrid, palette, brightness/contrast/saturation, scene assets, ambient sound and cue timing. Export new JSON into stories/ and select it in render wizard. Scene cue times are seconds from that scene's start. For full detail see TIMED-ACTION-GUIDE.md.
## 5. Audio setup
Original synthetic nature/rain/river ambience bundled. For Hindi narration, record your own audio or use an authorized local TTS tool. Copy WAV/MP3/M4A to public/audio/ using English letters, numbers, dashes, underscores in filename; set scene audio.narration or cue.narration. Use either full-scene narration or cue clips, not both. Trim leading silence, measure spoken phrase onset, set cue.at to that timestamp. Use a cue clip starting at the relevant line for best sync. No automatic Hindi word recognition or forced alignment in this release.
Optional Windows PowerShell script tools/Make-Hindi-Narration.ps1 uses an already installed System.Speech Hindi voice (if present); untested on Windows, quality depends on installed voice. If it reports no Hindi voice, use recorded files. Do not substitute another language.
## 6. Troubleshooting
- 'node' not recognized: install Node, open a new terminal.
- Missing package: npm ci, check network/proxy.
- Chrome not found: npx remotion browser ensure.
- GPU error: try software GL default swangle. PowerShell: $env:RENDER_GL="swiftshader"; npm run preview. CMD: set RENDER_GL=swiftshader then npm run preview. This alternative is not guaranteed on every machine.
- Memory: close browser/apps; choose Low and Fast Preview; render short story; keep RENDER_CONCURRENCY=1.
- Invalid story: npm run validate -- stories/your-file.json; correct error before render.
- 3D-only and timeline2d conflict: choose Hybrid or replace timeline with a landscape.
- Audio file not found: ensure exact filename in public/audio and valid JSON.
- Black/odd assets: choose another camera and inspect previews; generic assets are low-poly placeholders and do not have collision/pathfinding.
- No output: inspect console error; do not assume success until MP4 exists.
## 7. Start here files
README.md, COMMANDS.md, TIMED-ACTION-GUIDE.md, HANDOFF_PROMPT.md, COMPACT_AI_STORY_PROMPT.md, CHANGELOG.md, TEST_REPORT.md, previews/.

## V1.2.1 Bhopal documentary
Run npm run bhopal:draft (640×360, 4fps) or npm run bhopal:review (720p, 12fps). Bundled Hindi neural narration is already present; to change voice use SETUP-HINDI-VOICE.cmd and narration.config.json. Regenerate audio and timings via npm run bhopal:narration before rendering. No paid service. Windows performance remains untested.

## V1.2.1 mandatory Hindi voice contract (supersedes previous voice instructions)
Use narration.config.json; language hi-IN, engine kokoro-onnx; select hm_omega, hm_psi, hf_alpha or hf_beta. Never fall back to English or legacy eSpeak audio. Generate short natural Devanagari sentences; spell numbers and abbreviations phonetically. Use Node 22/24 and npm run narration:setup; sample first, then npm run bhopal:narration. After each narration change regenerate every cue from actual PCM phrase onset, update durations and regenerate subtitles. For new stories use scripts/native-narration.mjs --text-file FILE --output FILE.wav. Human Hindi pronunciation approval is required before publishing. See NATIVE-HINDI-VOICE.md.

## V1.2.3 — mandatory opening + natural storytelling (takes precedence)
Every newly authored video should have a 2–5 second subject introduction with Hindi narration, title, optional original music bed and configurable animation mode; explicit OFF and legacy compatibility allowed. Use story.intro schema and STORYTELLING-AND-INTRO.md. Generate audio first; reject overflow rather than clip or rush speech. Write natural spoken Hindi in thought groups, use narration.config.json delivery profile and optional per-phrase delivery (speed, pauseAfter, gain), and regenerate action cue offsets after audio changes. Punit approved the 34-second V1.2.3 sample; default narration speed is 1.08 (increased from 1.00). Keep the Hindi voice, phrase-level variations, and pauses; regenerate timing from PCM. Full-documentary regeneration remains to be run. Existing V1.2.1 body/review remain unchanged until full regeneration.

## V1.2.4 — preferred single JSON authoring (takes precedence)
Use autoNarration:true, intro.text, scenes[].narration.lines and optional narration.actions (zero-based lineIndex and duration). No WAV path, manual timestamp or scene duration required. The renderer compiles local Hindi speech at approved speed 1.08 and starts actions only after the narrated line ends. See AUTO-NARRATION-GITHUB.md and the three new stories/bhopal-part-*.json. Old pre-rendered JSON still accepted with its referenced audio files. GitHub workflow automatically triggers for new/modified stories/*.json, generates audio on runner, renders full settings and uploads MP4. No paid API.
