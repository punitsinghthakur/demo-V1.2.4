# Untold Story V1.2.5

## पहले GitHub पर चलाएँ

1. Existing V1.2.4 में पहले अपने बदलाव सुरक्षित करें। Upgrade patch को repo root में extract करें। अपने बदले हुए JSON को merge करें। नए project के लिए full ZIP का अंदर वाला folder खोलें। package.json और .github एक ही level पर होने चाहिए। ZIP को सीधे repo में रखने से workflow नहीं चलेगा।
2. Git या GitHub Desktop से पूरा project commit करें। models/kokoro में 89 MiB ONNX model, tokenizer, चार voices और SHA256SUMS चाहिए। बड़े मॉडल के लिए Git का उपयोग करें। Public repo में कहानियाँ, पुराने commits, logs और artifacts को सार्वजनिक समझें। Private recordings, tokens और .env कभी commit न करें।
3. Default branch पर .github/workflows/render.yml की पहली लाइन “name: Render Untold Story” जाँचें। Actions enabled और write access होने पर Actions → Render Untold Story → Run workflow खोलें।
4. पहले stories/bhopal-part-01.json और Preview चालू रखें। Full render के लिए Preview हटाएँ। एक साथ तीनों पार्ट के लिए story में all-bhopal लिखें। हर पार्ट की अलग MP4 बनेगी। Run summary → Artifacts से 3 दिन के अंदर डाउनलोड करें।
5. अगली कहानी के लिए stories/bhopal-part-01.json की कॉपी लें। stories/my-story.v2.json जैसे नाम में Hindi text बदलकर push करें। autoNarration true रखें, intro.text और scenes[].narration.lines भरें। Intro 2–5 सेकंड में बोलने लायक रखें। Action का lineIndex शून्य से शुरू होता है। Action उस लाइन के खत्म होने के बाद शुरू होता है। AUTO-NARRATION-GITHUB.md में उदाहरण देखें।

## व्यवहार

- Branch push पर नई और बदली stories/*.json full settings में क्रम से चलेंगी। सिर्फ workflow बदलने पर manual run करें। पहले root import पर केवल autoNarration stories चुनी जाती हैं। सिर्फ delete होने पर render नहीं होता। एक batch के लिए 180 मिनट की सीमा है। लंबी कहानियाँ अलग-अलग चलाएँ।
- Default config.json और narration.config.json हैं। Story config.animationMode में 2d, 3d या hybrid रखें। Hybrid में अलग scene का animationMode चुनें। Strict mode में विरोधी scene या intro override validation रोक देता है।
- Hosted runner पर npm, Chromium और system packages के लिए इंटरनेट चाहिए। आवाज़ Kokoro ONNX से उसी runner पर बनती है। कोई hosted TTS या API key नहीं है। GitHub की मौजूदा usage policy और docs/REMOTION-LICENSE.md लागू हैं।
- Output में MP4 और auto stories के लिए SRT, timing और prepared JSON मिलते हैं। अगली बार मूल JSON से ही render करें। Prepared JSON अस्थायी WAV files को संदर्भित करता है।

## PC और बैकअप

Windows में Node.js 22 x64 install करके SETUP-WINDOWS.cmd एक बार ऑनलाइन चलाएँ। फिर RENDER-WINDOWS.cmd या WATCH-LOCAL.cmd खोलें। Watcher चालू होने के बाद नई या बदली stories लेता है। BACKUP-OFFLINE.cmd से उसी मशीन के लिए installed files सहेजें। Node installer और कोई custom browser अलग रखें। पूरी ZIP में models हैं। npm packages और browser पहली बार अलग download होते हैं।

See COMMANDS.md, WINDOWS-SETUP-HINDI.md, prompts/, TEST_REPORT.md and CHANGELOG.md. Older versioned docs and previews are historical.

## Optional direct main update on Windows

Only for punitsinghthakur/demo-V1.2.4 with the bundled model already in Git. Install Git and Node 22 first. Use the extracted release folder. Run `node tools/direct-update.mjs` for a dry run. Double-click `PUSH-MAIN-WINDOWS.cmd` only to publish directly to main. It uses your Git credentials in a fresh temporary clone and pushes a normal commit without a PR. It accepts the known V1.2.4 files or a broken workflow beginning with EVENT_NAME. Conflicting edits stop the push. GitHub must permit direct workflow edits. If no story changed, start a manual run after updating.
