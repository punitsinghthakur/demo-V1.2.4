import fs from 'node:fs';
import path from 'node:path';
import {createInterface} from 'node:readline/promises';
import {spawnSync} from 'node:child_process';
import {readStory,readRawStory,validateAutoStory} from './validate.mjs';
const files=fs.readdirSync('stories').filter(x=>/\.json$/i.test(x)).sort();
const rl=createInterface({input:process.stdin,output:process.stdout});
async function choose(title,options,defaultIndex=0){
 console.log('\n'+title);options.forEach((x,i)=>console.log((i+1)+'. '+x));
 const n=(await rl.question('Choose ['+(defaultIndex+1)+']: ')).trim();
 const i=n===''?defaultIndex:Number(n)-1;
 if(!Number.isInteger(i)||i<0||i>=options.length)throw Error('Invalid choice.');
 return i;
}
try{
 const i=await choose('Story file',files,Math.max(0,files.indexOf('bhopal-part-01.json')));
 const file=path.join('stories',files[i]),raw=readRawStory(file);
 const story=raw.autoNarration===true?validateAutoStory(raw):readStory(file);
 const mode=['keep','2d','3d','hybrid'][await choose('Animation mode',['Keep story settings','2D only','3D only','Hybrid'])];
 if(mode==='3d'&&story.scenes.some(s=>s.type==='timeline2d'))throw Error('3D-only cannot render a 2D timeline. Choose Hybrid or a landscape-only story.');
 const quality=['low','medium','high'][await choose('Render quality',['Low (old PC)','Medium','High'],0)];
 const preset=['--preview','--smooth-preview',''][await choose('Render preset',['Fast preview (8 fps for 24fps input)','Smooth preview (12 fps for 24fps input)','Full render (story fps)'])];
 rl.close();
 const args=['scripts/render.mjs',path.join('stories',files[i]),'--quality='+quality];
 if(mode!=='keep')args.push('--mode='+mode,...(mode==='hybrid'?[]:['--override-scenes']));
 if(preset)args.push(preset);
 console.log('\nRunning:',process.execPath,...args);
 const result=spawnSync(process.execPath,args,{stdio:'inherit',env:process.env});
 if(result.error)throw result.error;
 process.exitCode=result.status??1;
}catch(e){rl.close();console.error(e.message);process.exitCode=1}
