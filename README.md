# Untold Story V1.3.0 · GitHub Actions

## Upgrade from V1.2.4 or V1.2.5
Use a complete repo with models/kokoro, public, src and stories. Preserve your custom files. Merge all patch files into the repository root including .github/workflows/render.yml. For a new repository use the contents of the full GitHub ZIP. Commit the extracted files together on the default branch. Just replacing the YAML does not add the engines. No direct push helper is required. Do not use the V1.2.5 updater on this release.

## फोन से आवाज़ चुनें
Actions → Render Untold Story → Run workflow → story में stories/bhopal-part-01.json → voice चुनें → Preview चालू → Run workflow. MP4 और timing.json को Artifacts से तीन दिनों के अंदर डाउनलोड करें। तीन पार्ट अलग MP4 में बनाने के लिए all-bhopal लिखें।

| voice | क्या होगा |
|---|---|
| config | पहले कहानी का voiceMode, फिर voice.config.json का defaultMode |
| auto | autoVoice से शुरू करें। Edge synthesis या decoding फेल होने पर पूरी कहानी Kokoro में बनाएँ। Intro लंबा होने पर भी Kokoro से फिर कोशिश होगी। |
| edge-madhur | केवल hi-IN-MadhurNeural |
| edge-swara | केवल hi-IN-SwaraNeural |
| kokoro | GitHub runner पर bundled मॉडल। स्क्रिप्ट Edge को नहीं भेजी जाएगी। |

Automatic push uses config. Add or update stories/*.json to trigger it. Changing only voice.config.json does not trigger a render. Use manual dispatch to rerun an existing story. To set a story-specific option, add "voiceMode": "edge-swara" beside "autoNarration": true in its top-level JSON object. Remove voiceMode to inherit the project default. A manual mode other than config takes priority.

Change defaultMode to kokoro to use the existing voice by default. For auto, choose edge-madhur or edge-swara in autoVoice. Edge rate and pitch default to -5% and +0Hz. Kokoro uses narration.config.json, initially hm_omega at 1.08. Its four Hindi profiles remain available. Edge uses normal punctuation and global rate/pitch. Detailed per-phrase delivery applies to Kokoro only.

Edge and auto send spoken text to the online Microsoft Edge service via Python edge-tts. No paid provider, key or ElevenLabs integration. Availability and future access are not guaranteed. Set kokoro explicitly for stories that should not go to Microsoft. Public GitHub repositories still expose committed scripts and rendered artifacts. Do not commit confidential content.

Use autoNarration stories with intro.text and narration.lines. Legacy prerecorded stories keep their audio. For Edge the entire scene is requested together. Matching word boundaries are included in timing.json relative to the start of each scene. On mismatches, each line is synthesized separately, using its decoded duration. A cue waits for its corresponding spoken line. A forced engine failure stops that video. Invalid stories, missing models and render errors are not silently retried with another voice.

# Untold Story V1.3.0

## पहले GitHub पर चलाएँ

1. Existing V1.2.4 में पहले अपने बदलाव सुरक्षित करें। Upgrade patch को repo root में extract करें। अपने बदले हुए JSON को merge करें। नए project के लिए full ZIP का अंदर वाला folder खोलें। package.json और .github एक ही level पर होने चाहिए। ZIP को सीधे repo में रखने से workflow नहीं चलेगा।
2. Git या GitHub Desktop से पूरा project commit करें। models/kokoro में 89 MiB ONNX model, tokenizer, चार voices और SHA256SUMS चाहिए। बड़े मॉडल के लिए Git का उपयोग करें। Public repo में कहानियाँ, पुराने commits, logs और artifacts को सार्वजनिक समझें। Private recordings, tokens और .env कभी commit न करें।
3. Default branch पर .github/workflows/render.yml की पहली लाइन “name: Render Untold Story” जाँचें। Actions enabled और write access होने पर Actions → Render Untold Story → Run workflow खोलें।
4. पहले stories/bhopal-part-01.json और Preview चालू रखें। Full render के लिए Preview हटाएँ। एक साथ तीनों पार्ट के लिए story में all-bhopal लिखें। हर पार्ट की अलग MP4 बनेगी। Run summary → Artifacts से 3 दिन के अंदर डाउनलोड करें।
5. अगली कहानी के लिए stories/bhopal-part-01.json की कॉपी लें। stories/my-story.v2.json जैसे नाम में Hindi text बदलकर push करें। autoNarration true रखें, intro.text और scenes[].narration.lines भरें। Intro 2–5 सेकंड में बोलने लायक रखें। Action का lineIndex शून्य से शुरू होता है। Action उस लाइन के खत्म होने के बाद शुरू होता है। AUTO-NARRATION-GITHUB.md में उदाहरण देखें।

## व्यवहार

- Branch push पर नई और बदली stories/*.json full settings में क्रम से चलेंगी। सिर्फ workflow बदलने पर manual run करें। पहले root import पर केवल autoNarration stories चुनी जाती हैं। सिर्फ delete होने पर render नहीं होता। एक batch के लिए 180 मिनट की सीमा है। लंबी कहानियाँ अलग-अलग चलाएँ।
- Default config.json और narration.config.json हैं। Story config.animationMode में 2d, 3d या hybrid रखें। Hybrid में अलग scene का animationMode चुनें। Strict mode में विरोधी scene या intro override validation रोक देता है।
- Hosted runner पर npm, Chromium और system packages के लिए इंटरनेट चाहिए। Edge online है। Kokoro runner पर चलता है। API key नहीं चाहिए। GitHub की मौजूदा usage policy और docs/REMOTION-LICENSE.md लागू हैं।
- Output में MP4 और auto stories के लिए SRT, timing और prepared JSON मिलते हैं। अगली बार मूल JSON से ही render करें। Prepared JSON अस्थायी WAV files को संदर्भित करता है।

## PC और बैकअप

Windows में Node.js 22 x64 install करके SETUP-WINDOWS.cmd एक बार ऑनलाइन चलाएँ। फिर RENDER-WINDOWS.cmd या WATCH-LOCAL.cmd खोलें। Watcher चालू होने के बाद नई या बदली stories लेता है। BACKUP-OFFLINE.cmd से उसी मशीन के लिए installed files सहेजें। Node installer और कोई custom browser अलग रखें। पूरी ZIP में models हैं। npm packages और browser पहली बार अलग download होते हैं।

See COMMANDS.md, WINDOWS-SETUP-HINDI.md, prompts/, TEST_REPORT.md and CHANGELOG.md. Older versioned docs and previews are historical.

