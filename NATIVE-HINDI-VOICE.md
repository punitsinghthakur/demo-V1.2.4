# V1.3.0 GitHub Actions voice selection
Use GITHUB-VOICE.md as the current guide. Default auto uses online Madhur, then retries a failed voice generation with bundled Kokoro. Use voiceMode on auto stories only. Manual selection takes priority. Earlier local-only guidance below applies to Kokoro. Do not run older direct-push helpers.

# V1.2.1 — Indian Hindi neural narration
Default: Kokoro-82M ONNX quantized (CPU), hm_omega Hindi male, speed 0.96, 24 kHz mono PCM. Hindi voice profiles hm_omega, hm_psi, hf_alpha, hf_beta only. Use narration.config.json to choose. No English voice or eSpeak waveform fallback; fail explicitly when the neural model/requirements are missing.

## PC setup
Install Node 22/24. Run SETUP-WINDOWS.cmd as before, then SETUP-HINDI-VOICE.cmd. Or:
```cmd
npm run narration:setup
npm run narration:sample
npm run bhopal:narration
npm run bhopal:review
```
The first npm install needs package download; model weights and voice profiles are bundled. Neural inference itself runs locally, no paid API or network request. Windows-specific setup is not tested. For a low-end PC keep threads 2 or 1 in narration.config.json. Changing voice/speed requires regenerating timings, then rendering.

## Arbitrary Hindi story
Write narration in natural Devanagari Hindi, not Romanized text. Spell numbers and foreign abbreviations as intended Hindi speech (e.g. एम आई सी), remove unexplained English phrases. One line per semantic action phrase. Keep sentences short. Run:
```cmd
node scripts\native-narration.mjs --text-file your-hindi.txt --output out\your-hindi.wav
```
A timing JSON is created next to the WAV. Copy WAV into public/audio and use measured phrase starts for scene cues. Never guess timing or reuse old cue time when voice changes. Use same Hindi voice throughout a documentary. Human/native listener approval is still required: neural output can mispronounce Hindi names and technical terms; it is not a human recording. For publication, replace with approved human narration if needed and remeasure timing.
## Model and license
Kokoro model: https://huggingface.co/hexgrad/Kokoro-82M (Apache-2.0); model card Hindi voices: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md; ONNX conversion: https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX. The Hindi voice training grade is C per upstream model card; naturalness is not guaranteed. Weights and profiles distributed under Apache-2.0, see models/kokoro/LICENSE-APACHE-2.0.txt. eSpeak WASM is used only as a Hindi phoneme front end, not as an audio synthesizer; dependencies installed separately. No online voice service used in release. The model has no user voice clone.

Actual inference uses onnxruntime-web WASM with local runtime files; native ONNX Runtime was rejected due to an unexpected telemetry request and is not part of this release. eSpeak --ipa produces phonemes only, never audio. No remote voice service. Optional retiming utility uses Python 3 + FFmpeg to preserve prior 720p visuals while recalculating action boundaries and replacing all audio.

The delivered 720p review preserves prior 2D/3D visuals and retimes them piecewise at cue boundaries; it is not a new 3D geometry render. For a direct render use npm run bhopal:review. To reproduce the retimed review with FFmpeg and Python (optional), run python scripts/retime-bhopal-review.py. The final review SRT is Bhopal-Hindi-Subtitles-720p-Review.srt.

## V1.2.3 — mandatory opening + natural storytelling (takes precedence)
Every newly authored video should have a 2–5 second subject introduction with Hindi narration, title, optional original music bed and configurable animation mode; explicit OFF and legacy compatibility allowed. Use story.intro schema and STORYTELLING-AND-INTRO.md. Generate audio first; reject overflow rather than clip or rush speech. Write natural spoken Hindi in thought groups, use narration.config.json delivery profile and optional per-phrase delivery (speed, pauseAfter, gain), and regenerate action cue offsets after audio changes. Punit approved the 34-second V1.2.3 sample; default narration speed is 1.08 (increased from 1.00). Keep the Hindi voice, phrase-level variations, and pauses; regenerate timing from PCM. Full-documentary regeneration remains to be run. Existing V1.2.1 body/review remain unchanged until full regeneration.
