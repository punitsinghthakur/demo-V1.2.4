# Untold Story V1.1.1 QA — 19 December 2026 IST
## Scope
Independent copy of verified V1.1.0 release ZIP; V1.0.0 and V1.1.0 unchanged. Used previously installed locked Node dependencies and downloaded headless Chrome (no change to dependency versions; no clean npm ci in this turn). Node 24 Linux, software GL. No paid API or GitHub publish.
## Automated and UI tests
- Final TypeScript: passed. Final unit tests: 26/26 passed (16 inherited + 6 asset/audio + 4 timing).
- Validated all nine bundled stories; exported browser editor example also validated.
- Actual Playwright test: import timed-action story, add/remove cue, change start time, export, parse exported JSON and validate.
- Interactive wizard tested with story selection and rejection of 3D-only on timeline story. Direct renderer commands tested through actual preview and HD export. Windows CMD and PowerShell setup helper not run on Linux; installed Hindi voice not verified.
## Actual rendered videos (all bundled as previews/)
- V1.1.0 old 2D, 3D, Hybrid: three 24-second silent previews, 640×360, 8fps; unchanged prior outputs, labeled version.
- V1.1.1 Enhanced: 16.043s, 640×360, 8fps, 128 H.264 frames. Actual 2D, 3D and hybrid shots; inspected frames at 1/5/9/13 sec. Original procedural people, car, train, helicopter demonstrated, terrain gradients/road/water and rain/night; some vehicle framing is imperfect, especially at far-edge positions. Ambient soundtrack measured non-silent (mean -24.8 dBFS, max -11.8 dBFS). No Hindi voiceover.
- V1.1.1 Full HD technical test: 2.048s, 1920×1080, 12fps, 24 H.264 frames, high quality, actual 2D and 3D, audio included. Not a 24/30fps long-video or low-end Windows benchmark.
- V1.1.1 Timed action sync: 8.043s, 640×360, 12fps, 96 H.264 frames. Two 4-second scenes (true 2D and 3D). Local action cue at 2s in each scene. Visually inspected 1.5/2.1/3.3 and 5.5/6.1/7.3s: person holds on ledge before onset and falls only afterward; corresponding caption changes at cue. Synthetic 0.3s marker sound, not voice; FFmpeg silence detection indicates first sound onsets 2.043 and 6.043 seconds (approximately 43ms encoded offset, under one 12fps frame). Real speech timing requires actual recorded/trimmed clips or manually measured speech timestamps; no auto forced alignment. No injury shown.
- All six previews successfully decoded end-to-end with FFmpeg; source contact sheets included.
- V1.1.1 main/HD samples rendered before adding final cue-only scheduler; their JSONs do not contain cues and fallback preserves prior rendering behavior. Sync sample was rendered with cue scheduler. Final code typechecked and tested.
## Blockers, limitations and not tested
Remotion needed the same temporary local environment network-interface enumeration workaround from V1.1.0 (uv_interface_addresses error) in this sandbox. It is not bundled because ordinary Windows/Linux should not need it.
Only simple animation prototypes: not exact reference realism, advanced collisions, realistic fluid sim, accurate infrastructure or complete character rig. 3D paths follow approximate terrain and limited camera composition; 2D assets layered in simple scene. User's referenced original video is not available in this turn; used visual description from handoff. Action cues do not recognize spoken words automatically, and cue sync marker is not actual Hindi speech. No full HD long render, 30fps benchmark, old-PC Windows runtime, Windows voice helper, or remote GitHub Actions verified. No genuine documentary research/production.
