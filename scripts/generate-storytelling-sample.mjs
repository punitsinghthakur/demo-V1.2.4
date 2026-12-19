import fs from 'node:fs';import path from 'node:path';import {ROOT,RATE,createNativeHindi,writeWav} from './native-narration.mjs';
const raw=JSON.parse(fs.readFileSync(path.join(ROOT,'documentary/storytelling-opening.json'),'utf8'));
const story=JSON.parse(fs.readFileSync(path.join(ROOT,'stories/bhopal-1984.json'),'utf8'));
const n=await createNativeHindi();try {
 const intro=await n.renderStorytelling([raw.intro.text],[[{text:raw.intro.text,speed:1.13,pauseAfter:0}]]);
 if(intro.audio.length/RATE>5)throw Error('Intro longer than 5 seconds: shorten text, do not truncate');
 writeWav(path.join(ROOT,'public/audio/storytelling-intro.wav'),intro.audio);
 story.intro={enabled:true,duration:5,style:raw.intro.style,title:'भोपाल गैस त्रासदी',narration:'storytelling-intro.wav',titleAnimation:true,music:true,mode:'inherit'};
 const original=story.scenes.slice(0,2),timing={intro:{duration:5,spokenDuration:intro.audio.length/RATE,statements:intro.statements},scenes:[]};
 for(const [i,sc] of raw.scenes.entries()){
  const r=await n.renderStorytelling(sc.lines,sc.delivery),file='storytelling-opening-'+(i+1)+'.wav';writeWav(path.join(ROOT,'public/audio',file),r.audio);
  const s=original[i];s.duration=Math.ceil(r.audio.length/RATE*24)/24;s.audio={narration:file,narrationVolume:.94};delete s.info;delete s.cues;
  timing.scenes.push({duration:s.duration,statements:r.statements,segmentStarts:r.starts});
  console.log('Scene',i+1,s.duration);
 }
 story.scenes=original;story.settings={width:1280,height:720,fps:12};story.meta.title='भोपाल गैस त्रासदी — Storytelling Preview';
 fs.writeFileSync(path.join(ROOT,'stories/bhopal-storytelling-preview.json'),JSON.stringify(story,null,2));
 fs.writeFileSync(path.join(ROOT,'documentary/storytelling-preview-timing.json'),JSON.stringify({...timing,unsupported:[...n.unsupported]},null,2));
 console.log('Duration',5+original.reduce((a,s)=>a+s.duration,0),'unsupported',[...n.unsupported]);
}finally{await n.release()}
