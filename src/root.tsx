import React,{useLayoutEffect,useRef,useMemo} from 'react';
import {AbsoluteFill,Audio,Composition,Sequence,useCurrentFrame,useVideoConfig,staticFile,delayRender,continueRender} from 'remotion';
import * as T from 'three';
import {buildIndustrial} from './industrial';
import {drawIndustrial} from './industrial2d';
import {buildWorld} from './world';
import {activeLine,cueProgress} from '../scripts/cues.mjs';
import {configFor,modeFor} from '../scripts/config.mjs';
import {introFor,introFrames,introScene} from '../scripts/intro.mjs';
import {drawLandscape} from './landscape2d';
import type {Story,Scene3D,Timeline,Config} from './types';
import demo from '../stories/demo-hybrid.json';
const cardFont='NotoDeva, sans-serif';
if(typeof document!=='undefined'){const handle=delayRender('Hindi font');const font=new FontFace('NotoDeva','url('+staticFile('fonts/NotoSansDevanagari-Bold.ttf')+')',{weight:'700'});font.load().then(f=>document.fonts.add(f)).catch(()=>{}).finally(()=>continueRender(handle));}
const World:React.FC<{s:Scene3D;initialFlood:number;frames:number;c:Config}>=({s,initialFlood,frames,c})=>{
 const canvas=useRef<HTMLCanvasElement>(null),ctx=useRef<{world:ReturnType<typeof buildWorld>;renderer:T.WebGLRenderer}|null>(null);
 const frame=useCurrentFrame(),{fps,width,height}=useVideoConfig();
 useLayoutEffect(()=>{
  if(!canvas.current)return;
  const renderer=new T.WebGLRenderer({canvas:canvas.current,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(width,height,false);renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;renderer.shadowMap.enabled=c.environment.shadows;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const world=s.environment==='industrial_city'?buildIndustrial(s,width/height,c):buildWorld(s,width/height,c);ctx.current={world,renderer};
  return()=>{ctx.current=null;world.dispose();renderer.dispose();renderer.forceContextLoss();};
 },[s,width,height,c]);
 useLayoutEffect(()=>{const q=ctx.current;if(q){q.world.update(frame/fps,Math.min(1,frame/Math.max(1,frames-1)),initialFlood);q.renderer.render(q.world.scene,q.world.camera)}},[frame,s,fps,frames,initialFlood]);
 return <canvas ref={canvas} style={{width:'100%',height:'100%',display:'block'}}/>;
};
const Illustrated:React.FC<{s:Scene3D;initialFlood:number;frames:number;c:Config}>=({s,initialFlood,frames,c})=>{
 const canvas=useRef<HTMLCanvasElement>(null),frame=useCurrentFrame(),{width,height,fps}=useVideoConfig();
 useLayoutEffect(()=>{const ctx=canvas.current?.getContext('2d');if(ctx){if(s.environment==='industrial_city')drawIndustrial(ctx,width,height,s,c,frame/fps,frame/Math.max(1,frames-1));else drawLandscape(ctx,width,height,s,c,frame/fps,frame/Math.max(1,frames-1),initialFlood)}},[s,c,width,height,fps,frame,frames,initialFlood]);
 return <canvas ref={canvas} width={width} height={height} style={{width:'100%',height:'100%'}}/>;
};
const HybridOverlay:React.FC<{s:Scene3D;initialFlood:number;frames:number}>=({s,initialFlood,frames})=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig(),p=f/Math.max(1,frames-1),q=cueProgress(s,'flood_rise',f/fps,p),level=initialFlood+(s.flood-initialFlood)*q*q*(3-2*q);
 return <div style={{position:'absolute',top:'13%',right:'4%',width:'19%',background:'#152f42e8',border:'1px solid #a8cad5',borderRadius:10,padding:'1.3%',color:'#fff',fontSize:'1.8vw'}}>
 <div>जलस्तर संकेत</div><div style={{height:'1vw',background:'#365865',borderRadius:4,marginTop:'10%'}}><div style={{height:'100%',width:Math.max(4,level*100)+'%',background:'#f4c76d',borderRadius:4}}/></div><div style={{fontSize:'1.25vw',marginTop:'5%'}}>दृश्यात्मक अनुमान</div></div>
};
const TimelineCard:React.FC<{s:Timeline}>=({s})=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig();return <AbsoluteFill style={{background:'linear-gradient(135deg,#182635,#080f18)',padding:'9%',justifyContent:'center',fontFamily:cardFont,color:'#f4f2e9'}}>
 <div style={{fontSize:'4.3vw',fontWeight:800,marginBottom:'5%'}}>{s.caption}</div><div style={{display:'flex',alignItems:'center',gap:18}}>
 {s.steps.map((x,i)=><React.Fragment key={i}>{i>0&&<div style={{width:28,height:2,background:'#8ba2aa'}}/>}<div style={{flex:1,opacity:Math.min(1,Math.max(.25,(f/fps-i*.6)*2)),border:'1px solid #59707f',borderRadius:14,padding:'3%',background:'#263947',fontSize:'3vw',fontWeight:700}}>{x}</div></React.Fragment>)}
 </div><div style={{marginTop:'4%',fontSize:'2.2vw',color:'#b2c7d0'}}>{s.note}</div></AbsoluteFill>;
};
const IndustrialInfo:React.FC<{s:Scene3D}>=({s})=>{
 if(!s.info)return null;
 return <div style={{position:'absolute',right:'4%',top:'16%',width:'42%',background:'#122732ed',border:'1px solid #76909d',boxShadow:'0 8px 24px #0004',borderRadius:12,padding:'2.2%',color:'#f4efe4',fontFamily:cardFont}}>
 <div style={{fontSize:'2.3vw',color:'#b6ccd5',fontWeight:700,marginBottom:12}}>{s.info.heading}</div>
 {s.info.stat&&<div style={{fontSize:'5.1vw',lineHeight:1.15,color:'#f2c477',fontWeight:800}}>{s.info.stat}</div>}
 {s.info.detail&&<div style={{fontSize:'2vw',lineHeight:1.4,marginTop:10}}>{s.info.detail}</div>}
 {(s.info.items??[]).map((x,i)=><div key={i} style={{display:'flex',gap:'8%',alignItems:'center',fontSize:'2.05vw',padding:'7px 0',borderBottom:i===s.info!.items!.length-1?'none':'1px solid #657d87'}}><div style={{width:8,height:8,borderRadius:8,background:'#edc077'}}/>{x}</div>)}
 </div>
};
const SceneCaption:React.FC<{s:Scene3D}>=({s})=>{const frame=useCurrentFrame(),{fps}=useVideoConfig();return <>{activeLine(s,frame/fps)}</>};
const Opening:React.FC<{story:Story}>=({story})=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig(),i=introFor(story)!,s=useMemo(()=>introScene(story),[story]),c=useMemo(()=>configFor(story,s??undefined),[story,s]),mode=s?modeFor(story,s):'2d';
 const p=i.titleAnimation?Math.min(1,f/Math.max(1,fps*.42)):1;
 const accent={historical:'#e8c68e',suspense:'#9abdd3',emotional:'#e3bea7',informative:'#92d2ca'}[i.style];
 return <AbsoluteFill style={{fontFamily:cardFont,background:'#101a25'}}>
 {s&&<AbsoluteFill>{mode==='2d'?<Illustrated s={s} initialFlood={s.flood} frames={introFrames(story,fps)} c={c}/>:<World s={s} initialFlood={s.flood} frames={introFrames(story,fps)} c={c}/>}</AbsoluteFill>}
 <AbsoluteFill style={{background:'linear-gradient(90deg,#07111beF 0%,#101a24b9 48%,#0c17264d 100%)'}}/>
 <Audio src={staticFile('audio/'+i.narration)} volume={.94}/>
 {i.music&&<Audio src={staticFile('audio/intro-original-pad.wav')} volume={.13}/>}
 <div style={{position:'absolute',left:'8%',right:'9%',top:'32%',opacity:p,transform:`translateY(${(1-p)*18}px)`,color:'#f8f4e9'}}>
 <div style={{height:5,width:'10%',background:accent,marginBottom:'2%'}}/>
 <div style={{fontSize:'5.8vw',lineHeight:1.25,fontWeight:700,textShadow:'0 3px 15px #0008'}}>{i.title}</div>
 <div style={{fontSize:'2.1vw',marginTop:'2%',color:accent}}>{story.meta.kind==='documentary'?'ऐतिहासिक वृत्तचित्र':'कहानी'}</div>
 </div>
 {story.meta.kind==='documentary'&&<div style={{position:'absolute',bottom:'5%',right:'5%',color:'#e8e8e8',fontSize:'1.45vw'}}>दृश्यात्मक पुनर्निर्माण</div>}
 </AbsoluteFill>
};
export const Episode:React.FC<Story>=(story)=>{
 const {fps}=useVideoConfig();const configs=useMemo(()=>story.scenes.map(s=>configFor(story,s)),[story.config,story.scenes]);let start=introFrames(story,fps),initialFlood=0;
 return <AbsoluteFill style={{background:'#111820',fontFamily:cardFont}}>
 {start>0&&<Sequence from={0} durationInFrames={start} name="Opening"><Opening story={story}/></Sequence>}
 {story.scenes.map((s,i)=>{const from=start,frames=Math.max(1,Math.round(s.duration*fps)),prev=initialFlood;start+=frames;if(s.type!=='timeline2d')initialFlood=s.flood;const c=configs[i],mode=modeFor(story,s);return <Sequence key={i} from={from} durationInFrames={frames} name={s.type}>
 {s.audio?.ambient&&<Audio src={staticFile('audio/'+s.audio.ambient+'.wav')} loop volume={(s.audio.ambientVolume??.55)*((s.audio.narration||s.cues?.some(c=>c.narration)) ? .35:1)}/>}
 {(s.cues??[]).filter(c=>c.narration).map(c=><Sequence key={c.action} from={Math.ceil(c.at*fps)} durationInFrames={Math.max(1,Math.round(c.duration*fps))} layout="none"><Audio src={staticFile('audio/'+c.narration)} volume={s.audio?.narrationVolume??.9}/></Sequence>)}
 {s.audio?.narration&&<Audio src={staticFile('audio/'+s.audio.narration)} volume={s.audio.narrationVolume??.9}/>}
 <AbsoluteFill style={{filter:`saturate(${c.colors.saturation}) brightness(${c.colors.brightness}) contrast(${c.colors.contrast})`}}>{s.type==='timeline2d'?<TimelineCard s={s}/>:mode==='2d'?<Illustrated s={s} initialFlood={prev} frames={frames} c={c}/>:<World s={s} initialFlood={prev} frames={frames} c={c}/>}</AbsoluteFill>
 {s.type!=='timeline2d'&&s.environment==='industrial_city'&&mode!=='3d'&&<IndustrialInfo s={s}/>}
 {s.type!=='timeline2d'&&s.environment==='mountain_valley'&&mode==='hybrid'&&<HybridOverlay s={s} initialFlood={prev} frames={frames}/>}
 <div style={{position:'absolute',top:'4%',left:'4%',padding:'0.6% 1.1%',borderRadius:5,background:'#111a24c9',color:'#e4e8ec',fontSize:'1.8vw',fontWeight:600}}>{story.meta.kind==='fictional_demo'?'काल्पनिक प्रदर्शन':'दृश्यात्मक पुनर्निर्माण'}</div>
 {s.type!=='timeline2d'&&s.chapter&&<div style={{position:'absolute',top:'4%',right:'4%',fontSize:'1.85vw',fontWeight:700,color:'#f2e5d4',background:'#10242fc4',padding:'0.6% 1.1%',borderRadius:5}}>{s.chapter}</div>}
 {s.type!=='timeline2d'&&<div style={{position:'absolute',bottom:'6%',left:'5%',right:'5%',textAlign:'center',color:'#fff',fontWeight:700,fontSize:s.environment==='industrial_city'?'2.65vw':'3.1vw',textShadow:'0 2px 6px #000',background:'#101720a0',borderRadius:10,padding:'1.25%'}}><SceneCaption s={s}/></div>}
 </Sequence>})}
 </AbsoluteFill>;
};
export const Root:React.FC=()=> <Composition id="UntoldStory" component={Episode} width={1280} height={720} fps={24} durationInFrames={720} defaultProps={demo as Story} calculateMetadata={({props})=>({width:props.settings.width,height:props.settings.height,fps:props.settings.fps,durationInFrames:introFrames(props,props.settings.fps)+props.scenes.reduce((a,s)=>a+Math.max(1,Math.round(s.duration*props.settings.fps)),0)})}/>;
