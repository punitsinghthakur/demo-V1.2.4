import * as T from 'three';
import type {Scene3D,Config} from './types';
import {cueProgress,cueTime} from '../scripts/cues.mjs';
// Generic documentary reconstruction, not a map or engineering model of a real facility.
export function buildIndustrial(s:Scene3D,aspect:number,c:Config){
 const scene=new T.Scene(),day=s.lighting==='day',view=s.industrialView??'city';
 const sky=day?'#9bb6bf':'#152537';
 scene.background=new T.Color(sky);
 if(c.environment.fog)scene.fog=new T.FogExp2(sky,day?.008:.013);
 const cam=new T.PerspectiveCamera(46,aspect,.1,180);
 scene.add(new T.HemisphereLight(day?'#f6ecda':'#a8c6e1','#403933',day?2.0:1.4));
 const key=new T.DirectionalLight(day?'#fff4dc':'#b8ccff',day?2.4:1.2);key.position.set(-12,28,12);scene.add(key);
 const mats=new Map<string,T.MeshStandardMaterial>();
 // Original procedural fine plaster texture, shared only by walls.
 const tx=document.createElement('canvas');tx.width=tx.height=128;const tc=tx.getContext('2d')!;tc.fillStyle='#ddd9d0';tc.fillRect(0,0,128,128);let seed=42;for(let i=0;i<1200;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;tc.fillStyle=i%2?'#ffffff22':'#544b4022';tc.fillRect(seed%128,(seed>>>9)%128,2+(seed%3),1+(seed%2))}const tex=new T.CanvasTexture(tx);tex.colorSpace=T.SRGBColorSpace;
 const mat=(color:string,glow=false)=>{const k=color+glow;let m=mats.get(k);if(!m){m=new T.MeshStandardMaterial({color,roughness:.82,map:c.environment.textures&&['#c0a280','#9c8979','#a08f76','#b7a68e','#9daba9','#c0c3b7'].includes(color)?tex:null,...(glow?{emissive:color,emissiveIntensity:.52}:{})});mats.set(k,m)}return m};
 const box=(g:T.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,col:string,glow=false)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat(col,glow));o.position.set(x,y,z);g.add(o);return o};
 const base=new T.Mesh(new T.PlaneGeometry(120,120),mat(day?'#9b8d75':'#394348'));base.rotation.x=-Math.PI/2;scene.add(base);
 // Old-city street and vernacular roof terraces: explicitly schematic.
 const road='#46515b';box(scene,8,.07,75,0,.04,0,road);box(scene,65,.07,7,0,.05,-10,road);
 for(let i=0;i<7;i++)box(scene,.12,.08,2.4,0,.09,15-i*5,'#a99b79');
 let q=c.seed>>>0;const r=()=>((q=(Math.imul(q,1664525)+1013904223)>>>0)/4294967296);
 const house=(x:number,z:number,kind:number)=>{const g=new T.Group();g.position.set(x,0,z);scene.add(g);const w=3.6+r()*1.2,d=3.2+r()*1.2,h=2.6+r()*1.65,col=['#c0a280','#9c8979','#a08f76','#b7a68e'][kind%4];box(g,w,h,d,0,h/2,0,col);box(g,w+.32,.22,d+.32,0,h+.11,0,'#706a60');box(g,.8,1.45,.09,0,.73,d/2+.045,'#373a3b');for(const dx of [-w*.28,w*.28]){box(g,.70,.82,.09,dx,1.65,d/2+.05,'#282c32');box(g,.48,.60,.1,dx,1.65,d/2+.105,day?'#75939d':'#dab277',!day);box(g,.20,.69,.06,dx,1.65,d/2+.16,'#4e5154')}box(g,w+.13,.15,.23,0,h-.19,d/2+.08,'#c1a78a');return g;};
 for(let row=0;row<5;row++)for(const side of [-1,1]){const x=side*(7.4+r()*.6),z=18-row*6.2;house(x,z,row+(side>0?1:0));if(row>0)house(side*14.6,z-2,row+2)}
 // Background silhouettes and period-neutral street lamps.
 for(let i=0;i<12;i++){const x=-34+i*6.2,z=-31-(i%3)*3;box(scene,5,3+(i%4),5,x,1.5+(i%4)/2,z,day?'#9b9f99':'#53636e')}
 for(const z of [11,2,-7])for(const x of [-4.7,4.7]){box(scene,.16,3.1,.16,x,1.55,z,'#454d4f');box(scene,.85,.13,.15,x+(x<0?.35:-.35),3.04,z,'#4f5555');box(scene,.43,.13,.29,x+(x<0?.7:-.7),2.99,z,day?'#c9c9b4':'#e0c17e',!day)}
 
 // Generic industrial silhouette deliberately avoids actual tank arrangements, pipes, controls or dimensions.
 const plant=new T.Group();plant.position.set(-14,0,-19);scene.add(plant);
 box(plant,16,.2,11,0,.1,0,'#5f635f');box(plant,11,4.2,7,-1,2.1,0,'#9daba9');
 box(plant,11.4,.35,7.3,-1,4.35,0,'#505b61');box(plant,3.1,6,3,5,3,-1,'#78858b');
 for(const x of [-5,0,4])box(plant,.9,7.4+x*.15,.9,x,3.7+x*.075,-3.9,'#768b91');
 for(const x of [-6,6]){const silo=new T.Mesh(new T.CylinderGeometry(1.1,1.1,3.9,18),mat('#899797'));silo.position.set(x,1.95,-4.1);plant.add(silo)}
 for(const x of [-5,-2,1])box(plant,1.5,.65,.12,x,2.5,3.57,'#9cb6b9',!day);
 // Hospital / memorial generic facades; no claim of exact locations.
 const hosp=new T.Group();hosp.position.set(15,0,-17);scene.add(hosp);
 box(hosp,13,5,7,0,2.5,0,'#c0c3b7');box(hosp,5,3,4,0,1.5,5,'#a0aba8');
 for(const x of [-4,-2,2,4])for(const y of [1.5,3.6])box(hosp,1.1,.8,.09,x,y,3.55,day?'#608c9a':'#e5ce96',!day);
 box(hosp,.4,1.5,.12,0,4.7,3.65,'#a94f43');box(hosp,1.5,.4,.12,0,4.7,3.66,'#a94f43');
 const memorial=new T.Group();memorial.position.set(0,0,18);scene.add(memorial);
 if(view==='memorial'){box(memorial,6,.3,4,0,.15,0,'#a0a39b');box(memorial,2.2,3.4,.8,0,2,0,'#8e8f86');box(memorial,5,.4,1,0,.5,1.4,'#6b7777');}
 // Neutral figures, no injury detail. Movement is cue-gated.
 const people=Array.from({length:view==='hospital'?10:7},(_,i)=>{const g=new T.Group();scene.add(g);
 const col=['#bd8974','#6e99a6','#d5b073','#8c9a83'][i%4];box(g,.36,.62,.22,0,.96,0,col);const head=new T.Mesh(new T.SphereGeometry(.135,10,8),mat('#ca9c7d'));head.position.set(0,1.43,0);g.add(head);
 const legs=[-.11,.11].map(x=>{const l=new T.Group();l.position.set(x,.66,0);g.add(l);box(l,.14,.55,.16,0,-.25,0,'#38444b');return l});return {g,legs,i}});
 const ambulance=new T.Group();scene.add(ambulance);box(ambulance,1.6,1.25,3.55,0,.94,0,'#e1ded3');box(ambulance,1.35,.58,.1,0,1.05,1.79,'#597d8b');box(ambulance,1.62,.16,3.56,0,1.30,0,'#b75141');box(ambulance,.48,.20,.45,0,1.72,0,'#ad4841',true);for(const x of [-.8,.8])for(const z of [-1.18,1.18]){const w=new T.Mesh(new T.CylinderGeometry(.25,.25,.17,12),mat('#26313b'));w.rotation.z=Math.PI/2;w.position.set(x,.26,z);ambulance.add(w)}
 // Stylized haze only, no concentration/location/dispersion model.
 const cv=document.createElement('canvas');cv.width=cv.height=128;const ctx=cv.getContext('2d')!;const grad=ctx.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'rgba(188,190,174,.65)');grad.addColorStop(.6,'rgba(188,190,174,.24)');grad.addColorStop(1,'rgba(188,190,174,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 const hazeTex=new T.CanvasTexture(cv);const haze=Array.from({length:20},(_,i)=>{const m=new T.SpriteMaterial({map:hazeTex,transparent:true,opacity:0,depthWrite:false});const o=new T.Sprite(m);o.position.set(-14+(i%5)*5,1.5+(i%3)*1.1,-12+Math.floor(i/5)*8);o.scale.set(13,7,1);scene.add(o);return o});
 const update=(t:number,p:number)=>{
  const hazeProgress=cueProgress(s,'gas_visual',t,0);for(const [i,h] of haze.entries()){h.material.opacity=hazeProgress*.35;h.position.x=-14+(i%5)*5+Math.sin(t*.18+i)*hazeProgress*1.2;}
  const walk=cueTime(s,'people_walk',t),moving=s.cues?.some(c=>c.action==='people_walk')??false;
  for(const {g,legs,i} of people){g.visible=view==='hospital'||!!s.assets?.includes('people');const xx=view==='hospital'?9+(i%4)*1.2:-3+(i%5)*1.3,zz=view==='hospital'?-9+Math.floor(i/4)*2.2:4+Math.floor(i/5)*2.7;g.position.set(xx,.1,zz+(moving?Math.min(walk*0.55,5):0));g.rotation.y=.25;legs.forEach((l,k)=>{l.rotation.x=moving?Math.sin(walk*4+k*Math.PI)*.4:0})}
  const amb=cueTime(s,'ambulance_move',t);ambulance.visible=view==='hospital';ambulance.position.set(11,.1,-7-Math.min(amb*.7,4));ambulance.rotation.y=Math.PI;
  if(view==='factory'){cam.position.set(-2-p*4,10-p*1.5,-6-p*1.5);cam.lookAt(-14,2.6,-19)}
  else if(view==='hospital'){cam.position.set(7+p*2,6.5,-3-p*2);cam.lookAt(15,2.5,-17)}
  else if(view==='memorial'){cam.position.set(9-p*2,6,29-p*2);cam.lookAt(0,1.5,18)}
  else{cam.position.set(12-p*4,15-p*2,29-p*5);cam.lookAt(0,1.9,-7)}
 };
 const dispose=()=>{const geo=new Set<T.BufferGeometry>();scene.traverse(o=>{if(o instanceof T.Mesh)geo.add(o.geometry);if(o instanceof T.Sprite)o.material.dispose()});geo.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());hazeTex.dispose();tex.dispose()};
 return {scene,camera:cam,update,dispose};
}
