# V1.2.4 — One JSON → Hindi neural voice → MP4
**New recommended workflow:** author a single JSON in stories/ with `autoNarration: true`, including intro.text and each scene.narration.lines. No scene WAV uploads, timestamps or scene duration required. The local bundled Kokoro model uses the approved 1.08 base speed. The auto compiler makes WAVs and exact frame-aligned durations, then starts action cues after their referenced narrated line ends. It leaves source JSON unchanged.

## GitHub
Install the upgrade patch over the V1.2.3 repository or upload the complete V1.2.4 source with model files. Ensure .github/workflows/render.yml is present at repository root, GitHub Actions enabled, bundled models/kokoro files tracked, and ordinary GitHub-hosted runner limits sufficient. Commit/push a new or edited stories/*.json using ASCII filename. This starts Render Untold Story. It validates source, synthesizes Hindi WAVs, renders MP4 and uploads artifacts; no paid voice API, API key, GPU, or external TTS needed. Three Bhopal stories are provided in the new format. Replace the old Bhopal JSONs with these three (they previously required WAVs). For an existing story, change/commit source JSON or use Actions > Render Untold Story > Run workflow. A batch push selects all changed story files, full quality for automatic runs, optional preview on manual runs. Artifacts (MP4, prepared JSON, SRT and timing) retained 7 days. WAVs are generated on the runner and are not pushed back; prepared JSON may reference ephemeral WAVs, so use the original auto JSON for reproducible future rendering. Initial dependency install requires internet; runner minutes/artifact storage subject to GitHub account limits; job timeout 60 min. No publishing performed by ChatGPT. Remote GitHub run not tested.

## Local
```cmd
npm ci
npm run narration:setup
npm run render -- stories/bhopal-part-01.json
npm run render -- stories/bhopal-part-02.json
npm run render -- stories/bhopal-part-03.json
```
Optional 720p review: append --documentary-review. Only synthesize without rendering: npm run prepare:story -- stories/bhopal-part-01.json. Generated JSON and timing/SRT live in out/prepared and WAVs in public/audio/auto-*.wav (ignored by Git). The old render-ready JSON format remains accepted; if it references WAVs, those WAVs are still required. The auto compiler does not invent speech from old captions or filenames. Use the new text-driven story if legacy missing audio occurs.

## Auto JSON schema example
```json
{
  "autoNarration": true,
  "narrationStyle": "historical",
  "meta": {"title": "भोपाल की कहानी","kind": "documentary","disclaimer": "सांकेतिक पुनर्निर्माण","sources": [{"title": "सरकारी जानकारी","url": "https://chemicals.gov.in/bhopal-gas-leak-disaster"}]},
  "settings": {"width": 1280,"height": 720,"fps": 24},
  "config": {"animationMode": "hybrid","quality": "medium"},
  "intro": {"enabled": true,"duration": 5,"style": "historical","title": "भोपाल","text": "भोपाल की कहानी।","titleAnimation": true,"music": true,"mode": "inherit"},
  "scenes": [
    {
      "type": "landscape",
      "caption": "लोग मदद की तलाश में",
      "environment": "industrial_city","industrialView": "city",
      "weather": "clear","lighting": "day","camera": "pan","flood": 0,
      "animationMode": "2d","assets": ["people"],
      "narration": {
        "lines": ["भोपाल के लोग मदद खोज रहे थे।"],
        "actions": [{"action": "people_walk","lineIndex": 0,"duration": 2}]
      }
    }
  ]
}
```
This is a schema demonstration, not an exhaustive factual episode script. For actual full examples, see stories/bhopal-part-01.json, -02, -03. Use Devanagari for spoken text, digits spelled out, no Latin text. 1–30 lines per scene, each max 300 characters. Split any scene that would exceed 60s. Action lineIndex is zero-based; optional action duration 0.1–15s, default 3s. Supported action/asset/environment combinations unchanged. No action cues before narrated sentence completes. Existing scene mode rules still apply. For optional phrase-level delivery use narration.delivery array as in STORYTELLING-AND-INTRO.md. Explicit intro.enabled:false is allowed for legacy/editorial choice. Enabled opening must fit 2–5 seconds; overly long intro rejected instead of clipped. Intro's style is separately selectable. Captions and visuals are scripted, not automatically AI-generated from arbitrary prose. SRT is separate, not automatically burned in.
