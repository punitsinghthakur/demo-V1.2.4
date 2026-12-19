import {cueFor,cueProgress,cueTime} from '../scripts/cues.mjs';
import * as T from 'three';
import type {Scene3D} from './types';
// Original lightweight demonstration assets. No collision or pathfinding.
export function createActors(scene:T.Scene,s:Scene3D,heightAt:(x:number,z:number)=>number){
 const enabled=new Set(s.assets??[]),updates:((t:number)=>void)[]=[];
 const material=(color:string)=>new T.MeshStandardMaterial({color,roughness:.76});
 const black=material('#29333d'),glass=material('#81c7d9'),silver=material('#b4b9b9'),ground=material('#726c5d'),skin=material('#ce9670');
 const box=(g:T.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);g.add(b);b.castShadow=true;return b};
 const sphere=(g:T.Object3D,r:number,x:number,y:number,z:number,m:T.Material)=>{const b=new T.Mesh(new T.SphereGeometry(r,10,8),m);b.position.set(x,y,z);g.add(b);return b};
 const group=()=>{const g=new T.Group();scene.add(g);return g};
 const strip=(x:number,width:number,m:T.Material,raise=.18)=>{
  const g=new T.PlaneGeometry(width,72,5,144);g.rotateX(-Math.PI/2);g.translate(x,0,-16);const p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,heightAt(p.getX(i),p.getZ(i))+raise);
  g.computeVertexNormals();const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;scene.add(mesh);
 };
 const land=(g:T.Group,x:number,z:number)=>g.position.set(x,heightAt(x,z)+.24,z);
 if(enabled.has('people')&&cueFor(s,'person_fall')){
  const x=-9.2,z=2.6,base=heightAt(x,z),rock=material('#8b8273'),ledge=4.8;
  box(scene,2.7,ledge,2.8,x,base+ledge/2,z,rock);
  const g=group(),coat=material('#cf594a');box(g,.46,.66,.27,0,1.04,0,coat);sphere(g,.17,0,1.56,0,skin);
  for(const side of [-1,1]){box(g,.17,.52,.19,side*.13,.4,0,black);box(g,.14,.45,.16,side*.31,1.02,0,coat);}
  updates.push(t=>{const p=cueProgress(s,'person_fall',t,0),travel=Math.min(1,p*2),X=x+travel*2.8,Z=z+travel*1.4,Y=base+ledge-(p*p)*ledge;g.position.set(X,Math.max(heightAt(X,Z)+.2,Y),Z);g.rotation.z=-Math.sin(Math.PI*p)*1.25;});
 }else if(enabled.has('people')){
  for(let i=0;i<4;i++){
   const g=group(),coat=material(['#c64d46','#326c9b','#dfa245','#41916f'][i]);
   box(g,.39,.59,.23,0,.94,0,coat);sphere(g,.145,0,1.41,0,skin);
   const legs: T.Group[]=[],arms:T.Group[]=[];
   for(const sign of [-1,1]){const leg=new T.Group();leg.position.set(sign*.11,.65,0);g.add(leg);box(leg,.14,.51,.16,0,-.24,0,black);box(leg,.17,.11,.27,0,-.53,.045,black);legs.push(leg);
    const arm=new T.Group();arm.position.set(sign*.265,1.15,0);g.add(arm);box(arm,.12,.43,.13,0,-.17,0,coat);arms.push(arm);}
   updates.push(t=>{t=cueTime(s,'people_walk',t);const z=-3+i*2+Math.sin(t*.6+i)*1.4;land(g,-4.8-i*.35,z);g.rotation.y=Math.cos(t*.6+i)>0?0:Math.PI;for(let j=0;j<2;j++){const swing=Math.sin(t*6+i+j*Math.PI)*.45;legs[j].rotation.x=swing;arms[j].rotation.x=-swing;}});
  }
 }
 if(enabled.has('car')){
  strip(-15.3,3.1,ground);const g=group(),paint=material('#de7746');
  box(g,1.5,.54,2.9,0,.54,0,paint);box(g,1.22,.64,1.35,0,1.0,-.15,paint);box(g,1.13,.38,.05,0,1.02,.55,glass);box(g,1.13,.38,.05,0,1.02,-.85,glass);
  for(const x of [-.78,.78])for(const z of [-.92,.92]){const w=new T.Mesh(new T.CylinderGeometry(.30,.30,.18,14),black);w.rotation.z=Math.PI/2;w.position.set(x,.31,z);g.add(w);}
  for(const x of [-.50,.50])box(g,.24,.16,.05,x,.58,1.48,material('#ffe7a1'));
  updates.push(t=>land(g,-15.3,1+(cueTime(s,'car_move',t)*2.6)%28));
 }
 if(enabled.has('train')){
  const x=16.8;strip(x,2.6,ground);
  for(const offset of [-.58,.58])strip(x+offset,.12,silver,.23);
  const g=group(),red=material('#bc4d44'),cream=material('#e9b960');
  for(let i=0;i<3;i++){const z=-i*4.1;box(g,1.65,1.45,3.8,0,1.04,z,i?cream:red);box(g,1.78,.15,3.95,0,1.85,z,black);for(const sign of [-1,1])for(let j=0;j<3;j++){box(g,.04,.44,.51,sign*.84,1.36,z+(j-1)*1.05,glass);box(g,.16,.36,.42,sign*.69,.26,z+(j-1)*1.05,black);}}
  updates.push(t=>{t=cueTime(s,'train_move',t);const z=5+(t*2.2)%30;g.position.set(x,heightAt(x,z)+.22,z);});
 }
 if(enabled.has('helicopter')){
  const g=group(),body=material('#e9ae40');const cabin=sphere(g,.9,0,0,0,body);cabin.scale.set(.95,.72,1.45);
  const cockpit=sphere(g,.61,0,.12,.66,glass);cockpit.scale.set(1.1,.8,.91);
  box(g,.24,.22,2.65,0,.15,-1.82,body);box(g,.15,.83,.69,0,.49,-3,body);
  for(const x of [-.54,.54]){box(g,.1,.10,2.05,x,-.81,0,black);box(g,.08,.64,.10,x,-.52,.45,silver);box(g,.08,.64,.1,x,-.52,-.44,silver);}
  const rot=new T.Group();rot.position.y=.92;g.add(rot);box(rot,.14,.06,4.65,0,0,0,black);box(rot,4.65,.06,.14,0,0,0,black);
  updates.push(t=>{t=cueTime(s,'helicopter_move',t);g.position.set(-9+Math.sin(t*.45)*7,10.5+Math.sin(t*.65)*.45,-10+Math.cos(t*.35)*4);g.rotation.y=.35+t*.1;rot.rotation.y=t*18;});
 }
 return (t:number)=>updates.forEach(fn=>fn(t));
}
