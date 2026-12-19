import fs from 'node:fs';import path from 'node:path';import {ROOT,RATE,createNativeHindi,writeWav,config} from './native-narration.mjs';import {introFor} from './intro.mjs';
const args=process.argv.slice(2),get=k=>{const i=args.indexOf(k);return i>=0?args[i+1]:undefined};
if(!get('--story')||!get('--text-file'))throw Error('Usage: npm run intro:generate -- --story stories/example.json --text-file intro.txt [--duration 5] [--style historical]');
const file=path.resolve(get('--story')),story=JSON.parse(fs.readFileSync(file,'utf8')),text=fs.readFileSync(get('--text-file'),'utf8').trim(),style=get('--style')??'historical',duration=Number(get('--duration')??5);
const local=path.basename(file,'.json').replace(/[^\w-]/g,'-')+'-intro.wav';
story.intro={enabled:true,duration,style,title:get('--title')??story.meta.title,narration:local,titleAnimation:true,music:true,mode:'inherit'};
introFor(story);
const n=await createNativeHindi(config({delivery:style}));try{
 const r=await n.renderStorytelling([text],[[{text,speed:1.1,pauseAfter:0}]]);
 if(r.audio.length/RATE>duration)throw Error('Intro voice exceeds '+duration+' seconds. Shorten text; no clipping or rushed fallback.');
 writeWav(path.join(ROOT,'public/audio',local),r.audio);
 const out=file.replace(/\.json$/i,'')+'-with-intro.json';fs.writeFileSync(out,JSON.stringify(story,null,2)+'\n');console.log('Created',out,r.audio.length/RATE,'seconds spoken');
}finally{await n.release()}
