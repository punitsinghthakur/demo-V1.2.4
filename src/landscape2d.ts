import {cueProgress} from '../scripts/cues.mjs';
import {drawActors} from './actors2d';
import type {Config,Scene3D} from './types';
import {palette,random} from './palette';
// Original illustrated landscape, drawn entirely in Canvas 2D (no WebGL).
export function drawLandscape(ctx:CanvasRenderingContext2D,w:number,h:number,s:Scene3D,c:Config,t:number,p:number,previous:number){
 const P=palette(s,c),r=random(c.seed),q=cueProgress(s,'flood_rise',t,p),f=previous+(s.flood-previous)*q*q*(3-2*q);
 ctx.clearRect(0,0,w,h);ctx.save();ctx.scale(w/1280,h/720);
 const rect=(x:number,y:number,a:number,b:number,col:string|CanvasGradient)=>{ctx.fillStyle=col;ctx.fillRect(x,y,a,b)};
 const poly=(pts:number[][],col:string|CanvasGradient)=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=col;ctx.fill()};
 const ellipse=(x:number,y:number,rx:number,ry:number,col:string)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()};
 const sky=ctx.createLinearGradient(0,0,0,420);sky.addColorStop(0,P.sky);sky.addColorStop(1,P.horizon);rect(0,0,1280,720,sky);
 ellipse(1020,100,38,38,s.lighting==='night'?'#e2edff':s.weather==='clear'?'#fff1bc':'#bac6cb');
 for(let i=0;i<12;i++){let x=(r()*1550+t*4)%1550-130,y=45+r()*145;ellipse(x,y,75+r()*85,13+r()*15,s.weather==='clear'?'#ffffff66':'#263f6055')}
 ctx.save();const zoom=s.camera==='push'?1+p*.14:1+p*.035;ctx.translate(640,360);ctx.scale(zoom,zoom);ctx.translate(-640+(s.camera==='pan'||s.camera==='orbit'?p*28-14:0),-360);
 for(let layer=0;layer<3;layer++){
  const base=280+layer*86;const pts=[[-100,720],[-100,base]];
  for(let x=-100;x<=1420;x+=60)pts.push([x,base-45-Math.abs(Math.sin(x*.008+layer*1.8)+.42*Math.cos(x*.017-layer))* (100+layer*18)]);
  pts.push([1420,720]);const hill=ctx.createLinearGradient(0,base-160,0,base+100);hill.addColorStop(0,[P.far,P.mid,P.grass][layer]);hill.addColorStop(1,[P.mid,P.grass,P.leaf][layer]);poly(pts,hill);
  for(let i=2;i<pts.length-2;i++){const [xx,yy]=pts[i];poly([[xx,yy],[pts[i+1][0],pts[i+1][1]],[xx+95,base+100]],i%2?'#122f3012':'#eef2d21a')}
  if(layer===0)for(let x=0;x<1400;x+=140){const y=base-45-Math.abs(Math.sin(x*.008)+.42*Math.cos(x*.017))*100;poly([[x-42,y+40],[x,y],[x+45,y+42],[x+7,y+30],[x-10,y+34]],'#eaf0e9aa')}
 }
 poly([[-100,510],[190,390],[470,441],[710,393],[1040,452],[1400,399],[1400,800],[-100,800]],P.grass);
 const center=(y:number)=>690+Math.sin(y*.012)*75+(y-390)*.24;
 const width=(y:number)=>12+(y-390)*(.40+f*.75)+f*38;
 const river:number[][]=[];for(let y=390;y<=790;y+=10)river.push([center(y)-width(y),y]);for(let y=790;y>=390;y-=10)river.push([center(y)+width(y),y]);
 const rg=ctx.createLinearGradient(0,390,0,790);rg.addColorStop(0,f>.3?'#ae9470':P.water);rg.addColorStop(1,f>.3?'#776149':'#277d99');poly(river,rg);
 ctx.save();ctx.beginPath();river.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.clip();
 for(let i=0;i<100;i++){const y=395+(r()*400+t*(32+f*75))%400,x=center(y)+(r()*2-1)*width(y);ctx.strokeStyle=i%3===0?'#fff5d9aa':'#edf8f53e';ctx.lineWidth=1+(y-390)/170;ctx.beginPath();ctx.moveTo(x-15,y);ctx.quadraticCurveTo(x,y-4,x+18+(y-390)*.05,y+1);ctx.stroke()}
 for(let i=0;i<12&&f>.25;i++){const y=400+(i*31+t*65)%390,x=center(y)+Math.sin(i*7+t)*width(y)*.65;ctx.save();ctx.translate(x,y);ctx.rotate(.35*t+i);rect(-12,-2,24,5,'#513b2a');ctx.restore()}
 ctx.restore();
 const tree=(x:number,y:number,k:number)=>{rect(x-3*k,y-23*k,6*k,26*k,'#574236');for(let j=0;j<3;j++)poly([[x-19*k,y-8*k-j*12*k],[x,y-52*k-j*10*k],[x+19*k,y-8*k-j*12*k]],j===2?P.leaf:P.mid)};
 for(let i=0;i<85;i++){const y=407+r()*290,x=r()*1380-50;if(Math.abs(x-center(y))>width(y)+45)tree(x,y,.35+(y-400)/220)}
 const house=(x:number,y:number,k:number,i:number)=>{
  const a=75*k,b=48*k,hh=(i%3===0?68:48)*k;ellipse(x+5*k,y+3*k,a*.85,8*k,'#172b333b');
  poly([[x-a/2,y],[x-a/2,y-hh],[x+a/2,y-hh],[x+a/2,y]],P.stone);
  poly([[x+a/2,y],[x+a/2+b*.42,y-b*.4],[x+a/2+b*.42,y-hh-b*.4],[x+a/2,y-hh]],'#716f64');
  poly([[x-a*.62,y-hh],[x,y-hh-24*k],[x+a*.62,y-hh],[x+a*.62+b*.42,y-hh-b*.4],[x+b*.42,y-hh-24*k-b*.4],[x,y-hh-24*k]],P.roof[i%4]);
  for(let j=0;j<4;j++)rect(x-a/2+j*a/4,y-hh+6*k,2*k,hh-8*k,'#74695735');
  rect(x-7*k,y-25*k,14*k,25*k,'#443d36');for(const d of [-.32,.20]){rect(x+a*d,y-hh+12*k,12*k,15*k,'#384b59');rect(x+a*d+2*k,y-hh+14*k,8*k,11*k,s.lighting==='night'?'#ffd18b':'#83c0cb')}
 };
 for(let i=0;i<14;i++){const y=442+Math.floor(i/4)*55,x=(i%4<2?220:905)+(i%2)*115+(r()-.5)*45;house(x,y,.47+(y-400)/250,i)}
 const x=460,y=492;ellipse(x,y+5,80,12,'#263b3944');rect(x-63,y-12,126,15,'#8b8170');rect(x-49,y-81,98,69,P.stone);
 for(let j=0;j<5;j++){const a=82-j*11;rect(x-a/2,y-82-j*14,a,14,j%2?'#9c9482':P.stone)}
 poly([[x-12,y-152],[x,y-179],[x+12,y-152]],'#d9ad58');rect(x-13,y-48,26,36,'#34434c');
 for(let j=0;j<4;j++)rect(x-27-j*4,y-12+j*3,54+j*8,3,'#c0b09d');
 drawActors(ctx,s,t);
 if(c.environment.fog&&s.weather!=='clear'){const mist=ctx.createLinearGradient(0,240,0,500);mist.addColorStop(0,'#d1e5ed00');mist.addColorStop(.3,'#d1e5ed55');mist.addColorStop(1,'#d1e5ed00');ctx.fillStyle=mist;ctx.fillRect(-100,240,1480,260)}
 ctx.restore();
 if(s.weather!=='clear'){ctx.strokeStyle=s.weather==='snow'?'#f7f8ffaa':'#e3f2ff55';ctx.lineWidth=1.3;for(let i=0;i<330;i++){const x=(r()*1280+t*32)%1280,y=(r()*720+t*(s.weather==='snow'?18:580))%720;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y+(s.weather==='snow'?2:19));ctx.stroke()}}
 ctx.restore();
}
