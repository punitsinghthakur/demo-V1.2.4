import type {Scene3D,Config} from './types';
import {cueProgress,cueTime} from '../scripts/cues.mjs';
export function drawIndustrial(ctx:CanvasRenderingContext2D,w:number,h:number,s:Scene3D,c:Config,t:number,p:number){
 ctx.clearRect(0,0,w,h);ctx.save();ctx.scale(w/1280,h/720);
 const day=s.lighting==='day',view=s.industrialView??'city',sky=ctx.createLinearGradient(0,0,0,500);sky.addColorStop(0,day?'#8ba9ba':'#102136');sky.addColorStop(1,day?'#e5d4b7':'#536474');ctx.fillStyle=sky;ctx.fillRect(0,0,1280,720);
 const rect=(x:number,y:number,a:number,b:number,col:string)=>{ctx.fillStyle=col;ctx.fillRect(x,y,a,b)};
 const poly=(pts:number[][],col:string)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 const ell=(x:number,y:number,a:number,b:number,col:string)=>{ctx.beginPath();ctx.fillStyle=col;ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fill()};
 if(day)ell(1070,95,45,45,'#f8e5bf');else ell(1060,100,27,27,'#d5dce0');
 for(let i=0;i<17;i++){const x=i*83-28,y=295+Math.sin(i*2)*40;rect(x,y,76,200,'#52626b');rect(x+8,y-12,60,15,'#465762')}
 rect(0,490,1280,230,'#555c5d');poly([[480,490],[810,490],[1130,720],[160,720]],'#343f49');for(let i=0;i<5;i++)rect(636,510+i*44,6+i*3,16+i*4,'#a8a28b');
 const house=(x:number,y:number,a:number,b:number,i:number)=>{const col=['#c1a484','#ab957f','#b8ac90','#a58f7c'][i%4];rect(x,y,a,b,col);rect(x-5,y-12,a+10,15,'#68706e');rect(x+a*.42,y+b-45,25,45,'#3e454b');for(const k of [.13,.72]){rect(x+a*k,y+23,22,27,'#343e48');rect(x+a*k+3,y+26,16,21,day?'#83a7ae':'#d9ae72')}};
 if(view==='factory'){rect(205,310,825,245,'#94a3a4');rect(193,291,849,24,'#4b5c64');for(let i=0;i<3;i++){rect(260+i*200,185-i*14,39,128+i*14,'#82989e');rect(254+i*200,183-i*14,51,13,'#4d626d')}for(let i=0;i<5;i++)rect(250+i*155,365,102,37,'#4b626c');rect(550,452,132,103,'#3f4c53');}
 else if(view==='hospital'){rect(355,260,570,300,'#c4c9be');rect(345,246,590,16,'#839395');rect(535,415,210,145,'#909a9d');for(let i=0;i<5;i++)if(i!==2){rect(390+i*110,310,70,52,'#6993a0')}rect(622,272,34,91,'#a54d41');rect(594,300,90,34,'#a54d41');}
 else if(view==='memorial'){rect(0,490,1280,230,'#6b7771');rect(530,450,220,38,'#a3a99c');rect(590,290,100,160,'#9a9b8d');rect(540,480,200,20,'#68736e');}
 else for(let i=0;i<5;i++){const scale=1-i*.11;house(36+i*80,410-i*30,145*scale,125*scale,i);house(1095-i*82,410-i*30,145*scale,125*scale,i+1);}
 const v=cueProgress(s,'gas_visual',t,0);if(v>0){for(let i=0;i<18;i++){const x=i*78+Math.sin(i+t*.2)*35,y=404+(i%4)*40;const g=ctx.createRadialGradient(x,y,0,x,y,150);g.addColorStop(0,'rgba(207,210,190,'+v*.21+')');g.addColorStop(1,'rgba(207,210,190,0)');ctx.fillStyle=g;ctx.fillRect(x-150,y-150,300,300)}}
 if((view==='city'&&s.assets?.includes('people'))||view==='hospital'){const tt=cueTime(s,'people_walk',t);for(let i=0;i<6;i++){const x=480+i*50+Math.sin(i)*15,y=558+(i%2)*15+Math.min(tt*3,60);ell(x,y-24,8,9,'#c6a083');rect(x-9,y-15,18,27,['#86a5af','#bb8b77','#d9b27d'][i%3]);rect(x-7,y+12,5,15,'#354752');rect(x+2,y+12,5,15,'#354752')}}
 if(view==='hospital'){const x=120+Math.min(cueTime(s,'ambulance_move',t)*27,280);rect(x,560,174,74,'#e6e0ce');rect(x+112,568,56,26,'#658392');rect(x,597,174,8,'#ad4f42');ell(x+34,634,16,16,'#293340');ell(x+142,634,16,16,'#293340');rect(x+63,552,32,10,'#bd4f42')}
 ctx.restore();
}
