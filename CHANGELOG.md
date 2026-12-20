# V1.3.0
GitHub manual, story and global voice controls. Integrated the Sanatan Saar Python Edge helper with word timing, FFmpeg conversion, silence trimming and whole-story Kokoro fallback. See GITHUB-VOICE.md.

# V1.2.5
- Restored the full manual and push workflow. Handle root commits, dotted names and multi-commit changes. Added all-bhopal and a temporary Git regression suite.
- Removed the unused Edge speech dependency. Verify bundled Hindi voices and local browser. Write each scene WAV separately.
- Fixed strict intro overrides, draft timing, wizard validation and dotted output names. Added Windows backup and optional local watcher.

# V1.2.4 — JSON-only automatic narration and GitHub rendering
- New autoNarration source schema with intro text, scene narration and semantic action lines.
- Local neural compiler generates WAVs, measures duration and schedules post-line actions, emits prepared JSON/SRT/timing.
- Render automatically compiles new input; legacy JSON unchanged. Auto push workflow with multi-story detection and manual dispatch.
- Three Bhopal input JSONs embedded, no audio files to upload per new auto story. 52 tests and actual short JSON-to-MP4 local smoke passed. Remote GitHub runs not yet tested.

# V1.2.3 — approved narration pace
- Set default Hindi voice speed to 1.08 (from 1.00), preserving voice, phrase pacing and pauses.
- Regenerated intro and two body scenes and rendered 34-second 720p preview. Punit approved the new pace.
- Updated handoff, setup and commands; older releases preserved. Full Bhopal body narration and video not regenerated in this release.

# V1.2.2 — Storytelling & intro
- Reusable 2–5 second topic intro, mode, title animation, local WAV validation, optional generated original pad.
- Hindi conversational rewrite, delivery profiles, phrase-level pacing/pause/emphasis, source-aligned timing.
- Model already bundled, no paid voice API. Sample approval release, not complete new Bhopal body.

- Replaced robotic waveform synthesis by Kokoro Indian Hindi neural waveform; four Hindi profiles, local CPU.
- Added strict Hindi validation, no fallback, configurable speed/pause/threads.
- Rebuilt narration, phrase timing, subtitles, source story; old release preserved.
- Included offline weights, model license, setup docs and sample.

# Untold Story changelog
## V1.1.0 — 2026-12-19
- Extend original Remotion/Three.js project without changing V1.0.0 archive.
- Add global strict 2D/3D/Hybrid mode resolver, neutral landscape scene and scene overrides; reject contradictory modes.
- Add Canvas 2D illustrated environment with procedural mountains, temple, houses, trees, animated river, debris, rain/snow, day/night colors and camera movement.
- Add hybrid 3D background plus animated 2D water indicator; mix scene modes.
- Add five palette choices, numeric color grading, optional hex overrides, deterministic seed, configurable 3D shadows/textures/fog and quality.
- Improve 3D forest via instancing, house details, colorful terrain and roofs, moving foam/debris, pan camera.
- Add offline browser-based story settings editor with JSON import/export.
- Add 24-second example stories, CLI flags, tests and updated prompts.
- Keep legacy demo compatible in default hybrid mode. No external paid API or publishing.
## V1.0.0
Original independent starter with procedural village, terrain, weather, 3D water, timeline and silent smoke preview.

## V1.1.1 — 2026-12-19
- All-in-one distribution with Windows setup, command reference, interactive render wizard, offline settings editor with assets/audio/timed cue controls, all previews and prompts.
- Original procedural people (walking/fall), car, train, helicopter in 2D and 3D. Improved stylized terrain, water color gradients and road/rail detail.
- Optional local scene narration and cue clips, generated nature/rain/river ambience. No paid API.
- Frame-driven cue scheduler, validation, sample sync scene and encoded audio marker verification. Note: measured speech timing supplied by user, not automatic alignment.
- Smooth preview, full-HD short test, duplicate output protection and strict-mode scene override flag.

## V1.2.0 — 2026-12-19
- Independent industrial disaster engine: original city/factory/hospital/memorial environments in strict 2D and strict 3D, hybrid info cards and chapter labels.
- Scene-local gas_visual and ambulance_move cues, additional industrial validation and offline editor view controls; gas imagery explicitly symbolic.
- First historical documentary: Bhopal 1984, sourced original Hindi script, sixteen locally synthesized speech clips and source slate, measured cue times, draft subtitles and research dossier.
- New documentary draft/review/full command presets, optional local eSpeak NG generation, actual narrated MP4 output.
- Legacy base versions preserved; no paid API or GitHub publication.
