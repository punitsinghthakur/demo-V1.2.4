# Untold Story V1.2.0 QA — 19 December 2026 IST

## Scope
- V1.2.0 is an independent copy of the verified V1.1.1 all-in-one archive. Prior releases and unrelated projects remain unchanged.
- The episode is a researched, original Hindi documentary reconstruction (17 scenes: 16 narration scenes plus source slate); it is not actual footage or a verified geospatial/engineering simulation.
- Executed on Linux with Node 24, software GL and previously installed locked dependencies/headless Chrome. No paid API, GitHub publish or clean npm ci during this upgrade.

## Automated checks (final source)
- TypeScript: passed.
- Node test runner: 30/30 passed, including inherited mode, palette, actor, environment and cue tests, and added industrial-view validation, timing, invalid input and source metadata cases.
- Playwright: imported episode into local settings UI, edited industrial view, exported valid JSON. No external account used.
- V1.1.1 QA retained at docs/TEST-REPORT-V1.1.1.md; the six archived old sample videos are unchanged, not claimed as V1.2.0 re-renders.

## Research and narration
- Source dossier maps script scenes to Department of Chemicals and Petrochemicals, ICMR and a Supreme Court judgment. Figures qualify early deaths and estimated affected population. No invented survivor testimony.
- 16 WAV files generated locally using eSpeak NG Hindi; each is bundled. Audio has synthetic/robotic delivery and potential pronunciation errors. Cue timings derived from actual generated phrase segments plus measured onset, not automatic word recognition. Embedded captions are scene labels; a separate draft SRT uses approximate intra-phrase subdivision. Review it before publication.
- The original low-resolution draft, 640×360/4 fps, 413.5s, was rendered end-to-end with narration and visually sampled across all 17 scenes. Audio measured non-silent (original render mean -22.4 dBFS, peak -3.9 dBFS). Draft is an earlier appearance, before improved factory/hospital framing and scene information cards. The compressed draft is bundled for low-end review.
- Draft gas cue before/after checked visually; the prior V1.1.1 two-mode ledge action sync preview is also included. Exact spoken-word/phoneme alignment is not claimed; manually adjust timestamps after changing narration.

## Completed 720p review render (final source)
- File: previews/Bhopal-Gas-Tragedy-1984-Documentary.mp4. FFprobe measured H.264 1280×720, 12 fps, 4961 frames; video 413.416667s; AAC audio / container 413.461333s; 50,075,777 bytes.
- FFmpeg decoded all video and audio frames end-to-end without reported decode error. Audio mean -22.4 dBFS, peak -3.9 dBFS.
- Inspected 24 stills: one for each of 17 scenes plus seven cue frames; contact sheets in docs/V1.2.0-Review-*.jpg. Scene 5 haze starts at the scheduled phrase boundary (111.33s; sampled 110.90 / 111.35 / 114s); people movement cue / caption starts around 144.58s and checked before/after. Ambulance animation is present in source and cue validated, but in this 3D hospital shot foreground roofs obstruct it at sampled times; not a satisfactory visual ambulance-motion verification. Haze is subtle against dark factory. Some visuals reuse the same street/buildings and camera motion. Information cards and captions are legible in sampled frames.
- Review is actual 12fps animation, not 24/30fps production footage. Source 24fps setting has not been fully rendered. The source-slate is intentionally 2D, so the episode uses hybrid; strict 2D-only and 3D-only controls retained, no full all-2D or all-3D Bhopal episode render performed. Strict 3D requires replacing the 2D source slate.

## Actual blockers / limits
- Temporary sandbox loopback enumeration shim (uv_interface_addresses) was needed to render; it is not shipped. This is an environment-specific workaround, not a project dependency.
- Windows CMD, Windows PowerShell voice helper, old Intel i3/iGPU performance and fresh-install behavior remain untested. No human/native speaker voice review or exact word-level speech alignment was performed. No advanced rigging, collisions, scientific gas simulation or real plant/location reconstruction. No live footage, real survivor portrayal or medical/legal personalized advice.
- No paid API or GitHub publishing. Local source and previous previews included. Older versions remain independently available.
