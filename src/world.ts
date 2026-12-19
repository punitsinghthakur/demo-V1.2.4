import * as T from 'three';
import {cueProgress} from '../scripts/cues.mjs';
import {createActors} from './actors3d';
import {palette} from './palette';
import type {Config,Scene3D} from './types';
const seed=(n:number)=>{let a=n>>>0;return()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296)};
const smooth=(x:number)=>{const v=Math.max(0,Math.min(1,x));return v*v*(3-2*v)};
function surface(kind:'stone'|'ground'|'roof',repeat=1){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d')!,r=seed(kind==='stone'?8:12);
 ctx.fillStyle=kind==='ground'?'#626449':kind==='stone'?'#60594c':'#37484c';ctx.fillRect(0,0,256,256);
 if(kind==='stone')for(let y=0;y<256;y+=13){let x=y%26===0?-12:0;while(x<256){let w=12+r()*26;const v=83+Math.floor(r()*70);ctx.fillStyle='rgb('+v+','+(v-7)+','+(v-16)+')';ctx.fillRect(x+1,y+1,w-2,11);x+=w;}}
 else if(kind==='roof')for(let x=0;x<256;x+=10){ctx.fillStyle=x%20?'#e8e7e1':'#a5aaa9';ctx.fillRect(x,0,5,256);}
 else for(let i=0;i<1300;i++){const cols=['#70684c','#4c5842','#777662','#8d8774','#565d40'];ctx.fillStyle=cols[Math.floor(r()*cols.length)];const x=r()*256,y=r()*256;ctx.fillRect(x,y,2+r()*15,1+r()*5)}
 for(let i=0;i<1300;i++){ctx.fillStyle=r()>.5?'rgba(255,255,255,.10)':'rgba(0,0,0,.13)';ctx.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);tex.anisotropy=4;return tex;
}
export const heightAt=(x:number,z:number)=>{
 const walls=Math.pow(Math.max(0,Math.abs(x)-13)/16,1.7)*7;
 const far=Math.max(0,-z-25)*.18;
 return -.75+walls*(.86+.31*Math.sin(z*.11+x*.05)+.18*Math.cos(z*.23))+far+(.19+.07*Math.abs(x))*(Math.sin(x*.28+z*.17)+.5*Math.cos(z*.25-x*.18));
};
export function buildWorld(s:Scene3D,aspect:number,c:Config){
 const P=palette(s,c);
 const scene=new T.Scene(),night=s.lighting==='night',cloudy=s.lighting==='overcast';
 const sky=P.sky;scene.background=new T.Color(sky);if(c.environment.fog)scene.fog=new T.FogExp2(P.horizon,cloudy?.014:.010);
 const camera=new T.PerspectiveCamera(44,aspect,.1,300);
 scene.add(new T.HemisphereLight(night?'#9caacc':'#e1e8dc','#333a30',night?.58:1.5));
 const sun=new T.DirectionalLight(night?'#a2c1ff':cloudy?'#f0ebdf':'#fff0d5',night?.7:2.3);sun.position.set(-18,33,15);scene.add(sun);
 sun.castShadow=c.environment.shadows;const shadowSize=c.quality==='high'?2048:c.quality==='low'?512:1024;sun.shadow.mapSize.set(shadowSize,shadowSize);sun.shadow.camera.left=-42;sun.shadow.camera.right=42;sun.shadow.camera.top=42;sun.shadow.camera.bottom=-42;sun.shadow.normalBias=.08;
 const groundTex=surface('ground',32),stoneTex=surface('stone',2),roofTex=surface('roof',2);
 const stone=new T.MeshStandardMaterial({map:c.environment.textures?stoneTex:null,color:P.stone,roughness:.97});
 const groundMat=new T.MeshStandardMaterial({map:c.environment.textures?groundTex:null,roughness:.98,color:P.grass});
 const terrainGeo=new T.PlaneGeometry(130,158,112,112);terrainGeo.rotateX(-Math.PI/2);terrainGeo.translate(0,0,-23);const vert=terrainGeo.attributes.position;
 for(let i=0;i<vert.count;i++)vert.setY(i,heightAt(vert.getX(i),vert.getZ(i)));terrainGeo.computeVertexNormals();
 const terrainColors:number[]=[];for(let i=0;i<vert.count;i++){const x=vert.getX(i),z=vert.getZ(i),y=vert.getY(i);const shade=.84+.13*Math.sin(x*.39+z*.19)+.11*Math.cos(z*.34-x*.21);const tint=new T.Color(shade,shade,shade);if(y>18)tint.lerp(new T.Color('#e1e9e8'),Math.min(.65,(y-18)/25));terrainColors.push(tint.r,tint.g,tint.b)}terrainGeo.setAttribute('color',new T.Float32BufferAttribute(terrainColors,3));groundMat.vertexColors=true;
 const terrain=new T.Mesh(terrainGeo,groundMat);terrain.receiveShadow=true;scene.add(terrain);
 const mat=(color:string,emissive?:string)=>new T.MeshStandardMaterial({color,roughness:.88,...(emissive?{emissive,emissiveIntensity:night?1.6:.1}:{})});
 const wallMats=['#a79c85','#89949a','#b8b19e','#a3a9a7'].map(c=>mat(c));
 const roofMats=P.roof.map(color=>new T.MeshStandardMaterial({color,map:c.environment.textures?roofTex:null,roughness:.82}));
 const dark=mat('#262d2b'),windows=mat('#425966',night?'#ffc87d':undefined),gold=mat('#b78b38'),wood=mat('#57412f');
 const box=(parent:T.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material)=>{
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
 };
 const g=new T.Group();scene.add(g);const rng=seed(c.seed),temple=new T.Group();temple.position.set(0,Math.max(-.15,heightAt(0,-5)),-5);g.add(temple);
 box(temple,7,.65,8.4,0,.32,0,stone);box(temple,5.7,3.8,6.3,0,2.5,0,stone);
 const tower=new T.Mesh(new T.CylinderGeometry(1.1,2.6,5.4,8),stone);tower.position.set(0,5.6,-1.2);tower.castShadow=true;temple.add(tower);
 box(temple,2.9,.38,2.9,0,8.4,-1.2,wood);const finial=new T.Mesh(new T.ConeGeometry(.65,1.35,8),gold);finial.position.set(0,9.24,-1.2);temple.add(finial);
 box(temple,1.55,2.35,.10,0,1.83,3.19,dark);for(const x of [-1.95,1.95])box(temple,.7,1.15,.1,x,2.45,3.2,windows);
 for(let i=0;i<4;i++)box(temple,2.4,.16,1.45-i*.28,0,.08+i*.16,4.45-i*.14,stone);
 if(night){const glow=new T.PointLight('#f9b858',55,15,2);glow.position.set(0,2.4,4);temple.add(glow);}
 for(let zi=0;zi<5;zi++)for(let xi=0;xi<4;xi++){
  const x=(xi<2?-1:1)*(6.4+(xi%2)*5.2)+(rng()-.5)*1.25,z=8-zi*7.5+(rng()-.5)*2;
  if(Math.abs(x)<8&&Math.abs(z+5)<5)continue;
  const house=new T.Group();house.position.set(x,heightAt(x,z),z);g.add(house);house.rotation.y=(rng()-.5)*.28;
  const w=2.8+rng()*1.4,d=2.7+rng()*1.4,h=1.8+(rng()>.5?1.7:0);
  box(house,w,h,d,0,h/2,0,wallMats[(zi+xi)%4]);
 box(house,w+.15,.24,d+.15,0,.12,0,stone);
  const rw=w/2+.2,rd=d/2+.2;
  const roofGeo=new T.BufferGeometry(),verts=[-rw,0,-rd,rw,0,-rd,rw,0,rd,-rw,0,rd,0,.9,-rd,0,.9,rd];
  roofGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));roofGeo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1,.5,0,.5,1],2));
  roofGeo.setIndex([0,3,5,0,5,4,1,4,5,1,5,2,0,4,1,3,2,5]);roofGeo.computeVertexNormals();
  const roof=new T.Mesh(roofGeo,roofMats[(zi*2+xi)%4]);roof.material.side=T.DoubleSide;roof.position.y=h+.02;roof.castShadow=true;house.add(roof);
  box(house,.68,1.28,.06,0,.7,d/2+.035,dark);
 box(house,w+.16,.12,d+.1,0,h-.05,0,wood);
 if(h>3)box(house,w+.2,.15,.68,0,1.55,d/2+.27,wood);
  for(const xx of [-w*.29,w*.29])for(let yy=1;yy<h-.25;yy+=1.48)box(house,.52,.58,.06,xx,yy,d/2+.04,windows);
 }
 for(let i=0;i<50;i++){const x=(rng()-.5)*49,z=-44+rng()*68;if(Math.abs(x)<4||Math.abs(z+5)<6&&Math.abs(x)<13)continue;const q=.25+rng()*.85;const rock=new T.Mesh(new T.DodecahedronGeometry(q,0),stone);rock.position.set(x,heightAt(x,z)+q*.28,z);rock.scale.set(1.4,.68,1);rock.rotation.y=rng()*6;rock.castShadow=true;scene.add(rock);}
 // Instanced forest and varied silhouettes; avoid village and channel.
 const treeCount=c.quality==='low'?100:c.quality==='high'?320:190;
 const trunkGeo=new T.CylinderGeometry(.09,.14,1.4,6),leafGeo=new T.ConeGeometry(.85,2.4,7);
 const trunks=new T.InstancedMesh(trunkGeo,wood,treeCount),leaves=new T.InstancedMesh(leafGeo,mat(P.leaf),treeCount*2);
 const dummy=new T.Object3D();
 for(let i=0;i<treeCount;i++){let x=(rng()>.5?1:-1)*(14+rng()*39),z=-77+rng()*105;
 if(s.assets?.includes('car')&&Math.abs(x+15.3)<2.4)x-=3;if(s.assets?.includes('train')&&Math.abs(x-16.8)<2.4)x+=3;
 const y=heightAt(x,z),k=.7+rng()*1.15;dummy.position.set(x,y+.65*k,z);dummy.scale.set(k,k,k);dummy.rotation.y=rng()*6;dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);
 for(let j=0;j<2;j++){dummy.position.set(x,y+(1.7+j*.85)*k,z);dummy.scale.set(k*(1-j*.24),k,k*(1-j*.24));dummy.updateMatrix();leaves.setMatrixAt(i*2+j,dummy.matrix);leaves.setColorAt(i*2+j,new T.Color(P.leaf).multiplyScalar(.72+rng()*.65));}}scene.add(trunks,leaves);
 // Illustrative water surface, not a fluid simulation. Channel widens with flood.
 const waterGeo=new T.PlaneGeometry(2,94,30,88);waterGeo.rotateX(-Math.PI/2);waterGeo.translate(0,0,-15);const waterPos=waterGeo.attributes.position;
 const waterBase=Float32Array.from(waterPos.array as Float32Array);
 const waterMat=new T.MeshStandardMaterial({color:s.flood>0?'#a28a65':P.water,metalness:.08,roughness:.33,side:T.DoubleSide});
 const water=new T.Mesh(waterGeo,waterMat);water.receiveShadow=true;scene.add(water);
 const foamGeo=new T.BufferGeometry(),foamCount=110,foamData=new Float32Array(foamCount*6);foamGeo.setAttribute('position',new T.BufferAttribute(foamData,3));
 const foam=new T.LineSegments(foamGeo,new T.LineBasicMaterial({color:'#f1e7c7',transparent:true,opacity:.6}));foam.frustumCulled=false;scene.add(foam);
 const debris=Array.from({length:13},()=>box(scene,.6,.11,.16,0,0,0,wood));
 const rainCount=s.weather==='clear'?0:1600,rainGeo=new T.BufferGeometry(),rainData=new Float32Array(rainCount*6),drops=Array.from({length:rainCount},()=>[rng()*102-51,rng()*32,rng()*104-58,rng()]);rainGeo.setAttribute('position',new T.BufferAttribute(rainData,3));
 const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:s.weather==='snow'?'#eef6ff':'#c8deec',transparent:true,opacity:s.weather==='snow'?.65:.34,depthWrite:false}));rain.frustumCulled=false;scene.add(rain);
 const updateActors=createActors(scene,s,heightAt);
 const update=(t:number,p:number,initialFlood=0)=>{
  updateActors(t);
  const f=initialFlood+(s.flood-initialFlood)*smooth(cueProgress(s,'flood_rise',t,p)),waterWidth=2.1+f*23;
  for(let i=0;i<waterPos.count;i++){
   const bx=waterBase[i*3],z=waterBase[i*3+2],x=bx*waterWidth/2+Math.sin(z*.16)*2.1+3.3;
   const y=-.43+f*1.65+Math.sin(z*1.7-t*3+bx*5)*(.04+.24*f)+Math.cos(bx*8-z*.6+t*4)*(.025+.12*f);waterPos.setXYZ(i,x,y,z);
  }waterPos.needsUpdate=true;waterGeo.computeVertexNormals();waterMat.color.copy(new T.Color(P.water).lerp(new T.Color('#a28a65'),Math.min(1,f*1.5)));
  for(let i=0;i<foamCount;i++){const z=-60+((i*7.61+t*(2+f*6))%90),bx=Math.sin(i*13.1)*.86,x=bx*waterWidth/2+Math.sin(z*.16)*2.1+3.3,y=-.43+f*1.65+Math.sin(z*1.7-t*3+bx*5)*(.04+.24*f)+Math.cos(bx*8-z*.6+t*4)*(.025+.12*f)+.035;foamData.set([x-.2,y,z,x+.22,y,z+.38],i*6)}foamGeo.attributes.position.needsUpdate=true;
  debris.forEach((d,i)=>{const z=-60+(i*7.7+t*5)%90;d.visible=f>.23;d.position.set(Math.sin(i*7+t*.3)*waterWidth*.32+Math.sin(z*.16)*2.1+3.3,-.28+f*1.65,z);d.rotation.y=i+t*.7;});
  for(let i=0;i<drops.length;i++){const [x,y,z,dr]=drops[i],speed=s.weather==='snow'?1.4:13+dr*10,py=((y-t*speed)%32+32)%32,k=i*6,dx=s.weather==='snow'?Math.sin(t+i)*.45:0;rainData.set([x+dx,py,z,x+dx+.14,py+(s.weather==='snow'?.1:.65),z+.03],k);}
  rainGeo.attributes.position.needsUpdate=true;
  if(s.camera==='aerial'){camera.position.set(20-8*p,26-6*p,30+3*p);camera.lookAt(0,1,-9)}
  else if(s.camera==='orbit'){const a=.72-p*1.25;camera.position.set(Math.sin(a)*27,12+2*p,Math.cos(a)*27-6);camera.lookAt(0,3,-5)}
  else if(s.camera==='pan'){camera.position.set(-17+25*p,10,25);camera.lookAt(0,2,-6)}
  else {camera.position.set(10-5*p,7-1.1*p,23-7*p);camera.lookAt(0,3.3,-5)}
 };
 const dispose=()=>{const gs=new Set<T.BufferGeometry>(),ms=new Set<T.Material>();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments){gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])ms.add(m);}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());[groundTex,stoneTex,roofTex].forEach(t=>t.dispose());sun.shadow.map?.dispose();};
 return {scene,camera,update,dispose};
}
