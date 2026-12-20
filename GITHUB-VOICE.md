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
