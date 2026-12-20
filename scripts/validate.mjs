import {modes as voiceModes} from './voice-choice.mjs';
import {introFor} from './intro.mjs';
import {deliveryPlan,profiles} from './storytelling.mjs';
import {actions} from './cues.mjs';
import {configFor,modeFor} from './config.mjs';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const fail=(at,msg)=>{throw Error(`${at}: ${msg}`)};
const check=(ok,at,msg)=>{if(!ok)fail(at,msg)};
const number=(x,min,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
const nonblank=x=>typeof x==='string'&&x.trim().length>0;
const inList=(x,list)=>list.includes(x);
export function validate(s){
 check(s&&typeof s==='object'&&!Array.isArray(s),'story','object required');
 const m=s.meta;
 check(m&&nonblank(m.title)&&nonblank(m.disclaimer)&&inList(m.kind,['fictional_demo','documentary']),'meta','title, kind and disclaimer required');
 check(Array.isArray(m.sources),'meta.sources','array required');
 if(m.kind==='documentary')check(m.sources.length>0,'meta.sources','documentaries need source references');
 for(const x of m.sources)check(x&&nonblank(x.title)&&typeof x.url==='string'&&/^https?:\/\//i.test(x.url),'meta.sources','title and http(s) URL required; human verification still required');
 configFor(s);introFor(s);
 const cfg=s.settings;
 check(cfg&&Number.isInteger(cfg.width)&&number(cfg.width,320,3840)&&cfg.width%2===0&&Number.isInteger(cfg.height)&&number(cfg.height,240,2160)&&cfg.height%2===0&&Number.isInteger(cfg.fps)&&number(cfg.fps,12,60),'settings','even dimensions and 12–60 fps required');
 check(Array.isArray(s.scenes)&&s.scenes.length>0&&s.scenes.length<=200,'scenes','1–200 scenes required');
 for(const [i,v] of s.scenes.entries()){
  const at='scenes['+i+']';check(v&&number(v.duration,1,60)&&nonblank(v.caption),at,'duration 1–60 and caption required');
  if(v.cues!==undefined){
   check(v.type!=='timeline2d'&&Array.isArray(v.cues)&&v.cues.length<=actions.length,at+'.cues','landscape action cue list required');
   const seen=new Set(),needed={person_fall:'people',people_walk:'people',car_move:'car',train_move:'train',helicopter_move:'helicopter'};
   for(const c of v.cues){check(c&&actions.includes(c.action)&&!seen.has(c.action),at+'.cues','unique supported action required');seen.add(c.action);
    check(number(c.at,0,v.duration)&&number(c.duration,.1,v.duration)&&c.at+c.duration<=v.duration+1e-8,at+'.cues','cue must fit scene duration');
    if(needed[c.action])check(Array.isArray(v.assets)&&v.assets.includes(needed[c.action]),at+'.cues','required asset '+needed[c.action]+' not enabled');
    if(c.line!==undefined)check(nonblank(c.line),at+'.cues','nonblank line required');
    if(c.narration!==undefined){check(typeof c.narration==='string'&&/^[A-Za-z0-9_-]+\.(wav|mp3|m4a)$/i.test(c.narration),at+'.cues','invalid local narration filename');check(!v.audio?.narration,at+'.cues','use full scene narration or cue clips, not both');}
   }
   check(!(seen.has('people_walk')&&seen.has('person_fall')),at+'.cues','fall and walk are separate scene actions');
   const clips=v.cues.filter(c=>c.narration).sort((a,b)=>a.at-b.at);for(let i=1;i<clips.length;i++)check(clips[i].at>=clips[i-1].at+clips[i-1].duration,at+'.cues','narration cue clips must not overlap');
  }
  if(v.audio!==undefined){
   const a=v.audio;check(a&&typeof a==='object'&&!Array.isArray(a),at+'.audio','object required');
   if(a.ambient!==undefined)check(inList(a.ambient,['nature','rain','river']),at+'.audio','unsupported ambience');
   if(a.narration!==undefined)check(typeof a.narration==='string'&&/^[A-Za-z0-9_-]+\.(wav|mp3|m4a)$/i.test(a.narration),at+'.audio','narration must be a local basename in public/audio');
   for(const key of ['ambientVolume','narrationVolume'])if(a[key]!==undefined)check(number(a[key],0,1),at+'.audio',key+' must be 0–1');
  }
  if(v.type==='world3d'||v.type==='landscape'){
   if(v.assets!==undefined)check(Array.isArray(v.assets)&&v.assets.length<=4&&new Set(v.assets).size===v.assets.length&&v.assets.every(x=>inList(x,['people','car','train','helicopter'])),at+'.assets','unique supported asset IDs required');
   check(inList(v.environment,['mountain_valley','industrial_city']),at,'unsupported environment');
   if(v.environment==='industrial_city'){
    check(inList(v.industrialView,['city','factory','hospital','memorial']),at,'industrialView required');
    check((v.assets??[]).every(a=>a==='people'),at,'industrial assets support people only; ambulance built into hospital');
    check((v.cues??[]).every(c=>c.action==='people_walk'||(c.action==='gas_visual'&&['city','factory'].includes(v.industrialView))||(c.action==='ambulance_move'&&v.industrialView==='hospital')),at,'industrial action incompatible with view');
    if(v.chapter!==undefined)check(nonblank(v.chapter),at,'chapter must be text');
    if(v.info!==undefined){const q=v.info;check(q&&nonblank(q.heading)&&(!q.stat||nonblank(q.stat))&&(!q.detail||nonblank(q.detail))&&(q.items===undefined||Array.isArray(q.items)&&q.items.length<=4&&q.items.every(nonblank)),at,'invalid info card')}
   }
   if(v.cues?.some(x=>['gas_visual','ambulance_move'].includes(x.action)))check(v.environment==='industrial_city',at,'industrial action requires industrial environment');
   check(inList(v.weather,['clear','rain','snow'])&&inList(v.lighting,['day','overcast','night'])&&inList(v.camera,['aerial','orbit','push','pan']),at,'unsupported weather/lighting/camera');
   check(number(v.flood,0,1),at,'flood must be 0–1');
  }else if(v.type==='timeline2d'){check(v.assets===undefined,at+'.assets','timeline has no actors');check(Array.isArray(v.steps)&&v.steps.length>=2&&v.steps.length<=5&&v.steps.every(nonblank),at,'2–5 text steps required');}
  else fail(at,'unsupported scene type');
  configFor(s,v); modeFor(s,v);
 }
 check(s.scenes.reduce((a,v)=>a+v.duration,0)<=3600,'scenes','maximum 1 hour');
 return s;
}
// Authoring input: validate the structural render projection before spending time on synthesis.
export function validateAutoStory(source){
 if(source && Object.hasOwn(source,'voiceMode')) check(voiceModes.includes(source.voiceMode),'voiceMode','invalid narrator selection');
 check(source?.autoNarration===true,'autoNarration','must be true for text-driven rendering');
 const q=structuredClone(source);delete q.autoNarration;
 const style=source.narrationStyle??'historical';
 check(Object.hasOwn(profiles,style),'narrationStyle','unknown style');delete q.narrationStyle;
 check(q.intro&&typeof q.intro==='object'&&!Array.isArray(q.intro),'intro','required; explicitly disable with enabled:false');
 if(q.intro.enabled!==false){
  check(q.intro.enabled===true&&nonblank(q.intro.text)&&!q.intro.narration,'intro','auto intro requires text, not a pre-existing WAV');
  deliveryPlan([q.intro.text],q.intro.style);
  delete q.intro.text;q.intro.narration='auto-validation-intro.wav';
 }
 check(Array.isArray(q.scenes)&&q.scenes.length>0,'scenes','nonempty scene array required');
 for(const [i,s] of q.scenes.entries()){
  const label='scenes['+i+']';const n=s?.narration;
  check(n&&typeof n==='object'&&!Array.isArray(n)&&Array.isArray(n.lines)&&n.lines.length>0&&n.lines.length<=30&&n.lines.every(x=>nonblank(x)&&x.length<=300),label+'.narration','1–30 Hindi lines, max 300 chars per line');
  deliveryPlan(n.lines,style,n.delivery);
  check(s.cues===undefined&&!s.audio?.narration,label,'auto narration requires narration.actions, not manual cues or WAV');
  check(n.actions===undefined||Array.isArray(n.actions),label,'actions must be array');
  s.duration=1;
  s.cues=(n.actions??[]).map(a=>{
   check(a&&Number.isInteger(a.lineIndex)&&a.lineIndex>=0&&a.lineIndex<n.lines.length,label,'action lineIndex must reference narration.lines (zero-based)');
   check(a.duration===undefined||number(a.duration,.1,15),label,'action duration 0.1–15 seconds');
   return {action:a.action,at:0,duration:1,line:n.lines[a.lineIndex]};
  });
  if(!s.cues.length)delete s.cues;
  s.audio={...s.audio,narration:'auto-validation-scene.wav',narrationVolume:s.audio?.narrationVolume??.92};
  delete s.narration;
 }
 validate(q);return source;
}
export function readRawStory(file){return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));}
export function readStory(file){try{const s=validate(JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')));const intro=introFor(s);if(intro){const f='public/audio/'+intro.narration;check(fs.existsSync(f),'intro','Missing intro narration');const wav=fs.readFileSync(f);check(wav.length>=44&&wav.toString('ascii',0,4)==='RIFF'&&wav.toString('ascii',8,12)==='WAVE'&&wav.toString('ascii',36,40)==='data'&&wav.readUInt32LE(28)>0,'intro','Use engine-created PCM WAV');check(wav.readUInt32LE(40)/wav.readUInt32LE(28)<=intro.duration+1e-6,'intro','Narration exceeds intro duration; shorten the line, never cut it');if(intro.music)check(fs.existsSync('public/audio/intro-original-pad.wav'),'intro','Missing original intro sound bed')}for(const v of s.scenes){for(const c of v.cues??[])if(c.narration)check(fs.existsSync('public/audio/'+c.narration),'audio','Missing cue narration: '+c.narration);if(v.audio?.narration)check(fs.existsSync('public/audio/'+v.audio.narration),'audio','Missing local narration: '+v.audio.narration);if(v.audio?.ambient)check(fs.existsSync('public/audio/'+v.audio.ambient+'.wav'),'audio','Missing ambience: '+v.audio.ambient)}return s;}catch(e){throw Error(file+': '+e.message)}}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{const f=process.argv[2]||'stories/valley-demo.json',raw=readRawStory(f);let s=raw.autoNarration===true?validateAutoStory(raw):readStory(f);console.log('Valid:',s.meta.title,s.scenes.length,'scenes',raw.autoNarration?'(auto narration source)':'');}catch(e){console.error(e.message);process.exitCode=1;}}
