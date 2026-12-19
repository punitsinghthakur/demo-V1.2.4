import defaults from '../config.json' with {type:'json'};
export const modes=['2d','3d','hybrid'];
export const palettes=['auto','vibrant','warm','disaster','night'];
const fail=(p)=>{throw Error('Invalid '+p)};
const validNumber=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
export function configFor(story={},scene={}){
  const a=story.config??{},b=scene.config??{};
  const c={...defaults,...a,...b,colors:{...defaults.colors,...a.colors,...b.colors,custom:{...a.colors?.custom,...b.colors?.custom}},environment:{...defaults.environment,...a.environment,...b.environment}};
  if(!modes.includes(c.animationMode))fail('animationMode');
  if(!['low','medium','high'].includes(c.quality))fail('quality');
  if(!palettes.includes(c.colors.palette))fail('palette');
  for(const k of ['saturation','brightness','contrast'])if(!validNumber(c.colors[k],0.4,2))fail(k);
  const hex=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
 for(const [k,v] of Object.entries(c.colors.custom??{})){
   if(k==='roof'){if(!Array.isArray(v)||v.length!==4||!v.every(hex))fail('custom roof colors');}
   else if(!['sky','horizon','far','mid','grass','leaf','water','stone'].includes(k)||!hex(v))fail('custom palette '+k);
 }
 for(const k of ['shadows','textures','fog'])if(typeof c.environment[k]!=='boolean')fail(k);
  if(!Number.isSafeInteger(c.seed)||c.seed<0||c.seed>4294967295)fail('seed');
  return c;
}
export function modeFor(story,scene){
  const global=configFor(story).animationMode;
  const local=scene.animationMode??scene.config?.animationMode;
  if(local!==undefined&&!modes.includes(local))fail('scene animationMode');
  if(global!=='hybrid'&&local!==undefined&&local!==global)fail('scene animationMode conflicts with strict global mode');
  const m=local??(global==='hybrid'?(scene.type==='timeline2d'?'2d':scene.type==='world3d'?'3d':'hybrid'):global);
  if(scene.type==='timeline2d'&&m!=='2d')fail('timeline2d requires 2d mode');
  return m;
}
