import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
const espeak=(await import(process.env.ESPEAK_MODULE?pathToFileURL(path.resolve(process.env.ESPEAK_MODULE)).href:'espeak-ng')).default;
const script=JSON.parse(fs.readFileSync('documentary/bhopal-script.json','utf8'));
const dir='public/audio/bhopal';fs.mkdirSync(dir,{recursive:true});
// PCM parsing handles RIFF chunks, synth voice is locally generated.
function pcm(w){let start=12,data,rate;for(;start+8<=w.length;){let id=w.toString('ascii',start,start+4),n=w.readUInt32LE(start+4);if(id==='fmt ')rate=w.readUInt32LE(start+12);if(id==='data')data=w.subarray(start+8,start+8+n);start+=8+n+(n%2)}if(!data||!rate)throw Error('WAV parse failed');return {rate,data}}
function wav(raw,rate){let h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(raw.length+36,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(raw.length,40);return Buffer.concat([h,raw])}
const sources=[
{title:'S1 | Department of Chemicals and Petrochemicals, Bhopal Gas Leak Disaster',url:'https://chemicals.gov.in/bhopal-gas-leak-disaster'},
{title:'S2 | ICMR Bhopal Gas Report, Introduction',url:'https://www.icmr.gov.in/icmrobject/custom_data/1720337800_bhopal_gas_report.pdf'},
{title:'S3 | ICMR clinical technical report',url:'https://www.icmr.gov.in/icmrobject/custom_data/1720338021_tech_rep_clinical.pdf'},
{title:'S4 | Supreme Court judgment, 14 March 2023 (reported by Patna High Court)',url:'https://patnahighcourt.gov.in/ILR/viewpdf.aspx?ID=MjQ2-JAMhx5q0cHQ%3D&T=EN'}
];
const scenes=[],timings=[];
for(let i=0;i<script.length;i++){let s=script[i],parts=[],starts=[],rate,total=0;const pause=(sec)=>{const b=Buffer.alloc(Math.round(rate*sec)*2);parts.push(b);total+=b.length};
 for(let j=0;j<s.lines.length;j++){const m=await espeak({arguments:['-v','hi','-s','146','-p','45','-a','125','-w','/out.wav',s.lines[j]]});const x=pcm(Buffer.from(m.FS.readFile('/out.wav')));if(rate&&rate!==x.rate)throw Error('Sample rate changed');rate=x.rate;if(j===0)pause(.25);else pause(.22);
 // Trim only the near-silent leading audio so cue aligns with actual onset; keep trailing pause.
 let offset=0;while(offset+2<x.data.length&&Math.abs(x.data.readInt16LE(offset))<100)offset+=2;offset=Math.max(0,offset-Math.floor(rate*.012)*2);
 starts.push(total/2/rate);const segment=x.data.subarray(offset);parts.push(segment);total+=segment.length;
 }
 pause(.45);const audio=Buffer.concat(parts),file='bhopal-'+String(i+1).padStart(2,'0')+'.wav';fs.writeFileSync('public/audio/'+file,wav(audio,rate));
 const duration=Math.ceil((total/2/rate)*24)/24;
 const cues=[s.action,s.extra].filter(Boolean).map(a=>({action:a.action,at:Math.ceil(starts[a.lineIndex]*24)/24,duration:Math.min(5,duration-Math.ceil(starts[a.lineIndex]*24)/24),line:a.line}));
 const assets=cues.some(x=>x.action==='people_walk')?['people']:[];
 scenes.push({type:'landscape',duration,caption:s.caption,chapter:s.chapter,...(s.info?{info:s.info}:{}),environment:'industrial_city',industrialView:s.view,weather:'clear',lighting:s.lighting,camera:'pan',flood:0,animationMode:s.mode,assets,audio:{narration:file,narrationVolume:.9},...(cues.length?{cues}:{})});
 timings.push({scene:i+1,chapter:s.chapter,duration,segmentStarts:starts,source:s.source,lines:s.lines,cues});console.log(i+1,duration.toFixed(2),starts.map(x=>x.toFixed(2)).join(','));
}
scenes.push({type:'timeline2d',duration:8,caption:'स्रोत और ऐतिहासिक दस्तावेज़',steps:['भारत सरकार • रसायन विभाग','ICMR • चिकित्सा अनुसंधान','सर्वोच्च न्यायालय • 2023'],note:'विस्तृत स्रोत और लिंक साथ दिए गए शोध दस्तावेज़ में।'});
const story={meta:{title:'भोपाल गैस त्रासदी — 1984',kind:'documentary',disclaimer:'सांकेतिक पुनर्निर्माण; वास्तविक फुटेज नहीं। कृत्रिम हिंदी वाचन।',sources},settings:{width:1280,height:720,fps:24},config:{animationMode:'hybrid',quality:'medium'},scenes};
fs.writeFileSync('stories/bhopal-1984.json',JSON.stringify(story,null,2));fs.writeFileSync('documentary/bhopal-timing.json',JSON.stringify(timings,null,2));console.log('Total',scenes.reduce((a,s)=>a+s.duration,0));
