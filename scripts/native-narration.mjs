// Hindi phonemes only from eSpeak WASM; all audible audio synthesized by Kokoro ONNX WASM.
import fs from 'node:fs';
import {deliveryPlan,profiles} from './storytelling.mjs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const RATE=24000;
const voices=new Set(['hm_omega','hm_psi','hf_alpha','hf_beta']);
export function config(overrides={}){
 const c={delivery:'historical',...JSON.parse(fs.readFileSync(path.join(ROOT,'narration.config.json'),'utf8')),...overrides};
 if(c.language!=='hi-IN'||c.engine!=='kokoro-onnx'||!voices.has(c.voice)||c.fallback!=='error')throw Error('Hindi neural voice required; no English or robotic fallback');
 if(!Object.hasOwn(profiles,c.delivery))throw Error('Invalid delivery profile');
 if(!(c.speed>=.75&&c.speed<=1.25)||!Number.isInteger(c.threads)||c.threads<1||c.threads>8||['sentencePauseSeconds','linePauseSeconds'].some(k=>!(c[k]>=0&&c[k]<=1)))throw Error('Invalid narration configuration');
 return c;
}
export function splitSentences(text){
 if(!/[\u0900-\u097f]/u.test(text)||/[A-Za-z0-9]/u.test(text))throw Error('Use Devanagari Hindi; spell foreign abbreviations and numbers phonetically');
 return (text.match(/[^।!?.]+[।!?.]?/gu)||[]).map(x=>x.trim()).filter(Boolean);
}
const silence=s=>new Float32Array(Math.round(RATE*s));
function concatenate(parts){const out=new Float32Array(parts.reduce((a,p)=>a+p.length,0));let n=0;for(const p of parts){out.set(p,n);n+=p.length;}return out;}
export function writeWav(filename,audio){
 const b=Buffer.alloc(44+audio.length*2);b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(RATE,24);b.writeUInt32LE(RATE*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(audio.length*2,40);
 for(let i=0;i<audio.length;i++)b.writeInt16LE(Math.round(Math.max(-1,Math.min(1,audio[i]))*32767),44+i*2);
 fs.mkdirSync(path.dirname(filename),{recursive:true});fs.writeFileSync(filename,b);
}
export async function createNativeHindi(c=config()){
 const importLocal=(p,name)=>import(p?pathToFileURL(path.resolve(p)).href:name);
 const ort=await importLocal(process.env.NARRATION_ORT_MODULE,'onnxruntime-web');
 const espeak=(await importLocal(process.env.NARRATION_ESPEAK_MODULE,'espeak-ng')).default;
 const m=path.join(ROOT,'models/kokoro'),vocab=JSON.parse(fs.readFileSync(path.join(m,'tokenizer.json'),'utf8')).model.vocab;
 const styleBytes=fs.readFileSync(path.join(m,'voices',c.voice+'.bin'));
 const style=new Float32Array(styleBytes.buffer,styleBytes.byteOffset,styleBytes.byteLength/4);
 ort.env.wasm.numThreads=c.threads;
 // Model and runtime assets from disk only, no remote model download nor native ONNX telemetry.
 const wasmDir=process.env.NARRATION_WASM_DIR||path.dirname(fileURLToPath(import.meta.resolve('onnxruntime-web')));
 ort.env.wasm.wasmPaths=path.resolve(wasmDir)+path.sep;
 const sess=await ort.InferenceSession.create(new Uint8Array(fs.readFileSync(path.join(m,'model_quantized.onnx'))),{executionProviders:['wasm'],graphOptimizationLevel:'all'});
 const unsupported=new Set();
 async function sentence(text,speed=c.speed,gain=1){
  const out=[];await espeak({arguments:['-v','hi','-q','--ipa',text],print:x=>out.push(x),printErr:()=>{}});
  const terminal=/[?？]$/u.test(text)?'?':/[!！]$/u.test(text)?'!':'.';
  const phonemes=out.join(' ').trim().replace(/[।.!?]+$/u,'')+terminal;
  const ids=[];for(const x of phonemes){if(Object.hasOwn(vocab,x))ids.push(vocab[x]);else unsupported.add(x);}
  if(ids.length<1||ids.length>509)throw Error('Invalid phoneme length; split long sentences');
  const result=await sess.run({input_ids:new ort.Tensor('int64',BigInt64Array.from([0,...ids,0],BigInt),[1,ids.length+2]),style:new ort.Tensor('float32',style.slice(ids.length*256,(ids.length+1)*256),[1,256]),speed:new ort.Tensor('float32',Float32Array.of(speed),[1])});
  const a=result.waveform.data;let peak=0,first=-1,last=-1;for(let i=0;i<a.length;i++){const v=Math.abs(a[i]);if(!Number.isFinite(v))throw Error('Invalid neural waveform');peak=Math.max(peak,v);if(v>.006){if(first<0)first=i;last=i;}}
  if(peak<.01||first<0)throw Error('Silent neural output');
  const b=a.slice(Math.max(0,first-288),Math.min(a.length,last+289));for(let i=0;i<b.length;i++)b[i]*=.72/peak*gain;return b;
 }
 async function render(lines){
  const parts=[silence(.25)],starts=[],statements=[];let count=parts[0].length;
  for(let i=0;i<lines.length;i++){
   if(i){const p=silence(c.linePauseSeconds);parts.push(p);count+=p.length;}starts.push(count/RATE);
   const ss=splitSentences(lines[i]);
   for(let j=0;j<ss.length;j++){if(j){const p=silence(c.sentencePauseSeconds);parts.push(p);count+=p.length;}
    const a=await sentence(ss[j]);statements.push({lineIndex:i,text:ss[j],start:count/RATE,end:(count+a.length)/RATE});parts.push(a);count+=a.length;}
  }
  parts.push(silence(.45));return {audio:concatenate(parts),starts,statements};
 }
 async function renderStorytelling(lines,explicit){
  const groups=deliveryPlan(lines,c.delivery,explicit),parts=[silence(.10)],starts=[],statements=[];let count=parts[0].length;
  for(let i=0;i<groups.length;i++){
   starts.push(count/RATE);
   for(const q of groups[i]){
    // One thought group is a single model inference; preserve natural interior punctuation.
    // Long authored lines are split at sentence boundaries only if necessary.
    let phrases=[q.text];if(q.text.length>170)phrases=splitSentences(q.text);
    for(let j=0;j<phrases.length;j++){
     const a=await sentence(phrases[j],Math.max(.75,Math.min(1.25,c.speed*q.speed)),q.gain);
     statements.push({lineIndex:i,text:phrases[j],start:count/RATE,end:(count+a.length)/RATE,speed:c.speed*q.speed,pauseAfter:q.pauseAfter});
     parts.push(a);count+=a.length;
     const last=i===groups.length-1&&q.phraseIndex===groups[i].length-1&&j===phrases.length-1;
     const p=silence(last?.12:j<phrases.length-1?.16:q.pauseAfter);parts.push(p);count+=p.length;
    }
   }
  }
  return {audio:concatenate(parts),starts,statements};
 }
 return {render,renderStorytelling,unsupported,release:()=>sess.release(),config:c};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2),text=args[args.indexOf('--text-file')+1],out=args[args.indexOf('--output')+1];
 if(!args.includes('--text-file')||!args.includes('--output'))throw Error('Usage: node scripts/native-narration.mjs --text-file FILE --output FILE.wav');
 const n=await createNativeHindi();try{const r=await n.renderStorytelling(fs.readFileSync(text,'utf8').split(/\r?\n/).filter(x=>x.trim()));writeWav(out,r.audio);fs.writeFileSync(out.replace(/\.wav$/i,'')+'.timing.json',JSON.stringify({language:'hi-IN',voice:n.config.voice,segmentStarts:r.starts,sentences:r.statements,unsupportedPhonemes:[...n.unsupported]},null,2));}finally{await n.release();}
}
