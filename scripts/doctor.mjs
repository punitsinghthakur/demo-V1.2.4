import {verifyModels,localBrowser} from './local-runtime.mjs';
import './setup-narration.mjs';
import fs from 'node:fs';
verifyModels();
for(const p of ['public/audio/intro-original-pad.wav','public/fonts/NotoSansDevanagari-Bold.ttf'])if(!fs.existsSync(p))throw Error('Restore '+p);
console.log('Local browser:',await localBrowser());
console.log('Local runtime checks passed');
