import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chooseVoice,runWithVoice,EdgeFailure} from '../scripts/voice-choice.mjs';
import {align,edgeNarrator} from '../scripts/edge-hindi.mjs';
import {timedScene} from '../scripts/prepare-story.mjs';
const opts={defaultMode:'auto',autoVoice:'edge-madhur',rate:'-5%',pitch:'+0Hz'};
const choice=chooseVoice({},'config',opts);
test('workflow > story > project',()=>{
 assert.equal(choice.voice,'hi-IN-MadhurNeural');
 assert.equal(chooseVoice({voiceMode:'edge-swara'},'config',opts).voice,'hi-IN-SwaraNeural');
 assert.deepEqual(chooseVoice({voiceMode:'edge-swara'},'kokoro',opts),{mode:'kokoro'});
});
test('malformed modes and pitch fail before synthesis',()=>{
 assert.throws(()=>chooseVoice({},'other',opts));
 assert.throws(()=>chooseVoice({},'auto',{...opts,pitch:'0'}));
});
test('auto restarts compilation on Edge failure',async()=>{
 const calls=[];
 await runWithVoice(choice,async c=>{calls.push(c);if(c)throw new EdgeFailure('simulated')});
 assert.deepEqual(calls,[choice,null]);
});
test('forced Edge cannot switch, unrelated errors propagate',async()=>{
 await assert.rejects(runWithVoice({...choice,mode:'edge-swara'},async()=>{throw new EdgeFailure('failed')}),/failed/);
 await assert.rejects(runWithVoice(choice,async()=>{throw Error('disk')}),/disk/);
});
test('whole scene preserves word marks and action waits for last word',async()=>{
 const words=[{text:'आज',start:.1,end:.4},{text:'आओ',start:.5,end:.81},{text:'कल',start:.95,end:1.35}];
 const lines=['आज आओ।','कल।'];
 const r=await edgeNarrator(choice,()=>({words,audio:new Float32Array(36000)})).renderStorytelling(lines);
 assert.equal(r.statements[0].words.length,2);
 const s=timedScene({narration:{lines,actions:[{lineIndex:0,action:'people_walk'}]}},r,24,'test.wav');
 assert.ok(s.cues[0].at>=.81&&s.cues[0].at<.86);
 assert.equal(align(lines,words.slice(0,2)),null);
});
test('missing timestamps use real line duration plus gap',async()=>{
 const r=await edgeNarrator(choice,()=>({words:[],audio:new Float32Array(24000)})).renderStorytelling(['आज','कल']);
 assert.equal(r.statements[1].start,1.2);
 assert.equal(r.audio.length,52800);
});
test('both user choices and config wired into Actions',()=>{
 const y=fs.readFileSync('.github/workflows/render.yml','utf8');
 assert.match(y,/options: \[config, auto, edge-madhur, edge-swara, kokoro\]/);
 assert.match(y,/UNTOLD_VOICE: .*inputs.voice/);
});
