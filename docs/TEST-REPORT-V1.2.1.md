# V1.2.1 Native Hindi QA
- Independent copy of V1.2.0. Previous ZIP and project untouched.
- 35/35 Node tests passed (30 inherited and 5 new native voice config, validation, WAV). TypeScript passed.
- Kokoro 82M quantized ONNX model and four Hindi speaker profiles verified; actual male/female sample speech created, WAV then MP3 audio. Default hm_omega chosen without subjective listening ranking.
- Runtime blocker: native ONNX inference attempted unauthorized telemetry request; blocked. It was removed from the release. Actual local ONNX WebAssembly and eSpeak phonemization-only WASM test succeeded, inference model loaded from disk. No paid API. eSpeak audible fallback forbidden.
- The opening scene video is real 26.037s 720p, with new neural audio and retimed prior visual frames.
- The model supports Hindi; subjective human pronunciation/native-accent verification is still required. Upstream voice grade C. Audio cannot be heard by this model; automated test verifies synthesis and PCM, not human naturalness. No guarantee that technical names sound native.
- Windows and old i3/iGPU runtime not tested. No fresh npm ci in the test environment; package lock resolved and pinned; WASM modules used from separately installed exact versions for testing.
## Completed full synthesis and timing
- All 16 narration clips and 63 sentences generated using the WASM path, 24 kHz mono PCM, hm_omega, speed 0.96. No unsupported phoneme tokens observed. Story schema validation passed. The screenplay is unchanged; 17 scenes.
- The longer natural pace exceeded old 7-minute test cap, so its test was explicitly updated to allow 5–8 minutes (not speeding speech to fit); final 35/35 tests and typecheck passed.
- Timing from actual generated PCM phrase boundaries, source scene durations computed at 24 fps; review uses frame-rounded 12 fps scene starts. Updated source SRT and separate 720p review SRT provided.
- Review uses existing V1.2.0 visuals retimed at each scene and action boundary, not a fresh full 3D render. Original soundtrack fully replaced. FFmpeg join script reconstructs uniform 12 fps frame clock from local raw decoded segment frames (ignore MP4 edit lists). Any new visual changes should use direct render command.
## Final MP4 verified
- H.264 1280×720, constant 12 fps, 5325 frames. AAC; both streams and container exactly 443.750 seconds. File size 20,757,214 bytes. All frames and audio decoded successfully.
- FFmpeg audio mean -18.2 dBFS, peak -1.9 dBFS. Source WAV lengths and all five scheduled cue starts validate; sampled pre/post cue frames show the relevant caption/action transition. See docs/native-review-checks.txt and docs/native-review-cue-frames/. Ambulance framing remains partly obscured as in the inherited review.
- 24 fps long direct 3D render not repeated, Windows runtime untested. Human accent/listening assessment is still required.
