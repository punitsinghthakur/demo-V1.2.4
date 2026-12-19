import {spawnSync} from 'node:child_process';
const p=spawnSync(process.execPath,['scripts/native-narration.mjs','--text-file','documentary/hindi-voice-sample.txt','--output','out/hindi-voice-sample.wav'],{stdio:'inherit'});if(p.error||p.status!==0)process.exitCode=1;
