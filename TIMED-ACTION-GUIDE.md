# Narration ↔ animation sync (V1.2.3)
## Rule
पहले narration की timing तय करें, फिर animation cue लगाएं। अगर narrator 2.5s पर कहता है कि व्यक्ति गिरा, तो 2.5s तक character अपनी starting pose में होगा, और 2.5s से गिरना शुरू होगा। वीडियो का frame clock ही source of truth है; audio wall-clock/JavaScript timers से animation नहीं चलेगी।
Example landscape scene:
```json
{
 "type":"landscape",
 "duration":6,
 "caption":"व्यक्ति चट्टान के पास खड़ा था",
 "environment":"mountain_valley","weather":"clear","lighting":"day",
 "camera":"aerial","flood":0,"assets":["people"],
 "cues":[{"action":"person_fall","at":2.5,"duration":1.5,
 "line":"व्यक्ति चट्टान से गिर गया","narration":"fall-line.wav"}]
}
```
Put an actual user-recorded or local TTS clip named fall-line.wav in public/audio/. Trim leading silence, start clip where spoken phrase starts. At 24 fps, 2.5 seconds is frame 60 of this scene. Action holds before the cue, plays during duration, and holds its final pose. Cue caption changes at the same time and persists until replaced by a later cue/next scene. Cue clip starts at ceil(at*fps), rounded to video sample precision; motion uses exact frame time. If narration is already a complete scene recording instead, set audio.narration and omit all cue.narration fields; manually inspect the audio waveform and use measured timestamps. Do not use both methods simultaneously. No automated speech recognition / word-level alignment implemented.
## Supported actions
- person_fall: basic non-graphic fall from an illustrative ledge, requires people. No impact physics.
- people_walk: basic walking limb animation; requires people.
- car_move, train_move, helicopter_move: holds asset position until cue, then runs its fixed demonstration path; corresponding asset required.
- flood_rise: holds previous scene water level until cue, then interpolates to scene flood endpoint. No scientific hydraulic simulation.
Without a cue, normal built-in object/river animation continues. Only one cue per supported action per scene. person_fall and people_walk require separate scenes. Duration >= 0.1 seconds and at+duration <= scene duration. All cue clip intervals must be nonoverlapping. Full-scene narration and cue clips are mutually exclusive.
## Workflow
1. Write Hindi script and scene durations.
2. Record / generate local narration, split per sentence or measure timestamps.
3. Open Settings Editor; add asset and timed action, enter start second/duration, optional caption and audio filename. Export JSON.
4. Validate and preview. Check 1–2 frames before and after cue. Adjust timestamps if needed.
5. Render Full only after visual/timing approval.
## QA example
stories/qa-timed-actions.json includes two 4-second illustrative scenes, true 2D and true 3D, falling event starts at scene-local 2s. A short synthetic test tone (NOT Hindi speech) is scheduled at same cue to measure encoded audio synchronization. The cue sample is non-graphic and not a real incident. Actual Hindi speech timing depends on user-provided recording.

### Industrial cues V1.2.0
gas_visual: symbolic haze only, starts at cue; applies in factory/city. ambulance_move: hospital view only; ambulance motion starts at cue. people_walk: explicit movement cue requires people asset. Documentary/bhopal-timing.json stores each measured synthesized narration segment onset and scene-local action times. For scene 5, the haze is held at zero until the phrase "जहरीली गैस वातावरण में निकल गई" starts. For scene 6 people movement starts with "लोग मदद की तलाश ...", not earlier. Replace narration only after measuring new segment onsets and updating cues. Draft frame precision 250ms, review 83ms, source 42ms. This is phrase-boundary timing, not word-level speech recognition.


## V1.2.1 mandatory Hindi voice contract (supersedes previous voice instructions)
Use narration.config.json; language hi-IN, engine kokoro-onnx; select hm_omega, hm_psi, hf_alpha or hf_beta. Never fall back to English or legacy eSpeak audio. Generate short natural Devanagari sentences; spell numbers and abbreviations phonetically. Use Node 22/24 and npm run narration:setup; sample first, then npm run bhopal:narration. After each narration change regenerate every cue from actual PCM phrase onset, update durations and regenerate subtitles. For new stories use scripts/native-narration.mjs --text-file FILE --output FILE.wav. Human Hindi pronunciation approval is required before publishing. See NATIVE-HINDI-VOICE.md.

## V1.2.3 — mandatory opening + natural storytelling (takes precedence)
Every newly authored video should have a 2–5 second subject introduction with Hindi narration, title, optional original music bed and configurable animation mode; explicit OFF and legacy compatibility allowed. Use story.intro schema and STORYTELLING-AND-INTRO.md. Generate audio first; reject overflow rather than clip or rush speech. Write natural spoken Hindi in thought groups, use narration.config.json delivery profile and optional per-phrase delivery (speed, pauseAfter, gain), and regenerate action cue offsets after audio changes. Punit approved the 34-second V1.2.3 sample; default narration speed is 1.08 (increased from 1.00). Keep the Hindi voice, phrase-level variations, and pauses; regenerate timing from PCM. Full-documentary regeneration remains to be run. Existing V1.2.1 body/review remain unchanged until full regeneration.
