# Untold Story V1.2.2 — QA report
## Current version verification
- Automated Node tests: 42 passed, 0 failed.
- TypeScript: passed.
- Story validation: Bhopal storytelling preview and complete Bhopal story JSON passed.
- Local Hindi neural model: generated intro plus two conversational body scenes; 0 unsupported phonemes reported.
- Render: 1280 × 720, 12 fps (review preset), H.264/AAC, 429 video frames, 35.750 seconds video, 35.797 seconds audio. FFmpeg full audio/video decode completed.
- Opening: 5 seconds / 60 frames; topic narration ~3.34 seconds, fits the configured opening with no clipping. Story begins at 5 seconds.
- Audio measured mean -22.6 dBFS and peak -6.2 dBFS. These are measurements, not subjective voice quality results.
- Visual spot-check: opening title and second scene frame inspected; reference QA frames and test/render logs bundled in docs/storytelling-v1.2.2-qa.
- Fixed initial WebGL context reinitialization issue by memoization; subsequent render succeeded.
- Existing mode validation, scene sync, configuration and prior release documentation preserved.
## Scope and limitations
- The current MP4 is a two-scene storytelling sample for native-speaker approval, not a regenerated full documentary.
- Full-story conversational script and regeneration command are included. Existing full-story body audio and earlier complete video remain unchanged until regeneration. Full V1.2.2 documentary, fresh three-mode renders, Windows installation and interactive editor browser testing were not performed.
- A human listening evaluation is outstanding. The model is Kokoro with Hindi profiles; dynamic prosody is controlled in code, not a model-native emotion embedding.
- Model files, voices, tokenizer and license bundled; no paid API needed. First dependency installation requires internet. CPU runtime on the user's hardware has not been benchmarked.
- Previous release reports are retained under docs/; original releases are not overwritten.
