import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {RATE} from './native-narration.mjs';
import {EdgeFailure} from './voice-choice.mjs';
const helper=fileURLToPath(new URL('./edge_tts_words.py',import.meta.url));
const normalized=s=>s.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]/gu,'');
export function align(lines,words){
  if(!Array.isArray(words)||!words.length)return null;
  let pos=0;
  const result=[];
  for(const [lineIndex,text] of lines.entries()){
    const start=pos,target=normalized(text);
    let part='';
    while(pos<words.length&&part.length<target.length)part+=normalized(words[pos++].text);
    if(part!==target||start===pos)return null;
    result.push({lineIndex,text,start:words[start].start,end:words[pos-1].end,words:words.slice(start,pos)});
  }
  return pos===words.length?result:null;
}
export function decode(mp3,raw){
  const bytes=execFileSync('ffmpeg',['-v','error','-i',mp3,'-ac','1','-ar',String(RATE),'-f','f32le','pipe:1'],{maxBuffer:32*1024*1024,timeout:30000});
  const samples=new Float32Array(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length));
  const first=samples.findIndex(x=>Math.abs(x)>.002);
  if(first<0)throw Error('Empty or silent Edge audio');
  let end=samples.length;
  while(end>0&&Math.abs(samples[end-1])<=.002)end--;
  let words=Array.isArray(raw)?raw:[];
  if(!words.every((w,i)=>typeof w.text==='string'&&Number.isFinite(w.start)&&Number.isFinite(w.end)&&w.start>=0&&w.end>w.start&&w.end<=samples.length/RATE+.12&&(!i||w.start>=words[i-1].start)))words=[];
  const lo=Math.max(0,Math.min(first,Math.floor((words[0]?.start??Infinity)*RATE))-.08*RATE);
  const hi=Math.min(samples.length,Math.max(end,Math.ceil((words.at(-1)?.end??0)*RATE))+.12*RATE);
  return {audio:samples.slice(lo,hi),words:words.map(w=>({...w,start:w.start-lo/RATE,end:Math.min(hi/RATE,w.end)-lo/RATE}))};
}
function synth(text,choice){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'untold-edge-'));
  try{
    const mp3=path.join(dir,'speech.mp3'),json=path.join(dir,'words.json');
    execFileSync('python3',[helper,'--text',text,'--voice',choice.voice,'--rate='+choice.rate,'--pitch='+choice.pitch,'--out',mp3,'--words',json],{timeout:60000,stdio:'pipe'});
    return decode(mp3,JSON.parse(fs.readFileSync(json,'utf8')));
  }catch(e){
    throw new EdgeFailure('Edge synthesis or decoding failed ('+(e.code??e.status??e.name)+')');
  }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
export function edgeNarrator(choice,speak=synth){
  return {unsupported:new Set(),release(){},async renderStorytelling(lines){
    const first=speak(lines.join(' '),choice);
    const match=align(lines,first.words);
    if(match)return {audio:first.audio,statements:match};
    // Without trustworthy word boundaries, use the actual length of each spoken line.
    let offset=0;
    const parts=[],statements=[];
    for(const [lineIndex,text] of lines.entries()){
      if(lineIndex){parts.push(new Float32Array(.2*RATE));offset+=.2*RATE}
      const {audio}=lines.length===1?first:speak(text,choice);
      statements.push({lineIndex,text,start:offset/RATE,end:(offset+audio.length)/RATE});
      parts.push(audio);offset+=audio.length;
    }
    const audio=new Float32Array(offset);
    let i=0;
    for(const p of parts){audio.set(p,i);i+=p.length}
    return {audio,statements};
  }};
}
