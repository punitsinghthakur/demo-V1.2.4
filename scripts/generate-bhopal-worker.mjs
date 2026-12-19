import fs from 'node:fs';import path from 'node:path';
import {ROOT,RATE,createNativeHindi,writeWav} from './native-narration.mjs';
const indices=process.argv[2].split(',').map(Number);const script=JSON.parse(fs.readFileSync(path.join(ROOT,'documentary/bhopal-script.json'),'utf8'));const stage=path.join(ROOT,'out/native-parallel');fs.mkdirSync(stage,{recursive:true});
const n=await createNativeHindi();
try{for(const i of indices){const r=await n.render(script[i].lines),duration=Math.ceil(r.audio.length/RATE*24)/24,file='bhopal-native-'+String(i+1).padStart(2,'0')+'.wav';writeWav(path.join(stage,file),r.audio);fs.writeFileSync(path.join(stage,i+'.json'),JSON.stringify({duration,starts:r.starts,statements:r.statements,unsupported:[...n.unsupported],file}));console.log(i+1,duration.toFixed(2),n.config.voice);}}finally{await n.release()}
