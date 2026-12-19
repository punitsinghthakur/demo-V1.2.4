import {modeFor,configFor} from './config.mjs';
export const introStyles=['historical','suspense','emotional','informative'];
export function introFor(story){
 const i=story.intro;if(!i||i.enabled===false)return null;
 if(i.enabled!==true||!Number.isFinite(i.duration)||i.duration<2||i.duration>5||!introStyles.includes(i.style)||typeof i.title!=='string'||!i.title.trim()||!['inherit','2d','3d','hybrid'].includes(i.mode)||typeof i.titleAnimation!=='boolean'||typeof i.music!=='boolean'||typeof i.narration!=='string'||!/^[A-Za-z0-9_-]+\.wav$/i.test(i.narration))throw Error('Invalid intro: enabled, duration 2–5, style, title, mode, titleAnimation, music, local WAV required');
 const global=configFor(story).animationMode;if(global!=='hybrid'&&i.mode!=='inherit'&&i.mode!==global)throw Error('Intro mode conflicts with strict global mode');
 return i;
}
export function introFrames(story,fps){const i=introFor(story);return i?Math.round(i.duration*fps):0}
export function introScene(story){
 const i=introFor(story);if(!i)return null;
 const b=story.scenes.find(s=>s.type!=='timeline2d');if(!b)return null;
 const sc={...b,caption:i.title,duration:i.duration,assets:[],audio:undefined,cues:[],chapter:undefined,info:undefined,config:b.config?{...b.config}:undefined};
 delete sc.animationMode;if(sc.config)delete sc.config.animationMode;
 if(i.mode!=='inherit')sc.animationMode=i.mode;
 // global hybrid uses selected intro mode or inherited scene mode
 else if(configFor(story).animationMode==='hybrid')sc.animationMode=modeFor(story,b);
 return sc;
}
