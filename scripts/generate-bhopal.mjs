import fs from 'node:fs';import path from 'node:path';
import {ROOT,RATE,createNativeHindi,writeWav} from './native-narration.mjs';
const read=p=>JSON.parse(fs.readFileSync(path.join(ROOT,p),'utf8'));
const write=(p,v)=>fs.writeFileSync(path.join(ROOT,p),JSON.stringify(v,null,2));
const ts=t=>{let m=Math.round(t*1000),h=Math.floor(m/3600000);m%=3600000;let min=Math.floor(m/60000);m%=60000;let sec=Math.floor(m/1000);return [h,min,sec].map(x=>String(x).padStart(2,'0')).join(':')+','+String(m%1000).padStart(3,'0');};
const n=await createNativeHindi();
try{
 const script=read('documentary/bhopal-storytelling-script.json'),story=read('stories/bhopal-1984.json'),stage=path.join(ROOT,'out/native-staging');
 fs.mkdirSync(stage,{recursive:true});const timings=[],subtitles=[];let offset=story.intro?.enabled?story.intro.duration:0;
 for(const [i,s] of script.entries()){
  const r=await n.renderStorytelling(s.lines,s.delivery),duration=Math.ceil(r.audio.length/RATE*24)/24,file='bhopal-storytelling-'+String(i+1).padStart(2,'0')+'.wav';
  writeWav(path.join(stage,file),r.audio);
  const sc=story.scenes[i];sc.duration=duration;sc.audio={narration:file,narrationVolume:.92};
  const cues=[s.action,s.extra].filter(Boolean).map(a=>{const at=Math.ceil(r.starts[a.lineIndex]*24)/24;return {action:a.action,at,duration:Math.min(5,duration-at),line:a.line};});if(cues.length)sc.cues=cues;
  timings.push({scene:i+1,chapter:s.chapter,duration,segmentStarts:r.starts,source:s.source,lines:s.lines,sentences:r.statements,cues});
  for(const a of r.statements)subtitles.push(`${subtitles.length+1}\n${ts(offset+a.start)} --> ${ts(offset+a.end)}\n${a.text}\n`);
  offset+=duration;console.log(i+1,duration.toFixed(2),n.config.voice);
 }
 for(const f of fs.readdirSync(stage).filter(x=>/^bhopal-storytelling-\d+\.wav$/.test(x)))fs.copyFileSync(path.join(stage,f),path.join(ROOT,'public/audio',f));
 story.meta.disclaimer='सांकेतिक पुनर्निर्माण; वास्तविक फुटेज नहीं। हिंदी न्यूरल वाचन।';
 write('stories/bhopal-1984.json',story);write('documentary/bhopal-timing.json',timings);
 fs.writeFileSync(path.join(ROOT,'documentary/Bhopal-Hindi-Subtitles.srt'),subtitles.join('\n'));
 write('documentary/narration-metadata.json',{engine:'kokoro-onnx-wasm',language:'hi-IN',voice:n.config.voice,speed:n.config.speed,sampleRate:RATE,unsupportedPhonemes:[...n.unsupported],duration:offset+8,sentenceCount:subtitles.length});
 console.log('Total',offset+8,'unsupported phonemes',[...n.unsupported]);
}finally{await n.release()}
