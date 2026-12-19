import fs from 'node:fs';import path from 'node:path';import {ROOT,config,RATE} from './native-narration.mjs';
const read=p=>JSON.parse(fs.readFileSync(path.join(ROOT,p),'utf8')),write=(p,v)=>fs.writeFileSync(path.join(ROOT,p),JSON.stringify(v,null,2));
const c=config(),script=read('documentary/bhopal-script.json'),story=read('stories/bhopal-1984.json'),stage='out/native-parallel',timings=[],subtitles=[],unsupported=new Set();let offset=0;
const ts=t=>{let m=Math.round(t*1000),h=Math.floor(m/3600000);m%=3600000;let min=Math.floor(m/60000);m%=60000;let sec=Math.floor(m/1000);return [h,min,sec].map(x=>String(x).padStart(2,'0')).join(':')+','+String(m%1000).padStart(3,'0');};
const results=script.map((_,i)=>read(stage+'/'+i+'.json')); // no partial update
for(const [i,s] of script.entries()){
 const r=results[i],sc=story.scenes[i];sc.duration=r.duration;sc.audio={narration:r.file,narrationVolume:.92};const cues=[s.action,s.extra].filter(Boolean).map(a=>{const at=Math.ceil(r.starts[a.lineIndex]*24)/24;return {action:a.action,at,duration:Math.min(5,r.duration-at),line:a.line}});if(cues.length)sc.cues=cues;
 timings.push({scene:i+1,chapter:s.chapter,duration:r.duration,segmentStarts:r.starts,source:s.source,lines:s.lines,sentences:r.statements,cues});
 for(const a of r.statements)subtitles.push(`${subtitles.length+1}\n${ts(offset+a.start)} --> ${ts(offset+a.end)}\n${a.text}\n`);
 offset+=r.duration;r.unsupported.forEach(x=>unsupported.add(x));fs.copyFileSync(path.join(ROOT,stage,r.file),path.join(ROOT,'public/audio',r.file));
}
story.meta.disclaimer='सांकेतिक पुनर्निर्माण; वास्तविक फुटेज नहीं। हिंदी न्यूरल वाचन।';
write('stories/bhopal-1984.json',story);write('documentary/bhopal-timing.json',timings);fs.writeFileSync(path.join(ROOT,'documentary/Bhopal-Hindi-Subtitles.srt'),subtitles.join('\n'));
write('documentary/narration-metadata.json',{engine:'kokoro-onnx-wasm',language:'hi-IN',voice:c.voice,speed:c.speed,sampleRate:RATE,unsupportedPhonemes:[...unsupported],duration:offset+8,sentenceCount:subtitles.length});
console.log('Total',offset+8,'unsupported phonemes',[...unsupported]);
