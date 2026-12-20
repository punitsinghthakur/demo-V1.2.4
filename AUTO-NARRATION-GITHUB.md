# V1.3.0 GitHub Actions voice selection
Use GITHUB-VOICE.md as the current guide. Default auto uses online Madhur, then retries a failed voice generation with bundled Kokoro. Use voiceMode on auto stories only. Manual selection takes priority. Earlier local-only guidance below applies to Kokoro. Do not run older direct-push helpers.

# V1.3.0 — One JSON → Hindi neural voice → MP4
**New recommended workflow:** author a single JSON in stories/ with `autoNarration: true`, including intro.text and each scene.narration.lines. No scene WAV uploads, timestamps or scene duration required. The local bundled Kokoro model uses the approved 1.08 base speed. The auto compiler makes WAVs and exact frame-aligned durations, then starts action cues after their referenced narrated line ends. It leaves source JSON unchanged.

## GitHub
Apply the complete V1.3.0 patch to V1.2.4, including .github/workflows/render.yml. See README.md. Push a new or changed stories/*.json or use Actions → Render Untold Story → Run workflow with a story path or all-bhopal. Three-day artifact retention, 180-minute limit per batch. Manual preview defaults on. Push uses configured quality.

## Local
```cmd
npm ci
npm run setup:browser
npm run doctor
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
