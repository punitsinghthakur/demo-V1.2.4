# V1.2.3 — conversational Hindi storytelling and 2–5s topic intro

## Quick start
The 92 MB Kokoro Hindi neural model, tokenizer, four speaker profiles and license are bundled in models/kokoro. No additional voice download is required for this upgrade. The default speed is 1.08, approved by Punit after listening to the new preview. npm ci installs the local runtime; no paid service. Voice perception needs native-speaker review; this release does not claim human voice quality.

1. SETUP-WINDOWS.cmd (or npm ci, npm test, npm run typecheck).
2. npm run narration:setup
3. npm run storytelling:sample — rebuild the 34-second two-scene sample with intro speech.
4. npm run storytelling:preview — render its 720p MP4.
5. Approved speed: 1.08. To regenerate the full documentary: npm run bhopal:narration (generates every rewritten scene, can take a long time on CPU), npm run bhopal:review.

The complete earlier V1.2.1 video stays bundled and unchanged. In this release the full story JSON contains the tested intro and existing V1.2.1 body audio until the full regeneration command is run. The new conversational script is documentary/bhopal-storytelling-script.json. Do not publish the full story as a regenerated storytelling edition before running these commands and reviewing it. The delivered new video is the sample, not a fresh 7-minute render.

## Introduction
`story.intro` fields:
- enabled: true/false; omitted means disabled for legacy compatibility.
- duration: 2–5 seconds; title; style (historical, suspense, emotional, informative); narration (engine-generated local WAV filename); titleAnimation; music; mode (inherit, 2d, 3d, hybrid).
- On first render the opening reuses the appropriate landscape as a non-event backdrop, with an optional title motion and original synthesized music bed. The first body scene starts after the opening. Scene-local cues do not shift; global timestamps add the opening duration. Strict global mode rejects conflicting intro modes.
- The WAV must fit entirely in the configured duration. Invalid duration or missing audio generates an error; it never cuts words off.
- Use OPEN-SETTINGS.cmd to edit intro controls. Generate the WAV first, then input its filename, or use:
```cmd
npm run intro:generate -- --story stories/your-story.json --text-file your-intro.txt --duration 5 --style historical
```
This creates a distinct -with-intro.json and a WAV. Write a short informative Hindi line (not a whole scene). Do not claim a historical disaster is a suspense spectacle. For a 2-second intro use fewer words. Older JSON remains valid; every newly authored story should include an enabled intro unless explicitly disabled.

## Natural delivery
narration.config.json: voice, speed, delivery (historical/suspense/emotional/informative). Four Hindi voices from the existing local model. These profiles govern speed and pauses, not a model-native emotion embedding. `scripts/native-narration.mjs` uses coherent thought groups, preserves internal punctuation, applies phrase-dependent speed, short pauses, subtle gain emphasis and regenerated exact PCM timings. No English or robotic fallback. Pronunciation is still neural synthetic; it can sound read rather than human.

Optional `delivery` array in each script scene has one array of phrases per `lines` element. Each phrase has text, speed (0.82–1.15 multiplier), pauseAfter (0–0.9 seconds), gain (0.85–1.12). Combined words must equal the corresponding line. One line per semantic action cue. Do not split every word; avoid excessive pauses and unnecessary melodrama. Use conversational Hindi, spell abbreviations/numbers in Devanagari. Regenerate scene duration and cue offsets from actual PCM. A 24fps SRT must be regenerated for a 12fps review because per-scene rounding differs. Use real recordings if the voice is not approved.

## Model choice
Kept the existing Kokoro Hindi profiles; the identified issue is prosodic delivery rather than missing language support. No additional heavyweight model was fetched since a subjective comparison was not possible and CPU performance is a concern. Model weights already included for offline inference. See models/kokoro/README.md and license.
