# Untold Story V1.2.3 — QA report
- Default voice speed changed from 1.00 to 1.08; all other narration settings unchanged.
- Punit listened to the new preview and approved the pace.
- 42 automated tests passed, TypeScript check passed, preview story validated.
- Local Hindi synthesis regenerated all three preview clips, zero unsupported phonemes.
- 5-second topic intro; intro speech ~3.008 seconds. Two body scene durations ~15.958 and 13.083 seconds.
- Actual MP4: 1280x720, 12 fps, H.264/AAC, 409 frames, video 34.083 seconds, audio 34.133 seconds. Full FFmpeg decode passed.
- Logs and timing JSON included. Previous V1.2.2 QA preserved under docs/.
- Full-story new body narration and video not regenerated here. Earlier full video and source retained; use npm run bhopal:narration then npm run bhopal:review to produce the complete new version.
- Windows installation, editor interactive browser testing, new all-mode rendering and performance on user's PC not tested in this release. No paid API or GitHub publishing.
