import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {snapshot,changed} from '../scripts/watch-local.mjs';
import {verifyModels} from '../scripts/local-runtime.mjs';
import {readRawStory,validateAutoStory} from '../scripts/validate.mjs';
test('all bundled voice hashes match',()=>verifyModels());
test('reject incomplete local model manifest',()=>{
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'model-check-'));
 try{fs.writeFileSync(path.join(d,'SHA256SUMS'),'x');assert.throws(()=>verifyModels(d),/Incomplete/)}finally{fs.rmSync(d,{recursive:true})}
});
test('local watcher selects only new or modified JSON including dotted names',()=>{
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'watch-'));
 try{
 const write=(name,data)=>fs.writeFileSync(path.join(d,name),data);
 write('a.json','{}');write('old.json','{}');const b=snapshot(d);
 write('a.json','{"v":2}');write('v1.2.json','{}');write('a.txt','x');fs.unlinkSync(path.join(d,'old.json'));
 assert.deepEqual(changed(b,snapshot(d)).sort(),['a.json','v1.2.json']);
 }finally{fs.rmSync(d,{recursive:true})}
});
test('auto source usable in wizard without scene WAVs',()=>validateAutoStory(readRawStory('stories/bhopal-part-01.json')));
test('online TTS dependency removed',()=>assert.equal(JSON.parse(fs.readFileSync('package.json')).dependencies['msedge-tts'],undefined));
