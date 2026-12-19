// Original procedural ambience, generated locally. No samples/AI/network.
import fs from 'node:fs';
import path from 'node:path';
const rate=24000,seconds=12,n=rate*seconds;
fs.mkdirSync('public/audio',{recursive:true});
for(const [k,kind] of ['nature','rain','river'].entries()){
 let a=12345+k*911,low=0,slower=0;const data=Buffer.alloc(44+n*2);
 data.write('RIFF',0);data.writeUInt32LE(data.length-8,4);data.write('WAVEfmt ',8);data.writeUInt32LE(16,16);data.writeUInt16LE(1,20);data.writeUInt16LE(1,22);data.writeUInt32LE(rate,24);data.writeUInt32LE(rate*2,28);data.writeUInt16LE(2,32);data.writeUInt16LE(16,34);data.write('data',36);data.writeUInt32LE(n*2,40);
 for(let i=0;i<n;i++){a=(Math.imul(a,1664525)+1013904223)>>>0;const white=a/4294967296*2-1;low+=.06*(white-low);slower+=.003*(white-slower);
 const t=i/rate,fade=Math.min(1,t/.12,(seconds-t)/.12);let v=kind==='rain'?.19*white+.34*low:kind==='river'?.15*white+.65*low+.22*slower:.065*white+.42*low+.5*slower;
 if(kind==='nature'){const chirp=Math.max(0,Math.sin(t*2.3))**18;v+=.025*chirp*Math.sin(2*Math.PI*(1800*t+50*Math.sin(t*4)))}
 data.writeInt16LE(Math.round(Math.max(-1,Math.min(1,v*fade))*32760),44+i*2)}
 fs.writeFileSync(path.join('public/audio',kind+'.wav'),data);
}
console.log('Generated 3 original synthetic ambience WAV files.');
