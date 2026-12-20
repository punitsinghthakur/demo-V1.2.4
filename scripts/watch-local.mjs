import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {ROOT} from './native-narration.mjs';
import {localBrowser} from './local-runtime.mjs';
export function snapshot(dir){
 const files=new Map();
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
  if(!e.isFile()||!e.name.endsWith('.json'))continue;
  try{files.set(e.name,createHash('sha256').update(fs.readFileSync(path.join(dir,e.name))).digest('hex'))}catch{}
 }
 return files;
}
export function changed(previous,current){
 return [...current.keys()].filter(f=>previous.get(f)!==current.get(f));
}
async function start(){
 process.chdir(ROOT);await localBrowser();
 let previous=snapshot('stories'),pending=new Map();
 console.log('Watching stories/ for saved JSON changes. Existing files skipped. Stop with Ctrl+C.');
 for(;;){
  await new Promise(r=>setTimeout(r,1500));
  const now=snapshot('stories');
  for(const file of changed(previous,now))pending.set(file,now.get(file));
  for(const file of pending.keys())if(!now.has(file))pending.delete(file);
  const next=[...pending.keys()].find(f=>previous.get(f)===now.get(f));
  previous=now;
  if(!next)continue;
  pending.delete(next);
  console.log('Local render:',next);
  const code=await new Promise((resolve,reject)=>{
   const child=spawn(process.execPath,['scripts/render.mjs',path.join('stories',next)],{stdio:'inherit'});
   child.on('error',reject);child.on('exit',resolve);
  });
  if(code!==0)console.error('Render failed. Save a corrected JSON to retry:',next);
 }
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url)await start();
