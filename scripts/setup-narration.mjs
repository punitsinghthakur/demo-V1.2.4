import fs from 'node:fs';
for(const f of ['models/kokoro/model_quantized.onnx','models/kokoro/tokenizer.json','models/kokoro/voices/hm_omega.bin'])if(!fs.existsSync(f))throw Error('Missing bundled model: '+f);
await import('onnxruntime-web');await import('espeak-ng');console.log('Hindi neural dependencies and bundled model found');
