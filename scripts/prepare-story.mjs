import {chooseVoice,runWithVoice,EdgeFailure} from './voice-choice.mjs';
import {edgeNarrator} from './edge-hindi.mjs';
import {verifyModels} from './local-runtime.mjs';
// Compiles one self-contained Hindi story into renderer JSON and WAV files.
// Original source is never modified. Each cue starts after the associated spoken line.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {validate,validateAutoStory,readRawStory,readStory} from './validate.mjs';
import {ROOT,RATE,createNativeHindi,writeWav,config} from './native-narration.mjs';
const frameCeil=(seconds,fps)=>Math.ceil(seconds*fps-1e-9)/fps;
const ts=t=>{let m=Math.round(t*1000),h=Math.floor(m/3600000);m%=3600000;let min=Math.floor(m/60000);m%=60000;return [h,min,Math.floor(m/1000)].map(x=>String(x).padStart(2,'0')).join(':')+','+String(m%1000).padStart(3,'0')};
export function timedScene(scene,result,fps,filename){
 const {narration,...visual}=scene;
 const duration=Math.max(1,frameCeil(result.audio.length/RATE,fps));
 const cues=(narration.actions??[]).map(a=>{
  const statement=result.statements.filter(x=>x.lineIndex===a.lineIndex).at(-1);
  if(!statement)throw Error('Action has no synthesized speech: '+a.action);
  return {action:a.action,at:frameCeil(statement.end,fps),duration:frameCeil(a.duration??3,fps),line:narration.lines[a.lineIndex]};
 });
 const end=Math.max(duration,...cues.map(c=>c.at+c.duration));
 if(end>60)throw Error('Auto scene exceeds 60 seconds; split into shorter scenes');
 return {...visual,duration:frameCeil(end,fps),audio:{...visual.audio,narration:filename,narrationVolume:visual.audio?.narrationVolume??.92},...(cues.length?{cues}:{})};
}
export async function prepareStory(input,{fpsOverride,makeNarrator=createNativeHindi}={}){
 const source=readRawStory(input);
 if(source.autoNarration!==true)return {story:readStory(input),file:input,generated:false};
 if(fpsOverride)source.settings.fps=fpsOverride;
 validateAutoStory(source);
 const choice=makeNarrator===createNativeHindi?chooseVoice(source):{mode:'kokoro'};
 return runWithVoice(choice,edge=>compile(input,source,edge?()=>edgeNarrator(edge):makeNarrator,edge,choice.mode));
}
async function compile(input,source,makeNarrator,edge,requested){
 if(makeNarrator===createNativeHindi)verifyModels();
 const style=source.narrationStyle??'historical',voiceConfig=edge??config({delivery:style});
 console.log('Narrator:',voiceConfig.voice,'requested:',requested);
 const stem=path.basename(input,'.json').replace(/[^A-Za-z0-9_.-]/g,'-');
 const hash=createHash('sha256').update(JSON.stringify({source,voiceConfig})).digest('hex').slice(0,16);
 const prefix='auto-'+stem.replaceAll('.','-')+'-'+hash;
 const prepared=path.join(ROOT,'out','prepared'),audioDir=path.join(ROOT,'public','audio');
 fs.mkdirSync(prepared,{recursive:true});
 const outfile=path.join(prepared,stem+'.json');
 const story=structuredClone(source);delete story.voiceMode;delete story.autoNarration;delete story.narrationStyle;
 const fps=story.settings.fps,subtitles=[],timing={requested,engine:edge?'edge':'kokoro',rate:edge?.rate,pitch:edge?.pitch,voice:voiceConfig.voice,speed:voiceConfig.speed,style,scenes:[]};let offset=0;
 const n=await makeNarrator(voiceConfig);
 const save=(name,audio)=>writeWav(path.join(audioDir,name),audio);
 try{
  if(story.intro.enabled!==false){
   const i=story.intro, text=i.text;
   // Preserve the separately selected intro delivery profile and same voice/base speed.
   const introNarrator=edge||i.style===style?n:await makeNarrator(config({delivery:i.style}));
   let r;
   try{
    r=await introNarrator.renderStorytelling([text],[[{text,speed:1.1,pauseAfter:0}]]);
    if(introNarrator.unsupported.size)throw Error('Unsupported Hindi intro phonemes: '+[...introNarrator.unsupported].join(', '));
   }finally{if(introNarrator!==n)await introNarrator.release()}
   if(r.audio.length/RATE>Math.min(i.duration,Math.round(i.duration*fps)/fps)+1e-6)throw new (edge?EdgeFailure:Error)('Intro narration exceeds '+i.duration+' seconds: shorten intro.text');
   i.narration=prefix+'-intro.wav';delete i.text;save(i.narration,r.audio);
   for(const a of r.statements)subtitles.push({...a,start:a.start,end:a.end});
   timing.intro={duration:i.duration,spokenDuration:r.audio.length/RATE,statements:r.statements};offset=Math.round(i.duration*fps)/fps;
  }
  for(const [i,s] of source.scenes.entries()){
   const r=await n.renderStorytelling(s.narration.lines,s.narration.delivery);
   const filename=prefix+'-scene-'+String(i+1).padStart(3,'0')+'.wav',sc=timedScene(s,r,fps,filename);
   save(filename,r.audio);story.scenes[i]=sc;
   timing.scenes.push({duration:sc.duration,start:offset,statements:r.statements,cues:sc.cues??[]});
   for(const a of r.statements)subtitles.push({...a,start:offset+a.start,end:offset+a.end});
   offset+=sc.duration;console.log('Prepared scene',i+1,'duration',sc.duration.toFixed(3));
  }
  if(n.unsupported.size)throw Error('Unsupported Hindi phonemes: '+[...n.unsupported].join(', '));
  validate(story);

  fs.writeFileSync(outfile,JSON.stringify(story,null,2)+'\n');
  readStory(outfile);
  timing.duration=offset;timing.unsupportedPhonemes=[];
  fs.writeFileSync(path.join(prepared,stem+'.timing.json'),JSON.stringify(timing,null,2)+'\n');
  fs.writeFileSync(path.join(prepared,stem+'.srt'),subtitles.map((a,i)=>`${i+1}\n${ts(a.start)} --> ${ts(a.end)}\n${a.text}\n`).join('\n'));
  console.log('Prepared:',outfile);
  return {story,file:outfile,generated:true};
 }finally{await n.release()}
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const f=process.argv[2];if(!f)throw Error('Usage: npm run prepare:story -- stories/story.json');
 await prepareStory(f);
}
