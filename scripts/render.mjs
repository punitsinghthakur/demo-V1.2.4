import {localBrowser} from './local-runtime.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {configFor} from './config.mjs';
import {validate} from './validate.mjs';
import {prepareStory} from './prepare-story.mjs';
const args=process.argv.slice(2),input=args.find(a=>!a.startsWith('--'))||'stories/enhanced-demo.json';
try{
 const browserExecutable=await localBrowser();
 const {story}=await prepareStory(input,{fpsOverride:args.some(x=>['--documentary-review','--documentary-draft'].includes(x))?12:undefined}),smoke=args.includes('--smoke'),smoothPreview=args.includes('--smooth-preview'),draft=args.includes('--documentary-draft'),review=args.includes('--documentary-review'),preview=smoke||smoothPreview||args.includes('--preview');
 if(draft)story.settings={width:640,height:360,fps:12};
 if(review)story.settings={width:1280,height:720,fps:12};
 const mode=args.find(a=>a.startsWith('--mode='))?.split('=')[1],quality=args.find(a=>a.startsWith('--quality='))?.split('=')[1];
 if(mode||quality)story.config={...story.config,...(mode?{animationMode:mode}:{}),...(quality?{quality}:{})};
 if(args.includes('--override-scenes')&&mode&&mode!=='hybrid'){if(story.intro?.enabled)story.intro.mode='inherit';for(const sc of story.scenes){delete sc.animationMode;if(sc.config)delete sc.config.animationMode}}
 if(smoke)story.scenes=story.scenes.slice(0,3).map(s=>{const duration=Math.min(2,s.duration);return {...s,duration,...(s.cues?{cues:s.cues.filter(c=>c.at<=duration-.1).map(c=>({...c,duration:Math.min(c.duration,duration-c.at)}))}:{})}});
 validate(story);
 const cfg=configFor(story);
 fs.mkdirSync('out',{recursive:true});const stem=path.resolve('out',path.basename(input,'.json')+'-'+cfg.animationMode+(review?'-documentary-review':draft?'-documentary-draft':smoke?'-smoke':smoothPreview?'-smooth-preview':preview?'-preview':''));let out=stem+'.mp4';for(let n=2;fs.existsSync(out);n++)out=stem+'-'+n+'.mp4';
 const {bundle}=await import('@remotion/bundler');const {selectComposition,renderMedia}=await import('@remotion/renderer');
 const chromiumOptions={gl:process.env.RENDER_GL||'swangle'};
 const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts'),publicDir:path.resolve('public')});
 const composition=await selectComposition({browserExecutable,serveUrl,id:'UntoldStory',inputProps:story,chromiumOptions});
 let last=-1;
 await renderMedia({browserExecutable,composition,serveUrl,inputProps:story,chromiumOptions,codec:'h264',outputLocation:out,scale:(draft||review)?1:preview?.5:cfg.quality==='low'?.5:1,everyNthFrame:draft?3:smoothPreview?2:preview?3:1,concurrency:Math.max(1,Number(process.env.RENDER_CONCURRENCY)||1),imageFormat:'jpeg',jpegQuality:90,onProgress:({progress})=>{const n=Math.floor(progress*10);if(n!==last){last=n;console.log(n*10+'%')}}});
 if(!fs.existsSync(out)||fs.statSync(out).size<1024)throw Error('No usable MP4 generated');
 console.log('Rendered:',out);
}catch(e){console.error(e);process.exitCode=1;}
