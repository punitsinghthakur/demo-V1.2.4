import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {readStory,validate} from '../scripts/validate.mjs';
const demo=()=>readStory('stories/enhanced-demo.json');
test('enhanced story has original assets and sound',()=>{const s=demo();assert.equal(s.scenes[0].assets.length,4);assert.equal(s.scenes[0].audio.ambient,'nature');assert.equal(s.scenes.length,4)});
test('asset validation rejects duplicate and unavailable IDs',()=>{for(const a of [['car','car'],['spaceship'],'car']){const s=demo();s.scenes[0].assets=a;assert.throws(()=>validate(s),/assets/)}});
test('audio scheme rejects URL and unsafe relative filenames',()=>{for(const n of ['../hi.wav','https://site.com/n.mp3','foo.exe']){const s=demo();s.scenes[0].audio.narration=n;assert.throws(()=>validate(s),/narration/)}});
test('audio volume and ambient validation',()=>{const s=demo();s.scenes[0].audio.ambientVolume=1.2;assert.throws(()=>validate(s),/ambientVolume/);s.scenes[0].audio={ambient:'thunder'};assert.throws(()=>validate(s),/ambience/)});
test('generated ambience exists as local PCM wav',()=>{for(const k of ['nature','rain','river']){const b=fs.readFileSync('public/audio/'+k+'.wav');assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WAVE');assert.ok(b.length>500000)}});
test('strict modes still validate same assets after explicit overrides removed',()=>{for(const m of ['2d','3d']){const s=demo();s.config.animationMode=m;for(const x of s.scenes)delete x.animationMode;validate(s)}});
