# V1.3.0 GitHub Actions voice selection
Use GITHUB-VOICE.md as the current guide. Default auto uses online Madhur, then retries a failed voice generation with bundled Kokoro. Use voiceMode on auto stories only. Manual selection takes priority. Earlier local-only guidance below applies to Kokoro. Do not run older direct-push helpers.

# V1.3.0 GitHub upgrade
From a clean clone, unpack the patch over the repository root, including .github. Check changes before committing. Use Git for the bundled model. Push only if publishing is intended.
```sh
git status --short
git add .
git diff --cached --stat
git commit -m "Fix manual and automatic Untold Story renders"
git push origin main
```
On PCs with dependencies installed, run npm run doctor then npm run local or npm run watch:local.
Optional workflow regression test on Linux with Git, Bash and PyYAML installed — python3 tests/workflow.py

# All copy-ready commands (run in extracted root)
## Install/check
```cmd
npm ci
npm run typecheck
npm test
npm run setup:browser
npm run validate -- stories/enhanced-demo.json
npm run validate -- stories/qa-timed-actions.json
```
## Easy wizard and live preview
```cmd
npm run wizard
npm run studio
npm run preview
npm run smoke
```
## Render modes (explicit --override-scenes clears scene overrides for strict mode, not source JSON)
```cmd
npm run render -- stories/enhanced-demo.json --mode=2d --override-scenes --quality=low --preview
npm run render -- stories/enhanced-demo.json --mode=3d --override-scenes --quality=low --preview
npm run render -- stories/enhanced-demo.json --mode=hybrid --quality=medium --smooth-preview
npm run render -- stories/enhanced-demo.json --quality=high
npm run render -- stories/qa-hd.json --quality=high
npm run render -- stories/qa-timed-actions.json --smooth-preview
npm run render -- stories/your-file.json --preview
npm run ambience
```
Default preview halves source resolution and samples every third frame (24→8fps); smooth preview every second frame (24→12fps). Full uses input FPS; low quality halves resolution. Set story.settings.width=1920,height=1080,fps=24/30 for production. Test preview first; high-resolution long render not verified on your PC.
## Old PC limits
PowerShell:
```powershell
$env:RENDER_CONCURRENCY="1"
$env:RENDER_GL="swangle"
npm run preview
```
CMD:
```cmd
set RENDER_CONCURRENCY=1
set RENDER_GL=swangle
npm run preview
```
Optional local Hindi TTS, Windows PowerShell only, if an installed Hindi System.Speech voice exists:
```powershell
powershell -NoProfile -File tools/Make-Hindi-Narration.ps1 -TextFile .\narration.txt -OutputName scene01.wav
```
Then set audio.narration to scene01.wav. For narration-aligned movement see TIMED-ACTION-GUIDE.md.

## V1.2.0 Bhopal episode
```cmd
npm run validate -- stories/bhopal-1984.json
npm run bhopal:draft
npm run bhopal:review
npm run bhopal:full
```
Draft is 640×360/4fps; Review is 1280×720/12fps; Full 1280×720/24fps (not tested full). No voice generation needed; WAVs bundled. Optional regeneration:
```cmd
npm run narration:setup
npm run narration:sample
npm run bhopal:narration
```
Only regenerate if you intend to replace narration/timings. Back up original audio and story first. Use documentary/bhopal-script.json to revise narration. Editor can set industrial view and cue times.


## V1.2.1 mandatory Hindi voice contract (supersedes previous voice instructions)
Use narration.config.json; language hi-IN, engine kokoro-onnx; select hm_omega, hm_psi, hf_alpha or hf_beta. Never fall back to English or legacy eSpeak audio. Generate short natural Devanagari sentences; spell numbers and abbreviations phonetically. Use Node 22/24 and npm run narration:setup; sample first, then npm run bhopal:narration. After each narration change regenerate every cue from actual PCM phrase onset, update durations and regenerate subtitles. For new stories use scripts/native-narration.mjs --text-file FILE --output FILE.wav. Human Hindi pronunciation approval is required before publishing. See NATIVE-HINDI-VOICE.md.

## V1.2.3 — mandatory opening + natural storytelling (takes precedence)
Every newly authored video should have a 2–5 second subject introduction with Hindi narration, title, optional original music bed and configurable animation mode; explicit OFF and legacy compatibility allowed. Use story.intro schema and STORYTELLING-AND-INTRO.md. Generate audio first; reject overflow rather than clip or rush speech. Write natural spoken Hindi in thought groups, use narration.config.json delivery profile and optional per-phrase delivery (speed, pauseAfter, gain), and regenerate action cue offsets after audio changes. Punit approved the 34-second V1.2.3 sample; default narration speed is 1.08 (increased from 1.00). Keep the Hindi voice, phrase-level variations, and pauses; regenerate timing from PCM. Full-documentary regeneration remains to be run. Existing V1.2.1 body/review remain unchanged until full regeneration.

## V1.3.0 — preferred single JSON authoring (takes precedence)
Use autoNarration:true, intro.text, scenes[].narration.lines and optional narration.actions (zero-based lineIndex and duration). No WAV path, manual timestamp or scene duration required. The renderer compiles local Hindi speech at approved speed 1.08 and starts actions only after the narrated line ends. See AUTO-NARRATION-GITHUB.md and the three new stories/bhopal-part-*.json. Old pre-rendered JSON still accepted with its referenced audio files. GitHub workflow automatically triggers for new/modified stories/*.json, generates audio on runner, renders full settings and uploads MP4. No paid API.
