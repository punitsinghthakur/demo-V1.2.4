import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../models/kokoro/',import.meta.url));
export function verifyModels(dir=base){
 const lines=fs.readFileSync(path.join(dir,'SHA256SUMS'),'utf8').trim().split(/\r?\n/);
 if(lines.length!==6)throw Error('Incomplete model manifest');
 for(const line of lines){
  const [hash,file]=line.split(/\s+/);
  const p=path.join(dir,file);
  if(!fs.existsSync(p)||createHash('sha256').update(fs.readFileSync(p)).digest('hex')!==hash)
   throw Error('Missing or damaged local model file '+file+'. Restore models/kokoro from the full ZIP. Check Git LFS pointers.');
 }
}
export async function localBrowser(){
 const {ensureBrowser}=await import('@remotion/renderer');
 const result=await ensureBrowser({browserExecutable:process.env.UNTOLD_BROWSER||null,onBrowserDownload:()=>{throw Error('Browser missing. Run npm run setup:browser once online or set UNTOLD_BROWSER to a local Chromium executable.')}});
 if(!result?.path||!fs.existsSync(result.path))throw Error('No local Chromium executable');
 return result.path;
}
